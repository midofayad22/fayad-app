// "How to play" strip shown at the top of a game: 3 numbered steps, dismissible, remembered per game, reopenable.
const esc = (s) => String(s);
export function mountHowTo({ host, before, key, steps, titles }) {
  const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
  let closed = false; try { const v = localStorage.getItem("fy-howto-" + key); closed = v === null ? matchMedia("(max-width: 640px)").matches : v === "1"; } catch { /* storage unavailable */ }
  const root = document.createElement("section"); root.className = "gd-howto"; root.setAttribute("aria-label", titles.ar);
  if (before && before.parentNode === host) host.insertBefore(root, before); else host.prepend(root);
  const save = (v) => { try { localStorage.setItem("fy-howto-" + key, v ? "1" : "0"); } catch { /* ignore */ } };
  function paint() {
    const l = lang(); root.setAttribute("aria-label", titles[l]); root.textContent = ""; root.classList.toggle("is-closed", closed);
    if (closed) {
      const b = document.createElement("button"); b.type = "button"; b.className = "gd-howto-open"; b.textContent = "? " + (l === "en" ? "How to play" : "كيف ألعب؟");
      b.addEventListener("click", () => { closed = false; save(false); paint(); }); root.appendChild(b); return;
    }
    const h = document.createElement("h2"); h.className = "gd-howto-t"; h.textContent = titles[l];
    const ol = document.createElement("ol"); ol.className = "gd-howto-steps";
    steps.forEach((s, i) => { const li = document.createElement("li"); const n = document.createElement("b"); n.textContent = String(i + 1); const p = document.createElement("span"); p.textContent = esc(s[l]); li.append(n, p); ol.appendChild(li); });
    const x = document.createElement("button"); x.type = "button"; x.className = "gd-howto-x"; x.textContent = l === "en" ? "Got it" : "فهمت";
    x.addEventListener("click", () => { closed = true; save(true); paint(); });
    const head = document.createElement("div"); head.className = "gd-howto-head"; head.append(h, x); root.append(head, ol);
  }
  paint(); document.addEventListener("fayad:langchange", paint); return { paint };
}
