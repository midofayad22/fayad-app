import { read, solvedOf } from "/js/game/store.js";
import { leaderboard, syncGames, syncProgress } from "/js/engine/cloud.js";
const F = window.FAYAD;
const ARENA = [
  { id: "html", name: "HTML", ar: "ابنِ صفحات سليمة الدلالة وسهلة الوصول وأصلح أخطاءها.", en: "Build semantic, accessible pages and fix their bugs." },
  { id: "css", name: "CSS", ar: "تخطيطات Flexbox وGrid وتصميم متجاوب وحركة بقياسات حقيقية.", en: "Flexbox and Grid layouts, responsive design and motion, graded by real measurements." },
  { id: "js", name: "JavaScript", ar: "منطق وتصحيح أخطاء وإغلاقات وDOM ووعود وخوارزميات سريعة.", en: "Logic, debugging, closures, the DOM, promises and fast algorithms." },
].map((t) => ({ ...t, arena: true, href: `/play/${t.id}-arena.html`, total: 20, tag: "20 · " }));
const GAMES = [
  { id: "flex", href: "/play/flex-quest.html", name: "Flex Quest", total: 24, tag: "CSS", ar: "اكتب CSS Flexbox حقيقيًا في 24 مرحلة وشاهد الصناديق تتحرك.", en: "Write real Flexbox CSS across 24 levels and watch the crates move." },
  { id: "sel", href: "/play/selector-quest.html", name: "Selector Quest", total: 24, tag: "CSS", ar: "اكتب محددات CSS حقيقية على DOM فعلي وراقب الرادار يضيء ما أصبته.", en: "Write real CSS selectors on a live DOM and watch the radar light up what you hit." },
  { id: "adventure", href: "/play/adventure.html", name: "FAYAD Grand Adventure", total: 120, tag: "JavaScript", ar: "قُد البطل بالكتل عبر 120 مستوى: تسلسل وحلقات وشروط ودوال.", en: "Guide the hero with blocks through 120 levels: sequences, loops, conditions and functions." },
  { id: "zombie", href: "/play/zombie.html", name: "Zombie Survival", total: 15, tag: "HTML · CSS · JS", ar: "دافع عن الناجين بكود حقيقي: Flexbox وGrid وposition وtransition، ونماذج HTML الدلالية، وأحداث JavaScript — 15 مهمة.", en: "Defend the survivors with real code: Flexbox, Grid, position, transitions, semantic HTML forms and JavaScript events — 15 missions." },
];
const DICT = {
  ar: { "lb.t.all": "الترتيب الشامل", "lb.t.games": "الألعاب", "lb.t.learn": "المسارات والمستويات", "lb.c.player": "اللاعب", "lb.c.games": "الألعاب", "lb.c.learn": "المسارات", "lb.c.total": "المجموع", "lb.you": "(أنت)", "gh.title": "مركز الألعاب", "gh.sub": "تعلّم باللعب: ألغاز قصيرة بمراحل متدرجة، والتحقق منها فوري. نقاطك تُحفظ على هذا الجهاز.", "gh.note": "مسارات التحديات المتبقية قيد الإعداد ولن تظهر هنا قبل أن تعمل وتُختبر فعلًا.", "fq.points": "نقاط اللعبة", "fq.home": "الرئيسية", "fq.dash": "لوحة التقدم", "fq.hub": "الألعاب", "gh.play": "العب", "gh.arena": "تحديات برمجية", "gh.levels": "{n} من {t} مراحل", "lb.title": "لوحة الترتيب", "lb.note": "الترتيب يجمع نقاط الألعاب والدروس والتقييمات النهائية وإنهاء المسارات. النقاط تُحسب على الخادم من قواعد ثابتة وبحدّ للمعدّل، لكن الخادم لا يستطيع إعادة تشغيل كودك للتأكد من الحل، فالترتيب ودّي وليس مسابقة محمية بالكامل.", "lb.in": "سجّل الدخول لتظهر في اللوحة ويُحفظ تقدمك.", "lb.empty": "لا يوجد لاعبون بعد. كن الأول!", "lb.off": "تعذّر تحميل اللوحة الآن.", "lb.anon": "لاعب", "lb.pts": "نقطة" },
  en: { "lb.t.all": "Overall", "lb.t.games": "Games", "lb.t.learn": "Tracks & levels", "lb.c.player": "Player", "lb.c.games": "Games", "lb.c.learn": "Tracks", "lb.c.total": "Total", "lb.you": "(you)", "gh.title": "Games hub", "gh.sub": "Learn by playing: short puzzles with growing levels and instant checking. Your points stay on this device.", "gh.note": "The remaining challenge tracks are in the works and will not be listed until they run and are tested.", "fq.points": "Game points", "fq.home": "Home", "fq.dash": "Progress dashboard", "fq.hub": "Games", "gh.play": "Play", "gh.arena": "Coding challenges", "gh.levels": "{n} of {t} levels", "lb.title": "Leaderboard", "lb.note": "The ranking adds up game points, lessons, final assessments and finished tracks. Points are computed on the server from fixed rules and rate-limited, but the server cannot re-run your code to confirm a solve, so the ranking is friendly, not a fully cheat-proof contest.", "lb.in": "Sign in to appear on the board and keep your progress.", "lb.empty": "No players yet. Be the first!", "lb.off": "Could not load the board right now.", "lb.anon": "Player", "lb.pts": "pts" },
};
F?.i18n?.extend(DICT);
const lang = () => (F?.i18n?.lang === "en" ? "en" : "ar");
const T = (k, p = {}) => String(DICT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => p[x] ?? "");
function render() {
  const d = read();
  document.getElementById("ghPoints").textContent = d.points;
  const ul = document.getElementById("ghGrid"); ul.textContent = "";
  for (const g of [...ARENA, ...GAMES]) {
    const n = solvedOf(d, g.id), li = document.createElement("li"), a = document.createElement("a");
    a.href = g.href; a.className = "gh-card"; a.dataset.game = g.id;
    const vis = document.createElement("span"); vis.className = "gh-vis"; vis.setAttribute("aria-hidden", "true");
    const glyph = document.createElement("b"); glyph.textContent = ({ html: "</>", css: "{ }", js: "JS", flex: "⇆", sel: ".#", adventure: "▶", zombie: "Z" })[g.id] || g.name.slice(0, 2); vis.append(glyph, document.createElement("i"), document.createElement("i"), document.createElement("i"));
    const tag = document.createElement("span"); tag.className = "gh-tag"; tag.textContent = g.arena ? T("gh.arena") : g.tag;
    const h = document.createElement("h2"); h.textContent = g.name;
    const p = document.createElement("p"); p.textContent = g[lang()];
    const bar = document.createElement("span"); bar.className = "gh-bar"; const fill = document.createElement("i"); fill.style.width = Math.round((n / g.total) * 100) + "%"; bar.appendChild(fill);
    const meta = document.createElement("span"); meta.className = "gh-meta"; meta.textContent = T("gh.levels", { n, t: g.total });
    const go = document.createElement("span"); go.className = "gh-go"; go.textContent = T("gh.play") + " →";
    a.append(vis, tag, h, p, bar, meta, go); li.appendChild(a); ul.appendChild(li);
  }
}
document.addEventListener("fayad:langchange", () => { F?.i18n?.apply?.(); render(); });
render();

let scope = "all";
const NF = () => new Intl.NumberFormat(document.documentElement.lang === "en" ? "en" : "ar-EG");
async function board() {
  const ol = document.getElementById("lbList"); if (!ol) return;
  const rows = await leaderboard(10, scope); ol.textContent = "";
  const msg = document.getElementById("lbMsg");
  if (!rows) { msg.textContent = T("lb.off"); return; }
  msg.textContent = rows.length ? "" : T("lb.empty");
  const f = NF(), cell = (v) => (typeof v === "number" || /^\d+$/.test(String(v)) ? f.format(Number(v)) : "—");
  for (const r of rows) {
    const li = document.createElement("li"); const rank = Number(r.rank); li.dataset.rank = String(rank);
    if (rank <= 3) li.className = "top top-" + rank;
    if (r.is_me) li.classList.add("me");
    const rk = document.createElement("b"); rk.textContent = rank;
    const who = document.createElement("span"); who.className = "gh-who";
    const av = document.createElement("span"); av.className = "gh-av"; av.setAttribute("aria-hidden", "true");
    const nameText = r.display_name || T("lb.anon");
    // avatar_url is only present when its owner allows it (or it is the viewer's own); otherwise a neutral glyph is shown
    if (typeof r.avatar_url === "string" && /^https:\/\//.test(r.avatar_url)) { const im = document.createElement("img"); im.alt = ""; im.width = im.height = 40; im.loading = "lazy"; im.decoding = "async"; im.referrerPolicy = "no-referrer"; im.src = r.avatar_url; im.addEventListener("error", () => { im.remove(); av.classList.add("gh-av-n"); }, { once: true }); av.appendChild(im); }
    else av.classList.add("gh-av-n");
    const nm = document.createElement("span"); nm.className = "gh-nm"; nm.textContent = nameText;
    if (r.is_me) { const you = document.createElement("small"); you.textContent = T("lb.you"); nm.append(" ", you); }
    who.append(av, nm);
    const g = document.createElement("span"); g.className = "gh-c gh-c-g"; g.textContent = cell(r.game_points);
    const k = document.createElement("span"); k.className = "gh-c gh-c-k"; k.textContent = cell(r.learn_points);
    const pt = document.createElement("em"); pt.className = "gh-c gh-c-t"; pt.textContent = f.format(Number(r.points) || 0);
    li.append(rk, who, g, k, pt); ol.appendChild(li);
  }
}
document.querySelectorAll(".lb-tabs [data-scope]").forEach((b) => b.addEventListener("click", () => {
  scope = b.dataset.scope; document.querySelectorAll(".lb-tabs [data-scope]").forEach((x) => x.setAttribute("aria-selected", String(x === b))); board();
}));
document.addEventListener("fayad:langchange", board);
board();
document.addEventListener("fayad:cloudsync", render);
window.addEventListener("load", () => setTimeout(async () => { const r = await syncGames(); if (r.ok) { render(); board(); syncProgress().then((p) => { if (p && p.ok) board(); }); } else if (r.reason === "signed-out") document.getElementById("lbMsg").textContent = T("lb.in"); }, 1500), { once: true });
