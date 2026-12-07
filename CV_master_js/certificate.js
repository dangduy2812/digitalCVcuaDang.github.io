/* Documents come only from the selected CV's manifest, never from an arbitrary URL. */
(async () => {
  const query = new URLSearchParams(location.search);
  const vi = (query.get("lang") || localStorage.getItem("cv-lang") || "vi") === "vi";
  const localized = (value) => typeof value === "string" ? value : (value && (value[vi ? "vi" : "en"] || value.en || value.vi)) || "";
  document.documentElement.lang = vi ? "vi" : "en";
  const back = document.getElementById("document-back");
  const zoom = document.getElementById("document-zoom");
  const pagesEl = document.getElementById("document-pages");
  const title = document.getElementById("document-title");
  zoom.textContent = vi ? "Phóng to" : "Zoom in";
  zoom.addEventListener("click", () => {
    const enlarged = document.body.classList.toggle("document-enlarged");
    zoom.setAttribute("aria-pressed", String(enlarged));
    zoom.textContent = enlarged ? (vi ? "Vừa màn hình" : "Fit to screen") : (vi ? "Phóng to" : "Zoom in");
  });
  try {
    const standalone = await fetch("cv.json");
    let cv;
    if (standalone.ok) {
      cv = await standalone.json();
      back.href = "index.html#certs";
    } else {
      const registry = await loadRegistry();
      const entry = registry.find((item) => item.id === query.get("cv"));
      if (!entry) throw new Error("Unknown CV");
      const response = await fetch(cvJsonPath(entry.id, entry.repoFolder));
      if (!response.ok) throw new Error("CV unavailable");
      cv = await response.json();
      back.href = `cv.html?id=${encodeURIComponent(entry.id)}#certs`;
    }
    back.textContent = vi ? "← Quay lại CV" : "← Back to CV";
    if (cv.meta.accent) document.documentElement.style.setProperty("--momo-pink", cv.meta.accent);
    const groups = cv.sections.certificates.groups || [];
    const cert = groups.flatMap((group) => group.items.flatMap((item) => (item.score ? [item, item.score] : [item]))).find((item) => (item.id || item.file || item.image) === query.get("doc"));
    if (!cert || !cert.pages || !cert.pages.length) throw new Error("Document unavailable");
    const safePage = (src) => /^profile\/cert-previews\/[a-z0-9][a-z0-9.-]*\.jpg$/i.test(src);
    if (!cert.pages.every(safePage)) throw new Error("Invalid page path");
    if (!cert.masked && /^profile\/certs\/[a-z0-9][a-z0-9.-]*\.(pdf|jpg|png)$/i.test(cert.downloadUrl || "")) {
      const download = document.getElementById("document-download");
      download.href = cert.downloadUrl;
      download.textContent = vi ? "Tải chứng chỉ" : "Download certificate";
      download.hidden = false;
    }
    title.textContent = localized(cert.name);
    document.title = `${localized(cert.name)} | Duy Dang`;
    document.getElementById("document-description").textContent = localized(cert.desc);
    if (cert.masked) {
      // View-only: personal details are masked in the image itself; this only discourages casual saving.
      document.body.classList.add("document-protected");
      pagesEl.addEventListener("contextmenu", (e) => e.preventDefault());
      pagesEl.addEventListener("dragstart", (e) => e.preventDefault());
      const note = document.createElement("p");
      note.className = "document-protected-note";
      note.textContent = vi
        ? "Bản xem dành cho tuyển dụng: đã che thông tin cá nhân, số hiệu, con dấu và chữ ký. Bản gốc đối chiếu khi phỏng vấn."
        : "Recruitment preview: personal details, serial numbers, seals and signatures are masked. Originals can be checked at interview.";
      document.getElementById("document-description").after(note);
    }
    document.getElementById("document-kind").textContent = vi ? "Bằng cấp & Chứng chỉ" : "Education & Certificates";
    document.getElementById("document-counter").textContent = `${cert.pages.length} ${vi ? "trang" : "pages"}`;
    for (const [index, src] of cert.pages.entries()) {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.src = src;
      image.alt = `${localized(cert.name)} — ${vi ? "Trang" : "Page"} ${index + 1}`;
      image.loading = index ? "lazy" : "eager";
      if (cert.masked) image.draggable = false;
      image.addEventListener("error", () => { image.alt = vi ? "Không thể mở trang tài liệu này." : "This document page could not be loaded."; });
      const caption = document.createElement("figcaption");
      caption.textContent = `${vi ? "Trang" : "Page"} ${index + 1} / ${cert.pages.length}`;
      figure.append(image, caption);
      pagesEl.append(figure);
    }
  } catch (error) {
    title.textContent = vi ? "Không tìm thấy tài liệu" : "Document not found";
    document.getElementById("document-description").textContent = vi ? "Quay lại CV và chọn lại bằng cấp hoặc chứng chỉ." : "Return to the CV and select a document.";
    zoom.hidden = true;
  }
})();
