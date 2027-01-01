/*
  Huh? v2 - a tiny desk robot that raises its flag instead of guessing
  Matches the single 5 V / 3 A supply design (schematic sheets 1 and 2).

  Target boards
    - Arduino UNO R4 WiFi (the real robot): face on the built-in 12x8 LED matrix.
    - Arduino Uno + 2 chained MAX7219 8x8 modules (Wokwi stand-in): same logic,
      face drawn on columns 0..11 of the 8x16 display.

  Wiring (both boards)
    D9  -> 220 ohm -> servo SIG. Servo 5 V and GND from the star point (NOT the Arduino 5 V pin).
    D2  -> button input with external 10k pull-up to 5 V, 1k to the switch, 100 nF to GND
           (pressed = LOW). Software debounce 30 ms on top of the RC filter.
    GND -> star GND (common ground with the servo supply).
    Wokwi stand-in only: MAX7219 DIN -> D11, CLK -> D13, CS -> D10.

  Audio is NOT on the Arduino: the laptop speaks through a USB DAC + PAM8403.
  The laptop tells the robot what to show, one letter per command:
    l = LISTENING   t = THINKING   s = SPEAKING (clear answer)   h = HUH (not understood)
    p = ping (link heartbeat; after the first ping, 5 s of silence -> LINK_LOST)
  UNO R4 WiFi: letters come over Serial (115200) or, with ENABLE_WIFI 1, UDP port 4210.
  Wokwi stand-in: type the letters in the Serial Monitor.

  Button D2 = confirmation: in HUH it answers "yes, I'll repeat" and returns to LISTENING;
  in SPEAKING it skips to LISTENING.
*/

#if defined(ARDUINO_ARCH_RENESAS)
  #define HUH_R4 1
  #include <Arduino_LED_Matrix.h>
#else
  #define HUH_R4 0
#endif
#include <Servo.h>

#define ENABLE_WIFI 0   // R4 only: 1 = also accept commands over UDP

#if HUH_R4 && ENABLE_WIFI
  #include <WiFiS3.h>
  #include <WiFiUdp.h>
  const char SECRET_SSID[] = "your-wifi";
  const char SECRET_PASS[] = "your-password";
  const unsigned int UDP_PORT = 4210;
  WiFiUDP udp;
#endif

// ---------------- pins and timing ----------------
const uint8_t SERVO_PIN = 9;
const uint8_t BUTTON_PIN = 2;
const uint8_t MAX_DIN = 11, MAX_CLK = 13, MAX_CS = 10;   // stand-in only
const uint16_t SERVO_MIN_US = 544, SERVO_MAX_US = 2400;
const uint16_t TICK_MS = 20;
const uint16_t SERVO_MAX_DEG_PER_SEC = 300;   // slew limit, below SG90's ~600 deg/s
const uint8_t SERVO_REST_DEG = 20;
const uint16_t DEBOUNCE_MS = 30;
const uint16_t LINK_TIMEOUT_MS = 5000;

// ---------------- faces (8 rows x 12 columns) ----------------
enum Face : uint8_t { F_LISTEN0, F_LISTEN1, F_THINK0, F_THINK1, F_THINK2, F_THINK3,
                      F_SPEAK0, F_SPEAK1, F_HUH, F_LOST, F_COUNT };
const uint16_t FACES[F_COUNT][8] = {
  // each row: bit 11 = leftmost column ... bit 0 = rightmost
  {0b000000000000,0b001100001100,0b001100001100,0b000000000000,0b000000000000,0b000111100000,0b000000000000,0b000000000000}, // listen0
  {0b000000000000,0b001100001100,0b001100001100,0b000000000000,0b100000000001,0b000111100000,0b100000000001,0b000000000000}, // listen1 (ear waves)
  {0b000000000000,0b011100001110,0b010100001010,0b011100001110,0b000000000000,0b000000000000,0b000011110000,0b000000000000}, // think0
  {0b000000000000,0b011000001100,0b010100001010,0b011100001110,0b000000000000,0b000000000000,0b000011110000,0b000000000000}, // think1
  {0b000000000000,0b011000001100,0b010000001000,0b011000001100,0b000000000000,0b000000000000,0b000011110000,0b000000000000}, // think2
  {0b000000000000,0b011100001110,0b010000001000,0b011000001100,0b000000000000,0b000000000000,0b000011110000,0b000000000000}, // think3
  {0b000000000000,0b001100001100,0b001100001100,0b000000000000,0b010000000010,0b001000000100,0b000111111000,0b000000000000}, // speak0 smile
  {0b000000000000,0b001100001100,0b001100001100,0b000000000000,0b010000000010,0b001111111100,0b000111111000,0b000011110000}, // speak1 open
  {0b000011110000,0b000100001000,0b000000001000,0b000000010000,0b000000100000,0b000000100000,0b000000000000,0b000000100000}, // huh "?"
  {0b000000000000,0b010100000101,0b001000000010,0b010100000101,0b000000000000,0b000111111000,0b001000000100,0b000000000000}  // link lost (x eyes, frown)
};

// ---------------- moods ----------------
enum Mood : uint8_t { LISTENING, THINKING, SPEAKING, HUH, LINK_LOST, MOOD_COUNT };
struct MoodDef {
  const char *name;
  uint8_t face[4]; uint8_t faceN; uint16_t faceMs;
  uint8_t arm[4];  uint8_t armN;  bool armLoop; uint16_t armHoldMs;
  uint16_t timeoutMs; int8_t next;
};
const MoodDef MOODS[MOOD_COUNT] = {
  {"LISTENING", {F_LISTEN0, F_LISTEN1}, 2, 600,                  {20},          1, false, 0,   0,    -1},
  {"THINKING",  {F_THINK0, F_THINK1, F_THINK2, F_THINK3}, 4, 150, {30, 45},      2, true,  250, 8000, HUH},
  {"SPEAKING",  {F_SPEAK0, F_SPEAK1}, 2, 180,                    {20},          1, false, 0,   6000, LISTENING},
  {"HUH",       {F_HUH}, 1, 1000,                                {150, 135, 150}, 3, false, 200, 10000, LISTENING},
  {"LINK_LOST", {F_LOST}, 1, 1000,                               {20},          1, false, 0,   0,    -1}
};

// ---------------- display ----------------
#if HUH_R4
ArduinoLEDMatrix matrix;
uint8_t frame[8][12];
void displayBegin() { matrix.begin(); }
void showFace(uint8_t f) {
  for (uint8_t r = 0; r < 8; r++)
    for (uint8_t c = 0; c < 12; c++) frame[r][c] = (FACES[f][r] >> (11 - c)) & 1;
  matrix.renderBitmap(frame, 8, 12);
}
#else
// Two chained MAX7219 8x8 modules = 8 rows x 16 columns; the face uses columns 0..11.
void maxSend(uint8_t addr, uint8_t d1, uint8_t d0) {  // d1 = far module, d0 = near module
  digitalWrite(MAX_CS, LOW);
  shiftOut(MAX_DIN, MAX_CLK, MSBFIRST, addr); shiftOut(MAX_DIN, MAX_CLK, MSBFIRST, d1);
  shiftOut(MAX_DIN, MAX_CLK, MSBFIRST, addr); shiftOut(MAX_DIN, MAX_CLK, MSBFIRST, d0);
  digitalWrite(MAX_CS, HIGH);
}
void displayBegin() {
  pinMode(MAX_DIN, OUTPUT); pinMode(MAX_CLK, OUTPUT); pinMode(MAX_CS, OUTPUT);
  digitalWrite(MAX_CS, HIGH);
  maxSend(0x0F, 0, 0);   // display test off
  maxSend(0x09, 0, 0);   // no decode
  maxSend(0x0B, 7, 7);   // scan all 8 rows
  maxSend(0x0A, 4, 4);   // brightness
  maxSend(0x0C, 1, 1);   // normal operation
}
void showFace(uint8_t f) {
  for (uint8_t r = 0; r < 8; r++) {
    uint16_t row16 = (uint16_t)FACES[f][r] << 4;          // 12 columns into the left 12 of 16
    maxSend(r + 1, (uint8_t)(row16 >> 8), (uint8_t)(row16 & 0xFF));   // far (left) module = columns 0..7
  }
}
#endif

// ---------------- state ----------------
Servo arm;
Mood mood = LISTENING;
unsigned long moodStartMs = 0, faceStepMs = 0, armHoldStartMs = 0, lastTickMs = 0;
unsigned long lastLinkMs = 0;
bool linkSeen = false;
uint8_t faceStep = 0, armStep = 0;
bool armHolding = false;
float armDeg = SERVO_REST_DEG;
int btnRaw = HIGH, btnStable = HIGH;
unsigned long btnChangeMs = 0;

void enterMood(Mood m, unsigned long now) {
  mood = m; moodStartMs = now;
  faceStep = 0; faceStepMs = now;
  armStep = 0; armHolding = false;
  showFace(MOODS[m].face[0]);
  Serial.print(F("mood: ")); Serial.println(MOODS[m].name);
}

void updateFace(const MoodDef &d, unsigned long now) {
  if (d.faceN > 1 && now - faceStepMs >= d.faceMs) {
    faceStepMs = now; faceStep = (faceStep + 1) % d.faceN; showFace(d.face[faceStep]);
  }
}

void updateArm(const MoodDef &d, unsigned long now) {
  if (armStep < d.armN) {
    float target = d.arm[armStep];
    float maxStep = SERVO_MAX_DEG_PER_SEC * (TICK_MS / 1000.0f);
    float diff = target - armDeg;
    if (fabs(diff) > maxStep) { armDeg += (diff > 0 ? maxStep : -maxStep); armHolding = false; }
    else {
      armDeg = target;
      if (!armHolding) { armHolding = true; armHoldStartMs = now; }
      else if (now - armHoldStartMs >= d.armHoldMs) {
        armHolding = false; armStep++;
        if (armStep >= d.armN && d.armLoop) armStep = 0;
      }
    }
  }
  arm.write((int)(armDeg + 0.5f));
}

bool buttonPressed(unsigned long now) {
  int raw = digitalRead(BUTTON_PIN);
  if (raw != btnRaw) { btnRaw = raw; btnChangeMs = now; }
  if (now - btnChangeMs >= DEBOUNCE_MS && raw != btnStable) { btnStable = raw; return btnStable == LOW; }
  return false;
}

void handleCommand(char c, unsigned long now) {
  if (c == 'p' || c == 'P') {
    linkSeen = true; lastLinkMs = now;
    if (mood == LINK_LOST) enterMood(LISTENING, now);
    return;
  }
  Mood m;
  switch (c) {
    case 'l': case 'L': m = LISTENING; break;
    case 't': case 'T': m = THINKING; break;
    case 's': case 'S': m = SPEAKING; break;
    case 'h': case 'H': m = HUH; break;
    default: return;   // ignore newlines and unknown letters
  }
  lastLinkMs = now;
  enterMood(m, now);
}

void setup() {
  Serial.begin(115200);
  pinMode(BUTTON_PIN, INPUT);   // external 10k pull-up on the board (schematic panel A)
  displayBegin();
  arm.attach(SERVO_PIN, SERVO_MIN_US, SERVO_MAX_US);
  arm.write(SERVO_REST_DEG);
#if HUH_R4 && ENABLE_WIFI
  unsigned long t0 = millis();
  WiFi.begin(SECRET_SSID, SECRET_PASS);
  while (WiFi.status() != WL_CONNECTED && millis() - t0 < 10000) delay(250);
  if (WiFi.status() == WL_CONNECTED) udp.begin(UDP_PORT);
#endif
  Serial.println(F("Huh? v2 ready. Commands: l t s h p"));
  enterMood(LISTENING, millis());
}

void loop() {
  unsigned long now = millis();
  while (Serial.available()) handleCommand((char)Serial.read(), now);
#if HUH_R4 && ENABLE_WIFI
  if (WiFi.status() == WL_CONNECTED && udp.parsePacket() > 0) {
    int c = udp.read();
    if (c >= 0) handleCommand((char)c, now);
  }
#endif

  if (buttonPressed(now) && (mood == HUH || mood == SPEAKING)) enterMood(LISTENING, now);

  if (now - lastTickMs < TICK_MS) return;
  lastTickMs = now;

  if (linkSeen && mood != LINK_LOST && now - lastLinkMs >= LINK_TIMEOUT_MS) { enterMood(LINK_LOST, now); return; }

  const MoodDef &d = MOODS[mood];
  if (d.timeoutMs > 0 && d.next >= 0 && now - moodStartMs >= d.timeoutMs) { enterMood((Mood)d.next, now); return; }
  updateFace(d, now);
  updateArm(d, now);
}
