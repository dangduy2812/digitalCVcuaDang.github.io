/* ===== DIY Lab look & feel: pixel mascots, friendly explanations, per-tool effects =====
 * Loaded before tools.js (which holds the tool logic). Original pixel art, drawn as SVG.
 */

/* ---------- friendly copy (EN / VI) ---------- */
Object.assign(UI_STRINGS.en, {
  lab_title: "Duy Dang's little DIY lab",
  lab_lead: "Four small tools I made for tinkering with chips and gadgets. Pick one: every room has its own look and a little helper who explains things.",
  style_neon: "Neon night",
  style_pixel: "8-bit arcade",
  style_hacker: "Hacker terminal",
  style_candy: "Candy bubbles",
  buddy_dns_name: "Gatekeeper Cat",
  buddy_dns: "Every time you open a website, your phone asks \"where is this ad server?\". I keep a blacklist. Bad name? I answer \"nowhere\" (0.0.0.0) and the ad never loads. Good name? I let it through. Faster pages, less tracking!",
  dns_how1: "Load a blacklist (the AdGuard one has ~200,000 names)",
  dns_how2: "Type some website names and press Resolve",
  dns_how3: "Export a tiny file the ESP32 can read",
  dns_blocked_label: "ads blocked",
  buddy_srec_name: "Card-Checker Frog",
  buddy_srec: "A firmware file is a deck of cards. Each card says \"put these bytes at this address\" plus a tiny checksum. I read every card: correct = ACK, you get a coin. Broken = NACK, you lose a heart. A real bootloader does exactly this before it writes the chip.",
  srec_how1: "Open a .srec / .s19 file, or press Load sample",
  srec_how2: "Press Check and watch the coins and hearts",
  srec_how3: "Red lines show what a bootloader would refuse",
  buddy_serial_name: "Raccoon the Hacker",
  buddy_serial: "UART is a two-wire chat line between your computer and a microcontroller. Plug the board in with USB, pick the same speed (baud) as the chip, and I'll show you everything it says. You can talk back too.",
  serial_how1: "Plug in an ESP32 / Arduino / USB-serial board",
  serial_how2: "Pick the baud (115200 for most ESP32) and Connect",
  serial_how3: "Type a command and press Enter",
  buddy_ble_name: "Antenna Bunny",
  buddy_ble: "A Bluetooth gadget is like a cupboard. Each drawer is a \"service\" (battery, heart rate…), and inside are little boxes called \"characteristics\" you can read, write or listen to. I open the drawers so you can peek inside!",
  ble_how1: "Turn on Bluetooth and press Scan & connect",
  ble_how2: "Pick your gadget (watch, sensor, smart bulb…)",
  ble_how3: "Open a drawer and press Read or Notify",
});
Object.assign(UI_STRINGS.vi, {
  lab_title: "Phòng thí nghiệm DIY nho nhỏ của Đăng",
  lab_lead: "Bốn công cụ nhỏ tôi tự làm để vọc chip và đồ điện tử. Chọn một phòng nhé: mỗi phòng một phong cách, có một bạn nhỏ giải thích cho bạn.",
  style_neon: "Đêm neon",
  style_pixel: "Game 8-bit",
  style_hacker: "Hacker",
  style_candy: "Kẹo bong bóng",
  buddy_dns_name: "Mèo Gác Cổng",
  buddy_dns: "Mỗi lần bạn mở một trang web, điện thoại lại hỏi \"máy chủ quảng cáo này ở đâu?\". Tớ giữ một cuốn sổ đen. Tên xấu? Tớ trả lời \"không có đâu\" (0.0.0.0) nên quảng cáo không tải được. Tên tốt? Tớ cho qua. Web nhanh hơn, ít bị theo dõi hơn!",
  dns_how1: "Nạp sổ đen (bộ AdGuard có khoảng 200.000 tên)",
  dns_how2: "Gõ vài tên trang web rồi bấm Phân giải",
  dns_how3: "Xuất một file nhỏ cho ESP32 đọc",
  dns_blocked_label: "quảng cáo bị chặn",
  buddy_srec_name: "Ếch Kiểm Thẻ",
  buddy_srec: "File firmware giống một xấp thẻ bài. Mỗi thẻ ghi \"đặt mấy byte này vào địa chỉ này\" kèm một mã kiểm tra nhỏ. Tớ đọc từng thẻ: đúng là ACK, bạn được một đồng xu. Hỏng là NACK, bạn mất một trái tim. Bootloader thật cũng làm y như vậy trước khi nạp chip.",
  srec_how1: "Mở file .srec / .s19, hoặc bấm Nạp mẫu",
  srec_how2: "Bấm Kiểm tra và xem xu với tim",
  srec_how3: "Dòng đỏ là dòng bootloader sẽ từ chối",
  buddy_serial_name: "Gấu Mèo Hacker",
  buddy_serial: "UART là đường dây hai sợi để máy tính \"nhắn tin\" với vi điều khiển. Cắm board vào cổng USB, chọn đúng tốc độ (baud) như chip, tớ sẽ hiện mọi thứ chip đang nói. Bạn cũng gõ lệnh trả lời được.",
  serial_how1: "Cắm ESP32 / Arduino / mạch USB-serial vào máy",
  serial_how2: "Chọn baud (đa số ESP32 là 115200) rồi bấm Kết nối",
  serial_how3: "Gõ lệnh rồi nhấn Enter",
  buddy_ble_name: "Thỏ Ăng-ten",
  buddy_ble: "Thiết bị Bluetooth giống một cái tủ. Mỗi ngăn kéo là một \"service\" (pin, nhịp tim…), bên trong có những hộp nhỏ gọi là \"characteristic\" để đọc, ghi hoặc nghe thông báo. Tớ mở từng ngăn cho bạn xem bên trong!",
  ble_how1: "Bật Bluetooth rồi bấm Quét & kết nối",
  ble_how2: "Chọn thiết bị (đồng hồ, cảm biến, bóng đèn thông minh…)",
  ble_how3: "Mở một ngăn rồi bấm Đọc hoặc Theo dõi",
});

/* ---------- pixel mascots (original art) ---------- */
const SPRITES = {
  cat: {
    palette: { K: "#1b1035", O: "#ff4fd8", W: "#ffffff", E: "#2de2ff", P: "#ffd166" },
    rows: [
      "..K..........K..",
      ".KOK........KOK.",
      ".KOOK......KOOK.",
      ".KOOOKKKKKKOOOK.",
      "KOOOOOOOOOOOOOOK",
      "KOOWWOOOOOOWWOOK",
      "KOOWEOOOOOOWEOOK",
      "KOOOOOOPPOOOOOOK",
      "KOOOOOKOOKOOOOOK",
      ".KOOOOOKKOOOOOK.",
      "..KKOOOOOOOOKK..",
      "...KOOKKKKOOK...",
      "...KOK....KOK...",
      "...KK......KK...",
    ],
  },
  frog: {
    palette: { K: "#1a1c2c", W: "#f4f4f4", E: "#1a1c2c", G: "#38b764", R: "#ef7d57", L: "#a7f070" },
    rows: [
      "..KKKK....KKKK..",
      ".KWWWWK..KWWWWK.",
      ".KWWEWKKKKWWEWK.",
      "KGKWWKGGGGKWWKGK",
      "KGGKKGGGGGGKKGGK",
      "KGGGGGGGGGGGGGGK",
      "KGGRGGGGGGGGRGGK",
      "KGGGKGGGGGGKGGGK",
      ".KGGGKKKKKKGGGK.",
      ".KGGGGGGGGGGGGK.",
      "KLLKGGGGGGGGKLLK",
      "KLLLKKKKKKKKLLLK",
      ".KKK........KKK.",
    ],
  },
  raccoon: {
    palette: { K: "#020b05", G: "#6b7a75", L: "#c9d3cf", M: "#111a16", W: "#39ff88", E: "#d8ffe8" },
    rows: [
      ".KK..........KK.",
      "KGGK........KGGK",
      "KGLGKKKKKKKKGLGK",
      ".KGGGGGGGGGGGGK.",
      "KGGLLLLGGLLLLGGK",
      "KGMMMMMGGMMMMMGK",
      "KMMWEMMGGMMWEMMK",
      "KGMMMMLLLLMMMMGK",
      "KGGLLLLKKLLLLGGK",
      ".KGLLLLLLLLLLGK.",
      "..KKLLLLLLLLKK..",
      "...KGGKKKKGGK...",
      "..KGGK....KGGK..",
      "..KKK......KKK..",
    ],
  },
  bunny: {
    palette: { K: "#5b3a6e", W: "#fffaff", P: "#ffb3d9", E: "#5b3a6e", R: "#ff8fc7", A: "#ffd93d" },
    rows: [
      "...A........A...",
      "...K........K...",
      "..KWK......KWK..",
      "..KPK......KPK..",
      "..KPK......KPK..",
      "..KWK......KWK..",
      "..KWWKKKKKKWWK..",
      ".KWWWWWWWWWWWWK.",
      "KWWWWWWWWWWWWWWK",
      "KWWEEWWWWWWEEWWK",
      "KWRWWWWPPWWWWRWK",
      "KWWWWWWKKWWWWWWK",
      ".KWWWWWWWWWWWWK.",
      "..KKWWWWWWWWKK..",
      "..KWWKKKKKKWWK..",
      "..KKK......KKK..",
    ],
  },
};

function spriteSvg(name) {
  const s = SPRITES[name];
  if (!s) return "";
  const w = s.rows[0].length, h = s.rows.length;
  let rects = "";
  s.rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === ".") return;
      const eye = ch === "E" || (ch === "W" && name !== "bunny" && name !== "frog") ? ' class="eye"' : "";
      rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${s.palette[ch]}"${eye}/>`;
    });
  });
  return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

/* ---------- per-theme effects ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function matrixRain() {
  const canvas = document.getElementById("matrix-rain");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const glyphs = "01アイウエオカキクケコサシスセソ<>{}[]#$%&*+=ESP32UARTRXTX";
  let cols = [], size = 16, raf = 0, last = 0;
  const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    cols = Array(Math.ceil(canvas.width / size)).fill(0).map(() => Math.random() * -50);
  };
  const draw = (ts, still) => {
    if (!still) {
      raf = requestAnimationFrame(draw);
      if (document.body.dataset.tool !== "serial" || ts - last < 55) return;
    }
    last = ts;
    ctx.fillStyle = "rgba(0, 8, 2, 0.12)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${size}px VT323, monospace`;
    cols.forEach((y, i) => {
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      ctx.fillStyle = Math.random() > 0.96 ? "#d8ffe8" : "#22ff77";
      ctx.fillText(ch, i * size, y * size);
      cols[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  };
  addEventListener("resize", resize);
  resize();
  if (reduceMotion) {
    // Still picture of the rain instead of an animation.
    for (let i = 0; i < 60; i++) draw(0, true);
    return;
  }
  raf = requestAnimationFrame(draw);
}

function candyBubbles() {
  const box = document.getElementById("candy-bubbles");
  if (!box) return;
  const colors = ["#ffb3d9", "#c9b6ff", "#a8f0e0", "#fff3a8", "#ffd1b3"];
  for (let i = 0; i < 18; i++) {
    const b = document.createElement("span");
    const size = 14 + Math.random() * 46;
    b.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;background:${colors[i % colors.length]};animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
    box.appendChild(b);
  }
}

/* Small celebration bursts used by tools.js hooks. */
function popAt(el, text, cls) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  const p = document.createElement("span");
  p.className = `pop ${cls || ""}`;
  p.textContent = text;
  p.style.left = `${r.left + r.width / 2 + (Math.random() * 40 - 20)}px`;
  p.style.top = `${r.top + scrollY}px`;
  document.body.appendChild(p);
  setTimeout(() => p.remove(), 1100);
}

const LabFx = {
  // DNS: count up blocked domains with a neon pulse
  dnsResult(blocked) {
    const el = document.getElementById("dns-blocked-count");
    if (!el) return;
    const from = +el.textContent || 0;
    const start = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - start) / 600);
      el.textContent = Math.round(from + (blocked - from) * k);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    el.parentElement.classList.remove("pulse");
    void el.offsetWidth;
    el.parentElement.classList.add("pulse");
    for (let i = 0; i < Math.min(blocked, 6); i++) setTimeout(() => popAt(el, "✖", "pop-neon"), i * 90);
  },
  // S-record: coins for ACK, hearts for NACK
  srecResult(ack, nack, celebrate) {
    const coins = document.getElementById("srec-coins");
    const hearts = document.getElementById("srec-hearts");
    if (coins) coins.textContent = ack;
    if (hearts) {
      const max = 3, left = Math.max(0, max - nack);
      hearts.textContent = "♥".repeat(left) + "♡".repeat(max - left);
      hearts.classList.toggle("game-over", left === 0);
    }
    const hud = document.getElementById("srec-hud");
    if (!celebrate) return;
    for (let i = 0; i < Math.min(ack, 5); i++) setTimeout(() => popAt(hud, "+1", "pop-coin"), i * 120);
    for (let i = 0; i < Math.min(nack, 3); i++) setTimeout(() => popAt(hud, "-♥", "pop-hurt"), 300 + i * 160);
  },
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".sprite[data-sprite]").forEach((el) => {
    el.innerHTML = spriteSvg(el.dataset.sprite);
  });
  matrixRain();
  candyBubbles();
});
