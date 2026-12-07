/* ===== Contact gate: phone, email and the CV PDF appear after a company-email check =====
 * Checks, all in the browser:
 *   1. the address is well formed;
 *   2. the domain is not a personal mailbox (Gmail, Outlook…) or a disposable inbox;
 *   3. the domain has MX records, looked up over DNS-over-HTTPS (Cloudflare, then Google).
 * Only the domain is sent to the DNS resolver. The address itself is never stored or sent.
 * Phone and email are kept out of plain text in cv.json ("sealed" by build-cvs.mjs); this keeps
 * them from scrapers, it is not encryption.
 */
(function () {
  const SEAL_KEY = "dangduy.xyz/contact";
  const STORE = "cv-contact-ok";

  const FREE = new Set(
    ("gmail.com googlemail.com yahoo.com yahoo.com.vn ymail.com rocketmail.com outlook.com outlook.com.vn hotmail.com " +
      "hotmail.com.vn live.com msn.com icloud.com me.com mac.com aol.com proton.me protonmail.com pm.me gmx.com gmx.net " +
      "mail.com zoho.com zohomail.com yandex.com yandex.ru mail.ru qq.com 163.com 126.com sina.com tutanota.com tuta.io " +
      "hey.com fastmail.com inbox.com naver.com daum.net hanmail.net").split(" ")
  );
  const DISPOSABLE = new Set(
    ("mailinator.com 10minutemail.com guerrillamail.com guerrillamail.net sharklasers.com yopmail.com temp-mail.org " +
      "tempmail.com tempmail.net tempmailo.com trashmail.com getnada.com dispostable.com maildrop.cc mohmal.com " +
      "emailondeck.com throwawaymail.com fakeinbox.com mintemail.com mailnesia.com tempr.email discard.email " +
      "spamgourmet.com 33mail.com moakt.com tmail.ws emailfake.com burnermail.io mail.tm mail.gw dropmail.me " +
      "minuteinbox.com emailnax.com tempinbox.com").split(" ")
  );

  const vi = () => typeof currentLang !== "undefined" && currentLang === "vi";
  const tx = (en, viText) => (vi() ? viText : en);
  const escape = (s) =>
    String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  function unseal(sealed) {
    if (!sealed) return {};
    try {
      const raw = Uint8Array.from(atob(sealed), (c) => c.charCodeAt(0));
      const key = new TextEncoder().encode(SEAL_KEY);
      return JSON.parse(new TextDecoder().decode(raw.map((b, i) => b ^ key[i % key.length])));
    } catch (e) {
      return {};
    }
  }

  const verified = () => {
    try { return sessionStorage.getItem(STORE) === "1"; } catch (e) { return false; }
  };

  async function lookupMx(domain) {
    const resolvers = [
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`,
      `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`,
    ];
    for (const url of resolvers) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 5000);
        const res = await fetch(url, { headers: { accept: "application/dns-json" }, signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) continue;
        const data = await res.json();
        const mx = (data.Answer || []).filter((a) => a.type === 15).map((a) => String(a.data).split(" ").pop().replace(/\.$/, ""));
        return { ok: true, hosts: mx.filter((h) => h && h !== ".") };
      } catch (e) {
        /* try the next resolver */
      }
    }
    return { ok: false, hosts: [] };
  }

  function revealedHtml(c, pdfHref) {
    const s = unseal(c.sealed);
    return `
      <ul class="personal-info-list contact-revealed">
        ${s.phone ? `<li><strong>${t("phone")}</strong> <a href="tel:${escape(s.phone)}">${escape(s.phone)}</a></li>` : ""}
        ${s.email ? `<li><strong>${t("email")}</strong> <a href="mailto:${escape(s.email)}">${escape(s.email)}</a></li>` : ""}
      </ul>
      ${pdfHref ? `<a class="btn-primary-custom gate-pdf" href="${escape(pdfHref)}" download>${t("btn_download_cv")}</a>` : ""}`;
  }

  function gateHtml(c) {
    const linkedin = c.linkedin
      ? `<a href="${escape(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`
      : "";
    return `
      <form class="contact-gate" novalidate>
        <p class="gate-title">${tx("Phone, email and CV (PDF)", "SĐT, email và CV (PDF)")}</p>
        <p class="gate-lead">${tx(
          "Enter your company email to show my direct contact details.",
          "Nhập email công ty của anh/chị để hiện thông tin liên hệ trực tiếp."
        )}</p>
        <div class="gate-row">
          <input type="email" name="email" autocomplete="email" inputmode="email" required
            placeholder="${tx("name@company.com", "ten@congty.com")}" aria-label="${tx("Company email", "Email công ty")}" />
          <button type="submit" class="btn-primary-custom">${tx("Verify", "Xác minh")}</button>
        </div>
        <ol class="gate-steps" aria-live="polite" hidden>
          <li data-step="format">${tx("Email format", "Định dạng email")}</li>
          <li data-step="domain">${tx("Company domain (not a personal or temporary mailbox)", "Tên miền doanh nghiệp (không phải hộp thư cá nhân hay tạm thời)")}</li>
          <li data-step="mx">${tx("Domain has a mail server (MX record)", "Tên miền có máy chủ nhận thư (bản ghi MX)")}</li>
        </ol>
        <p class="gate-msg" role="alert"></p>
        ${linkedin ? `<p class="gate-note">${tx("If that doesn't work, please contact me on", "Nếu không được, vui lòng liên hệ tôi qua")} ${linkedin}.</p>` : ""}
      </form>`;
  }

  function html(c, pdfHref) {
    return `<div class="contact-private" id="contact-private">${verified() ? revealedHtml(c, pdfHref) : gateHtml(c)}</div>`;
  }

  const pause = (ms) => new Promise((r) => setTimeout(r, ms));

  function setStep(form, name, state) {
    const li = form.querySelector(`[data-step="${name}"]`);
    if (li) li.dataset.state = state; // run | ok | fail
  }

  async function check(form, c, pdfHref, onReveal) {
    const input = form.querySelector("input");
    const msg = form.querySelector(".gate-msg");
    const button = form.querySelector("button");
    const steps = form.querySelector(".gate-steps");
    const email = input.value.trim().toLowerCase();
    msg.textContent = "";
    steps.hidden = false;
    steps.querySelectorAll("li").forEach((li) => delete li.dataset.state);
    button.disabled = true;
    const fail = (step, text) => {
      setStep(form, step, "fail");
      msg.textContent = text;
      button.disabled = false;
      input.focus();
    };

    setStep(form, "format", "run");
    await pause(350);
    const m = /^[a-z0-9._%+'-]+@([a-z0-9-]+(\.[a-z0-9-]+)+)$/.exec(email);
    if (!m || /\.\.|^\.|\.@/.test(email)) return fail("format", tx("This does not look like an email address.", "Email chưa đúng định dạng."));
    setStep(form, "format", "ok");

    const domain = m[1];
    setStep(form, "domain", "run");
    await pause(450);
    if (DISPOSABLE.has(domain)) return fail("domain", tx("Temporary inboxes are not accepted.", "Không nhận hộp thư tạm thời."));
    if (FREE.has(domain)) {
      return fail("domain", tx(
        "Please use your company email (not Gmail, Outlook, Yahoo…).",
        "Vui lòng dùng email công ty (không phải Gmail, Outlook, Yahoo…)."
      ));
    }
    setStep(form, "domain", "ok");

    setStep(form, "mx", "run");
    const mx = await lookupMx(domain);
    if (mx.ok && !mx.hosts.length) {
      return fail("mx", tx(`${domain} does not receive email (no MX record).`, `${domain} không nhận email (không có bản ghi MX).`));
    }
    // If the resolvers are unreachable we let the visitor through rather than block a recruiter.
    setStep(form, "mx", "ok");
    await pause(300);

    try { sessionStorage.setItem(STORE, "1"); } catch (e) { /* private mode */ }
    const box = document.getElementById("contact-private");
    if (box) box.innerHTML = revealedHtml(c, pdfHref);
    if (onReveal) onReveal();
  }

  function wire(c, pdfHref, onReveal) {
    const form = document.querySelector(".contact-gate");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      check(form, c, pdfHref, onReveal);
    });
  }

  window.ContactGate = { html, wire, verified };
})();
