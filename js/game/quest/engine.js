/*
  JavaScript Career Quest — engine.
  Worlds -> level cards -> a stage per level. Level types: code (the sandboxed runner, authored checks), quiz, predict (what prints?),
  decide (pick the best fix, every option explained), bug (click the faulty line, then the fix), order (arrange steps/lines),
  fill (complete the code), review (select every real issue in a pull request).
  Progress uses the shared store (award(game "js", level n)) which the existing cloud sync already mirrors; nothing here touches scoring rules or the schema.
*/
import { create as createRunner } from "/js/playground/playground.js";
import { upgradeEditor } from "/js/engine/editor.js";
import { read, award } from "/js/game/store.js";
import { filesFor, parseChecks, nearMiss } from "/js/game/challenge-lib.js";
import { CHALLENGES } from "/js/game/challenges/js.js";
import { META as CODE_META, DIFF } from "/js/game/interview-meta.js";
import { WORLDS, LEVELS as CONTENT, RANKS } from "/js/game/quest/worlds.js";
import { h, codeBlock, seeded } from "/js/game/quest/ui.js";
import { DICT } from "/js/game/quest/dict.js";

const F = window.FAYAD, GAME = "js";
F?.i18n?.extend(DICT);
const lang = () => (F?.i18n?.lang === "en" ? "en" : "ar");
const T = (k, p = {}) => String(DICT[lang()][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => p[x] ?? "");
const L = (o) => (o == null ? "" : typeof o === "string" ? o : o[lang()] ?? o.ar ?? "");
const $ = (id) => document.getElementById(id);
const NF = () => new Intl.NumberFormat(lang() === "en" ? "en" : "ar-EG-u-nu-latn");
const BASE = { easy: 10, medium: 15, hard: 20, master: 25 };

/* ---------- level registry ---------- */
const BY = new Map();
CHALLENGES.forEach((c, i) => { const m = CODE_META[c.id] || { kind: "build", diff: "medium", ticket: null }; BY.set(i + 1, { n: i + 1, type: "code", diff: m.diff, src: m.kind, ch: c, title: c.title, story: m.ticket, goal: c.goal }); });
for (const lv of CONTENT) BY.set(lv.n, lv);
const worldOf = new Map(); WORLDS.forEach((w) => w.levels.forEach((n) => worldOf.set(n, w.id)));
const lvlOf = (n) => BY.get(n);
const doneMap = () => read().games[GAME]?.solved || {};
const wSolved = (w) => { const d = doneMap(); return w.levels.filter((n) => d[n] && BY.has(n)).length; };
const wTotal = (w) => w.levels.filter((n) => BY.has(n)).length;

let curW = WORLDS[0].id, cur = null, runner = null, runToken = 0, areas = {}, hints = 0, wrongs = 0, finished = false;

/* ---------- hero + rank ---------- */
function paintHero() {
  const d = read(), solved = Object.keys(doneMap()).filter((n) => BY.has(Number(n))).length, total = BY.size;
  let rk = RANKS[0]; for (const r of RANKS) if (solved >= r.min) rk = r;
  const nx = RANKS.find((r) => r.min > solved);
  $("qRank").textContent = L(rk.t); $("qSolved").textContent = NF().format(solved); $("qTotal").textContent = "/ " + NF().format(total);
  const from = rk.min, to = nx ? nx.min : total, pct = nx ? Math.round(((solved - from) / (to - from)) * 100) : 100;
  $("qBar").style.setProperty("--p", pct + "%"); $("qNext").textContent = nx ? T("toNext", { n: NF().format(nx.min - solved), r: L(nx.t) }) : T("topRank");
  $("qPts").textContent = NF().format(d.points);
  const ladder = $("qLadder");
  if (ladder) { ladder.textContent = ""; RANKS.forEach((r) => { const li = h("li", solved >= r.min ? "on" : ""); if (r === rk) li.setAttribute("aria-current", "step"); li.append(h("i"), h("span", "", L(r.t))); ladder.appendChild(li); }); }
  const st = streak(); $("qStreak").textContent = NF().format(st); $("qStreakBox").classList.toggle("is-hot", st > 0);
  const nxt = nextOpen(); const cb = $("qCont"); cb.hidden = !nxt; if (nxt) { cb.textContent = (solved ? T("continue") : T("start")) + " ›"; cb.onclick = () => openStage(nxt); }
}
/* consecutive days (ending today or yesterday) on which the player solved at least one level */
function streak() {
  const days = new Set(); const dk = (t) => { const x = new Date(t); return x.getFullYear() * 10000 + (x.getMonth() + 1) * 100 + x.getDate(); };
  for (const v of Object.values(doneMap())) if (v && v.at) days.add(dk(v.at));
  let n = 0; const t = new Date(); if (!days.has(dk(t))) t.setDate(t.getDate() - 1);
  while (days.has(dk(t))) { n++; t.setDate(t.getDate() - 1); }
  return n;
}
function nextOpen() { const d = doneMap(); for (const w of WORLDS) for (const n of w.levels) if (BY.has(n) && !d[n]) return n; return 0; }
function ring(p) { const r = h("span", "qw-ring"); r.style.setProperty("--p", p + "%"); r.appendChild(h("b", "", p + "%")); return r; }
function paintWorlds() {
  const box = $("qWorlds"); box.textContent = "";
  WORLDS.forEach((w, i) => {
    const s = wSolved(w), t = wTotal(w), p = t ? Math.round((s / t) * 100) : 0;
    const b = h("button", "qw" + (w.id === curW ? " is-on" : "")); b.type = "button"; b.style.setProperty("--wc", w.c); b.dataset.w = w.id; b.setAttribute("aria-pressed", String(w.id === curW));
    const g = h("span", "qw-g", w.g); g.dir = "ltr"; g.setAttribute("aria-hidden", "true");
    const tx = h("span", "qw-t"); tx.append(h("strong", "", `${NF().format(i + 1)}. ${L(w.t)}`), h("small", "", `${NF().format(s)}/${NF().format(t)} · ${L(w.tag)}`));
    b.append(g, tx, ring(p)); b.addEventListener("click", () => { curW = w.id; history.replaceState(null, "", `?w=${w.id}`); paintWorlds(); paintWorld(); $("qWorld").scrollIntoView({ block: "nearest", behavior: "smooth" }); });
    box.appendChild(b);
  });
}
const TYPE_IC = { code: "{ }", quiz: "?", predict: "▶", decide: "⚖", bug: "🐞", order: "⇅", fill: "▭", review: "✔" };
function paintWorld() {
  const w = WORLDS.find((x) => x.id === curW) || WORLDS[0], box = $("qWorld"); box.textContent = ""; box.style.setProperty("--wc", w.c);
  const head = h("header", "qwh"); const g = h("span", "qwh-g", w.g); g.dir = "ltr";
  const tx = h("div", "qwh-t"); tx.append(h("p", "qwh-k", L(w.tag)), h("h2", "", L(w.t)), h("p", "qwh-s", L(w.story)));
  head.append(g, tx); box.appendChild(head);
  const done = doneMap(), grid = h("ol", "qgrid"); let first = true;
  w.levels.filter((n) => BY.has(n)).forEach((n, i) => {
    const lv = lvlOf(n), isDone = !!done[n]; const li = h("li", "");
    const a = h("button", "qcard" + (isDone ? " is-done" : "") + (!isDone && first ? " is-next" : "")); a.type = "button"; a.dataset.n = String(n); a.dataset.df = lv.diff; a.dataset.type = lv.type;
    if (!isDone && first) first = false;
    const top = h("span", "qcard-top"); top.append(h("span", "qcard-no", NF().format(i + 1)), h("span", "qcard-ty", `${TYPE_IC[lv.type] || "•"} ${T("ty." + lv.type)}`), h("span", "qcard-ck", isDone ? "✓" : ""));
    a.append(top, h("strong", "qcard-t", L(lv.title)));
    const go = h("span", "qcard-go"); go.setAttribute("aria-hidden", "true"); go.append(h("b", "", `+${BASE[lv.diff] || 10}`), h("i", "", isDone ? "✓" : "▶")); a.appendChild(go);
    const meta = h("span", "qcard-m"); meta.append(h("span", "qdf", L(DIFF[lv.diff])), h("span", "", srcLabel(lv))); a.appendChild(meta);
    a.addEventListener("click", () => openStage(n)); li.appendChild(a); grid.appendChild(li);
  });
  box.appendChild(grid);
}
const srcLabel = (lv) => (lv.org ? L(lv.org) : T("src." + (lv.src || "build")));

/* ---------- stage ---------- */
function openStage(n, push = true) {
  const lv = lvlOf(n); if (!lv) return; stopRunner(); runToken++; cur = lv; hints = 0; wrongs = 0; finished = false; areas = {};
  curW = worldOf.get(n) || curW;
  if (push) history.pushState({ n }, "", `?w=${curW}&l=${n}`);
  $("qBrowse").hidden = true; const st = $("qStage"); st.hidden = false; st.textContent = ""; st.style.setProperty("--wc", (WORLDS.find((w) => w.id === curW) || WORLDS[0]).c);
  const w = WORLDS.find((x) => x.id === curW), list = w.levels.filter((x) => BY.has(x)), pos = list.indexOf(n);
  /* top bar */
  const top = h("div", "qs-top"); const back = h("button", "qs-back", "← " + T("back")); back.type = "button"; back.addEventListener("click", closeStage);
  const crumb = h("span", "qs-crumb", `${L(w.t)} · ${NF().format(pos + 1)}/${NF().format(list.length)}`);
  const nav = h("span", "qs-nav"); const pv = h("button", "qs-arrow", "‹"), nx = h("button", "qs-arrow", "›"); pv.type = nx.type = "button"; pv.setAttribute("aria-label", T("prev")); nx.setAttribute("aria-label", T("next"));
  pv.disabled = pos <= 0; nx.disabled = pos >= list.length - 1; pv.addEventListener("click", () => openStage(list[pos - 1])); nx.addEventListener("click", () => openStage(list[pos + 1])); nav.append(pv, nx);
  top.append(back, crumb, nav);
  /* title row */
  const tr = h("div", "qs-title"); tr.append(h("h2", "", L(lv.title)));
  const chips = h("div", "qs-chips"); chips.append(h("span", "qchip qchip-ty", `${TYPE_IC[lv.type] || ""} ${T("ty." + lv.type)}`), h("span", "qchip qdf", L(DIFF[lv.diff])), h("span", "qchip", srcLabel(lv)));
  if (lv.year) chips.appendChild(h("span", "qchip qchip-y", String(lv.year))); chips.appendChild(h("span", "qchip qchip-p", `+${BASE[lv.diff] || 10} ${T("pt")}`));
  tr.appendChild(chips);
  /* body: ticket + work area */
  const body = h("div", "qs-body" + (lv.type === "code" ? " is-code" : "")); const side = h("aside", "qs-side"), main = h("section", "qs-main"); main.id = "qMain2";
  side.appendChild(ticket(lv)); body.append(side, main);
  st.append(top, tr, body); const fb = h("div", "qs-fb"); fb.id = "qFb"; fb.hidden = true; fb.setAttribute("role", "status"); body.append(fb);
  ({ code: renderCode, quiz: renderChoice, predict: renderChoice, decide: renderChoice, bug: renderBug, order: renderOrder, fill: renderFill, review: renderReview })[lv.type](lv, main, side);
  if (lv.hint && lv.type !== "code") hintBtn(side, lv.hint);
  st.scrollIntoView({ block: "start" }); try { st.querySelector("h2").focus?.(); } catch { /* ignore */ }
  document.dispatchEvent(new CustomEvent("fayad:quest-open", { detail: { n } }));
}
function closeStage(push = true) {
  stopRunner(); runToken++; cur = null; $("qStage").hidden = true; $("qStage").textContent = ""; $("qBrowse").hidden = false;
  if (push) history.pushState({}, "", `?w=${curW}`); paintHero(); paintWorlds(); paintWorld();
}
function persona(lv) {
  const P = {
    interview: [{ ar: "مها", en: "Maha" }, { ar: "مهندسة توظيف", en: "Hiring engineer" }, "#7c3aed"], incident: [{ ar: "خالد", en: "Khaled" }, { ar: "مناوب الإنتاج", en: "On-call engineer" }, "#e11d48"],
    ticket: [{ ar: "سارة", en: "Sara" }, { ar: "قائدة الفريق التقني", en: "Tech lead" }, "#0d9488"], pr: [{ ar: "يوسف", en: "Youssef" }, { ar: "مراجع الكود", en: "Code reviewer" }, "#2563eb"],
    freelance: [{ ar: "العميل", en: "The client" }, { ar: "عميل فريلانس", en: "Freelance client" }, "#d97706"], bug: [{ ar: "نور", en: "Nour" }, { ar: "فريق الجودة QA", en: "QA engineer" }, "#db2777"],
    learn: [{ ar: "المدرّب", en: "Coach" }, { ar: "مدرّب FAYBIT", en: "FAYBIT coach" }, "#0891b2"], build: [{ ar: "سارة", en: "Sara" }, { ar: "قائدة الفريق التقني", en: "Tech lead" }, "#0d9488"],
    api: [{ ar: "عمر", en: "Omar" }, { ar: "مهندس الخلفية", en: "Backend engineer" }, "#4f46e5"], dom: [{ ar: "ليلى", en: "Layla" }, { ar: "مصممة الواجهة", en: "UI designer" }, "#c026d3"],
    output: [{ ar: "نور", en: "Nour" }, { ar: "فريق الجودة QA", en: "QA engineer" }, "#db2777"],
  };
  const p = lv.who ? [lv.who.n, lv.who.r, lv.who.c || "#0d9488"] : P[lv.src] || P.learn; return { n: L(p[0]), r: L(p[1]), c: p[2] };
}
function ticket(lv) {
  const p = persona(lv), box = h("div", "qt"); const av = h("span", "qt-av", p.n.charAt(0).toUpperCase()); av.style.background = p.c; av.setAttribute("aria-hidden", "true");
  const who = h("div", "qt-who"); who.append(h("strong", "", p.n), h("small", "", p.r));
  const hd = h("div", "qt-h"); hd.append(av, who);
  const msg = h("div", "qt-msg"); const story = L(lv.story) || L(lv.type === "code" ? lv.ch.brief : "");
  msg.appendChild(h("p", "", story));
  if (lv.type === "code") { msg.appendChild(h("p", "qt-brief", L(lv.ch.brief))); }
  box.append(hd, msg); return box;
}
function hintBtn(side, hint) {
  const b = h("button", "qs-hint", "💡 " + T("hint")); b.type = "button"; const out = h("p", "qs-hintout"); out.hidden = true;
  b.addEventListener("click", () => { hints = 1; out.hidden = false; out.textContent = L(hint); b.disabled = true; }); side.append(b, out);
}

/* ---------- feedback / win ---------- */
function feedback(ok, text, why, real) {
  const fb = $("qFb"); fb.hidden = false; fb.textContent = ""; fb.className = "qs-fb " + (ok ? "ok" : "bad");
  fb.appendChild(h("strong", "qs-fb-t", ok ? T("right") : T("wrong"))); if (text) fb.appendChild(h("p", "", text));
  if (why) { fb.appendChild(h("h3", "", T("why"))); fb.appendChild(h("p", "", why)); }
  if (real) { const r = h("div", "qs-real"); r.append(h("b", "", T("real")), h("span", "", real)); fb.appendChild(r); }
  if (ok) { const pts = $("qFb").querySelector(".qs-pts"); void pts; }
  fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
function solveNow(extra) {
  if (finished) return; finished = true;
  const r = award(GAME, cur.n, hints > 0 || wrongs > 0, BASE[cur.diff] || 10); paintHero();
  const w = WORLDS.find((x) => x.id === curW), list = w.levels.filter((x) => BY.has(x)), pos = list.indexOf(cur.n);
  feedback(true, r.earned ? T("earned", { p: r.earned }) : T("again"), L(extra?.why ?? cur.why ?? cur.ch?.explain), L(extra?.real ?? cur.real));
  const fb = $("qFb"), row = h("div", "qs-fb-act");
  if (extra?.near) { const nt = h("p", "qs-near"); nt.append(h("b", "", "ℹ︎ "), T("near")); fb.appendChild(nt); }
  if (pos < list.length - 1) { const nx = h("button", "qs-btn qs-btn-p", T("nextLevel") + " ›"); nx.type = "button"; nx.addEventListener("click", () => openStage(list[pos + 1])); row.appendChild(nx); }
  else { const done = h("button", "qs-btn qs-btn-p", T("worldDone")); done.type = "button"; done.addEventListener("click", () => closeStage()); row.appendChild(done); }
  const bk = h("button", "qs-btn", T("backToMap")); bk.type = "button"; bk.addEventListener("click", () => closeStage()); row.appendChild(bk); fb.appendChild(row);
  fb.classList.add("is-win");
}
function miss(text, extra) { wrongs++; feedback(false, text, extra && L(extra)); }

/* ---------- choice types: quiz / predict / decide ---------- */
function renderChoice(lv, main) {
  main.appendChild(h("h3", "qs-q", L(lv.q)));
  if (lv.code) main.appendChild(codeBlock(lv.code, { label: "JavaScript" }));
  const grid = h("div", "qopts"); grid.setAttribute("role", "radiogroup");
  const order = seeded(lv.options.map((_, i) => i), lv.n * 31 + 5);
  order.forEach(([i], k) => {
    const o = lv.options[i], b = h("button", "qopt"); b.type = "button"; b.dataset.i = String(i); b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false");
    b.appendChild(h("span", "qopt-k", String.fromCharCode(65 + k)));
    const t = o.c != null ? (() => { const c = h("code", "qopt-c", o.c); c.dir = "ltr"; return c; })() : h("span", "qopt-t", L(o.t));
    b.appendChild(t);
    b.addEventListener("click", () => {
      if (finished || b.disabled) return;
      if (i === lv.answer) { b.classList.add("is-ok"); b.setAttribute("aria-checked", "true"); if (o.why) grid.dataset.why = L(o.why); grid.querySelectorAll(".qopt").forEach((x) => (x.disabled = true)); solveNow({ why: lv.why }); }
      else { b.classList.add("is-bad"); b.disabled = true; miss(o.why ? L(o.why) : T("tryAgain")); }
    });
    grid.appendChild(b);
  });
  main.appendChild(grid);
}

/* ---------- bug: click the faulty line, then pick the fix ---------- */
function renderBug(lv, main) {
  main.appendChild(h("h3", "qs-q", L(lv.q) || T("bug.q")));
  const step = h("p", "qs-step", T("bug.s1")); main.appendChild(step); let picked = null;
  const box = codeBlock(lv.code, { label: "JavaScript", onLine: (n, el) => {
    if (finished || box.dataset.lock) return;
    if (lv.bad.includes(n)) { box.dataset.lock = "1"; el.classList.add("is-found"); picked = n; step.textContent = T("bug.s2"); showFixes(); feedbackClear(); }
    else { el.classList.add("is-miss"); miss(T("bug.notThere")); setTimeout(() => el.classList.remove("is-miss"), 700); }
  } });
  main.appendChild(box);
  const fx = h("div", "qopts"); fx.hidden = true; main.appendChild(fx);
  function showFixes() {
    fx.hidden = false; fx.appendChild(h("h4", "qs-sub", T("bug.fix")));
    seeded(lv.fixes.map((_, i) => i), lv.n * 17 + 3).forEach(([i], k) => {
      const o = lv.fixes[i], b = h("button", "qopt"); b.type = "button"; b.appendChild(h("span", "qopt-k", String.fromCharCode(65 + k)));
      const c = h("code", "qopt-c", o.c); c.dir = "ltr"; b.appendChild(c);
      b.addEventListener("click", () => { if (finished || b.disabled) return;
        if (i === lv.fix) { b.classList.add("is-ok"); fx.querySelectorAll(".qopt").forEach((x) => (x.disabled = true)); solveNow({ why: lv.why }); }
        else { b.classList.add("is-bad"); b.disabled = true; miss(o.why ? L(o.why) : T("tryAgain")); } });
      fx.appendChild(b);
    });
  }
  void picked;
}
function feedbackClear() { const fb = $("qFb"); fb.hidden = true; fb.textContent = ""; }

/* ---------- order: tap items in the right sequence ---------- */
function renderOrder(lv, main) {
  main.appendChild(h("h3", "qs-q", L(lv.q)));
  const items = lv.items.map((it, i) => ({ i, it })); const shuf = seeded(items, lv.n * 13 + 1).map(([x]) => x);
  const pool = h("div", "qo-pool"), seq = h("ol", "qo-seq"); seq.setAttribute("aria-label", T("order.yours")); let picked = [];
  const mk = (x) => { const b = h("button", "qo-it"); b.type = "button"; b.dataset.i = String(x.i); if (x.it.c != null) { const c = h("code", "", x.it.c); c.dir = "ltr"; b.appendChild(c); } else b.appendChild(h("span", "", L(x.it))); return b; };
  shuf.forEach((x) => { const b = mk(x); b.addEventListener("click", () => { if (finished) return; picked.push(x.i); b.disabled = true; render(); }); x.btn = b; pool.appendChild(b); });
  function render() {
    seq.textContent = ""; picked.forEach((i, k) => { const x = items[i]; const li = h("li", "qo-pick"); li.append(h("span", "qo-n", String(k + 1))); if (x.it.c != null) { const c = h("code", "", x.it.c); c.dir = "ltr"; li.appendChild(c); } else li.appendChild(h("span", "", L(x.it))); seq.appendChild(li); });
    chk.disabled = picked.length !== items.length; rs.disabled = !picked.length;
  }
  const row = h("div", "qs-actrow"); const chk = h("button", "qs-btn qs-btn-p", T("check")); chk.type = "button"; chk.disabled = true; const rs = h("button", "qs-btn", T("reset")); rs.type = "button"; rs.disabled = true;
  rs.addEventListener("click", () => { picked = []; shuf.forEach((x) => (x.btn.disabled = false)); seq.querySelectorAll(".bad,.ok").forEach((e) => e.classList.remove("bad", "ok")); feedbackClear(); render(); });
  chk.addEventListener("click", () => {
    if (finished) return; const good = picked.every((v, k) => v === k);
    if (good) { seq.classList.add("is-ok"); solveNow({ why: lv.why }); }
    else { seq.querySelectorAll("li").forEach((li, k) => li.classList.add(picked[k] === k ? "ok" : "bad")); miss(T("order.wrong", { n: picked.filter((v, k) => v === k).length, t: items.length })); }
  });
  row.append(chk, rs); main.append(pool, h("h4", "qs-sub", T("order.yours")), seq, row); render();
}

/* ---------- fill: complete the blanks ---------- */
function renderFill(lv, main) {
  main.appendChild(h("h3", "qs-q", L(lv.q)));
  const box = h("div", "qc"); box.dir = "ltr"; box.appendChild(h("div", "qc-bar", "JavaScript")); const body = h("div", "qc-body qc-fill"); const sels = [];
  String(lv.code).split("\n").forEach((ln, i) => {
    const row = h("div", "qc-line"); row.appendChild(h("span", "qc-no", String(i + 1))); const t = h("span", "qc-tx");
    ln.split(/(\{\{\d+\}\})/).forEach((part) => {
      const m = part.match(/^\{\{(\d+)\}\}$/);
      if (!m) { t.appendChild(document.createTextNode(part || (ln ? "" : " "))); return; }
      const idx = Number(m[1]), s = h("select", "qfill"); s.setAttribute("aria-label", T("blank", { n: idx + 1 })); s.appendChild(new Option("▾", "-1"));
      seeded(lv.blanks[idx].o.map((_, k) => k), lv.n + idx).forEach(([k]) => s.appendChild(new Option(lv.blanks[idx].o[k], String(k)))); s.addEventListener("change", () => { s.classList.remove("ok", "bad"); }); sels[idx] = s; t.appendChild(s);
    });
    row.appendChild(t); body.appendChild(row);
  });
  box.appendChild(body); main.appendChild(box);
  const row = h("div", "qs-actrow"); const chk = h("button", "qs-btn qs-btn-p", T("check")); chk.type = "button"; row.appendChild(chk); main.appendChild(row);
  chk.addEventListener("click", () => {
    if (finished) return; let ok = true, bad = 0;
    sels.forEach((s, i) => { const good = Number(s.value) === lv.blanks[i].a; s.classList.toggle("ok", good); s.classList.toggle("bad", !good); if (!good) { ok = false; bad++; } });
    if (ok) { sels.forEach((s) => (s.disabled = true)); solveNow({ why: lv.why }); } else miss(T("fill.wrong", { n: bad }));
  });
}

/* ---------- review: select every real issue ---------- */
function renderReview(lv, main) {
  main.appendChild(h("h3", "qs-q", L(lv.q))); main.appendChild(codeBlock(lv.code, { label: lv.file || "pull-request.js" }));
  main.appendChild(h("h4", "qs-sub", T("review.pick")));
  const list = h("div", "qrv"); const boxes = [];
  seeded(lv.issues.map((_, i) => i), lv.n * 7 + 2).forEach(([i]) => {
    const o = lv.issues[i], lab = h("label", "qrv-it"), cb = h("input"); cb.type = "checkbox"; cb.dataset.i = String(i); boxes[i] = cb; lab.append(cb, h("span", "", L(o.t))); list.appendChild(lab);
  });
  main.appendChild(list); const row = h("div", "qs-actrow"); const chk = h("button", "qs-btn qs-btn-p", T("submitReview")); chk.type = "button"; row.appendChild(chk); main.appendChild(row);
  chk.addEventListener("click", () => {
    if (finished) return; let missed = 0, extra = 0;
    boxes.forEach((cb, i) => { const real = !!lv.issues[i].real; cb.parentNode.classList.remove("ok", "bad"); if (real && !cb.checked) missed++; if (!real && cb.checked) { extra++; cb.parentNode.classList.add("bad"); } if (real && cb.checked) cb.parentNode.classList.add("ok"); });
    if (!missed && !extra) { boxes.forEach((cb) => (cb.disabled = true)); solveNow({ why: lv.why }); }
    else miss(T("review.wrong", { m: missed, x: extra }));
  });
}

/* ---------- code: the sandboxed runner ---------- */
function stopRunner() { if (runner) { runner.destroy(); runner = null; } const pv = $("qPreview"); if (pv) pv.querySelectorAll("iframe").forEach((f) => f.remove()); }
function renderCode(lv, main, side) {
  const ch = lv.ch; const reqs = h("div", "qs-reqs"); reqs.append(h("h4", "qs-sub", T("reqs")), h("ul", "qs-checks")); reqs.firstChild.nextSibling.id = "qChecks"; side.appendChild(reqs); paintChecks(null);
  const hs = h("div", "qs-hints"); hs.id = "qHints"; const hb = h("button", "qs-hint", "💡 " + T("hint")); hb.type = "button"; hb.disabled = !(ch.hints || []).length; hb.id = "qHintBtn"; side.append(hb, hs);
  hb.addEventListener("click", () => { const arr = ch.hints || []; if (hints < arr.length) hints++; hs.textContent = ""; for (let i = 0; i < hints; i++) hs.appendChild(h("p", "qs-hintout", L(arr[i]))); if (hints >= arr.length) hb.disabled = true; });
  const ed = h("div", "qe"); const tabs = h("div", "qe-tabs"); const panes = h("div", "qe-panes"); ed.append(tabs, panes);
  ch.edit.forEach((name, k) => {
    const tab = h("button", "qe-tab" + (k === 0 ? " is-on" : ""), name === "js" ? "script.js" : name === "html" ? "index.html" : "style.css"); tab.type = "button";
    const pane = h("div", "qe-pane"); pane.hidden = k !== 0; pane.dataset.name = name; const ta = h("textarea", "ar-ta"); ta.value = ch.files[name] || ""; ta.spellcheck = false; ta.dir = "ltr"; ta.setAttribute("aria-label", name);
    ta.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); } });
    pane.appendChild(ta); panes.appendChild(pane); tabs.appendChild(tab); areas[name] = ta;
    tab.addEventListener("click", () => { tabs.querySelectorAll(".qe-tab").forEach((t) => t.classList.toggle("is-on", t === tab)); panes.querySelectorAll(".qe-pane").forEach((p) => (p.hidden = p.dataset.name !== name)); });
    upgradeEditor(ta, { language: name, onRun: run });
  });
  const bar = h("div", "qe-bar"); const runB = h("button", "qs-btn qs-btn-p", "▶ " + T("run")); runB.type = "button"; runB.id = "qRun"; runB.addEventListener("click", run);
  const rst = h("button", "qs-btn", T("reset")); rst.type = "button"; rst.addEventListener("click", () => openStage(lv.n, false));
  const stt = h("span", "qe-status"); stt.id = "qStatus"; stt.setAttribute("role", "status"); const key = h("span", "qe-key", T("ctrl")); bar.append(runB, rst, stt, key);
  const out = h("div", "qe-out"); const pv = h("div", "qe-preview"); pv.id = "qPreview"; const em = h("p", "qe-empty", T("emptyOut")); em.id = "qEmpty"; pv.appendChild(em);
  const con = h("pre", "qe-console"); con.id = "qConsole"; con.dir = "ltr"; out.append(h("div", "qe-outbar", T("console")), pv, con);
  main.append(ed, bar, out);
}
function paintChecks(res) {
  const ul = $("qChecks"); if (!ul) return; ul.textContent = "";
  cur.ch.checks.forEach((c, i) => { const li = h("li", "", L(c)); const s = res ? res[i] : null; li.className = s === true ? "ok" : s === false ? "bad" : ""; ul.appendChild(li); });
}
const learner = () => Object.fromEntries(cur.ch.edit.map((n) => [n, areas[n].value]));
function run() {
  if (!cur || cur.type !== "code") return; const my = ++runToken, ch = cur.ch; stopRunner(); finished = false;
  const lines = []; let err = null, timedOut = false; $("qConsole").textContent = ""; $("qStatus").textContent = T("running"); $("qStatus").className = "qe-status";
  $("qEmpty").hidden = ch.runtime !== "js" ? true : false; $("qPreview").classList.toggle("is-live", ch.runtime !== "js");
  runner = createRunner($("qPreview"), {
    runtime: ch.runtime === "js" ? "js" : "html", format: "text", title: "Preview", timeoutMs: 3000, loopBudget: 2000000,
    onConsole: (e) => { if (my === runToken) lines.push(e.text); }, onError: (e) => { if (my === runToken && err === null) err = e.message; },
    onStatus: (st) => { if (my !== runToken) return; if (st === "timeout") { timedOut = true; $("qStatus").textContent = T("timeout"); return; } if (st !== "done" || timedOut) return; setTimeout(() => { if (my === runToken) finishRun(lines, err); }, 120); },
  });
  runner.run(filesFor(ch, learner()));
}
function finishRun(lines, err) {
  const ch = cur.ch, res = parseChecks(lines, ch.checks.length); paintChecks(res); $("qConsole").textContent = lines.filter((l) => !l.startsWith("@@FY ")).join("\n");
  const ok = err === null && res.every((r) => r === true);
  $("qStatus").textContent = err !== null ? T("err", { m: err }) : ok ? T("pass") : T("fail"); $("qStatus").className = "qe-status " + (ok ? "ok" : "bad");
  if (ok) solveNow({ why: ch.explain, near: nearMiss(lines) }); else if (err === null) wrongs += 0;
}

/* ---------- boot ---------- */
function route() {
  const q = new URLSearchParams(location.search), w = q.get("w"), n = Number(q.get("l"));
  if (w && WORLDS.some((x) => x.id === w)) curW = w;
  if (n && lvlOf(n)) { paintHero(); paintWorlds(); paintWorld(); openStage(n, false); return; }
  if (!w) { const d = doneMap(); const nx = WORLDS.find((x) => x.levels.some((k) => BY.has(k) && !d[k])); if (nx) curW = nx.id; }
  closeStage(false);
}
/* The static "what you will practise" block stays in the HTML for search engines (Arabic first); in English each node swaps to its data-en text. */
function swapIntro() { document.querySelectorAll(".ar-intro [data-en]").forEach((n) => { if (n.dataset.ar == null) n.dataset.ar = n.textContent; n.textContent = lang() === "en" ? n.dataset.en : n.dataset.ar; }); }
window.addEventListener("popstate", route);
document.addEventListener("fayad:langchange", () => { swapIntro(); const n = cur?.n; paintHero(); paintWorlds(); paintWorld(); if (n) { const keep = cur.type === "code" ? learner() : null; openStage(n, false); if (keep) cur.ch.edit.forEach((k) => (areas[k].value = keep[k])); } });
swapIntro(); route();
document.documentElement.dataset.questReady = "1";
