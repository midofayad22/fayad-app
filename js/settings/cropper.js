/* Avatar cropper: pick a picture, then drag to reposition, zoom with the slider / mouse wheel / pinch / +- keys, and apply.
   Output is a square 512px WebP blob (also strips EXIF/location). Pure canvas, no library, never uploads anything itself. */
const OUT = 512, VIEW = 288;
const ICON = { plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>', minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>' };

/** @returns {Promise<Blob|null>} the cropped WebP, or null when the person cancels */
export function openCropper(file, t) {
  return new Promise(async (resolve) => {
    let bmp; try { bmp = await createImageBitmap(file); } catch { resolve(undefined); return; }
    const prevFocus = document.activeElement;
    const w = bmp.width, h = bmp.height, base = VIEW / Math.min(w, h);   // scale at which the picture exactly covers the frame
    let zoom = 1, x = 0, y = 0;                                         // x,y = offset of the picture centre from the frame centre (px)
    const root = document.createElement("div"); root.className = "crop-ov";
    root.innerHTML = `<div class="crop-dlg" role="dialog" aria-modal="true" aria-labelledby="cropT"><h2 id="cropT"></h2><p class="crop-hint"></p>
      <div class="crop-stage" tabindex="0" aria-label=""><canvas width="${VIEW * 2}" height="${VIEW * 2}"></canvas><span class="crop-ring" aria-hidden="true"></span></div>
      <div class="crop-zoom"><button type="button" class="crop-z" data-d="-1">${ICON.minus}</button><input type="range" min="1" max="4" step="0.01" value="1"><button type="button" class="crop-z" data-d="1">${ICON.plus}</button></div>
      <div class="crop-act"><button type="button" class="crop-b crop-reset"></button><span class="crop-sp"></span><button type="button" class="crop-b crop-cancel"></button><button type="button" class="crop-b crop-ok"></button></div></div>`;
    const $ = (s) => root.querySelector(s), cv = $("canvas"), g = cv.getContext("2d"), rng = $("input"), stage = $(".crop-stage");
    $("h2").textContent = t("pf.crop.t"); $(".crop-hint").textContent = t("pf.crop.hint"); stage.setAttribute("aria-label", t("pf.crop.hint"));
    $(".crop-reset").textContent = t("pf.crop.reset"); $(".crop-cancel").textContent = t("pf.cancel"); $(".crop-ok").textContent = t("pf.crop.ok");
    $(".crop-z[data-d='-1']").setAttribute("aria-label", t("pf.crop.out")); $(".crop-z[data-d='1']").setAttribute("aria-label", t("pf.crop.in")); rng.setAttribute("aria-label", t("pf.crop.zoom"));
    const clamp = () => {                                               // the picture must always cover the whole frame
      const sw = w * base * zoom, sh = h * base * zoom, mx = Math.max(0, (sw - VIEW) / 2), my = Math.max(0, (sh - VIEW) / 2);
      x = Math.min(mx, Math.max(-mx, x)); y = Math.min(my, Math.max(-my, y));
    };
    const draw = () => {
      clamp(); const k = cv.width / VIEW, sw = w * base * zoom * k, sh = h * base * zoom * k;
      g.clearRect(0, 0, cv.width, cv.height); g.imageSmoothingQuality = "high";
      g.drawImage(bmp, cv.width / 2 + x * k - sw / 2, cv.height / 2 + y * k - sh / 2, sw, sh); rng.value = zoom;
    };
    const setZoom = (z) => { const old = zoom; zoom = Math.min(4, Math.max(1, z)); x *= zoom / old; y *= zoom / old; draw(); };
    const pts = new Map(); let pinch = 0;
    stage.addEventListener("pointerdown", (e) => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); stage.classList.add("is-drag"); pinch = 0; });
    stage.addEventListener("pointermove", (e) => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 2) {
        pts.set(e.pointerId, [e.clientX, e.clientY]); const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (pinch) setZoom(zoom * (d / pinch)); pinch = d; return;
      }
      x += e.clientX - p[0]; y += e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); draw();
    });
    const up = (e) => { pts.delete(e.pointerId); pinch = 0; if (!pts.size) stage.classList.remove("is-drag"); };
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", (e) => { e.preventDefault(); setZoom(zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); }, { passive: false });
    stage.addEventListener("keydown", (e) => {
      const s = e.shiftKey ? 24 : 8, m = { ArrowLeft: [s, 0], ArrowRight: [-s, 0], ArrowUp: [0, s], ArrowDown: [0, -s] }[e.key];
      if (m) { e.preventDefault(); x += m[0]; y += m[1]; draw(); } else if (e.key === "+" || e.key === "=") setZoom(zoom + 0.1); else if (e.key === "-") setZoom(zoom - 0.1);
    });
    rng.addEventListener("input", () => setZoom(+rng.value));
    root.querySelectorAll(".crop-z").forEach((b) => b.addEventListener("click", () => setZoom(zoom + 0.25 * +b.dataset.d)));
    $(".crop-reset").addEventListener("click", () => { zoom = 1; x = y = 0; draw(); });
    const done = (v) => { document.removeEventListener("keydown", esc, true); root.classList.remove("is-in"); setTimeout(() => { root.remove(); try { prevFocus && prevFocus.focus && prevFocus.focus(); } catch {} }, 180); bmp.close && bmp.close(); resolve(v); };
    const esc = (e) => { if (e.key === "Escape") { e.stopPropagation(); done(null); } else if (e.key === "Tab") { const f = [...root.querySelectorAll("button,input,[tabindex='0']")]; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } };
    document.addEventListener("keydown", esc, true);
    $(".crop-cancel").addEventListener("click", () => done(null));
    root.addEventListener("pointerdown", (e) => { if (e.target === root) done(null); });
    $(".crop-ok").addEventListener("click", async () => {
      const c = document.createElement("canvas"); c.width = c.height = OUT; const k = OUT / VIEW, sw = w * base * zoom * k, sh = h * base * zoom * k, cx = c.getContext("2d");
      cx.imageSmoothingQuality = "high"; cx.drawImage(bmp, OUT / 2 + x * k - sw / 2, OUT / 2 + y * k - sh / 2, sw, sh);
      const blob = await new Promise((r) => c.toBlob(r, "image/webp", 0.9)); done(blob || null);
    });
    document.body.appendChild(root); draw(); requestAnimationFrame(() => { root.classList.add("is-in"); stage.focus(); });
  });
}
