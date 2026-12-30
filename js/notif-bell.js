/* Signed-in only: a notification bell in the navbar on every page. Shows the unread count, opens a small panel with the latest
   notifications (mark all read / open / view all), rings and plays a soft chime when a NEW notification arrives.
   Reads/writes only through js/notifications.js (same tables and RPCs as the notifications page). Sound is a short WebAudio tone
   (no audio file) and can be switched off with the speaker button; the choice is a per-device convenience in localStorage. */
import { list, markRead, markAllRead, render } from "/js/notifications.js";
import { ICONS } from "/js/notif-icons.js";
import { show as showSystem, state as pushState, enable as pushEnable } from "/js/notif-push.js";
const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
const T = { ar: { bell: "الإشعارات", title: "الإشعارات", none: "لا إشعارات جديدة", all: "عرض كل الإشعارات", mark: "تعليم الكل كمقروء", soundOn: "الصوت يعمل", soundOff: "الصوت متوقف", now: "الآن", push: "تفعيل إشعارات المتصفح", close: "إغلاق", fresh: "إشعار جديد", fail: "تعذّر تحميل الإشعارات", n: "إشعارات غير مقروءة" },
  en: { bell: "Notifications", title: "Notifications", none: "You're all caught up", all: "View all notifications", mark: "Mark all as read", soundOn: "Sound on", soundOff: "Sound off", now: "Just now", push: "Enable browser notifications", close: "Close", fresh: "New notification", fail: "Couldn't load notifications", n: "unread notifications" } };
const SVG = { bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>', on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>', off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="m16 9.5 5 5m0-5-5 5"/></svg>' };
const KEY = "fayad-notif-sound";
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const soundOn = () => store.get(KEY) !== "off";
let bell = null, panel = null, count = 0, ctx = null;

if (!document.querySelector('link[href$="/css/bell.css"]')) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/css/bell.css"; document.head.appendChild(l); }

function chime() {
  if (!soundOn() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const t = ctx.currentTime;
    [[880, 0], [1318.5, 0.13]].forEach(([f, d]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.16, t + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.42);
      o.connect(g).connect(ctx.destination); o.start(t + d); o.stop(t + d + 0.45);
    });
  } catch { /* browsers may block audio before a tap: never an error for the visitor */ }
}
function ring() { if (!bell) return; bell.classList.remove("is-ring"); void bell.offsetWidth; bell.classList.add("is-ring"); setTimeout(() => bell && bell.classList.remove("is-ring"), 1300); }

function ensure() {
  if (bell && bell.isConnected) return bell;
  const menu = document.querySelector(".fy-btn-menu"); if (!menu || !menu.parentNode) return null;
  bell = document.createElement("button"); bell.type = "button"; bell.className = "fy-btn fy-btn-bell"; bell.innerHTML = SVG.bell;
  bell.setAttribute("aria-haspopup", "dialog"); bell.setAttribute("aria-expanded", "false");
  bell.addEventListener("click", (e) => { e.stopPropagation(); panel && !panel.hidden ? close() : open(); });
  menu.parentNode.insertBefore(bell, menu); label(); return bell;
}
function label() { if (!bell) return; const t = T[lang()]; bell.setAttribute("aria-label", count ? `${t.bell}: ${count} ${t.n}` : t.bell); bell.title = t.bell; if (count) bell.dataset.n = count > 9 ? "9+" : String(count); else delete bell.dataset.n; }

function when(iso) { const s = Math.round((Date.now() - new Date(iso).getTime()) / 1000), r = new Intl.RelativeTimeFormat(lang(), { numeric: "auto" }); if (s < 60) return T[lang()].now; if (s < 3600) return r.format(-Math.floor(s / 60), "minute"); if (s < 86400) return r.format(-Math.floor(s / 3600), "hour"); return r.format(-Math.floor(s / 86400), "day"); }

async function open() {
  const t = T[lang()];
  if (!panel) {
    panel = document.createElement("div"); panel.className = "fy-bellp"; panel.setAttribute("role", "dialog"); panel.hidden = true;
    document.body.appendChild(panel);
    document.addEventListener("click", (e) => { if (panel && !panel.hidden && !panel.contains(e.target) && e.target !== bell && !bell.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel && !panel.hidden) { close(); bell && bell.focus(); } });
    window.addEventListener("resize", place);
  }
  panel.setAttribute("aria-label", t.title);
  panel.innerHTML = `<div class="bp-head"><strong>${t.title}</strong><span class="bp-tools"><button type="button" class="bp-snd" aria-label="${soundOn() ? t.soundOn : t.soundOff}" title="${soundOn() ? t.soundOn : t.soundOff}">${soundOn() ? SVG.on : SVG.off}</button><button type="button" class="bp-mark" aria-label="${t.mark}" title="${t.mark}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2.5 12.5 4.5 4.5L17 7M12 16l1 1L22 8"/></svg></button></span></div><ul class="bp-list" aria-live="polite"><li class="bp-skel"></li><li class="bp-skel"></li><li class="bp-skel"></li></ul>${["default"].includes(pushState()) ? `<button type="button" class="bp-push">${t.push}</button>` : ""}<a class="bp-all" href="/settings/notifications.html">${t.all}</a>`;
  panel.hidden = false; place(); requestAnimationFrame(() => panel.classList.add("is-in")); bell.setAttribute("aria-expanded", "true");
  panel.querySelector(".bp-snd").addEventListener("click", (e) => { const b = e.currentTarget; const on = !soundOn(); store.set(KEY, on ? "on" : "off"); b.innerHTML = on ? SVG.on : SVG.off; b.title = b.ariaLabel = on ? t.soundOn : t.soundOff; if (on) chime(); });
  panel.querySelector(".bp-mark").addEventListener("click", async () => { if (await markAllRead()) { count = 0; label(); window.dispatchEvent(new CustomEvent("fayad:notifchange")); fill(); } });
  const pb = panel.querySelector(".bp-push"); if (pb) pb.addEventListener("click", async () => { pb.disabled = true; await pushEnable(); pb.remove(); });
  fill();
}
async function fill() {
  const ul = panel && panel.querySelector(".bp-list"); if (!ul) return; const t = T[lang()];
  try {
    const rows = (await list({ limit: 6 })) || []; ul.textContent = "";
    panel.querySelector(".bp-mark").disabled = !rows.some((n) => !n.read_at);
    if (!rows.length) { const li = document.createElement("li"); li.className = "bp-empty"; li.textContent = t.none; ul.appendChild(li); return; }
    for (const n of rows) {
      const r = render(n, lang(), n.ann), li = document.createElement("li"), a = document.createElement("a");
      li.className = "bp-i" + (n.read_at ? "" : " is-unread"); li.dataset.cat = n.category; a.href = r.href && r.href !== "/" ? r.href : "/settings/notifications.html";
      a.innerHTML = '<i class="bp-ic" aria-hidden="true">' + (ICONS[n.category] || ICONS.announcement) + '</i><span class="bp-b"><b></b><em></em><small></small></span><i class="bp-dot" aria-hidden="true"></i>';
      a.querySelector("b").textContent = r.title; a.querySelector("em").textContent = r.body || ""; a.querySelector("small").textContent = when(n.created_at);
      a.addEventListener("click", () => { if (!n.read_at) markRead([n.id]); });
      li.appendChild(a); ul.appendChild(li);
    }
  } catch { ul.textContent = ""; const li = document.createElement("li"); li.className = "bp-empty"; li.textContent = t.fail; ul.appendChild(li); }
}
function place() {
  if (!panel || !bell) return; const r = bell.getBoundingClientRect(), w = Math.min(380, innerWidth - 16), rtl = document.documentElement.dir === "rtl";
  panel.style.width = w + "px"; panel.style.top = Math.round(r.bottom + 10) + "px";
  let left = rtl ? r.left : r.right - w; left = Math.max(8, Math.min(innerWidth - w - 8, left)); panel.style.left = left + "px";
}
function close() { if (!panel) return; panel.classList.remove("is-in"); panel.hidden = true; bell && bell.setAttribute("aria-expanded", "false"); }

/* One pop-up per notification: on screen as a card with the message, or as a system notification when the tab is in the background. */
const TOASTED = "fayad-notif-toasted";
let toast = null, hideAt = 0;
function dismiss() { if (!toast) return; const el = toast; toast = null; clearTimeout(hideAt); el.classList.remove("is-in"); setTimeout(() => el.remove(), 250); }
function popup(n, r) {
  dismiss(); const t = T[lang()], href = r.href && r.href !== "/" ? r.href : "/settings/notifications.html";
  const box = document.createElement("div"); box.className = "fy-toastn"; box.setAttribute("role", "status"); box.dir = lang() === "ar" ? "rtl" : "ltr";
  box.dataset.cat = n.category;
  box.innerHTML = '<div class="tn-h"><b></b><button type="button" class="tn-x" aria-label="' + t.close + '">×</button></div><a class="tn-a"><i class="tn-ic" aria-hidden="true">' + (ICONS[n.category] || ICONS.announcement) + '</i><span class="tn-b"><strong></strong><span></span><em></em></span><i class="tn-dot" aria-hidden="true"></i></a>';
  box.querySelector(".tn-h b").textContent = t.fresh; box.querySelector("strong").textContent = r.title; box.querySelector(".tn-b span").textContent = r.body || ""; box.querySelector("em").textContent = when(n.created_at);
  const a = box.querySelector("a"); a.href = href; a.addEventListener("click", () => { markRead([n.id]); });
  box.querySelector(".tn-x").addEventListener("click", dismiss);
  const arm = () => { clearTimeout(hideAt); hideAt = setTimeout(dismiss, 9000); };
  box.addEventListener("pointerenter", () => clearTimeout(hideAt)); box.addEventListener("pointerleave", arm);
  box.addEventListener("focusin", () => clearTimeout(hideAt)); box.addEventListener("focusout", arm);
  document.body.appendChild(box); toast = box; requestAnimationFrame(() => box.classList.add("is-in")); arm();
}
async function announce() {
  try {
    const [n] = (await list({ limit: 1 })) || []; if (!n || n.read_at || store.get(TOASTED) === String(n.id)) return;
    const r = render(n, lang(), n.ann);
    if (document.hidden) { if (pushState() !== "on") return; await showSystem({ title: r.title, body: r.body, id: n.id, url: r.href && r.href !== "/" ? r.href : undefined }); }
    else { ring(); chime(); if (!/\/settings\/notifications(\.html)?$/.test(location.pathname) && !(panel && !panel.hidden)) popup(n, r); }
    store.set(TOASTED, String(n.id));
  } catch { /* never break the bell */ }
}
/** Called by notif-badge.js with the server's unread count. */
export function setCount(n) {
  if (!ensure()) return; const grew = count < n; count = n; label();
  if (!n) { dismiss(); return; }
  if (grew && panel && !panel.hidden) fill();
  announce();
}
window.addEventListener("fayad:langchange", () => { label(); if (panel && !panel.hidden) open(); });
