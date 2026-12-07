/* ===== Embedded web tools (tools.html) =====
 * 1. DNS Sinkhole Lab   — AdGuard/hosts blocklist → ESP32-S3 hash table
 * 2. S-Record Inspector — checksum/range check + S32K144 bootloader replay
 * 3. Web Serial Console — UART terminal (Chrome/Edge)
 * 4. BLE GATT Explorer  — Web Bluetooth service browser
 * Everything runs locally in the browser.
 */
Object.assign(UI_STRINGS.en, {
  tab_dns: "DNS Sinkhole",
  tab_srec: "S-Record",
  tab_serial: "Serial",
  tab_ble: "BLE GATT",
  back_cv: "Back to CV",
  tools_eyebrow: "Embedded web tools",
  tools_title: "Tools for ESP32, ARM Cortex-M and BLE devices",
  tools_lead: "Everything runs in your browser. Nothing is uploaded: files, serial data and Bluetooth traffic stay on this machine.",
  dns_title: "ESP32-S3 DNS Sinkhole Lab",
  dns_lead: "An ESP32-S3 can act as the DNS server of a home network: it answers 0.0.0.0 for ad, tracker and malware domains and forwards everything else upstream. Load a real blocklist, test domains the way the firmware would, then export a compact hash table the firmware can search in PSRAM.",
  dns_step1: "1 · Blocklist",
  dns_step2: "2 · Test domains",
  dns_step3: "3 · Firmware export",
  dns_load_adguard: "Load AdGuard DNS filter",
  dns_load_sample: "Small sample",
  dns_load_file: "Open .txt / hosts",
  dns_status_empty: "No list loaded.",
  dns_loading: "Downloading AdGuard DNS filter (~5 MB)…",
  dns_loaded: "Loaded {name}: {lines} lines parsed in {ms} ms.",
  dns_load_fail: "Could not download the list ({err}). Open a saved copy with the file button instead.",
  dns_test: "Resolve",
  dns_browse: "Simulate a news page load",
  dns_need_list: "Load a blocklist first.",
  dns_summary: "{blocked} of {total} queries blocked ({pct}%).",
  dns_export_note: "Exact-domain rules become a sorted array of 32-bit FNV-1a hashes (header \"DNSB\", version, count, little-endian). The firmware hashes the queried name and each parent domain, then binary-searches the array. Wildcard and regex rules are left out because they do not fit this table.",
  dns_export_bin: "Download blocklist.bin",
  dns_export_c: "Copy C lookup code",
  dns_copied: "C code copied to the clipboard.",
  st_block: "Block rules",
  st_allow: "Allow rules",
  st_skipped: "Wildcard / regex / other",
  st_raw: "Domains as text",
  st_bin: "Hash table (.bin)",
  st_psram: "Of 8 MB PSRAM",
  st_steps: "Search steps",
  st_fp: "False positive",
  st_fp_val: "1 in {n} lookups",
  v_block: "0.0.0.0",
  v_allow: "→ upstream",
  r_none: "no rule",
  r_exception: "exception",
  col_domain: "Domain",
  col_verdict: "Answer",
  col_rule: "Matched rule",
  srec_title: "S-Record Inspector & Bootloader Replay",
  srec_lead: "Checks a Motorola S-record image the way my S32K144 UART bootloader does: record length, hex, checksum per line, address ranges and the vector table the bootloader jumps through (initial MSP and Reset_Handler).",
  srec_open: "Open .srec / .s19 / .mot",
  srec_sample: "Load sample",
  srec_run: "Check",
  srec_flash_base: "Flash base",
  srec_flash_size: "Flash size",
  srec_app_base: "App start",
  srec_summary: "Summary",
  srec_replay: "Bootloader replay (ACK / NACK per line)",
  srec_sample_note: "Sample loaded: line 9 has a deliberate checksum error, so the S5 record count also fails.",
  st_records: "Records",
  st_data: "Data bytes",
  st_errors: "Errors",
  st_range: "Address range",
  st_entry: "Entry (S7-S9)",
  st_header: "Header (S0)",
  st_msp: "Initial MSP",
  st_reset: "Reset_Handler",
  st_flash_use: "Flash used",
  vt_ok: "valid for S32K144",
  vt_bad: "check this",
  col_type: "Type",
  col_addr: "Address",
  col_len: "Data",
  col_reply: "Reply",
  col_note: "Note",
  n_header: "header \"{h}\"",
  n_data: "staged to flash",
  n_count: "record count {c} (expected {e})",
  n_end: "end of image, entry {a}: set valid flag and jump",
  n_bad_hex: "not a valid S-record line",
  n_bad_len: "length byte {c} but {n} bytes follow",
  n_bad_sum: "checksum {got}, expected {exp}",
  n_reserved: "S4 is reserved",
  n_outside: "address outside flash",
  n_boot: "would overwrite the bootloader (below app start)",
  n_overlap: "overlaps data already written",
  n_more: "{n} more valid lines not shown",
  serial_title: "Web Serial Console",
  serial_lead: "A UART terminal in the browser for ESP32, S32K144 or any USB-serial adapter: text or hex view, line endings, DTR/RTS reset and file streaming line by line.",
  serial_unsupported: "Web Serial is not available here. Use Chrome or Edge on a desktop, over HTTPS or localhost.",
  serial_baud: "Baud",
  serial_connect: "Connect",
  serial_disconnect: "Disconnect",
  serial_reset: "Reset (RTS)",
  serial_hexview: "Hex view",
  serial_ts: "Timestamps",
  serial_clear: "Clear",
  serial_save: "Save log",
  serial_sendhex: "Send as hex",
  serial_send: "Send",
  serial_stream: "Stream file line by line",
  serial_delay: "Delay per line (ms)",
  serial_opened: "Port open at {b} baud.",
  serial_closed: "Port closed.",
  serial_streaming: "Sending {name}: line {i} / {n}",
  serial_streamed: "Sent {n} lines.",
  serial_badhex: "Hex input must be pairs of 0-9 / A-F.",
  ble_title: "BLE GATT Explorer",
  ble_lead: "The first step of the e-ink clock reverse-engineering work, in a browser: connect to a Bluetooth LE device, list its services and characteristics, read values, write hex commands and log notifications.",
  ble_unsupported: "Web Bluetooth is not available here. Use Chrome or Edge (desktop or Android), over HTTPS or localhost.",
  ble_scan: "Scan & connect",
  ble_disconnect: "Disconnect",
  ble_note: "Browsers only expose services you list before connecting. Standard services are included; add the vendor UUIDs you found in the app or firmware.",
  ble_tree: "Services",
  ble_log: "Log",
  ble_connecting: "Connecting to {name}…",
  ble_connected: "Connected to {name}: {n} services visible.",
  ble_lost: "Disconnected.",
  ble_read: "Read",
  ble_write: "Write",
  ble_notify: "Notify",
  ble_stop: "Stop",
  ble_bad_uuid: "Not a UUID: {u}",
});

Object.assign(UI_STRINGS.vi, {
  tab_dns: "Chặn DNS",
  tab_srec: "S-Record",
  tab_serial: "Serial",
  tab_ble: "BLE GATT",
  back_cv: "Quay lại CV",
  tools_eyebrow: "Công cụ web cho nhúng",
  tools_title: "Công cụ cho ESP32, ARM Cortex-M và thiết bị BLE",
  tools_lead: "Mọi thứ chạy ngay trên trình duyệt. Không có gì được tải lên: file, dữ liệu serial và Bluetooth chỉ nằm trên máy này.",
  dns_title: "Phòng thử chặn DNS cho ESP32-S3",
  dns_lead: "ESP32-S3 có thể làm DNS server cho mạng gia đình: trả 0.0.0.0 cho tên miền quảng cáo, theo dõi, mã độc và chuyển tiếp phần còn lại lên DNS gốc. Nạp danh sách chặn thật, thử tên miền đúng như firmware xử lý, rồi xuất bảng băm gọn để firmware tra trong PSRAM.",
  dns_step1: "1 · Danh sách chặn",
  dns_step2: "2 · Thử tên miền",
  dns_step3: "3 · Xuất cho firmware",
  dns_load_adguard: "Nạp bộ lọc AdGuard DNS",
  dns_load_sample: "Mẫu nhỏ",
  dns_load_file: "Mở .txt / hosts",
  dns_status_empty: "Chưa nạp danh sách.",
  dns_loading: "Đang tải bộ lọc AdGuard DNS (~5 MB)…",
  dns_loaded: "Đã nạp {name}: {lines} dòng, phân tích trong {ms} ms.",
  dns_load_fail: "Không tải được danh sách ({err}). Hãy mở bản đã lưu bằng nút chọn file.",
  dns_test: "Phân giải",
  dns_browse: "Mô phỏng mở một trang báo",
  dns_need_list: "Hãy nạp danh sách chặn trước.",
  dns_summary: "Chặn {blocked} / {total} truy vấn ({pct}%).",
  dns_export_note: "Các luật tên miền chính xác được chuyển thành mảng băm FNV-1a 32-bit đã sắp xếp (header \"DNSB\", phiên bản, số lượng, little-endian). Firmware băm tên miền được hỏi và từng tên miền cha rồi tìm nhị phân trong mảng. Luật wildcard và regex bị bỏ vì không vừa kiểu bảng này.",
  dns_export_bin: "Tải blocklist.bin",
  dns_export_c: "Chép mã tra cứu C",
  dns_copied: "Đã chép mã C vào clipboard.",
  st_block: "Luật chặn",
  st_allow: "Luật cho phép",
  st_skipped: "Wildcard / regex / khác",
  st_raw: "Tên miền dạng chữ",
  st_bin: "Bảng băm (.bin)",
  st_psram: "Trên 8 MB PSRAM",
  st_steps: "Bước tìm kiếm",
  st_fp: "Chặn nhầm",
  st_fp_val: "1 / {n} lần tra",
  v_block: "0.0.0.0",
  v_allow: "→ DNS gốc",
  r_none: "không có luật",
  r_exception: "ngoại lệ",
  col_domain: "Tên miền",
  col_verdict: "Trả lời",
  col_rule: "Luật khớp",
  srec_title: "Kiểm tra S-Record & mô phỏng bootloader",
  srec_lead: "Kiểm tra file firmware Motorola S-record đúng như bootloader UART S32K144 của tôi: độ dài bản ghi, mã hex, checksum từng dòng, vùng địa chỉ và bảng vector mà bootloader dùng để nhảy (MSP ban đầu và Reset_Handler).",
  srec_open: "Mở .srec / .s19 / .mot",
  srec_sample: "Nạp mẫu",
  srec_run: "Kiểm tra",
  srec_flash_base: "Đầu flash",
  srec_flash_size: "Dung lượng flash",
  srec_app_base: "Địa chỉ app",
  srec_summary: "Tổng quan",
  srec_replay: "Mô phỏng bootloader (ACK / NACK từng dòng)",
  srec_sample_note: "Đã nạp mẫu: dòng 9 cố ý sai checksum nên bản ghi đếm S5 cũng báo lỗi.",
  st_records: "Bản ghi",
  st_data: "Byte dữ liệu",
  st_errors: "Lỗi",
  st_range: "Vùng địa chỉ",
  st_entry: "Điểm vào (S7-S9)",
  st_header: "Header (S0)",
  st_msp: "MSP ban đầu",
  st_reset: "Reset_Handler",
  st_flash_use: "Flash đã dùng",
  vt_ok: "hợp lệ với S32K144",
  vt_bad: "cần kiểm tra",
  col_type: "Loại",
  col_addr: "Địa chỉ",
  col_len: "Dữ liệu",
  col_reply: "Phản hồi",
  col_note: "Ghi chú",
  n_header: "header \"{h}\"",
  n_data: "ghi vào vùng flash tạm",
  n_count: "số bản ghi {c} (cần {e})",
  n_end: "hết image, điểm vào {a}: đặt cờ hợp lệ và nhảy",
  n_bad_hex: "không phải dòng S-record hợp lệ",
  n_bad_len: "byte độ dài {c} nhưng có {n} byte theo sau",
  n_bad_sum: "checksum {got}, cần {exp}",
  n_reserved: "S4 là loại dự trữ",
  n_outside: "địa chỉ nằm ngoài flash",
  n_boot: "sẽ ghi đè bootloader (thấp hơn địa chỉ app)",
  n_overlap: "trùng vùng dữ liệu đã ghi",
  n_more: "còn {n} dòng hợp lệ không hiển thị",
  serial_title: "Terminal Web Serial",
  serial_lead: "Terminal UART ngay trên trình duyệt cho ESP32, S32K144 hoặc bất kỳ cổng USB-serial nào: xem dạng chữ hoặc hex, chọn ký tự xuống dòng, reset bằng DTR/RTS và gửi file từng dòng.",
  serial_unsupported: "Trình duyệt này không có Web Serial. Hãy dùng Chrome hoặc Edge trên máy tính, qua HTTPS hoặc localhost.",
  serial_baud: "Baud",
  serial_connect: "Kết nối",
  serial_disconnect: "Ngắt kết nối",
  serial_reset: "Reset (RTS)",
  serial_hexview: "Xem hex",
  serial_ts: "Mốc thời gian",
  serial_clear: "Xóa",
  serial_save: "Lưu log",
  serial_sendhex: "Gửi dạng hex",
  serial_send: "Gửi",
  serial_stream: "Gửi file từng dòng",
  serial_delay: "Trễ mỗi dòng (ms)",
  serial_opened: "Đã mở cổng ở {b} baud.",
  serial_closed: "Đã đóng cổng.",
  serial_streaming: "Đang gửi {name}: dòng {i} / {n}",
  serial_streamed: "Đã gửi {n} dòng.",
  serial_badhex: "Dữ liệu hex phải là từng cặp 0-9 / A-F.",
  ble_title: "Trình duyệt GATT cho BLE",
  ble_lead: "Bước đầu của dự án dịch ngược đồng hồ e-ink, làm ngay trên trình duyệt: kết nối thiết bị Bluetooth LE, liệt kê service và characteristic, đọc giá trị, ghi lệnh hex và ghi lại notification.",
  ble_unsupported: "Trình duyệt này không có Web Bluetooth. Hãy dùng Chrome hoặc Edge (máy tính hoặc Android), qua HTTPS hoặc localhost.",
  ble_scan: "Quét & kết nối",
  ble_disconnect: "Ngắt kết nối",
  ble_note: "Trình duyệt chỉ cho truy cập các service được khai báo trước khi kết nối. Service chuẩn đã có sẵn; hãy thêm UUID riêng của hãng tìm được trong app hoặc firmware.",
  ble_tree: "Service",
  ble_log: "Nhật ký",
  ble_connecting: "Đang kết nối {name}…",
  ble_connected: "Đã kết nối {name}: thấy {n} service.",
  ble_lost: "Đã ngắt kết nối.",
  ble_read: "Đọc",
  ble_write: "Ghi",
  ble_notify: "Theo dõi",
  ble_stop: "Dừng",
  ble_bad_uuid: "Không phải UUID: {u}",
});

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const fmt = (key, vars = {}) => t(key).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));
const escHtml = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const hex = (n, w = 8) => "0x" + (n >>> 0).toString(16).toUpperCase().padStart(w, "0");
const hexBytes = (bytes) => [...bytes].map((b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const nf = (n) => Number(n).toLocaleString(currentLang === "vi" ? "vi-VN" : "en-US");
const kb = (bytes) => (bytes >= 1048576 ? (bytes / 1048576).toFixed(2) + " MB" : (bytes / 1024).toFixed(1) + " KB");
const clock = () => {
  const d = new Date();
  return d.toTimeString().slice(0, 8) + "." + String(d.getMilliseconds()).padStart(3, "0");
};

function statGrid(el, rows) {
  el.innerHTML = rows
    .map(([label, value, note]) => `<div><dt>${escHtml(label)}</dt><dd>${value}${note ? ` <small>${escHtml(note)}</small>` : ""}</dd></div>`)
    .join("");
}

function download(name, data, type) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseHexInput(str) {
  const clean = str.replace(/0x/gi, "").replace(/[\s,;:-]/g, "");
  if (!clean.length || clean.length % 2 || /[^0-9a-f]/i.test(clean)) return null;
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.substr(i * 2, 2), 16);
  return out;
}

/* =====================================================================
 * 1. DNS SINKHOLE LAB
 * ===================================================================== */
const ADGUARD_URL = "https://adguardteam.github.io/AdGuardSDNSFilter/Filters/filter.txt";
const SAMPLE_LIST = `! Small demo list (AdGuard syntax + hosts syntax)
||doubleclick.net^
||googlesyndication.com^
||google-analytics.com^
||googletagmanager.com^
||adnxs.com^
||pubmatic.com^
||amazon-adsystem.com^
||scorecardresearch.com^
||taboola.com^
||outbrain.com^
||admicro.vn^
||eclick.vn^
||connect.facebook.net^
@@||www.googletagmanager.com^
0.0.0.0 malware-test.example
||tracker*.example.com^
/^ad[0-9]+\\./`;

const NEWS_PAGE = [
  "vnexpress.net", "s1.vnecdn.net", "i1-vnexpress.vnecdn.net", "fonts.googleapis.com", "fonts.gstatic.com",
  "www.googletagmanager.com", "www.google-analytics.com", "securepubads.g.doubleclick.net",
  "pagead2.googlesyndication.com", "tpc.googlesyndication.com", "connect.facebook.net", "static.xx.fbcdn.net",
  "c.amazon-adsystem.com", "ib.adnxs.com", "ads.pubmatic.com", "sb.scorecardresearch.com", "cdn.taboola.com",
  "widgets.outbrain.com", "adi.admicro.vn", "lg1.logging.admicro.vn", "eclick.vn", "cdn.jsdelivr.net", "api.github.com",
];

const dns = { block: null, allow: null, stats: null, name: "", lastQueries: null };

function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i) & 0xff;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

const DOMAIN_RE = /^[a-z0-9_]([a-z0-9_-]*[a-z0-9_])?(\.[a-z0-9_]([a-z0-9_-]*[a-z0-9_])?)+$/;

function parseBlocklist(text) {
  const block = new Map(); // domain -> { rule, important }
  const allow = new Map(); // domain -> { rule, important }
  const badfilter = [];
  let skipped = 0, lines = 0;

  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line[0] === "!" || line[0] === "#" || line[0] === "[") continue;
    lines++;

    const hosts = /^(?:0\.0\.0\.0|127\.0\.0\.1|::1?|::)\s+([^\s#]+)/.exec(line);
    if (hosts) {
      const d = hosts[1].toLowerCase();
      if (DOMAIN_RE.test(d)) block.set(d, { rule: line, important: false });
      else skipped++;
      continue;
    }

    let s = line, exception = false;
    if (s.startsWith("@@")) { exception = true; s = s.slice(2); }
    if (s.startsWith("/")) { skipped++; continue; } // regex
    let mods = [];
    const dollar = s.indexOf("$");
    if (dollar >= 0) { mods = s.slice(dollar + 1).split(","); s = s.slice(0, dollar); }
    const important = mods.includes("important");
    if (mods.includes("badfilter")) { badfilter.push({ exception, s }); continue; }
    if (mods.some((m) => m !== "important")) { skipped++; continue; } // client/dnstype/... rules

    s = s.replace(/^\|\|/, "").replace(/^\|/, "").replace(/^\./, "").replace(/\|$/, "").replace(/\^$/, "").toLowerCase();
    if (!DOMAIN_RE.test(s)) { skipped++; continue; } // wildcard, IP, path…
    (exception ? allow : block).set(s, { rule: line, important });
  }

  for (const b of badfilter) {
    const d = b.s.replace(/^\|\|/, "").replace(/\^$/, "").toLowerCase();
    (b.exception ? allow : block).delete(d);
  }
  return { block, allow, lines, skipped };
}

function normalizeName(input) {
  let s = input.trim().toLowerCase();
  if (!s) return "";
  if (/^[a-z]+:\/\//.test(s)) {
    try { s = new URL(s).hostname; } catch (e) { /* keep as typed */ }
  }
  return s.replace(/\/.*$/, "").replace(/:\d+$/, "").replace(/\.$/, "");
}

// AdGuard semantics: $important block > @@ exception > block. Most specific match wins in each table.
function resolveName(name) {
  const labels = name.split(".");
  let blockHit = null, allowHit = null;
  for (let i = 0; i < labels.length; i++) {
    const d = labels.slice(i).join(".");
    if (!blockHit && dns.block.has(d)) blockHit = dns.block.get(d);
    if (!allowHit && dns.allow.has(d)) allowHit = dns.allow.get(d);
  }
  if (blockHit && blockHit.important) return { blocked: true, rule: blockHit.rule };
  if (allowHit) return { blocked: false, rule: allowHit.rule, exception: true };
  if (blockHit) return { blocked: true, rule: blockHit.rule };
  return { blocked: false, rule: "" };
}

function loadList(text, name, started) {
  const parsed = parseBlocklist(text);
  dns.block = parsed.block;
  dns.allow = parsed.allow;
  dns.name = name;
  let rawBytes = 0;
  for (const d of parsed.block.keys()) rawBytes += d.length + 1;
  for (const d of parsed.allow.keys()) rawBytes += d.length + 1;
  dns.stats = { lines: parsed.lines, skipped: parsed.skipped, rawBytes, ms: Math.round(performance.now() - started) };
  $("dns-export-bin").disabled = parsed.block.size === 0;
  renderDnsStats();
  runDnsTest();
}

function renderDnsStats() {
  if (!dns.stats) return;
  const s = dns.stats;
  const nb = dns.block.size, na = dns.allow.size;
  const binBytes = 16 + 4 * (nb + na);
  const steps = Math.ceil(Math.log2(Math.max(2, nb)));
  const fp = nb ? Math.round(2 ** 32 / nb) : 0;
  $("dns-status").textContent = fmt("dns_loaded", { name: dns.name, lines: nf(s.lines), ms: nf(s.ms) });
  statGrid($("dns-stats"), [
    [t("st_block"), nf(nb)],
    [t("st_allow"), nf(na)],
    [t("st_skipped"), nf(s.skipped)],
    [t("st_raw"), kb(s.rawBytes)],
    [t("st_bin"), kb(binBytes)],
    [t("st_psram"), ((binBytes / (8 * 1048576)) * 100).toFixed(1) + "%"],
    [t("st_steps"), "≤ " + steps, "/ label"],
    [t("st_fp"), nb ? fmt("st_fp_val", { n: nf(fp) }) : "–"],
  ]);
}

function runDnsTest(celebrate) {
  const tbody = $("dns-results").querySelector("tbody");
  if (!dns.block) {
    $("dns-summary").textContent = t("dns_need_list");
    tbody.innerHTML = "";
    return;
  }
  const names = $("dns-query").value.split(/\r?\n/).map(normalizeName).filter(Boolean);
  let blocked = 0;
  tbody.innerHTML = names
    .map((name) => {
      const r = resolveName(name);
      if (r.blocked) blocked++;
      const verdict = r.blocked ? `<span class="verdict block">${t("v_block")}</span>` : `<span class="verdict allow">${t("v_allow")}</span>`;
      const rule = r.rule ? `<code>${escHtml(r.rule)}</code>${r.exception ? ` <small>(${t("r_exception")})</small>` : ""}` : `<small>${t("r_none")}</small>`;
      return `<tr><td><code>${escHtml(name)}</code></td><td>${verdict}</td><td>${rule}</td><td><code>${hex(fnv1a(name))}</code></td></tr>`;
    })
    .join("");
  $("dns-summary").textContent = names.length
    ? fmt("dns_summary", { blocked, total: names.length, pct: Math.round((blocked / names.length) * 100) })
    : "";
  if (celebrate === true && typeof LabFx !== "undefined") LabFx.dnsResult(blocked);
}

function buildBlocklistBin() {
  const uniq = (map) => [...new Set([...map.keys()].map(fnv1a))].sort((a, b) => a - b);
  const b = uniq(dns.block), a = uniq(dns.allow);
  const buf = new ArrayBuffer(16 + 4 * (b.length + a.length));
  const v = new DataView(buf);
  [..."DNSB"].forEach((c, i) => v.setUint8(i, c.charCodeAt(0)));
  v.setUint16(4, 1, true); // version
  v.setUint16(6, 0, true); // flags
  v.setUint32(8, b.length, true);
  v.setUint32(12, a.length, true);
  let off = 16;
  for (const h of b) { v.setUint32(off, h, true); off += 4; }
  for (const h of a) { v.setUint32(off, h, true); off += 4; }
  return buf;
}

const C_LOOKUP = `/* blocklist.bin: "DNSB" | u16 ver | u16 flags | u32 n_block | u32 n_allow
 *                | u32 block[n_block] | u32 allow[n_allow]   (sorted, little-endian)
 * Load it from a flash partition or LittleFS into PSRAM once at boot. */
#include <stdbool.h>
#include <stdint.h>
#include <string.h>

typedef struct {
    const uint32_t *block, *allow;
    uint32_t n_block, n_allow;
} dns_table_t;

static uint32_t fnv1a(const char *s, size_t n)
{
    uint32_t h = 0x811C9DC5u;
    while (n--) { h ^= (uint8_t)*s++; h *= 0x01000193u; }
    return h;
}

static bool has_hash(const uint32_t *t, uint32_t n, uint32_t h)
{
    uint32_t lo = 0, hi = n;
    while (lo < hi) {
        uint32_t mid = lo + (hi - lo) / 2;
        if (t[mid] < h) lo = mid + 1; else hi = mid;
    }
    return lo < n && t[lo] == h;
}

bool dns_table_init(dns_table_t *t, const uint8_t *bin, size_t len)
{
    if (len < 16 || memcmp(bin, "DNSB", 4) != 0) return false;
    memcpy(&t->n_block, bin + 8, 4);
    memcpy(&t->n_allow, bin + 12, 4);
    if (16 + 4ull * (t->n_block + t->n_allow) > len) return false;
    t->block = (const uint32_t *)(bin + 16);           /* PSRAM buffer is 4-byte aligned */
    t->allow = t->block + t->n_block;
    return true;
}

/* qname: lower-case, no trailing dot, e.g. "pagead2.googlesyndication.com" */
bool dns_should_block(const dns_table_t *t, const char *qname)
{
    bool block = false;
    for (const char *p = qname; p && *p; ) {
        uint32_t h = fnv1a(p, strlen(p));
        if (has_hash(t->allow, t->n_allow, h)) return false;   /* @@ exception wins */
        if (!block && has_hash(t->block, t->n_block, h)) block = true;
        p = strchr(p, '.');
        if (p) p++;                                            /* try parent domain */
    }
    return block;   /* true: answer 0.0.0.0, false: forward upstream */
}`;

function initDns() {
  $("dns-load-adguard").addEventListener("click", async () => {
    const started = performance.now();
    $("dns-status").textContent = t("dns_loading");
    try {
      const res = await fetch(ADGUARD_URL, { cache: "force-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      loadList(await res.text(), "AdGuard DNS filter", started);
    } catch (err) {
      $("dns-status").textContent = fmt("dns_load_fail", { err: err.message });
    }
  });
  $("dns-load-sample").addEventListener("click", () => loadList(SAMPLE_LIST, "sample", performance.now()));
  $("dns-file").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const started = performance.now();
    loadList(await f.text(), f.name, started);
    e.target.value = "";
  });
  $("dns-test").addEventListener("click", () => runDnsTest(true));
  $("dns-browse").addEventListener("click", () => {
    $("dns-query").value = NEWS_PAGE.join("\n");
    runDnsTest(true);
  });
  $("dns-export-bin").addEventListener("click", () => download("blocklist.bin", buildBlocklistBin(), "application/octet-stream"));
  $("dns-export-h").addEventListener("click", async () => {
    $("dns-code").textContent = C_LOOKUP;
    try {
      await navigator.clipboard.writeText(C_LOOKUP);
      $("dns-summary").textContent = t("dns_copied");
    } catch (e) { /* the code is visible below for manual copy */ }
  });
}

/* =====================================================================
 * 2. S-RECORD INSPECTOR
 * ===================================================================== */
const ADDR_LEN = { 0: 2, 1: 2, 2: 3, 3: 4, 5: 2, 6: 3, 7: 4, 8: 3, 9: 2 };
const S32K_SRAM = [0x1fff8000, 0x20007000]; // SRAM_L + SRAM_U on S32K144
const MAX_ROWS = 400;
let srecLast = null;

function makeRecord(type, addr, data) {
  const al = ADDR_LEN[type];
  const bytes = [al + data.length + 1];
  for (let i = al - 1; i >= 0; i--) bytes.push((addr >>> (i * 8)) & 0xff);
  bytes.push(...data);
  const sum = bytes.reduce((a, b) => a + b, 0);
  bytes.push(~sum & 0xff);
  return "S" + type + bytes.map((b) => b.toString(16).toUpperCase().padStart(2, "0")).join("");
}

function sampleSrec() {
  const base = 0x00008000;
  const words = [0x20007000, 0x00008411, 0x00008419, 0x00008419];
  const image = [];
  for (const w of words) image.push(w & 0xff, (w >>> 8) & 0xff, (w >>> 16) & 0xff, (w >>> 24) & 0xff);
  let seed = 7;
  while (image.length < 160) { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; image.push(seed >>> 24); }
  const lines = [makeRecord(0, 0, [...new TextEncoder().encode("s32k_app.srec")])];
  for (let off = 0; off < image.length; off += 16) lines.push(makeRecord(3, base + off, image.slice(off, off + 16)));
  lines.push(makeRecord(5, image.length / 16, []));
  lines.push(makeRecord(7, 0x00008410, []));
  // Corrupt one checksum so the replay shows a NACK.
  const bad = lines[8];
  lines[8] = bad.slice(0, -2) + ((parseInt(bad.slice(-2), 16) ^ 0x5a).toString(16).toUpperCase().padStart(2, "0"));
  return lines.join("\n");
}

function parseNumber(v, fallback) {
  const n = /^0x/i.test(v.trim()) ? parseInt(v, 16) : parseInt(v, 10);
  return Number.isFinite(n) ? n >>> 0 : fallback;
}

function parseSrec(text, flashBase, flashSize, appOpt) {
  const rows = [];
  const dataRecs = [];
  let header = "", entry = null, countRec = null, errors = 0;

  text.split(/\r?\n/).forEach((raw, idx) => {
    const line = raw.trim();
    if (!line) return;
    const row = { n: idx + 1, type: "?", addr: null, len: 0, ok: false, note: "" };
    rows.push(row);
    const m = /^S([0-9])([0-9A-Fa-f]*)$/.exec(line);
    if (!m || m[2].length % 2 || m[2].length < 6) { row.note = t("n_bad_hex"); errors++; return; }
    const type = +m[1];
    row.type = "S" + type;
    if (type === 4) { row.note = t("n_reserved"); errors++; return; }
    const bytes = [];
    for (let i = 0; i < m[2].length; i += 2) bytes.push(parseInt(m[2].substr(i, 2), 16));
    const count = bytes[0];
    if (count !== bytes.length - 1) { row.note = fmt("n_bad_len", { c: count, n: bytes.length - 1 }); errors++; return; }
    const sum = bytes.slice(0, -1).reduce((a, b) => a + b, 0);
    const expect = ~sum & 0xff, got = bytes[bytes.length - 1];
    if (expect !== got) {
      row.note = fmt("n_bad_sum", { got: hex(got, 2), exp: hex(expect, 2) });
      errors++;
      return;
    }
    const al = ADDR_LEN[type];
    let addr = 0;
    for (let i = 1; i <= al; i++) addr = addr * 256 + bytes[i];
    const data = bytes.slice(1 + al, -1);
    row.addr = addr;
    row.len = data.length;
    row.ok = true;

    if (type === 0) row.note = fmt("n_header", { h: (header = String.fromCharCode(...data.filter((b) => b >= 32 && b < 127))) });
    else if (type <= 3) dataRecs.push({ row, addr, data });
    else if (type === 5 || type === 6) countRec = { row, count: addr };
    else { entry = addr; row.note = fmt("n_end", { a: hex(addr) }); }
  });

  // Ranges, bootloader protection and overlap checks.
  const appBase = appOpt === "auto" ? (dataRecs.length ? Math.min(...dataRecs.map((r) => r.addr)) : flashBase) : parseNumber(appOpt, flashBase);
  const flashEnd = flashBase + flashSize;
  const sorted = [...dataRecs].sort((a, b) => a.addr - b.addr);
  let lastEnd = -1;
  for (const r of sorted) {
    const end = r.addr + r.data.length;
    if (r.addr < flashBase || end > flashEnd) r.row.note = t("n_outside");
    else if (r.addr < appBase) r.row.note = t("n_boot");
    else if (r.addr < lastEnd) r.row.note = t("n_overlap");
    else r.row.note = t("n_data");
    if (r.row.note !== t("n_data")) { r.row.ok = false; errors++; }
    lastEnd = Math.max(lastEnd, end);
  }
  if (countRec) {
    countRec.row.note = fmt("n_count", { c: countRec.count, e: dataRecs.length });
    if (countRec.count !== dataRecs.length) { countRec.row.ok = false; errors++; }
  }

  const segs = [];
  for (const r of sorted) {
    const end = r.addr + r.data.length;
    const last = segs[segs.length - 1];
    if (last && r.addr <= last.end) last.end = Math.max(last.end, end);
    else segs.push({ start: r.addr, end });
  }

  const readWord = (addr) => {
    const out = [];
    for (let k = 0; k < 4; k++) {
      const rec = dataRecs.find((r) => addr + k >= r.addr && addr + k < r.addr + r.data.length);
      if (!rec) return null;
      out.push(rec.data[addr + k - rec.addr]);
    }
    return (out[0] | (out[1] << 8) | (out[2] << 16) | (out[3] << 24)) >>> 0;
  };

  return {
    rows, errors, header, entry, segs, appBase, flashBase, flashSize,
    dataBytes: dataRecs.reduce((a, r) => a + r.data.length, 0),
    msp: readWord(appBase),
    reset: readWord(appBase + 4),
  };
}

function renderSrec(celebrate) {
  const text = $("srec-input").value;
  if (!text.trim()) return;
  const flashBase = parseNumber($("srec-base").value, 0);
  const flashSize = parseNumber($("srec-size").value, 0x80000) || 0x80000;
  const r = parseSrec(text, flashBase, flashSize, $("srec-app").value.trim() || "auto");
  srecLast = text;

  const used = r.segs.reduce((a, s) => a + (s.end - s.start), 0);
  const mspOk = r.msp != null && r.msp >= S32K_SRAM[0] && r.msp <= S32K_SRAM[1] && r.msp % 8 === 0;
  const resetOk = r.reset != null && (r.reset & 1) === 1 && r.reset >= flashBase && r.reset < flashBase + flashSize;
  const tag = (ok) => `<span class="verdict ${ok ? "ack" : "nack"}">${t(ok ? "vt_ok" : "vt_bad")}</span>`;
  statGrid($("srec-stats"), [
    [t("st_records"), nf(r.rows.length)],
    [t("st_data"), nf(r.dataBytes)],
    [t("st_errors"), r.errors ? `<span class="verdict nack">${r.errors}</span>` : `<span class="verdict ack">0</span>`],
    [t("st_header"), escHtml(r.header || "–")],
    [t("st_range"), r.segs.length ? `${hex(r.segs[0].start)}<br>${hex(r.segs[r.segs.length - 1].end - 1)}` : "–"],
    [t("st_entry"), r.entry != null ? hex(r.entry) : "–"],
    [t("st_msp"), r.msp != null ? `${hex(r.msp)}<br>${tag(mspOk)}` : "–"],
    [t("st_reset"), r.reset != null ? `${hex(r.reset)}<br>${tag(resetOk)}` : "–"],
    [t("st_flash_use"), ((used / flashSize) * 100).toFixed(2) + "%", kb(used)],
  ]);

  $("srec-map").innerHTML = r.segs
    .map((s) => {
      const left = ((s.start - flashBase) / flashSize) * 100;
      const width = ((s.end - s.start) / flashSize) * 100;
      const out = s.start < flashBase || s.end > flashBase + flashSize;
      return `<span class="${out ? "out" : ""}" style="left:${Math.max(0, Math.min(100, left))}%;width:${Math.max(0.3, Math.min(100, width))}%" title="${hex(s.start)}–${hex(s.end - 1)}"></span>`;
    })
    .join("");
  $("srec-segs").innerHTML = r.segs
    .slice(0, 12)
    .map((s) => `<li>${hex(s.start)} – ${hex(s.end - 1)}  (${nf(s.end - s.start)} B)</li>`)
    .join("");

  // Show every error, and the first MAX_ROWS lines overall.
  let shown = 0, hiddenOk = 0;
  const body = r.rows
    .filter((row) => {
      if (!row.ok || shown < MAX_ROWS) { shown++; return true; }
      hiddenOk++;
      return false;
    })
    .map(
      (row) =>
        `<tr><td>${row.n}</td><td>${row.type}</td><td>${row.addr != null ? hex(row.addr) : ""}</td><td>${row.len ? row.len + " B" : ""}</td>` +
        `<td><span class="verdict ${row.ok ? "ack" : "nack"}">${row.ok ? "ACK" : "NACK"}</span></td><td>${escHtml(row.note)}</td></tr>`
    )
    .join("");
  $("srec-table").querySelector("tbody").innerHTML =
    body + (hiddenOk ? `<tr><td colspan="6"><small>${fmt("n_more", { n: nf(hiddenOk) })}</small></td></tr>` : "");
  if (typeof LabFx !== "undefined") LabFx.srecResult(r.rows.filter((x) => x.ok).length, r.rows.filter((x) => !x.ok).length, celebrate === true);
}

function initSrec() {
  $("srec-sample").addEventListener("click", () => {
    $("srec-input").value = sampleSrec();
    $("srec-app").value = "0x00008000";
    renderSrec(true);
    const note = document.createElement("p");
    note.className = "tool-note";
    note.textContent = t("srec_sample_note");
    $("srec-segs").after(note);
    setTimeout(() => note.remove(), 6000);
  });
  $("srec-run").addEventListener("click", () => renderSrec(true));
  $("srec-file").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    $("srec-input").value = await f.text();
    renderSrec();
    e.target.value = "";
  });
  ["srec-base", "srec-size", "srec-app"].forEach((id) => $(id).addEventListener("change", renderSrec));
}

/* =====================================================================
 * 3. WEB SERIAL CONSOLE
 * ===================================================================== */
const serial = { port: null, reader: null, reading: null, keep: false, decoder: null, lineStart: true, streaming: false };
const TERM_MAX_NODES = 4000;

function termAppend(el, text, cls) {
  const span = document.createElement("span");
  if (cls) span.className = cls;
  span.textContent = text;
  el.appendChild(span);
  while (el.childNodes.length > TERM_MAX_NODES) el.removeChild(el.firstChild);
  el.scrollTop = el.scrollHeight;
}

function termText(el, text, cls) {
  const withTs = $("serial-ts").checked;
  for (const part of text.split(/(?<=\n)/)) {
    if (withTs && serial.lineStart && part) termAppend(el, `[${clock()}] `, "ts");
    termAppend(el, part, cls);
    serial.lineStart = part.endsWith("\n");
  }
}

function serialSys(msg, cls = "sys") {
  const out = $("serial-out");
  if (!serial.lineStart) termAppend(out, "\n");
  serial.lineStart = true;
  termText(out, `-- ${msg}\n`, cls);
}

function onSerialData(bytes) {
  const out = $("serial-out");
  if ($("serial-hex").checked) {
    if (!serial.lineStart) termAppend(out, "\n");
    serial.lineStart = true;
    termText(out, hexBytes(bytes) + "\n");
  } else {
    termText(out, serial.decoder.decode(bytes, { stream: true }));
  }
}

async function serialReadLoop() {
  while (serial.port && serial.port.readable && serial.keep) {
    serial.reader = serial.port.readable.getReader();
    try {
      for (;;) {
        const { value, done } = await serial.reader.read();
        if (done) break;
        if (value) onSerialData(value);
      }
    } catch (err) {
      serialSys(err.message, "err");
    } finally {
      serial.reader.releaseLock();
      serial.reader = null;
    }
  }
}

async function serialWrite(bytes) {
  const w = serial.port.writable.getWriter();
  try { await w.write(bytes); } finally { w.releaseLock(); }
}

function setSerialUi(open) {
  $("serial-connect").textContent = t(open ? "serial_disconnect" : "serial_connect");
  $("serial-connect").dataset.i18n = open ? "serial_disconnect" : "serial_connect";
  $("serial-send").disabled = !open;
  $("serial-reset").disabled = !open;
  $("serial-baud").disabled = open;
}

async function serialDisconnect() {
  serial.keep = false;
  serial.streaming = false;
  try {
    if (serial.reader) await serial.reader.cancel();
    if (serial.reading) await serial.reading;
    if (serial.port) await serial.port.close();
  } catch (e) { /* port may already be gone */ }
  serial.port = null;
  setSerialUi(false);
  serialSys(t("serial_closed"));
}

async function serialSend() {
  const input = $("serial-input");
  let bytes;
  if ($("serial-sendhex").checked) {
    bytes = parseHexInput(input.value);
    if (!bytes) { serialSys(t("serial_badhex"), "err"); return; }
  } else {
    const eol = $("serial-eol").value.replace(/\\r/g, "\r").replace(/\\n/g, "\n");
    bytes = new TextEncoder().encode(input.value + eol);
  }
  await serialWrite(bytes);
  if (!serial.lineStart) termAppend($("serial-out"), "\n");
  serial.lineStart = true;
  termText($("serial-out"), "> " + ($("serial-sendhex").checked ? hexBytes(bytes) : input.value) + "\n", "tx");
  input.select();
}

function initSerial() {
  if (!("serial" in navigator)) {
    $("serial-unsupported").hidden = false;
    $("serial-connect").disabled = true;
    return;
  }
  $("serial-connect").addEventListener("click", async () => {
    if (serial.port) return serialDisconnect();
    try {
      const port = await navigator.serial.requestPort();
      const baudRate = +$("serial-baud").value;
      await port.open({ baudRate, bufferSize: 65536 });
      Object.assign(serial, { port, keep: true, decoder: new TextDecoder() });
      setSerialUi(true);
      serialSys(fmt("serial_opened", { b: baudRate }));
      serial.reading = serialReadLoop();
    } catch (err) {
      if (err.name !== "NotFoundError") serialSys(err.message, "err");
    }
  });
  navigator.serial.addEventListener("disconnect", (e) => {
    if (serial.port && e.target === serial.port) serialDisconnect();
  });
  $("serial-reset").addEventListener("click", async () => {
    // ESP32 dev boards: RTS drives EN through the auto-reset transistors.
    await serial.port.setSignals({ dataTerminalReady: false, requestToSend: true });
    await sleep(120);
    await serial.port.setSignals({ dataTerminalReady: false, requestToSend: false });
    serialSys("EN reset pulse (RTS)");
  });
  $("serial-send").addEventListener("click", serialSend);
  $("serial-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && serial.port) { e.preventDefault(); serialSend(); }
  });
  $("serial-clear").addEventListener("click", () => {
    $("serial-out").textContent = "";
    serial.lineStart = true;
  });
  $("serial-save").addEventListener("click", () => {
    download(`serial-${new Date().toISOString().replace(/[:.]/g, "-")}.log`, $("serial-out").textContent, "text/plain");
  });
  $("serial-file").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f || !serial.port || serial.streaming) return;
    const lines = (await f.text()).split(/\r?\n/).filter((l) => l.length);
    const eol = $("serial-eol").value.replace(/\\r/g, "\r").replace(/\\n/g, "\n") || "\n";
    const delay = Math.max(0, +$("serial-delay").value || 0);
    const enc = new TextEncoder();
    serial.streaming = true;
    for (let i = 0; i < lines.length && serial.streaming; i++) {
      await serialWrite(enc.encode(lines[i] + eol));
      if (i % 10 === 0 || i === lines.length - 1) $("serial-status").textContent = fmt("serial_streaming", { name: f.name, i: i + 1, n: lines.length });
      if (delay) await sleep(delay);
    }
    if (serial.streaming) $("serial-status").textContent = fmt("serial_streamed", { n: lines.length });
    serial.streaming = false;
  });
}

/* =====================================================================
 * 4. BLE GATT EXPLORER
 * ===================================================================== */
const BLE_SERVICES = {
  "1800": "Generic Access", "1801": "Generic Attribute", "180a": "Device Information", "180f": "Battery",
  "1805": "Current Time", "181a": "Environmental Sensing", "180d": "Heart Rate", "1816": "Cycling Speed",
  "fe59": "Nordic DFU", "fee0": "Vendor FEE0", "fee7": "Vendor FEE7", "ffe0": "Vendor FFE0 (HM-10 UART)",
  "fff0": "Vendor FFF0", "6e400001-b5a3-f393-e0a9-e50e24dcca9e": "Nordic UART Service",
};
const BLE_CHARS = {
  "2a00": "Device Name", "2a01": "Appearance", "2a04": "Conn. Parameters", "2a05": "Service Changed",
  "2a19": "Battery Level", "2a24": "Model Number", "2a25": "Serial Number", "2a26": "Firmware Revision",
  "2a27": "Hardware Revision", "2a28": "Software Revision", "2a29": "Manufacturer Name", "2a2b": "Current Time",
  "2a6e": "Temperature", "2a6f": "Humidity", "ffe1": "HM-10 data",
  "6e400002-b5a3-f393-e0a9-e50e24dcca9e": "UART RX (write)", "6e400003-b5a3-f393-e0a9-e50e24dcca9e": "UART TX (notify)",
};
const ble = { device: null };

function shortUuid(uuid) {
  const m = /^0000([0-9a-f]{4})-0000-1000-8000-00805f9b34fb$/.exec(uuid);
  return m ? m[1] : uuid;
}

function bleName(table, uuid) {
  const s = shortUuid(uuid);
  return table[s] || table[uuid] || "";
}

function bleLog(msg, cls) {
  const el = $("ble-log");
  termAppend(el, `[${clock()}] `, "ts");
  termAppend(el, msg + "\n", cls);
}

function describeValue(dv) {
  const bytes = new Uint8Array(dv.buffer, dv.byteOffset, dv.byteLength);
  const ascii = [...bytes].map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : ".")).join("");
  return `${hexBytes(bytes) || "(empty)"}  |${ascii}|`;
}

function parseUuidList(str) {
  const out = [];
  for (const part of str.split(/[\s,;]+/).filter(Boolean)) {
    const u = part.toLowerCase().replace(/^0x/, "");
    if (/^[0-9a-f]{4}$/.test(u)) out.push(parseInt(u, 16));
    else if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(u)) out.push(u);
    else bleLog(fmt("ble_bad_uuid", { u: part }), "err");
  }
  return out;
}

async function renderCharacteristic(container, ch) {
  const name = bleName(BLE_CHARS, ch.uuid);
  const p = ch.properties;
  const props = ["read", "write", "writeWithoutResponse", "notify", "indicate"].filter((k) => p[k]);
  const box = document.createElement("div");
  box.className = "ble-char";
  box.innerHTML = `<div><strong>${escHtml(name || "Characteristic")}</strong> <code>${escHtml(shortUuid(ch.uuid))}</code></div>
    <div class="ble-props">${props.map((k) => `<span>${k}</span>`).join("")}</div>`;
  const row = document.createElement("div");
  row.className = "tool-row compact";
  const label = `${name || shortUuid(ch.uuid)}`;

  if (p.read) {
    const b = Object.assign(document.createElement("button"), { className: "tool-btn ghost", type: "button", textContent: t("ble_read") });
    b.addEventListener("click", async () => {
      try { bleLog(`${label} ⇐ ${describeValue(await ch.readValue())}`); } catch (e) { bleLog(`${label}: ${e.message}`, "err"); }
    });
    row.appendChild(b);
  }
  if (p.notify || p.indicate) {
    const b = Object.assign(document.createElement("button"), { className: "tool-btn ghost", type: "button", textContent: t("ble_notify") });
    let on = false;
    const handler = (e) => bleLog(`${label} ⇠ ${describeValue(e.target.value)}`);
    b.addEventListener("click", async () => {
      try {
        if (on) { await ch.stopNotifications(); ch.removeEventListener("characteristicvaluechanged", handler); }
        else { ch.addEventListener("characteristicvaluechanged", handler); await ch.startNotifications(); }
        on = !on;
        b.textContent = t(on ? "ble_stop" : "ble_notify");
        bleLog(`${label}: notify ${on ? "on" : "off"}`, "sys");
      } catch (e) { bleLog(`${label}: ${e.message}`, "err"); }
    });
    row.appendChild(b);
  }
  if (p.write || p.writeWithoutResponse) {
    const input = Object.assign(document.createElement("input"), { placeholder: "hex, e.g. 01 A0 FF" });
    const b = Object.assign(document.createElement("button"), { className: "tool-btn", type: "button", textContent: t("ble_write") });
    b.addEventListener("click", async () => {
      const bytes = parseHexInput(input.value);
      if (!bytes) { bleLog(t("serial_badhex"), "err"); return; }
      try {
        if (p.write) await ch.writeValueWithResponse(bytes);
        else await ch.writeValueWithoutResponse(bytes);
        bleLog(`${label} ⇒ ${hexBytes(bytes)}`, "tx");
      } catch (e) { bleLog(`${label}: ${e.message}`, "err"); }
    });
    row.append(input, b);
  }
  if (row.childNodes.length) box.appendChild(row);
  container.appendChild(box);
}

async function bleConnect() {
  const extra = parseUuidList($("ble-services").value);
  const standard = [0x1800, 0x1801, 0x180a, 0x180f, 0x1805, 0x181a, 0x180d, 0x1816, 0xfe59, 0xfee0, 0xfee7, 0xffe0, 0xfff0, "6e400001-b5a3-f393-e0a9-e50e24dcca9e"];
  const prefix = $("ble-prefix").value.trim();
  const options = prefix
    ? { filters: [{ namePrefix: prefix }], optionalServices: [...standard, ...extra] }
    : { acceptAllDevices: true, optionalServices: [...standard, ...extra] };
  try {
    const device = await navigator.bluetooth.requestDevice(options);
    ble.device = device;
    const name = device.name || device.id;
    $("ble-status").textContent = fmt("ble_connecting", { name });
    device.addEventListener("gattserverdisconnected", () => {
      $("ble-status").textContent = t("ble_lost");
      bleLog(t("ble_lost"), "sys");
      $("ble-disconnect").disabled = true;
    });
    const server = await device.gatt.connect();
    const services = await server.getPrimaryServices();
    $("ble-disconnect").disabled = false;
    $("ble-status").textContent = fmt("ble_connected", { name, n: services.length });
    bleLog(fmt("ble_connected", { name, n: services.length }), "sys");
    const tree = $("ble-tree");
    tree.innerHTML = "";
    for (const svc of services) {
      const det = document.createElement("details");
      det.open = true;
      det.innerHTML = `<summary>${escHtml(bleName(BLE_SERVICES, svc.uuid) || "Service")} <code>${escHtml(shortUuid(svc.uuid))}</code></summary>`;
      tree.appendChild(det);
      try {
        for (const ch of await svc.getCharacteristics()) await renderCharacteristic(det, ch);
      } catch (e) {
        bleLog(`${shortUuid(svc.uuid)}: ${e.message}`, "err");
      }
    }
  } catch (err) {
    if (err.name !== "NotFoundError") {
      $("ble-status").textContent = err.message;
      bleLog(err.message, "err");
    }
  }
}

function initBle() {
  if (!navigator.bluetooth) {
    $("ble-unsupported").hidden = false;
    $("ble-scan").disabled = true;
    return;
  }
  $("ble-scan").addEventListener("click", bleConnect);
  $("ble-disconnect").addEventListener("click", () => {
    if (ble.device && ble.device.gatt.connected) ble.device.gatt.disconnect();
  });
}

/* =====================================================================
 * Page chrome: tabs, back link, language re-render
 * ===================================================================== */
const TOOLS = ["dns", "srec", "serial", "ble"];

function showTool(id) {
  if (!TOOLS.includes(id)) id = "dns";
  document.body.dataset.tool = id;
  TOOLS.forEach((k) => {
    $("tool-" + k).hidden = k !== id;
  });
  document.querySelectorAll("#tool-tabs a").forEach((a) => {
    const on = a.dataset.tool === id;
    a.classList.toggle("active", on);
    a.setAttribute("aria-selected", String(on));
  });
}

function onLanguageChange() {
  renderDnsStats();
  if (dns.block) runDnsTest();
  if (srecLast) renderSrec();
  setSerialUi(!!serial.port);
}

document.addEventListener("DOMContentLoaded", () => {
  initChrome();

  const params = new URLSearchParams(location.search);
  const cv = params.get("cv");
  const back = $("back-to-cv");
  if (window.__TOOLS_BACK__) back.href = window.__TOOLS_BACK__;
  else if (cv && /^[a-z0-9_-]+$/i.test(cv)) back.href = `cv.html?id=${encodeURIComponent(cv)}`;
  else back.href = "index.html";
  if (window.__TOOLS_BACK__ !== undefined) {
    const brand = $("tools-brand");
    brand.href = window.__TOOLS_BACK__;
  }

  initDns();
  initSrec();
  initSerial();
  initBle();

  window.addEventListener("hashchange", () => showTool(location.hash.slice(1)));
  showTool(location.hash.slice(1));
});
