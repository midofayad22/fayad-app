/*
  FAYBIT global sidebar — the ONE site-wide navigation (every page opens this same component from the header menu button).
  Opens from the physical left edge in both languages (content direction follows the page). Course lessons are NOT here:
  a lesson page shows the contextual course navigation (js/course/nav.js) in the page body, and this drawer only offers a
  "current course" shortcut. Loaded lazily on first open.
*/
import { TOTALS } from "/js/engine/totals.js";
import { icon } from "/js/ui/icons.js";

const L = {
  ar: { allp: "خريطة المسارات", ref: "مختبر الكود", prefs: "التفضيلات", theme: "تبديل المظهر (فاتح / داكن)", langNext: "English", search: "بحث", lb: "الترتيب العام", menu: "القائمة الرئيسية", close: "إغلاق القائمة", main: "التنقل الرئيسي", acct: "حسابي", platform: "المنصة", home: "الرئيسية", courses: "المسارات التعليمية", all: "كل المسارات", games: "مركز الألعاب", dash: "لوحة التقدم",
    profile: "الملف الشخصي", ach: "الإنجازات", settings: "الإعدادات", notif: "الإشعارات", about: "عن FAYBIT", signin: "تسجيل الدخول", signout: "تسجيل الخروج", signup: "إنشاء حساب", guest: "زائر", guestNote: "احفظ تقدمك", newHere: "مستخدم جديد؟",
    cur: "الكورس الحالي", cont: "تابع من حيث توقفت", start: "ابدأ الكورس", done: "اكتمل", g1: "الأساسيات", g2: "أساسيات الويب", g3: "الأطر والمكتبات", search: "بحث", lesson: "الدرس" },
  en: { allp: "All courses", ref: "Code Lab", prefs: "Preferences", theme: "Switch theme (light / dark)", langNext: "العربية", search: "Search", lb: "Leaderboard", menu: "Main menu", close: "Close menu", main: "Main navigation", acct: "My account", platform: "Platform", home: "Home", courses: "Learning paths", all: "All paths", games: "Games Center", dash: "Dashboard",
    profile: "Profile", ach: "Achievements", settings: "Settings", notif: "Notifications", about: "About FAYBIT", signin: "Sign in", signout: "Sign out", signup: "Create account", guest: "Guest", guestNote: "Save your progress", newHere: "New here?",
    cur: "Current course", cont: "Continue where you left off", start: "Start the course", done: "complete", g1: "Foundations", g2: "Web basics", g3: "Frameworks & libraries", search: "Search", lesson: "Lesson" },
};
export const NAMES = { com: ["أساسيات الكمبيوتر", "Computer Basics"], prg: ["أساسيات البرمجة", "Programming Basics"], html: ["HTML", "HTML"], css: ["CSS", "CSS"], js: ["JavaScript", "JavaScript"], ajs: ["جافاسكريبت المتقدم", "Advanced JavaScript"], ts: ["TypeScript", "TypeScript"], bs: ["Bootstrap", "Bootstrap"], tw: ["Tailwind CSS", "Tailwind CSS"], react: ["React", "React"], vue: ["Vue", "Vue"], angular: ["Angular", "Angular"] };
export const PATH = { com: "/fundamentals/computer-basics/com.html", prg: "/fundamentals/programming-basics/prg.html", html: "/html-learning/html-learning.html", css: "/css-learning/css-learning.html", js: "/javascript-learning/javascript-learning.html", ajs: "/advanced-javascript/advanced-javascript.html", ts: "/typescript-learning/typescript-learning.html", bs: "/bootstrap-learning/bootstrap-learning.html", tw: "/tailwind-learning/tailwind-learning.html", react: "/react-learning/react-learning.html", vue: "/vue-learning/vue-learning.html", angular: "/angular-learning/angular-learning.html" };
const GROUPS = [["g1", ["com", "prg"]], ["g2", ["html", "css", "js", "ajs", "ts"]], ["g3", ["bs", "tw", "react", "vue", "angular"]]];
export const ROUTES = Object.values(PATH);
const COURSE_ICON = { com: "cpu", prg: "terminal", html: "code-xml", css: "palette", js: "code-xml", ajs: "rocket", ts: "shield-check", bs: "layout-dashboard", tw: "sparkles", react: "layers", vue: "layers", angular: "layers" };

const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
const T = (k) => L[lang()][k];
function progress() { try { return JSON.parse(localStorage.getItem("fayad-progress-v1"))?.tracks || {}; } catch { return {}; } }
function session() { const u = window.FAYAD && window.FAYAD.user && window.FAYAD.user(); return u ? { email: u.email, name: u.name, avatar: u.avatar } : null; }
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
const norm = (p) => p.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
function here(href) { const u = new URL(href, location.origin); return norm(u.pathname) === norm(location.pathname) && (!u.search || u.search === location.search); }
function item(href, iconName, label, { trail, cls = "" } = {}) {
  const a = el("a", "nd-item " + cls); a.href = href; a.innerHTML = icon(iconName, 20, "nd-ico"); a.append(el("span", "nd-label", label));
  if (trail) a.append(trail); if (here(href) && !href.includes("#")) a.setAttribute("aria-current", "page"); return a;
}
function group(title) { const s = el("section", "nd-sec"); s.setAttribute("aria-label", title); return s; }
function currentCourse() { const p = norm(location.pathname); return Object.keys(PATH).find((id) => norm(PATH[id]) === p) || null; }

let root, opener, installedCss = false;
function build() {
  const prog = progress(), user = session(), l = lang() === "en" ? 1 : 0, cur = currentCourse();
  const wrap = el("div", "nd"); wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-modal", "true"); wrap.setAttribute("aria-label", T("menu"));
  const back = el("div", "nd-back"); back.addEventListener("click", () => close());
  const panel = el("nav", "nd-panel"); panel.setAttribute("aria-label", T("menu")); panel.dir = document.documentElement.dir || "rtl";
  const head = el("div", "nd-head");
  const brand = el("a", "nd-brand"); brand.href = "/index.html"; const img = new Image(); img.src = "/assets/brand/faybit-mark.svg"; img.alt = ""; img.width = img.height = 28; brand.append(img, el("span", "", "FAYBIT"));
  const x = el("button", "nd-x"); x.type = "button"; x.setAttribute("aria-label", T("close")); x.innerHTML = icon("x", 20); x.addEventListener("click", () => close());
  head.append(brand, x);
  const body = el("div", "nd-body");

  // current course shortcut (lesson pages only): the lesson list itself stays in the page, not in a second sidebar
  if (cur) {
    const t = prog[cur] || {}, done = t.completed?.length || 0, tot = TOTALS[cur], pct = tot ? Math.round((done / tot) * 100) : 0;
    const box = el("section", "nd-now"); box.setAttribute("aria-label", T("cur"));
    box.append(el("p", "nd-now-k", T("cur")), el("p", "nd-now-t", NAMES[cur][l]));
    const bar = el("div", "nd-bar"); bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-valuenow", String(pct)); bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100"); bar.setAttribute("aria-label", NAMES[cur][l]); const f = el("i"); f.style.width = pct + "%"; bar.append(f);
    box.append(bar, el("p", "nd-now-n", `${done}/${tot} · ${pct}%`));
    body.append(box);
  }

  const main = group(T("main"));
  main.append(item("/index.html", "house", T("home")));
  // courses: expandable, grouped, with progress
  const cg = el("div", "nd-courses"); const toggle = el("button", "nd-item nd-expand"); toggle.type = "button"; toggle.id = "nd-courses-btn"; toggle.setAttribute("aria-controls", "nd-courses-list");
  toggle.innerHTML = icon("graduation-cap", 20, "nd-ico"); toggle.append(el("span", "nd-label", T("courses"))); const chev = el("span", "nd-chev"); chev.innerHTML = icon("chevron-down", 16, "nd-chev-i"); toggle.append(chev);
  const list = el("div", "nd-sub"); list.id = "nd-courses-list"; const open0 = !!cur; toggle.setAttribute("aria-expanded", String(open0)); list.hidden = !open0;
  toggle.addEventListener("click", () => { const o = toggle.getAttribute("aria-expanded") !== "true"; toggle.setAttribute("aria-expanded", String(o)); list.hidden = !o; });
  list.append(item("/paths/index.html", "route", T("allp"), { cls: "nd-all" }));
  for (const [gk, ids] of GROUPS) {
    list.append(el("p", "nd-sub-h", T(gk)));
    for (const id of ids) {
      const done = prog[id]?.completed?.length || 0, tot = TOTALS[id], full = tot && done >= tot;
      const trail = el("span", "nd-count", full ? "✓" : `${done}/${tot}`); if (full) trail.setAttribute("aria-label", T("done"));
      list.append(item(PATH[id], COURSE_ICON[id], NAMES[id][l], { trail, cls: "nd-course" }));
    }
  }
  cg.append(toggle, list); main.append(cg);
  main.append(item("/play/index.html", "gamepad-2", T("games")), item("/leaderboard.html", "trophy", T("lb")), item("/dashboard.html", "layout-dashboard", T("dash")));
  body.append(main);

  if (user) {
    const acct = group(T("acct"));
    acct.append(item("/profile.html", "user", T("profile")));
    { const nl = item("/settings/notifications.html", "bell", T("notif")); if (window.FAYAD?.unread) nl.append(el("span", "nd-badge", String(window.FAYAD.unread))); acct.append(nl); }
    acct.append(item("/settings/index.html", "settings", T("settings")));
    body.append(acct);
  }

  const plat = group(T("platform")); plat.classList.add("nd-sec-end"); if (!user) plat.append(item("/settings/index.html", "settings", T("settings"))); plat.append(item("/reference/index.html", "book-open", T("ref"))); plat.append(item("/about/about.html", "info", T("about"))); body.append(plat);
  if (matchMedia("(max-width: 720px)").matches) { // phones: the header keeps only logo/search/account, so theme and language live here
    const pf = group(T("prefs")); pf.classList.add("nd-prefs");
    for (const [cls, ic, label] of [[".fy-btn-theme", "moon", T("theme")], [".fy-btn-lang", "languages", T("langNext")]]) {
      const b = el("button", "nd-item"); b.type = "button"; b.innerHTML = icon(ic, 20, "nd-ico"); b.append(el("span", "nd-label", label));
      b.addEventListener("click", () => { const t = document.querySelector(cls); close(); if (t) setTimeout(() => t.click(), 60); }); pf.append(b);
    }
    const sb = el("button", "nd-item"); sb.type = "button"; sb.innerHTML = icon("search", 20, "nd-ico"); sb.append(el("span", "nd-label", T("search")));
    sb.addEventListener("click", () => { close(); setTimeout(() => document.querySelector(".fy-btn-search")?.click(), 60); }); pf.prepend(sb);
    body.append(pf);
  }

  // account area (top of the drawer, under the header): a quiet row, not a call-to-action button
  const acctBox = el("div", "nd-account");
  if (user) { const av = el("span", "nd-av", (user.name || user.email || "?").trim()[0].toUpperCase()); av.setAttribute("aria-hidden", "true"); if (user.avatar) { const im = new Image(); im.alt = ""; im.referrerPolicy = "no-referrer"; im.onload = () => { av.textContent = ""; av.append(im); }; im.src = user.avatar; } const w = el("span", "nd-who"); w.append(el("b", "", user.name || user.email.split("@")[0]), el("small", "", user.email)); const a = el("a", "nd-acct"); a.href = "/profile.html"; a.append(av, w); a.insertAdjacentHTML("beforeend", icon(lang() === "en" ? "chevron-right" : "chevron-left", 16, "nd-acct-go")); const row = el("div", "nd-acct-row"); row.append(a);
    const so = el("button", "nd-signout", T("signout")); so.type = "button"; so.addEventListener("click", async () => { so.disabled = true; try { await window.FAYAD_AUTH?.client?.auth.signOut(); } catch { /* offline */ } try { Object.keys(localStorage).filter((k) => /^(sb-.*-auth-token|fayad-supabase-auth)$/.test(k) || k === "fayad-profile-v1").forEach((k) => localStorage.removeItem(k)); } catch { /* blocked */ } window.dispatchEvent(new CustomEvent("fayad-auth-changed", { detail: { event: "SIGNED_OUT", loggedIn: false, user: null, session: null } })); close(); }); row.append(so); acctBox.append(row); }
  else { const row = el("div", "nd-cta-row"); const si = el("a", "nd-cta nd-cta-main", T("signin")); si.href = "/login.html"; const su = el("a", "nd-cta nd-cta-ghost", T("signup")); su.href = "/login.html?mode=signup"; row.append(si, su); acctBox.append(el("p", "nd-guest-note", T("guestNote")), row); }
  panel.append(head, body, acctBox); wrap.append(back, panel); return wrap;
}
let cssReady = null;
/* The stylesheet must be applied BEFORE the panel is inserted: otherwise the unstyled panel sits at the end of <body> and focusing it scrolls the page to the footer. */
function css() { if (cssReady) return cssReady; const ex = document.querySelector("link[data-nd]"); const k = ex || el("link"); if (!ex) { k.rel = "stylesheet"; k.href = "/css/sidebar.css"; k.setAttribute("data-nd", ""); document.head.append(k); }
  cssReady = k.sheet ? Promise.resolve() : new Promise((r) => { k.addEventListener("load", r, { once: true }); k.addEventListener("error", r, { once: true }); setTimeout(r, 1500); }); return cssReady; }
export function preload() { css(); }
let opening = false;
export async function open(from) {
  if (root || opening) return; opening = true; opener = from || document.activeElement; await css(); opening = false; if (root) return;
  root = build(); document.body.append(root); document.body.classList.add("nd-lock");
  requestAnimationFrame(() => requestAnimationFrame(() => { if (!root) return; root.classList.add("on"); root.querySelector(".nd-x").focus({ preventScroll: true }); })); // focus once visible (hidden elements cannot take focus)
  document.addEventListener("keydown", onKey);
}
export function close() {
  if (!root) return; const r = root; root = null; r.classList.remove("on"); document.body.classList.remove("nd-lock"); document.removeEventListener("keydown", onKey);
  setTimeout(() => r.remove(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 260); opener?.focus?.({ preventScroll: true });
}
function onKey(e) {
  if (e.key === "Escape") return close();
  if (e.key !== "Tab" || !root) return;
  const f = [...root.querySelectorAll("a[href],button")].filter((n) => !n.hidden && !n.closest("[hidden]")); if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus({ preventScroll: true }); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus({ preventScroll: true }); }
}
