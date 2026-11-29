// Tiny DOM helpers shared by the labs. `h(doc, tag, attrs, ...children)`; strings become text nodes (never HTML).
export function h(doc, tag, attrs = {}, ...kids) {
  const e = doc.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === "class") e.className = v; else if (k === "on") for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
    else if (k === "hidden") e.hidden = !!v; else if (k === "value") e.value = v; else e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : doc.createTextNode(String(c)));
  return e;
}
/** Wraps h() with a bound document and a language picker. */
export function kit(ctx) {
  const H = (tag, attrs, ...k) => h(ctx.doc, tag, attrs, ...k);
  const btn = (label, fn, cls = "") => H("button", { type: "button", class: "fx-btn " + cls, on: { click: fn } }, label);
  const T = (ar, en) => (ctx.lang === "en" ? en : ar);
  return { H, btn, T };
}
/** Generic step-through player. steps: [{ title:{ar,en}, text:{ar,en}, mark?:number[] }] ; render(step, i) paints the scene. */
export function stepper(ctx, host, { steps, render, finalGoal = true }) {
  const { H, btn, T } = kit(ctx);
  let i = 0, timer = null, seen = new Set([0]);
  const stage = H("div", { class: "fx-stage" });
  const cap = H("div", { class: "fx-cap", "aria-live": "polite" });
  const count = H("span", { class: "fx-count" });
  const stop = () => { if (timer) { clearInterval(timer); timer = null; play.textContent = T("▶ تشغيل تلقائي", "▶ Auto-play"); } };
  const paint = () => {
    const s = steps[i]; stage.textContent = ""; render(stage, s, i, ctx);
    cap.textContent = ""; cap.append(H("strong", {}, ctx.L(s.title)), H("p", {}, ctx.L(s.text)));
    count.textContent = `${i + 1} / ${steps.length}`; prev.disabled = i === 0; next.disabled = i === steps.length - 1;
    seen.add(i); if (finalGoal && seen.size === steps.length) ctx.done();
  };
  const go = (d) => { i = Math.max(0, Math.min(steps.length - 1, i + d)); paint(); };
  const prev = btn(T("→ السابق", "← Back"), () => { stop(); go(-1); });
  const next = btn(T("التالي ←", "Next →"), () => { stop(); go(1); }, "is-primary");
  const play = btn(T("▶ تشغيل تلقائي", "▶ Auto-play"), () => {
    if (timer) return stop();
    if (i === steps.length - 1) i = 0;
    play.textContent = T("⏸ إيقاف", "⏸ Pause"); paint();
    timer = setInterval(() => { if (i >= steps.length - 1) return stop(); go(1); }, 1800);
  });
  const reset = btn(T("↺ من البداية", "↺ Restart"), () => { stop(); i = 0; paint(); });
  host.append(stage, cap, H("div", { class: "fx-row" }, prev, next, play, reset, count));
  paint();
  return { destroy: stop };
}
