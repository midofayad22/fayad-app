/* Signed-in only: hearts + XP + streak chip in the navbar, wired to the server (get_hearts / get_my_gamification / lose_heart).
   A wrong quiz answer (event fayad:wrong-answer) costs one heart and plays a "heart lost" animation. Nothing here changes
   progress, scoring or lesson data, and the chip never blocks learning: at 0 hearts lessons stay open, hearts come back 1 per 30 min. */
import { hudStats, loseHeart } from "/js/engine/cloud.js";
const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
const T = { ar: { h: "القلوب", xp: "نقاط الخبرة", st: "أيام متتالية", lvl: "المستوى", next: "قلب جديد بعد", min: "د", full: "القلوب كاملة", lost: "خسرت قلبًا", pt: "القلوب", r1: "تبدأ بـ 5 قلوب كحدّ أقصى.", r2: "كل إجابة خاطئة في الاختبارات تخسّرك قلبًا.", r3: "يرجع قلب جديد كل 30 دقيقة تلقائيًا حتى تكتمل 5.", r4: "لو وصلت لصفر لا يُغلق شيء: تكمل التعلّم عادي وتعود القلوب مع الوقت.", nx: "القلب القادم بعد", fl: "قلوبك كاملة" }, en: { h: "Hearts", xp: "XP", st: "Day streak", lvl: "Level", next: "Next heart in", min: "min", full: "Hearts are full", lost: "Heart lost", pt: "Hearts", r1: "You start with 5 hearts, the maximum.", r2: "Each wrong quiz answer costs one heart.", r3: "A new heart returns every 30 minutes, up to 5.", r4: "At zero nothing is locked: keep learning and hearts return over time.", nx: "Next heart in", fl: "Hearts are full" } };
const SVG = { heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.2 3 4.5 6.6 4.5c2 0 3.6 1 5.4 3 1.8-2 3.4-3 5.4-3 3.6 0 5.8 3.7 4.2 7.3C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>', bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="currentColor"/></svg>', flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2s5 4.5 5 9.5a5 5 0 0 1-10 0c0-2 1-3 1.5-4C9.5 9 11 9 11 6.5 11 4.5 12 2 12 2zm0 20a3.5 3.5 0 0 1-3.5-3.5c0-1.7 1.5-2.8 3.5-5 2 2.2 3.5 3.3 3.5 5A3.5 3.5 0 0 1 12 22z" fill="currentColor"/></svg>' };
if (!document.querySelector('link[href$="/css/hud.css"]')) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/css/hud.css"; document.head.appendChild(l); }
let box = null, state = { hearts: null, xp: null, streak: null, level: null, next: 0 }, busy = false;
const nf = () => new Intl.NumberFormat(lang() === "en" ? "en" : "ar-EG");
function ensure() {
  if (box && box.isConnected) return box;
  const slot = document.querySelector(".nav-actions") || document.querySelector(".fy-bar-actions"); if (!slot) return null;
  box = document.createElement("a"); box.className = "fy-hud"; box.href = "/dashboard.html"; box.hidden = true;
  box.innerHTML = '<span class="hud-i hud-h" data-k="h">' + SVG.heart + '<b></b></span><span class="hud-i hud-x" data-k="xp">' + SVG.bolt + '<b></b></span><span class="hud-i hud-s" data-k="st">' + SVG.flame + '<b></b></span>';
  slot.insertBefore(box, slot.firstChild); return box;
}
function paint() {
  const b = ensure(); if (!b || state.hearts == null) return; const t = T[lang()], n = nf();
  b.hidden = false;
  b.querySelector(".hud-h b").textContent = n.format(state.hearts);
  b.querySelector(".hud-x b").textContent = n.format(state.xp || 0);
  b.querySelector(".hud-s b").textContent = n.format(state.streak || 0);
  b.classList.toggle("is-empty", state.hearts <= 0);
  const mins = Math.ceil((state.next || 0) / 60);
  b.title = `${t.h}: ${n.format(state.hearts)}/5 · ${state.hearts >= 5 ? t.full : t.next + " " + n.format(mins) + " " + t.min}\n${t.lvl} ${n.format(state.level || 1)} · ${n.format(state.xp || 0)} ${t.xp} · ${n.format(state.streak || 0)} ${t.st}`;
  b.setAttribute("aria-label", b.title.replace("\n", " · "));
}
export async function refresh() {
  if (busy) return; busy = true;
  try {
    const d = await hudStats(); if (!d || !d.hearts) return;
    state = { hearts: d.hearts.hearts, next: d.hearts.next_in_seconds, xp: d.me?.xp_total ?? 0, streak: d.me?.streak_days ?? 0, level: d.me?.level ?? 1 };
    (window.FAYAD = window.FAYAD || {}).hud = state;
    fetchedAt = Date.now(); paint(); if (pop && !pop.hidden) pop.innerHTML = popHtml();
  } finally { busy = false; if (window.FY_READY) window.FY_READY.done("account-stats"); }
}
function animateLoss(newCount) {
  const b = ensure(); if (!b) return;
  if (typeof newCount === "number") { state.hearts = newCount; paint(); }
  b.classList.remove("is-lost"); void b.offsetWidth; b.classList.add("is-lost");
  const f = document.createElement("span"); f.className = "hud-float"; f.textContent = "−1"; f.setAttribute("aria-hidden", "true"); b.querySelector(".hud-h").appendChild(f);
  setTimeout(() => { f.remove(); b.classList.remove("is-lost"); }, 1200);
  let live = document.getElementById("hudLive"); if (!live) { live = document.createElement("span"); live.id = "hudLive"; live.className = "fy-sr"; live.setAttribute("role", "status"); document.body.appendChild(live); }
  live.textContent = T[lang()].lost;
}
let pop = null, tickT = 0, fetchedAt = 0;
const fmt = (sec) => { const m = Math.floor(sec / 60), r = sec % 60; return nf().format(m) + ":" + String(r).padStart(2, "0").replace(/\d/g, (d) => nf().format(+d)); };
function popHtml() {
  const t = T[lang()], n = nf(), h = state.hearts ?? 0;
  const row = Array.from({ length: 5 }, (_, i) => `<i class="${i < h ? "on" : ""}">${SVG.heart}</i>`).join("");
  const left = Math.max(0, (state.next || 0) - Math.floor((Date.now() - fetchedAt) / 1000));
  return `<div class="hp-top"><strong>${t.pt}</strong><span>${n.format(h)}/5</span></div><div class="hp-row" aria-hidden="true">${row}</div>` +
    `<p class="hp-next">${h >= 5 ? t.fl : `${t.nx} <b>${fmt(left)}</b>`}</p>` +
    `<ul><li>${t.r1}</li><li>${t.r2}</li><li>${t.r3}</li><li>${t.r4}</li></ul>`;
}
function showPop() {
  const b = ensure(); if (!b || state.hearts == null) return;
  if (!pop) { pop = document.createElement("div"); pop.className = "hud-pop"; pop.setAttribute("role", "status"); document.body.appendChild(pop); }
  pop.innerHTML = popHtml(); pop.hidden = false;
  const r = b.getBoundingClientRect(), w = Math.min(320, innerWidth - 16);
  pop.style.width = w + "px"; pop.style.top = r.bottom + 8 + "px";
  const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8); pop.style.left = left + "px";
  clearInterval(tickT); tickT = setInterval(() => { if (!pop || pop.hidden) return clearInterval(tickT); const x = pop.querySelector(".hp-next b"); const left2 = Math.max(0, (state.next || 0) - Math.floor((Date.now() - fetchedAt) / 1000)); if (x) x.textContent = fmt(left2); if (left2 <= 0 && state.hearts < 5) refresh().then(() => pop && !pop.hidden && (pop.innerHTML = popHtml())); }, 1000);
}
function hidePop() { if (pop) pop.hidden = true; clearInterval(tickT); }
export function start() {
  document.addEventListener("pointerover", (e) => { const h = e.target.closest && e.target.closest(".fy-hud .hud-h"); if (h && e.pointerType !== "touch") showPop(); });
  document.addEventListener("pointerout", (e) => { const h = e.target.closest && e.target.closest(".fy-hud .hud-h"); if (h && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".hud-pop"))) hidePop(); });
  document.addEventListener("click", (e) => { const h = e.target.closest && e.target.closest(".fy-hud .hud-h"); if (h) { e.preventDefault(); pop && !pop.hidden ? hidePop() : showPop(); } else if (!(e.target.closest && e.target.closest(".hud-pop"))) hidePop(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hidePop(); });
  document.addEventListener("focusin", (e) => { if (e.target.closest && e.target.closest(".fy-hud")) showPop(); });

  refresh();
  document.addEventListener("fayad:wrong-answer", async () => {
    const left = await loseHeart();
    if (left == null) return;                       // signed out / offline: nothing is charged
    animateLoss(left); refresh();
  });
  for (const ev of ["fayad:xp", "fayad:cloudsync", "fayad:langchange"]) document.addEventListener(ev, () => (ev === "fayad:langchange" ? paint() : refresh()));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
}
