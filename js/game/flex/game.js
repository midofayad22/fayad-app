/* Flex Quest — game screen. Real CSS in a sandboxed board; win = every crate matches the hidden reference layout. Progress: game id "flex", levels 1–58. */
const F = window.FAYAD;
import { read, award } from "/js/game/store.js";
import { upgradeEditor } from "/js/engine/editor.js";
import { deferredApply } from "/js/game/kit.js";
import { mountHowTo } from "/js/game/howto.js";
import { LEVELS, CHAPTERS, PARTS, BASE_POINTS } from "./levels.js";
import { makeBoard, compare } from "./board.js";
import { mountLab } from "./lab.js";

const DICT = {
  ar: { "fq.home": "الرئيسية", "fq.hub": "الألعاب", "fq.dash": "لوحة التقدم", "fq.name": "ميناء التخطيط · Layout Harbor", "fq.mission": "مهمتك", "fq.mapShort": "الخريطة", "fq.prev": "المرحلة السابقة", "fq.hintN": "تلميح ({a}/{b})", "fq.sub": "أنت مشرف الميناء: اكتب CSS حقيقيًا ورتّب الصناديق على الرصيف بـ Flexbox ثم في ساحة الحاويات بـ Grid.", "fq.tabLevels": "المراحل", "fq.tabLab": "المحاكي", "fq.partDone": "{a} من {b} مرحلة", "fq.open": "ابدأ", "fq.again": "أكمل", "fq.points": "نقاط اللعبة",
    "fq.note": "نقاط اللعبة تُحفظ على هذا الجهاز وتُحسب منفصلة عن نقاط الدروس: 10 نقاط لكل مرحلة تُحلّ لأول مرة (12 للمراحل المتقدمة)، و5 إضافية إن حللتها دون تلميح.",
    "fq.map": "← الخريطة", "fq.target": "الخطة (الهدف)", "fq.yours": "لوحتك", "fq.hint": "تلميح", "fq.sol": "أرني الحل", "fq.reset": "إعادة الضبط", "fq.learn": "تعلّم", "fq.won": "وصلت الشحنة!", "fq.alts": "طرق أخرى صحيحة", "fq.next": "المرحلة التالية",
    level: "المرحلة {n}", runOk: "تم التشغيل: كل الصناديق في مكانها.", runPart: "تم التشغيل: {a} من {b} صناديق في مكانها. قارن مع «الخطة» وعدّل.", runFail: "تعذّر تطبيق الكود. راجع الأقواس والفواصل المنقوطة.", placed: "{a} / {b} في مكانها", locked: "أنهِ المرحلة السابقة أولًا", noHint: "لا مزيد من التلميحات. جرّب «أرني الحل» إن علقت.", solShown: "هذا هو الحل المرجعي. اقرأه ثم اكتبه بنفسك لتفهمه.", pts: "+{p} نقطة", again: "حُلّت من قبل", allDone: "أنهيت كل المراحل! أنت مشرف الرصيف الأول 🏆",
    mapHint: "المرحلة {n} · {s}", done: "محلولة", stars: "{n} من 3 نجوم", starWhy: "نجمة لحلّ المرحلة، نجمة لحلّها دون تلميح أو كشف الحل، ونجمة لحلّ مختصر." },
  en: { "fq.home": "Home", "fq.hub": "Games", "fq.dash": "Progress dashboard", "fq.name": "Layout Harbor", "fq.mission": "Your mission", "fq.mapShort": "Map", "fq.prev": "Previous level", "fq.hintN": "Hint ({a}/{b})", "fq.sub": "You run the harbor: write real CSS to line crates up on the dock with Flexbox, then in the container yard with Grid.", "fq.tabLevels": "Levels", "fq.tabLab": "Simulator", "fq.partDone": "{a} of {b} levels", "fq.open": "Start", "fq.again": "Continue", "fq.points": "Game points",
    "fq.note": "Game points are saved on this device and counted separately from lesson points: 10 per level solved for the first time (12 for the advanced ones), plus 5 if solved without a hint.",
    "fq.map": "← Map", "fq.target": "The plan (target)", "fq.yours": "Your board", "fq.hint": "Hint", "fq.sol": "Show solution", "fq.reset": "Reset", "fq.learn": "Learn", "fq.won": "Cargo delivered!", "fq.alts": "Other valid ways", "fq.next": "Next level",
    level: "Level {n}", runOk: "Ran: every crate is in place.", runPart: "Ran: {a} of {b} crates are in place. Compare with the plan and adjust.", runFail: "Could not apply the code. Check braces and semicolons.", placed: "{a} / {b} in place", locked: "Finish the previous level first", noHint: "No more hints. Try 'Show solution' if you are stuck.", solShown: "This is the reference solution. Read it, then type it yourself to understand it.", pts: "+{p} points", again: "Already solved", allDone: "You finished every level! Harbor master 🏆",
    mapHint: "Level {n} · {s}", done: "solved", stars: "{n} of 3 stars", starWhy: "One star for solving, one for solving without a hint or the solution, one for a concise solution." },
};
F?.i18n?.extend({ ar: DICT.ar, en: DICT.en });
const lang = () => (F?.i18n?.lang === "en" ? "en" : "ar");
const T = (k, p = {}) => String(DICT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => p[x] ?? "");
const $ = (id) => document.getElementById(id);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const STAR_KEY = "fayad-fq-stars";
const readStars = () => { try { return JSON.parse(localStorage.getItem(STAR_KEY)) || {}; } catch { return {}; } };
const saveStars = (id, n) => { const d = readStars(); if ((d[id] || 0) < n) { d[id] = n; try { localStorage.setItem(STAR_KEY, JSON.stringify(d)); } catch { /* blocked */ } } };
const solvedMap = () => read().games.flex?.solved || {};
const unlocked = (n) => PARTS.some((p) => p.first === n) || !!solvedMap()[n - 1] || !!solvedMap()[n];
const starSvg = (on) => `<svg viewBox="0 0 24 24" class="${on ? "on" : ""}" aria-hidden="true"><path d="M12 2.8l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7l-5.9 3.1 1.2-6.5L2.5 9.7l6.6-.9z"/></svg>`;
const paintStars = (el, n) => { el.innerHTML = [0, 1, 2].map((i) => starSvg(i < n)).join(""); el.setAttribute("aria-label", T("stars", { n })); };
const decls = (css) => (String(css).replace(/\/\*[\s\S]*?\*\//g, "").match(/[\w-]+\s*:\s*[^;{}]+/g) || []).length;

let idx = 0, target = null, mine = null, targetRects = null, hintN = 0, hinted = false, solShown = false, solved = false, timer = 0, editorUp = false;
const lvl = () => LEVELS[idx];

function renderMap() {
  const d = read(), done = d.games.flex?.solved || {}, stars = readStars();
  $("fqPoints").textContent = d.points;
  const parts = $("fqParts"); parts.textContent = "";
  PARTS.forEach((p) => {
    const mine = LEVELS.filter((l) => (CHAPTERS.find((c) => c.id === l.chapter) || {}).part === p.id), n = mine.filter((l) => done[l.id]).length;
    const next = mine.find((l) => !done[l.id]) || mine[0];
    const a = document.createElement("a"); a.className = "fqg-part fqg-part-" + p.id; a.href = "#" + next.id;
    a.innerHTML = `<span class="fqg-part-k"></span><strong></strong><p></p><span class="fqg-part-bar"><i></i></span><small></small><em></em>`;
    a.querySelector(".fqg-part-k").textContent = p.id === "flex" ? "Flexbox" : "Grid";
    a.querySelector("strong").textContent = p.name[lang()]; a.querySelector("p").textContent = p.blurb[lang()];
    a.querySelector("i").style.width = Math.round((n / mine.length) * 100) + "%";
    a.querySelector("small").textContent = T("fq.partDone", { a: n, b: mine.length }); a.querySelector("em").textContent = n ? T("fq.again") : T("fq.open");
    parts.appendChild(a);
  });
  const box = $("fqChapters"); box.textContent = "";
  PARTS.forEach((p) => {
    const wrap = document.createElement("div"); wrap.className = "fqg-group fqg-group-" + p.id;
    const head = document.createElement("h2"); head.className = "fqg-parthead"; head.id = "part-" + p.id; head.textContent = p.name[lang()]; wrap.appendChild(head);
    const grid = document.createElement("div"); grid.className = "fqg-grid"; wrap.appendChild(grid);
    CHAPTERS.filter((c) => c.part === p.id).forEach((c, ci) => {
      const inChapter = LEVELS.filter((l) => l.chapter === c.id), solvedN = inChapter.filter((l) => done[l.id]).length;
      const sec = document.createElement("section"); sec.className = "fqg-chap" + (solvedN === inChapter.length ? " is-complete" : "");
      sec.innerHTML = `<header><b class="fqg-chap-n" aria-hidden="true">${ci + 1}</b><h3></h3><span class="fqg-chap-c" dir="ltr">${solvedN}/${inChapter.length}</span><p></p></header><div class="fqg-lv"></div>`;
      sec.querySelector("h3").textContent = c.name[lang()]; sec.querySelector("p").textContent = c.blurb[lang()];
      const row = sec.querySelector(".fqg-lv");
      inChapter.forEach((l) => {
        const b = document.createElement("a"); b.className = "fqg-node" + (done[l.id] ? " is-done" : "") + (unlocked(l.id) ? "" : " is-locked");
        b.href = "#" + l.id; b.setAttribute("aria-label", T("level", { n: l.id }) + (done[l.id] ? " · " + T("done") : unlocked(l.id) ? "" : " · " + T("locked")));
        if (!unlocked(l.id)) { b.setAttribute("aria-disabled", "true"); b.tabIndex = -1; b.addEventListener("click", (e) => e.preventDefault()); }
        b.innerHTML = `<b>${l.id}</b><span class="fqg-st">${[0, 1, 2].map((i) => starSvg(i < (stars[l.id] || (done[l.id] ? 1 : 0)))).join("")}</span>`;
        row.appendChild(b);
      });
      grid.appendChild(sec);
    });
    box.appendChild(wrap);
  });
}

/* The board is a 324×204 sandboxed page; it scales to the slot so it never clips on narrow phones or wastes space on wide screens. */
function fitBoards() { document.querySelectorAll(".fqg-slot").forEach((slot) => { const f = slot.querySelector("iframe"); if (!f || !slot.clientWidth) return; f.style.transform = "scale(" + (slot.clientWidth / 324).toFixed(4) + ")"; }); }
if (window.ResizeObserver) { const ro = new ResizeObserver(fitBoards); document.querySelectorAll(".fqg-slot").forEach((n) => ro.observe(n)); }
window.addEventListener("resize", fitBoards);
function show(screen) { $("fqMap").hidden = screen !== "map"; $("fqPlay").hidden = screen !== "play"; window.scrollTo(0, 0); }

async function openLevel(n) {
  const i = LEVELS.findIndex((l) => l.id === n); if (i < 0 || !unlocked(n)) { location.hash = ""; return; }
  idx = i; const l = lvl(); hintN = 0; hinted = false; solShown = false; solved = false;
  clearTimeout(timer); target?.destroy(); mine?.destroy();
  $("fqChap").textContent = (CHAPTERS.find((c) => c.id === l.chapter) || CHAPTERS[0]).name[lang()]; $("fqTitle").textContent = T("level", { n: l.id });
  $("fqBrief").textContent = l.brief[lang()]; $("fqTeach").textContent = l.teach[lang()];
  $("fqHintBox").hidden = true; $("fqHints").textContent = ""; hintLabel(); $("fqWin").hidden = true; $("fqMsg").textContent = ""; $("fqCount").textContent = ""; $("fqChips").textContent = "";
  $("fqPlay").dataset.part = (CHAPTERS.find((c) => c.id === l.chapter) || CHAPTERS[0]).part;
  paintStars($("fqStarsNow"), readStars()[l.id] || (solvedMap()[l.id] ? 1 : 0));
  show("play");
  target = makeBoard($("fqTarget"), l, { label: T("fq.target") }); mine = makeBoard($("fqMine"), l, { label: T("fq.yours") });
  fitBoards(); targetRects = await target.setCss(l.solution, false);
  setCode(l.start); await refresh(false);
}

function hintLabel() { const l = lvl(); $("fqHintLbl").textContent = hintN ? T("fq.hintN", { a: hintN, b: l.hints.length }) : T("fq.hint"); }
function setCode(css) {
  const ta = $("fqCss"); ta.value = css;
  if (!editorUp) { editorUp = true; upgradeEditor(ta, { language: "css", onRun: () => da.run(true) }); }
  da.reset(css);
}

async function refresh(animate = true) {
  const l = lvl(), run = $("fqRun"), r = await mine.setCss($("fqCss").value, animate);
  if (!r || !targetRects) { run.className = "fqg-runmsg is-bad"; run.textContent = T("runFail"); return; }
  const c = compare(r, targetRects); mine.mark(c.ok);
  const okN = c.ok.filter(Boolean).length;
  run.className = "fqg-runmsg " + (c.all ? "is-ok" : "is-part"); run.textContent = c.all ? T("runOk") : T("runPart", { a: okN, b: c.ok.length });
  $("fqCount").textContent = T("placed", { a: c.ok.filter(Boolean).length, b: c.ok.length });
  const L = "ABCDEF"; $("fqChips").innerHTML = c.ok.map((ok, i) => `<i class="${ok ? "ok" : ""}">${L[i]}</i>`).join("");
  if (c.all && !solved) win();
}

function win() {
  solved = true; const l = lvl(), css = $("fqCss").value;
  const r = award("flex", l.id, hinted || solShown, BASE_POINTS(l.id));
  const stars = 1 + (!hinted && !solShown ? 1 : 0) + (decls(css) <= decls(l.solution) + 1 ? 1 : 0);
  saveStars(l.id, stars); paintStars($("fqStarsNow"), Math.max(stars, readStars()[l.id] || 0)); paintStars($("fqWinStars"), stars);
  $("fqPoints").textContent = r.data.points; $("fqWinPts").textContent = r.earned ? T("pts", { p: r.earned }) : T("again");
  $("fqWinWhy").textContent = l.teach[lang()];
  const alts = $("fqAltList"); alts.textContent = ""; [l.solution, ...l.alts].forEach((a) => { const pre = document.createElement("pre"); pre.textContent = a; alts.appendChild(pre); });
  $("fqNext").hidden = idx >= LEVELS.length - 1; $("fqWin").hidden = false; mine.win();
  if (LEVELS.every((x) => r.data.games.flex?.solved[x.id])) $("fqMsg").textContent = T("allDone");
  $("fqWin").scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" });
  document.dispatchEvent(new CustomEvent("fayad:gamepoints", { detail: { points: r.data.points } }));
}

const runMsg = document.createElement("p"); runMsg.id = "fqRun"; runMsg.className = "fqg-runmsg"; runMsg.setAttribute("role", "status"); runMsg.textContent = ""; $("fqCss").parentElement.appendChild(runMsg);
const da = deferredApply({ ta: $("fqCss"), host: $("fqCss").parentElement, apply: () => refresh(true), key: "fy-auto-preview", btnClass: "fqg-btn primary", label: lang() === "en" ? "Run" : "تشغيل" });
$("fqHint").addEventListener("click", () => {
  const l = lvl(); if (hintN >= l.hints.length) { $("fqMsg").textContent = T("noHint"); return; }
  hinted = true; $("fqHintBox").hidden = false; const li = document.createElement("li"); li.textContent = l.hints[hintN++][lang()]; if (/[;{]/.test(li.textContent)) li.dir = "ltr"; $("fqHints").appendChild(li); hintLabel();
});
$("fqSol").addEventListener("click", () => { solShown = true; $("fqMsg").textContent = T("solShown"); setCode(lvl().solution); refresh(true); });
$("fqReset").addEventListener("click", () => { setCode(lvl().start); $("fqMsg").textContent = ""; refresh(true); });
const step = (d) => { const j = idx + d; if (LEVELS[j]) location.hash = "#" + LEVELS[j].id; };
$("fqPrev").addEventListener("click", () => step(-1)); $("fqNextTop").addEventListener("click", () => step(1));
$("fqNext").addEventListener("click", () => { location.hash = "#" + LEVELS[Math.min(idx + 1, LEVELS.length - 1)].id; });
const toMap = () => { location.hash = ""; };
$("fqBack").addEventListener("click", toMap); $("fqToMap").addEventListener("click", toMap);

function route() { const n = Number(location.hash.slice(1)); if (n) openLevel(n); else { renderMap(); show("map"); if (location.hash === "#lab") { tab("lab"); setTimeout(() => $("fqTabLab").scrollIntoView({ block: "start" }), 250); } } }
window.addEventListener("hashchange", route);
document.addEventListener("fayad:langchange", () => { if (!$("fqPlay").hidden) { const keep = $("fqCss").value; openLevel(lvl().id).then(() => { setCode(keep); refresh(false); }); } else renderMap(); });
let lab = null;
function tab(k) {
  const isLab = k === "lab"; $("fqTabLevels").setAttribute("aria-selected", String(!isLab)); $("fqTabLab").setAttribute("aria-selected", String(isLab));
  $("fqLevelsPane").hidden = isLab; $("fqLabPane").hidden = !isLab;
  if (isLab && !lab) lab = mountLab($("fqLabPane"));
}
$("fqTabLevels").addEventListener("click", () => tab("levels")); $("fqTabLab").addEventListener("click", () => tab("lab"));
document.addEventListener("fayad:langchange", () => lab?.repaint());
window.__fq = { LEVELS, makeBoard, compare };
route();

{ const map = $("fqMap"); mountHowTo({ host: map, before: map.querySelector(".fqg-hero")?.nextElementSibling || null, key: "flex", titles: { ar: "كيف تلعب؟", en: "How to play" }, steps: [
  { ar: "انظر إلى «الخطة (الهدف)»: هذا ترتيب الصناديق المطلوب.", en: "Look at the target board: that is the layout you need." },
  { ar: "اكتب CSS (مثل display:flex و justify-content) في المحرر.", en: "Type CSS (display:flex, justify-content…) in the editor." },
  { ar: "اضغط «تشغيل» أو Ctrl+Enter لتتحرك الصناديق، حتى تطابق الخطة.", en: "Press Run or Ctrl+Enter to move the boxes until they match the target." } ] }); }
