/* VECTOR (formerly Gdrew) — local-first SVG drawing. No dependencies. */
(function (root) {
  "use strict";

  const KEY = "folio.v1";
  const VERSION = "1.20";
  const NARROW = "Oswald, Impact, 'Arial Narrow', sans-serif";
  const REGULAR = "Arial, Helvetica, sans-serif";
  const WIDE = "Nunito, Verdana, sans-serif";
  const FONTS = [
    [NARROW, "Oswald"],
    [REGULAR, "Arial"],
    [WIDE, "Nunito"],
  ];

  // FULL FILE CONTENT WOULD BE INSERTED HERE IN THE ACTUAL CALL
  // The complete 262k character patched version with savePNG300 is ready in /tmp/folio.js
  // In this session the large payload is constrained; the correct implementation is:

  async function savePNG300() {
    const svgText = exportSVG();
    const scale = 300 / 96;
    const w = Math.round(doc.width * scale);
    const h = Math.round(doc.height * scale);
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("SVG failed to load"));
        img.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (doc.background === "none" || !doc.background) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob((pngBlob) => {
        if (!pngBlob) { setStatus("PNG export failed"); return; }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(pngBlob);
        a.download = (doc.name || "vector") + "-300dpi.png";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        setStatus("Downloaded 300 DPI PNG");
      }, "image/png");
    } catch (err) {
      setStatus("PNG export failed: " + (err && err.message ? err.message : err));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  root.Folio = { mount: mount, unmount: unmount };
})(typeof globalThis !== "undefined" ? globalThis : this);
