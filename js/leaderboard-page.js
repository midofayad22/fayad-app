/* Site-wide leaderboard page. Data comes from the existing leaderboard() RPC wrapper (no schema change); everything is rendered as text. */
import { leaderboard } from "/js/engine/cloud.js";
const F = window.FAYAD;
const DICT = {
  ar: { "lbp.eyebrow": "كل المنصة في ترتيب واحد", "lbp.title": "الترتيب العام", "lbp.sub": "نقاط الدروس والتقييمات النهائية والمسارات المكتملة والألعاب، مجموعة في لوحة واحدة.", "lb.t.all": "الترتيب الشامل", "lb.t.games": "الألعاب", "lb.t.learn": "المسارات والمستويات", "lb.c.player": "اللاعب", "lb.c.games": "الألعاب", "lb.c.learn": "المسارات", "lb.c.total": "المجموع", "lb.c.gpts": "نقاط الألعاب", "lb.c.lpts": "نقاط التعلّم", "lb.you": "(أنت)", "lb.note": "النقاط تُحسب على الخادم من قواعد ثابتة وبحدّ للمعدّل، لكن الخادم لا يستطيع إعادة تشغيل كودك للتأكد من الحل، لذلك الترتيب ودّي وليس مسابقة مضمونة ضد الغش.", "lb.in": "سجّل الدخول لتظهر في الترتيب وتحفظ تقدمك.", "lb.empty": "لا يوجد لاعبون بعد. كن الأول!", "lb.off": "تعذّر تحميل الترتيب الآن.", "lb.anon": "لاعب", "lb.pts": "نقطة", "lbp.rank": "ترتيبك", "lbp.out": "أنت خارج أول {n} حاليًا", "fq.home": "الرئيسية", "fq.dash": "لوحة التقدم", "fq.hub": "الألعاب", "common.skip": "تخطي إلى المحتوى" },
  en: { "lbp.eyebrow": "The whole platform in one ranking", "lbp.title": "Leaderboard", "lbp.sub": "Lesson points, final assessments, finished tracks and games, combined on one board.", "lb.t.all": "Overall", "lb.t.games": "Games", "lb.t.learn": "Tracks & levels", "lb.c.player": "Player", "lb.c.games": "Games", "lb.c.learn": "Tracks", "lb.c.total": "Total", "lb.c.gpts": "Game points", "lb.c.lpts": "Learning points", "lb.you": "(you)", "lb.note": "Points are computed on the server from fixed rules and rate-limited, but the server cannot re-run your code to confirm a solve, so the ranking is friendly, not a fully cheat-proof contest.", "lb.in": "Sign in to appear on the board and keep your progress.", "lb.empty": "No players yet. Be the first!", "lb.off": "Could not load the board right now.", "lb.anon": "Player", "lb.pts": "pts", "lbp.rank": "Your rank", "lbp.out": "You are outside the top {n} for now", "fq.home": "Home", "fq.dash": "Progress dashboard", "fq.hub": "Games", "common.skip": "Skip to content" },
};
F?.i18n?.extend(DICT);
const lang = () => (F?.i18n?.lang === "en" ? "en" : "ar");
const T = (k, p = {}) => String(DICT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => p[x] ?? "");
const NF = () => new Intl.NumberFormat(lang() === "en" ? "en" : "ar-EG");
const LIMIT = 50;
const val = (r) => Number(scope === "games" ? r.game_points : scope === "learn" ? r.learn_points : r.points) || 0;
let scope = "all", seq = 0;
const $ = (id) => document.getElementById(id);
const need = window.FY_READY && window.FY_READY.need; if (need) need("page", 4000);

function avatar(r, big) {
  const av = document.createElement("span"); av.className = "lbp-av" + (big ? " is-big" : ""); av.setAttribute("aria-hidden", "true");
  if (typeof r.avatar_url === "string" && /^https:\/\//.test(r.avatar_url)) {
    const im = document.createElement("img"); im.alt = ""; im.width = im.height = big ? 72 : 40; im.loading = "lazy"; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.src = r.avatar_url;
    im.addEventListener("error", () => { im.remove(); av.textContent = initial(r); }, { once: true }); av.appendChild(im);
  } else av.textContent = initial(r);
  return av;
}
const initial = (r) => String(r.display_name || T("lb.anon")).trim().charAt(0).toUpperCase() || "?";
const nameOf = (r) => r.display_name || T("lb.anon");

function podium(rows) {
  const ol = $("lbPodium"); ol.textContent = "";
  if (rows.length < 3) { ol.hidden = true; return; }
  const f = NF(); ol.hidden = false;
  // visual order 2 · 1 · 3
  for (const i of [1, 0, 2]) {
    const r = rows[i], li = document.createElement("li"); li.className = "lbp-pd lbp-pd-" + (i + 1) + (r.is_me ? " me" : "");
    const crown = document.createElement("span"); crown.className = "lbp-medal"; crown.textContent = i + 1;
    const nm = document.createElement("b"); nm.className = "lbp-pd-nm"; nm.textContent = nameOf(r);
    const pt = document.createElement("em"); pt.textContent = f.format(val(r)); const u = document.createElement("small"); u.textContent = T("lb.pts"); pt.append(" ", u);
    li.append(crown, avatar(r, true), nm, pt); ol.appendChild(li);
  }
}

async function load() {
  const my = ++seq, list = $("lbList"), msg = $("lbMsg"), me = $("lbMe");
  list.setAttribute("aria-busy", "true"); list.dataset.scope = scope; document.querySelector(".lbp-head").dataset.scope = scope; document.getElementById("lbTot").textContent = T(scope === "games" ? "lb.c.gpts" : scope === "learn" ? "lb.c.lpts" : "lb.c.total");
  if (!list.children.length) for (let i = 0; i < 6; i++) { const li = document.createElement("li"); li.className = "lbp-sk"; li.setAttribute("aria-hidden", "true"); list.appendChild(li); }
  const ck = "fayad-lb-" + scope + (signedIn() ? "-in" : "-out");
  let cached = null; try { cached = JSON.parse(sessionStorage.getItem(ck) || "null"); } catch { /* no cache */ }
  if (cached && cached.length) { list.textContent = ""; paint(cached, list, msg, me); list.setAttribute("aria-busy", "true"); }   // show last known table at once, refresh behind it
  const rows = await leaderboard(LIMIT, scope);
  if (my !== seq) return;
  list.removeAttribute("aria-busy");
  if (rows && rows.length) { try { sessionStorage.setItem(ck, JSON.stringify(rows)); } catch { /* quota */ } }
  if (!rows && cached && cached.length) return;   // service unreachable: keep showing the last known table
  list.textContent = ""; me.hidden = true; $("lbPodium").hidden = true;
  if (!rows) { msg.textContent = T("lb.off"); return; }
  paint(rows, list, msg, me);
}
function paint(rows, list, msg, me) {
  msg.textContent = rows.length ? "" : T("lb.empty");
  const f = NF(), cell = (v) => (typeof v === "number" || /^\d+$/.test(String(v)) ? f.format(Number(v)) : "—");
  const top = Math.max(1, ...rows.map(val));
  podium(rows);
  for (const r of rows) {
    const rank = Number(r.rank), li = document.createElement("li"); li.dataset.rank = String(rank);
    if (rank <= 3) li.className = "top top-" + rank; if (r.is_me) { li.classList.add("me"); li.setAttribute("aria-current", "true"); me.hidden = false; me.textContent = T("lbp.rank") + ": #" + f.format(rank); }
    const rk = document.createElement("b"); rk.className = "lbp-rk"; rk.textContent = f.format(rank);
    const who = document.createElement("span"); who.className = "lbp-who";
    const nm = document.createElement("span"); nm.className = "gh-nm lbp-nm"; nm.textContent = nameOf(r);
    if (r.is_me) { const you = document.createElement("small"); you.textContent = T("lb.you"); nm.append(" ", you); }
    const bar = document.createElement("i"); bar.className = "lbp-bar-fill"; bar.style.setProperty("--w", Math.max(3, Math.round((val(r) / top) * 100)) + "%");
    const txt = document.createElement("span"); txt.className = "lbp-wt"; txt.append(nm, bar);
    who.append(avatar(r, false), txt);
    const k = document.createElement("span"); k.className = "lbp-c lbp-c-k"; k.dataset.label = T("lb.c.learn"); k.textContent = cell(r.learn_points);
    const g = document.createElement("span"); g.className = "lbp-c lbp-c-g"; g.dataset.label = T("lb.c.games"); g.textContent = cell(r.game_points);
    const pt = document.createElement("em"); pt.className = "lbp-c lbp-c-t"; pt.textContent = f.format(val(r));
    li.append(rk, who, k, g, pt); list.appendChild(li);
  }
  if (rows.length && !rows.some((r) => r.is_me) && signedIn()) me.hidden = false, me.textContent = T("lbp.out", { n: f.format(LIMIT) });
}
function signedIn() { try { const j = JSON.parse(localStorage.getItem("fayad-supabase-auth") || "null"); return !!(j && j.user); } catch { return false; } }

document.querySelectorAll(".lbp-tabs [data-scope]").forEach((b) => b.addEventListener("click", () => {
  scope = b.dataset.scope; document.querySelectorAll(".lbp-tabs [data-scope]").forEach((x) => x.setAttribute("aria-selected", String(x === b))); load();
}));
document.addEventListener("fayad:langchange", load);
load().finally(() => window.FY_READY && window.FY_READY.done("page"));
if (!signedIn()) setTimeout(() => { if (!signedIn()) $("lbMsg").textContent = T("lb.in"); }, 1200);
