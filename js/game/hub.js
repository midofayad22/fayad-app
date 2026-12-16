import { read, solvedOf } from "/js/game/store.js";
import { leaderboard, syncGames, syncProgress } from "/js/engine/cloud.js";
const F = window.FAYAD;
const ARENA = [
  { id: "html", name: "HTML", ar: "ابنِ صفحات سليمة الدلالة وسهلة الوصول وأصلح أخطاءها.", en: "Build semantic, accessible pages and fix their bugs." },
  { id: "css", name: "CSS", ar: "تخطيطات Flexbox وGrid وتصميم متجاوب وحركة بقياسات حقيقية.", en: "Flexbox and Grid layouts, responsive design and motion, graded by real measurements." },
  { id: "js", name: "JavaScript", ar: "منطق وتصحيح أخطاء وإغلاقات وDOM ووعود وخوارزميات سريعة.", en: "Logic, debugging, closures, the DOM, promises and fast algorithms." },
].map((t) => ({ ...t, arena: true, href: `/play/${t.id}-arena.html`, total: t.id === "js" ? 57 : 20, tag: (t.id === "js" ? "57" : "20") + " · " }));
const GAMES = [
  { id: "flex", href: "/play/flex-quest.html", name: "Flex Quest", total: 24, tag: "CSS", ar: "اكتب CSS Flexbox حقيقيًا في 24 مرحلة وشاهد الصناديق تتحرك.", en: "Write real Flexbox CSS across 24 levels and watch the crates move." },
  { id: "sel", href: "/play/selector-quest.html", name: "Selector Quest", total: 24, tag: "CSS", ar: "اكتب محددات CSS حقيقية على DOM فعلي وراقب الرادار يضيء ما أصبته.", en: "Write real CSS selectors on a live DOM and watch the radar light up what you hit." },
  { id: "adventure", href: "/play/adventure.html", name: "FAYAD Grand Adventure", total: 120, tag: "JavaScript", ar: "قُد البطل بالكتل عبر 120 مستوى: تسلسل وحلقات وشروط ودوال.", en: "Guide the hero with blocks through 120 levels: sequences, loops, conditions and functions." },
  { id: "zombie", href: "/play/zombie.html", name: "Zombie Survival", total: 15, tag: "HTML · CSS · JS", ar: "دافع عن الناجين بكود حقيقي: Flexbox وGrid وposition وtransition، ونماذج HTML الدلالية، وأحداث JavaScript — 15 مهمة.", en: "Defend the survivors with real code: Flexbox, Grid, position, transitions, semantic HTML forms and JavaScript events — 15 missions." },
];
const DICT = {
  ar: { "lb.t.all": "الترتيب الشامل", "lb.t.games": "الألعاب", "lb.t.learn": "المسارات والمستويات", "lb.c.player": "اللاعب", "lb.c.games": "الألعاب", "lb.c.learn": "المسارات", "lb.c.total": "المجموع", "lb.you": "(أنت)", "gh.title": "مركز الألعاب", "gh.eyebrow": "تعلّم باللعب", "gh.done": "مراحل محلولة", "gh.s1": "اختر لعبة", "gh.s2": "اقرأ الهدف واكتب الكود", "gh.s3": "اضغط تشغيل واجمع النقاط", "gh.sub": "تعلّم باللعب: ألغاز قصيرة بمراحل متدرجة، والتحقق منها فوري. نقاطك تُحفظ على هذا الجهاز.", "gh.note": "مسارات التحديات المتبقية قيد الإعداد ولن تظهر هنا قبل أن تعمل وتُختبر فعلًا.", "fq.points": "نقاط اللعبة", "fq.home": "الرئيسية", "fq.dash": "لوحة التقدم", "fq.hub": "الألعاب", "gh.play": "العب", "gh.resume": "تابع", "gh.arena": "تحديات برمجية", "gh.levels": "{n} من {t} مراحل", "lb.title": "لوحة الترتيب", "lb.cta.t": "الترتيب العام", "lb.cta.d": "شاهد ترتيبك بين كل المتعلمين: الدروس والمسارات والألعاب.", "lb.note": "الترتيب يجمع نقاط الألعاب والدروس والتقييمات النهائية وإنهاء المسارات. النقاط تُحسب على الخادم من قواعد ثابتة وبحدّ للمعدّل، لكن الخادم لا يستطيع إعادة تشغيل كودك للتأكد من الحل، فالترتيب ودّي وليس مسابقة محمية بالكامل.", "lb.in": "سجّل الدخول لتظهر في اللوحة ويُحفظ تقدمك.", "lb.empty": "لا يوجد لاعبون بعد. كن الأول!", "lb.off": "تعذّر تحميل اللوحة الآن.", "lb.anon": "لاعب", "lb.pts": "نقطة" },
  en: { "lb.t.all": "Overall", "lb.t.games": "Games", "lb.t.learn": "Tracks & levels", "lb.c.player": "Player", "lb.c.games": "Games", "lb.c.learn": "Tracks", "lb.c.total": "Total", "lb.you": "(you)", "gh.title": "Games hub", "gh.eyebrow": "Learn by playing", "gh.done": "Levels solved", "gh.s1": "Pick a game", "gh.s2": "Read the goal and write the code", "gh.s3": "Press Run and collect points", "gh.sub": "Learn by playing: short puzzles with growing levels and instant checking. Your points stay on this device.", "gh.note": "The remaining challenge tracks are in the works and will not be listed until they run and are tested.", "fq.points": "Game points", "fq.home": "Home", "fq.dash": "Progress dashboard", "fq.hub": "Games", "gh.play": "Play", "gh.resume": "Continue", "gh.arena": "Coding challenges", "gh.levels": "{n} of {t} levels", "lb.title": "Leaderboard", "lb.cta.t": "Leaderboard", "lb.cta.d": "See your rank among all learners: lessons, tracks and games.", "lb.note": "The ranking adds up game points, lessons, final assessments and finished tracks. Points are computed on the server from fixed rules and rate-limited, but the server cannot re-run your code to confirm a solve, so the ranking is friendly, not a fully cheat-proof contest.", "lb.in": "Sign in to appear on the board and keep your progress.", "lb.empty": "No players yet. Be the first!", "lb.off": "Could not load the board right now.", "lb.anon": "Player", "lb.pts": "pts" },
};
F?.i18n?.extend(DICT);
const lang = () => (F?.i18n?.lang === "en" ? "en" : "ar");
const T = (k, p = {}) => String(DICT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => p[x] ?? "");
/* Inline game art: every game gets its own scene. Colours come from CSS (--gx accent, --gx2 secondary), so both themes work. */
const ART = {
  html: '<rect class="p" x="26" y="16" width="148" height="98" rx="12"/><path class="a" d="M26 28a12 12 0 0112-12h124a12 12 0 0112 12v10H26z"/><circle class="p" cx="42" cy="27" r="3.5"/><circle class="p" cx="55" cy="27" r="3.5"/><circle class="p" cx="68" cy="27" r="3.5"/><rect class="a2" x="40" y="52" width="62" height="9" rx="4.5"/><rect class="b" x="40" y="68" width="120" height="7" rx="3.5"/><rect class="b" x="40" y="82" width="104" height="7" rx="3.5"/><rect class="b" x="40" y="96" width="76" height="7" rx="3.5"/><text class="big" x="196" y="86">&lt;/&gt;</text>',
  css: '<rect class="p" x="26" y="18" width="128" height="94" rx="12"/><rect class="a" x="40" y="32" width="40" height="30" rx="8"/><rect class="a2" x="88" y="32" width="52" height="30" rx="8"/><rect class="b" x="40" y="70" width="100" height="10" rx="5"/><rect class="b" x="40" y="88" width="64" height="10" rx="5"/><text class="big" x="178" y="84">{ }</text><circle class="a2" cx="292" cy="30" r="9"/><circle class="a" cx="268" cy="24" r="6"/><circle class="b" cx="290" cy="58" r="5"/>',
  js: '<rect class="p" x="26" y="16" width="170" height="98" rx="12"/><path class="a" d="M26 28a12 12 0 0112-12h146a12 12 0 0112 12v8H26z"/><path class="ink" d="M44 58l14 10-14 10" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect class="a2" x="70" y="75" width="30" height="5" rx="2.5"/><rect class="b" x="66" y="52" width="96" height="6" rx="3"/><rect class="b" x="110" y="75" width="62" height="6" rx="3"/><rect class="b" x="44" y="96" width="120" height="6" rx="3"/><rect class="a" x="218" y="30" width="72" height="72" rx="14"/><text class="onbig" x="254" y="82">JS</text>',
  flex: '<path class="line" d="M20 104h280" stroke-width="4" stroke-linecap="round" fill="none"/><rect class="a" x="34" y="60" width="52" height="44" rx="8"/><rect class="a2" x="98" y="40" width="52" height="64" rx="8"/><rect class="b" x="162" y="72" width="52" height="32" rx="8"/><rect class="a" x="226" y="52" width="52" height="52" rx="8"/><path class="line" d="M34 28h120M190 28h96" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9" fill="none"/><path class="a" d="M154 21l12 7-12 7zM190 21l-12 7 12 7z"/>',
  sel: '<g class="line" fill="none" stroke-width="2.5"><circle cx="160" cy="66" r="52"/><circle cx="160" cy="66" r="34" opacity=".7"/><circle cx="160" cy="66" r="16" opacity=".5"/><path d="M160 10v112M104 66h112" opacity=".5"/></g><path class="sweep" d="M160 66L206 40A52 52 0 01212 66z"/><circle class="a2" cx="196" cy="48" r="7"/><circle class="a" cx="128" cy="84" r="6"/><circle class="a2" cx="178" cy="92" r="5"/><rect class="p" x="14" y="24" width="64" height="22" rx="8"/><rect class="b" x="22" y="32" width="36" height="6" rx="3"/><rect class="p" x="244" y="82" width="62" height="22" rx="8"/><rect class="a" x="252" y="90" width="30" height="6" rx="3"/>',
  adventure: '<path class="b" d="M0 108c50-34 96-34 150-10s112 10 170-22v52H0z"/><path class="a" d="M0 118c70-28 130-18 190-4s90 4 130-10v24H0z" opacity=".85"/><rect class="p" x="30" y="48" width="58" height="22" rx="6"/><rect class="a2" x="38" y="55" width="22" height="8" rx="3"/><rect class="p" x="96" y="38" width="58" height="22" rx="6"/><rect class="a" x="104" y="45" width="30" height="8" rx="3"/><rect class="p" x="162" y="28" width="58" height="22" rx="6"/><rect class="a2" x="170" y="35" width="40" height="8" rx="3"/><path class="ink" d="M262 100V44" stroke-width="4" stroke-linecap="round"/><path class="a2" d="M264 44l34 11-34 11z"/><circle class="a" cx="236" cy="94" r="10"/><circle class="p" cx="233" cy="92" r="2.4"/>',
  zombie: '<circle class="a2" cx="250" cy="38" r="20"/><circle class="bgc" cx="258" cy="33" r="18"/><path class="b" d="M0 112V82l22-14 22 14v-26l24-12 24 12v-12l26 14v54z"/><path class="p" d="M0 122V100h320v22z"/><rect class="b" x="212" y="70" width="12" height="40" rx="5"/><path class="a" d="M180 112V72a12 12 0 0124 0v40z"/><circle class="p" cx="188" cy="78" r="2.6"/><circle class="p" cx="198" cy="78" r="2.6"/><path class="a2" d="M244 112V86a10 10 0 0120 0v26z"/><path class="line" d="M0 124l30-14v14zM50 124l30-14v14zM100 124l30-14v14zM150 124l30-14v14z" opacity=".0"/><path class="a2" d="M276 112l8-22 8 22zM296 112l8-30 8 30z" opacity=".9"/>',
};
const artSvg = (id) => `<svg viewBox="0 0 320 128" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true">${ART[id] || ""}</svg>`;
const GLYPH = { html: "</>", css: "{ }", js: "JS", flex: "⇆", sel: ".#", adventure: "▶", zombie: "Z" };
const ALL = [...ARENA, ...GAMES];
let built = false, leaving = false;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Cards are built once and then only updated in place: a cloud sync or a language switch must never replace the element under the pointer. */
function build() {
  const ul = document.getElementById("ghGrid"); ul.textContent = "";
  for (const g of ALL) {
    const li = document.createElement("li"), a = document.createElement("a");
    a.href = g.href; a.className = "gh-card"; a.dataset.game = g.id;
    const vis = document.createElement("span"); vis.className = "gh-vis"; vis.setAttribute("aria-hidden", "true"); vis.innerHTML = artSvg(g.id);
    const body = document.createElement("span"); body.className = "gh-body";
    const tag = document.createElement("span"); tag.className = "gh-tag";
    const h = document.createElement("h2"); h.textContent = g.name;
    const p = document.createElement("p");
    const bar = document.createElement("span"); bar.className = "gh-bar"; bar.setAttribute("aria-hidden", "true"); const fill = document.createElement("i"); bar.appendChild(fill);
    const foot = document.createElement("span"); foot.className = "gh-foot";
    const meta = document.createElement("span"); meta.className = "gh-meta";
    const go = document.createElement("span"); go.className = "gh-go";
    foot.append(meta, go); body.append(tag, h, p, bar, foot);
    const sr = document.createElement("span"); sr.className = "gh-glyph"; sr.setAttribute("aria-hidden", "true"); sr.textContent = GLYPH[g.id] || g.name.slice(0, 2);
    a.append(vis, sr, body); li.appendChild(a); ul.appendChild(li);
    g.refs = { a, tag, p, fill, meta, go };
  }
  built = true;
}
function render() {
  const d = read();
  document.getElementById("ghPoints").textContent = d.points;
  if (!built) build();
  let done = 0, total = 0;
  for (const g of ALL) {
    const n = solvedOf(d, g.id), r = g.refs; done += n; total += g.total;
    r.tag.textContent = g.arena ? T("gh.arena") : g.tag; r.p.textContent = g[lang()];
    r.fill.style.width = Math.round((n / g.total) * 100) + "%"; r.a.classList.toggle("is-started", n > 0); r.a.classList.toggle("is-done", n >= g.total);
    r.meta.textContent = T("gh.levels", { n, t: g.total }); r.go.textContent = (n > 0 && n < g.total ? T("gh.resume") : T("gh.play")) + " →";
  }
  const dn = document.getElementById("ghDone"); if (dn) dn.textContent = `${done} / ${total}`;
}
document.addEventListener("fayad:langchange", () => { F?.i18n?.apply?.(); render(); });
render();

/* One click opens the game: instant pressed feedback, a short fade, and every further click while leaving is swallowed. */
{
  const grid = document.getElementById("ghGrid");
  const reset = () => { leaving = false; document.body.classList.remove("gh-leaving"); grid.querySelectorAll(".is-opening,.is-pressed").forEach((x) => { x.classList.remove("is-opening", "is-pressed"); x.removeAttribute("aria-busy"); }); };
  const cardOf = (e) => e.target.closest?.("a.gh-card");
  grid.addEventListener("pointerdown", (e) => { const a = cardOf(e); if (a && !leaving && e.button === 0) a.classList.add("is-pressed"); });
  const unpress = () => { if (!leaving) grid.querySelectorAll(".is-pressed").forEach((x) => x.classList.remove("is-pressed")); };
  grid.addEventListener("pointerup", unpress); grid.addEventListener("pointercancel", unpress); grid.addEventListener("pointerleave", unpress);
  const warmed = new Set();
  const warm = (e) => { const a = cardOf(e); if (!a || warmed.has(a.href)) return; warmed.add(a.href); const l = document.createElement("link"); l.rel = "prefetch"; l.href = a.href; document.head.appendChild(l); };
  grid.addEventListener("pointerover", warm); grid.addEventListener("focusin", warm);
  grid.addEventListener("click", (e) => {
    const a = cardOf(e); if (!a) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab / window: browser default
    e.preventDefault();
    if (leaving) return; // double / repeated click: ignored
    leaving = true; a.classList.add("is-opening"); a.classList.remove("is-pressed"); a.setAttribute("aria-busy", "true"); document.body.classList.add("gh-leaving");
    setTimeout(() => location.assign(a.href), reducedMotion() ? 0 : 170);
    setTimeout(reset, 6000); // navigation never started (offline, blocked): give the page back
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted || leaving) reset(); });
}

let scope = "all";
const NF = () => new Intl.NumberFormat(document.documentElement.lang === "en" ? "en" : "ar-EG");
let boardSeq = 0;
function skeleton(ol) { ol.textContent = ""; for (let i = 0; i < 5; i++) { const li = document.createElement("li"); li.className = "gh-sk"; li.setAttribute("aria-hidden", "true"); ol.appendChild(li); } }
async function board() {
  const ol = document.getElementById("lbList"); if (!ol) return;
  const my = ++boardSeq; ol.setAttribute("aria-busy", "true"); ol.dataset.scope = scope; if (!ol.children.length) skeleton(ol);
  const rows = await leaderboard(10, scope);
  if (my !== boardSeq) return; // a newer request (another tab or language) owns the list now
  ol.removeAttribute("aria-busy"); ol.textContent = "";
  const msg = document.getElementById("lbMsg");
  if (!rows) { msg.textContent = T("lb.off"); return; }
  msg.textContent = rows.length ? "" : T("lb.empty");
  const f = NF(), cell = (v) => (typeof v === "number" || /^\d+$/.test(String(v)) ? f.format(Number(v)) : "—");
  for (const r of rows) {
    const li = document.createElement("li"); const rank = Number(r.rank); li.dataset.rank = String(rank);
    if (rank <= 3) li.className = "top top-" + rank;
    if (r.is_me) { li.classList.add("me"); li.setAttribute("aria-current", "true"); }
    const rk = document.createElement("b"); rk.textContent = rank; rk.className = "gh-rk";
    const who = document.createElement("span"); who.className = "gh-who";
    const av = document.createElement("span"); av.className = "gh-av"; av.setAttribute("aria-hidden", "true");
    const nameText = r.display_name || T("lb.anon");
    // avatar_url is only present when its owner allows it (or it is the viewer's own); otherwise a neutral glyph is shown
    if (typeof r.avatar_url === "string" && /^https:\/\//.test(r.avatar_url)) { const im = document.createElement("img"); im.alt = ""; im.width = im.height = 40; im.loading = "lazy"; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.src = r.avatar_url; im.addEventListener("error", () => { im.remove(); av.classList.add("gh-av-n"); }, { once: true }); av.appendChild(im); }
    else av.classList.add("gh-av-n");
    const nm = document.createElement("span"); nm.className = "gh-nm"; nm.textContent = nameText;
    if (r.is_me) { const you = document.createElement("small"); you.textContent = T("lb.you"); nm.append(" ", you); }
    who.append(av, nm);
    const g = document.createElement("span"); g.className = "gh-c gh-c-g"; g.dataset.label = T("lb.c.games"); g.textContent = cell(r.game_points);
    const k = document.createElement("span"); k.className = "gh-c gh-c-k"; k.dataset.label = T("lb.c.learn"); k.textContent = cell(r.learn_points);
    const pt = document.createElement("em"); pt.className = "gh-c gh-c-t"; pt.dataset.label = T("lb.c.total"); pt.textContent = f.format(Number(r.points) || 0);
    li.append(rk, who, g, k, pt); ol.appendChild(li);
  }
}
document.querySelectorAll(".lb-tabs [data-scope]").forEach((b) => b.addEventListener("click", () => {
  scope = b.dataset.scope; document.querySelectorAll(".lb-tabs [data-scope]").forEach((x) => x.setAttribute("aria-selected", String(x === b))); board();
}));
document.addEventListener("fayad:langchange", board);
board();
document.addEventListener("fayad:cloudsync", render);
window.addEventListener("load", () => setTimeout(async () => { const r = await syncGames(); if (r.ok) { render(); board(); syncProgress().then((p) => { if (p && p.ok) board(); }); }  }, 1500), { once: true });
