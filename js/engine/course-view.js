/*
  Shared course view (all "classic" lesson pages). Builds the page skeleton (course-shell.js), then binds state + progress.

  Runtimes (track.runtime):
    "dom-js"   learner JavaScript runs in the sandboxed runner against a small stage document; text output pane
    "js"       console-only JavaScript (Worker runtime)
    "ts"       TypeScript: strict type-check + transpile in a Worker (ts-core.js), emitted JS runs like "js"
    "html"     learner HTML is previewed live in the sandboxed runner
    "css"      learner CSS is applied to the track's demo markup (track.preview.html) in the sandboxed runner
    "sim-*"    simplified non-executing preview (js/engine/sims.js)
    "none"     no playground
  Learner code NEVER runs in this page. Authored lesson HTML (body, sections, explanation, result) is trusted site content
  shipped with the repo; everything else (titles, questions, options, learner output) is inserted as text.
  Language: content text objects ({ar, en}) fall back to Arabic; the interface comes from strings.js. Re-renders on "fayad:langchange".
*/
import { compileTs, formatDiagnostics, PRELUDE } from "./ts-client.js";
import { t } from "./schema.js";
import { strings } from "./strings.js";
import { buildShell } from "./course-shell.js";
import { sims } from "./sims.js";
import { create as createRunner } from "../playground/playground.js";
import { upgradeEditor } from "./editor.js";
import { createCourseNav } from "../course/nav.js";
import { normalize } from "../course/structure.js";
import { mountLab } from "./labs.js";
import { structureLesson } from "./lesson-structure.js";
import { mountExercise } from "./exercise.js";
import { runPython } from "./py-client.js";
import { mountDrills } from "./drills.js";

const DEFAULT_RESULT = "Hello FAYBIT";
const BASE_PREVIEW_CSS = "body{font-family:Arial,Helvetica,sans-serif;padding:16px;line-height:1.7;color:#1b2b34;background:#fff}img{max-width:100%;height:auto}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:8px}a{color:#0066cc}";

/* Long example code stays readable: about 14 lines show, the rest opens with one click (presentation only; the code text is untouched). */
/* text with optional inline <code>…</code> spans, built from DOM nodes (never innerHTML) */
function rich(node, str, doc = document) {
  node.textContent = "";
  String(str).split(/(<code>[\s\S]*?<\/code>)/).forEach((part) => {
    const m = /^<code>([\s\S]*)<\/code>$/.exec(part);
    if (m) { const c = doc.createElement("code"); c.textContent = m[1]; node.append(c); } else if (part) node.append(doc.createTextNode(part));
  });
  return node;
}
function collapseLong(card, codeEl, lang, doc) {
  const pre = codeEl.closest("pre"); if (!pre) return;
  card.querySelectorAll(".ex-more").forEach((n) => n.remove());
  const lines = (codeEl.textContent || "").split("\n").length;
  pre.classList.remove("is-collapsed", "is-collapsible");
  if (lines <= 18) return;
  pre.classList.add("is-collapsible", "is-collapsed");
  const en = lang === "en";
  const b = doc.createElement("button"); b.type = "button"; b.className = "ex-more"; b.setAttribute("aria-expanded", "false");
  const label = () => (pre.classList.contains("is-collapsed") ? (en ? `Show all ${lines} lines` : `عرض الكود كاملًا (${lines} سطرًا)`) : (en ? "Collapse" : "طي الكود"));
  b.textContent = label();
  b.addEventListener("click", () => { pre.classList.toggle("is-collapsed"); b.setAttribute("aria-expanded", String(!pre.classList.contains("is-collapsed"))); b.textContent = label(); });
  pre.after(b);
}
export function mountCourse({ doc = document, track, lessons, state, lang: initialLang }) {
  const win = doc.defaultView;
  const readLang = () => (doc.documentElement.getAttribute("data-lang") === "en" ? "en" : "ar");
  let lang = initialLang || readLang();
  let S = strings(lang);
  const runtime = track.runtime;
  const hasPlayground = ["dom-js", "js", "ts", "html", "css", "python"].includes(runtime) || runtime.startsWith("sim-");
  const livePreview = runtime === "html" || runtime === "css" || runtime.startsWith("sim-");

  const root = doc.getElementById("courseRoot");
  buildShell(doc, root, { editorLabel: track.editorLabel || "Code", multiPane: livePreview });
  const $ = (id) => doc.getElementById(id);
  const el = {};
  for (const id of ["sidebarGroups", "courseName", "progressLabel", "progressText", "progressFill", "lessonKicker", "lessonNumber", "lessonTitle", "lessonDescription",
    "lessonSections", "bodyCard", "lessonBody", "keyCard", "keyLabel", "keyText", "exampleCard", "exampleHeading", "copyButton", "exampleCode", "resultCard", "exampleResult",
    "jsResultStage", "explainCard", "exampleExplanation", "practiceCard", "practiceHeading", "practiceText", "jsEditor", "previewPanel", "previewHost", "previewNote",
    "runButton", "resetButton", "outputWrap", "output", "quizQuestionNumber", "quizTotalQuestions", "questionTitle", "answerOptions", "answerFeedback", "quizNextButton",
    "previousButton", "nextButton", "navBar", "navPos", "sidebar", "sidebarToggle", "sidebarCurrent", "sbProgFill", "sbProgText"]) el[id] = $(id);

  // Lesson text follows the "explanation language" preference (default: the interface language); interface strings (S) always follow the interface.
  const prefs = () => doc.defaultView?.FAYAD?.prefs?.all || {};
  const contentLang = () => { const p = prefs().explainLang; return p === "ar" || p === "en" ? p : lang; };
  const text = (v) => t(v, contentLang());
  const lessonTitle = (id) => text(lessons.find((l) => l.id === id)?.title);
  const navTitle = (id) => { const l = lessons.find((x) => x.id === id); return text(l?.navTitle || l?.title); };
  const numberOf = (id) => state.order.indexOf(id) + 1;
  const pad = (n) => String(n).padStart(2, "0");
  const courseName = () => text(track.title) || track.id;

  // Screen widths for the live preview: the frame is laid out at the chosen width, then scaled down to fit the panel.
  let previewWidth = 0;
  function fitPreview() {
    const host = el.previewHost, frame = host.querySelector("iframe");
    el.previewPanel.parentElement.classList.toggle("pv-wide", !!previewWidth); // give a scaled preview the full row
    host.classList.toggle("pv-scaled", !!previewWidth);
    if (!frame) return;
    if (!previewWidth) { frame.style.cssText = ""; return; }
    const scale = Math.min(1, host.clientWidth / previewWidth);
    frame.style.cssText = `position:absolute;top:0;left:0;width:${previewWidth}px;max-width:none;height:${host.clientHeight / scale}px;min-height:0;transform-origin:0 0;transform:scale(${scale});animation:none`;
  }
  function previewSizes() {
    let bar = el.previewPanel.querySelector(".pv-sizes");
    if (!bar) {
      bar = doc.createElement("div"); bar.className = "pv-sizes"; bar.setAttribute("role", "group");
      for (const w of [0, 375, 768, 1280]) {
        const b = doc.createElement("button"); b.type = "button"; b.dataset.w = String(w);
        b.addEventListener("click", () => { previewWidth = w; bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); fitPreview(); });
        b.setAttribute("aria-pressed", String(w === previewWidth));
        bar.appendChild(b);
      }
      el.previewHost.before(bar);
      const view = doc.defaultView;
      new view.MutationObserver(fitPreview).observe(el.previewHost, { childList: true, subtree: true });
      view.addEventListener("resize", fitPreview);
    }
    bar.setAttribute("aria-label", lang === "en" ? "Preview screen width" : "مقاس شاشة المعاينة");
    bar.querySelectorAll("button").forEach((b) => { const w = +b.dataset.w; b.textContent = w ? `${w}px` : lang === "en" ? "Fit" : "عادي"; });
  }

  // ---------- chrome (interface text) ----------
  function applyChrome() {
    doc.querySelectorAll("[data-s]").forEach((n) => { n.textContent = S(n.getAttribute("data-s")); });
    doc.querySelectorAll("[data-s-attr]").forEach((n) => n.getAttribute("data-s-attr").split(";").forEach((p) => { const [a, k] = p.split(":"); n.setAttribute(a, S(k)); }));
    el.courseName.textContent = courseName();
    const pt = $("pathTitle"); if (pt) pt.textContent = S("path.title", { course: courseName() });
    doc.title = S("page.title", { course: courseName() });
    el.progressLabel.textContent = S("progress.label", { course: courseName() });
    el.sidebar.setAttribute("aria-label", S("sidebar.aria", { course: courseName() }));
    el.copyButton.textContent = S("copy"); el.runButton.textContent = S("run"); el.resetButton.textContent = S("reset");
    el.exampleHeading.textContent = text(track.exampleHeading) || S("example.heading");
    el.practiceHeading.textContent = text(track.practiceHeading) || "";
    el.practiceHeading.hidden = !el.practiceHeading.textContent;
    el.jsEditor.setAttribute("aria-label", S("editor.aria"));
    const cmContent = el.jsEditor.__fyEditor && el.jsEditor.__fyEditor.contentDOM; if (cmContent) cmContent.setAttribute("aria-label", S("editor.aria"));
  }

  // ---------- course navigation (shared component: modules → units → lessons) ----------
  let nav = null;
  function buildSidebar() {
    const mods = normalize(track);
    if (nav) { nav.setLang(lang); nav.rebuild(mods); return; }
    nav = createCourseNav({ doc, mount: el.sidebarGroups, courseId: track.id, courseTitle: courseName(), mods, lang, ids: { search: "sidebarSearch", empty: "sidebarEmpty" },
      titleOf: navTitle, numberOf, isDone: (id) => state.isCompleted(id), current: () => state.current,
      onSelect: (it) => { go(it.id); closeSidebar(); win.scrollTo({ top: 0, behavior: "smooth" }); } });
  }
  function paintSidebar() {
    el.sidebarCurrent.textContent = `${pad(numberOf(state.current))} · ${navTitle(state.current)}`;
    nav.reveal();
    const all = state.order.length, doneAll = state.order.filter((id) => state.isCompleted(id)).length;
    el.sbProgFill.style.width = all ? `${Math.round((doneAll / all) * 100)}%` : "0%";
    el.sbProgText.textContent = S("sidebar.done", { done: doneAll, total: all });
  }

  function closeSidebar() { el.sidebar.classList.remove("open"); el.sidebarToggle.setAttribute("aria-expanded", "false"); doc.body.classList.remove("sb-lock"); }

  function paintProgress() { el.progressText.textContent = `${state.percent}%`; el.progressFill.style.width = `${state.percent}%`; }

  function paintNav() {
    const prev = state.prevId(), next = state.nextId();
    el.previousButton.disabled = !prev; el.nextButton.disabled = !next;
    el.previousButton.querySelector("strong").textContent = prev ? lessonTitle(prev) : S("nav.start");
    el.nextButton.querySelector("strong").textContent = next ? lessonTitle(next) : S("nav.end");
    const at = numberOf(state.current);
    el.navPos.textContent = `${at} / ${lessons.length}`;
    el.navBar.style.width = `${(at / lessons.length) * 100}%`;
  }

  // ---------- lesson content ----------
  function renderSections(lesson) {
    el.lessonSections.textContent = "";
    const collapsible = prefs().sections === "collapsed";          // preference: sections start collapsed (first one stays open)
    const cl = contentLang();
    el.lessonSections.setAttribute("lang", cl); el.lessonSections.setAttribute("dir", cl === "ar" ? "rtl" : "ltr");
    (lesson.sections || []).forEach((s, i) => {
      const card = doc.createElement(collapsible ? "details" : "article"); card.className = "content-card" + (collapsible ? " is-collapsible" : "");
      if (collapsible && i === 0) card.open = true;
      const head = collapsible ? doc.createElement("summary") : card;
      if (s.label) { const lab = doc.createElement("div"); lab.className = "info-label"; lab.textContent = text(s.label); head.appendChild(lab); }
      const h2 = doc.createElement("h2"); h2.textContent = text(s.title); head.appendChild(h2);
      if (collapsible) card.appendChild(head);
      const body = doc.createElement("div"); body.innerHTML = text(s.html); // authored, trusted content
      while (body.firstChild) card.appendChild(body.firstChild);
      el.lessonSections.appendChild(card);
    });
  }

  let exerciseHandle = null;
  const starterOf = (l) => l.practice?.starterCode ?? l.example?.code ?? "";

  function renderLesson() {
    const l = state.lesson;
    stopRunners();
    el.lessonNumber.textContent = `${S("lesson.label")} ${pad(numberOf(l.id))}`;
    el.lessonKicker.textContent = l.kicker || ""; el.lessonKicker.hidden = !l.kicker;
    el.lessonTitle.textContent = text(l.title);
    el.lessonDescription.textContent = text(l.description); el.lessonDescription.hidden = !l.description;
    renderSections(l);
    el.lessonBody.innerHTML = l.body ? text(l.body) : ""; el.bodyCard.hidden = !l.body; // authored, trusted content
    doc.getElementById("deepZone")?.remove(); // deep dive / interview / references sit before the practice, so a lesson ends with its tests: read, see, go deeper, try, check
    const deepCards = [...el.lessonBody.querySelectorAll(":scope > .ai-card, :scope > .deep-card, :scope > .iq-card, :scope > .refs-card")];
    if (deepCards.length) {
      const zone = doc.createElement("section"); zone.id = "deepZone"; zone.className = "deep-zone";
      const h = doc.createElement("h2"); h.className = "deep-zone-title"; h.textContent = lang === "en" ? "Go deeper" : "تعمّق أكثر"; zone.appendChild(h);
      deepCards.forEach((c) => zone.appendChild(c));
      (el.practiceCard || doc.querySelector(".lesson-navigation"))?.before(zone);
    }
    if (track.fx && el.lessonBody.firstElementChild && !el.lessonBody.querySelector(":scope > .lesson-section, :scope > details, :scope > article")) { // plain lessons: one card, like the web tracks
      const card = doc.createElement("article"); card.className = "content-card"; while (el.lessonBody.firstChild) card.appendChild(el.lessonBody.firstChild); el.lessonBody.appendChild(card);
    }
    if (track.fx) { structureLesson(el.lessonBody, lang, doc); mountLab(el.lessonBody, l.id, { lang, doc, track: track.id }); } // foundation tracks: collapsible sections + simulation
    el.keyLabel.textContent = l.key?.title ? text(l.key.title) : ""; el.keyLabel.hidden = !l.key?.title;
    el.keyText.textContent = l.key ? text(l.key.text ?? l.key) : ""; el.keyCard.hidden = !l.key;

    const ex = l.example;
    el.exampleCard.hidden = !ex;
    el.exampleCode.textContent = ex?.code ?? "";
    collapseLong(el.exampleCard, el.exampleCode, lang, doc);
    if (ex?.title) el.exampleHeading.textContent = text(ex.title); else el.exampleHeading.textContent = text(track.exampleHeading) || S("example.heading");

    const staticResult = ex?.result ? text(ex.result) : "";
    el.exampleResult.classList.toggle("is-console", runtime === "ts" || runtime === "js" || runtime === "python"); el.exampleResult.hidden = !staticResult; el.exampleResult.innerHTML = staticResult; // authored, trusted content
    // a rendered example is lesson content, not the page structure: keep exactly one real <h1> per page for assistive tech
    el.exampleResult.querySelectorAll("h1").forEach((h) => { h.setAttribute("role", "heading"); h.setAttribute("aria-level", "3"); });
    el.jsResultStage.hidden = runtime !== "dom-js" && runtime !== "css";
    el.resultCard.hidden = !staticResult && el.jsResultStage.hidden;
    el.explainCard.hidden = !ex?.explanation;
    el.exampleExplanation.innerHTML = ex?.explanation ? text(ex.explanation) : ""; // authored, trusted content

    const showPractice = hasPlayground && (ex || l.practice);
    el.practiceCard.hidden = !showPractice;
    rich(el.practiceText, l.practice?.prompt ? text(l.practice.prompt) : S("practice.hint"), doc);
    el.jsEditor.value = starterOf(l);
    el.previewPanel.hidden = !livePreview;
    if (livePreview && ["bs", "tw", "css"].includes(track.id)) previewSizes();
    el.outputWrap.hidden = livePreview;
    el.output.textContent = S("output.placeholder");

    paintSidebar(); paintProgress(); paintNav(); renderQuestion();
    if (!track.fx) mountDrills({ doc, before: doc.getElementById("quickCheck"), code: l.example?.code, track: track.id, lang });
    if (win.location.hash !== `#lesson-${numberOf(l.id)}`) win.history.replaceState(null, "", `#lesson-${numberOf(l.id)}`);
    if (showPractice) { clearResult(); autoPreview(); }
    const tryLink = doc.getElementById("tryLink");
    if (tryLink) {
      tryLink.hidden = !["html", "css", "dom-js", "js", "ts", "python"].includes(runtime);
      tryLink.href = `/try.html?t=${track.id}&l=${l.id}`;
      tryLink.textContent = lang === "en" ? "Open in full page ⤢" : "جرّب في صفحة كاملة ⤢";
      tryLink.onclick = () => { try { win.sessionStorage.setItem(`fayad-try:${l.id}`, el.jsEditor.value); } catch { /* the starter code is used */ } };
    }
    exerciseHandle?.destroy(); exerciseHandle = null;
    if (l.exercise) exerciseHandle = mountExercise({ doc, host: el.practiceCard, runnerHost: el.previewHost, x: l.exercise, lang, getCode: () => el.jsEditor.value, setCode: (c) => { el.jsEditor.value = c; } });
    if (runtime === "css" && ex) runExampleStage();
    else if (runtime === "dom-js" && ex) runExampleStageJs(ex.code ?? "");
  }

  function go(id) { if (state.open(id)) renderLesson(); }

  // ---------- quiz ----------
  let order = []; // displayed order of option indexes (shuffled when track.quiz.shuffle)
  function renderQuestion() {
    const q = state.questionData;
    el.quizQuestionNumber.textContent = S("quiz.question", { n: state.question + 1 });
    el.quizTotalQuestions.textContent = String(state.questionCount);
    rich(el.questionTitle, text(q.question), doc);
    el.answerOptions.textContent = "";
    order = q.options.map((_, i) => i);
    if (track.quiz?.shuffle) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    for (const i of order) {
      const b = doc.createElement("button"); b.type = "button"; rich(b, text(q.options[i]), doc); b.dataset.index = String(i);
      b.addEventListener("click", () => onAnswer(i, b));
      el.answerOptions.appendChild(b);
    }
    el.answerFeedback.textContent = ""; el.answerFeedback.className = "answer-feedback";
    el.answerFeedback.parentElement?.querySelectorAll(".answer-explain").forEach((n) => n.remove());
    el.quizNextButton.disabled = true;
    el.quizNextButton.textContent = state.isLastQuestion ? S("quiz.complete") : S("quiz.next");
  }

  function onAnswer(i, button) {
    const r = state.answer(i);
    if (r.ignored) return;
    if (!r.correct) {
      button.classList.add("wrong", "wrong-answer"); button.disabled = true; document.dispatchEvent(new CustomEvent("fayad:wrong-answer"));
      el.answerFeedback.textContent = S("quiz.wrong"); el.answerFeedback.className = "answer-feedback check-feedback wrong wrong-answer";
      return;
    }
    el.answerOptions.querySelectorAll("button").forEach((b) => { b.disabled = true; });
    button.classList.add("correct", "correct-answer");
    el.answerFeedback.textContent = S("quiz.correct"); el.answerFeedback.className = "answer-feedback check-feedback correct correct-answer";
    const why = state.questionData.explain;       // optional per-question explanation (why the answer is right), shown after a correct pick
    if (why) { const p = doc.createElement("p"); p.className = "answer-explain"; p.setAttribute("role", "note"); rich(p, text(why), doc); el.answerFeedback.insertAdjacentElement("afterend", p); }
    el.quizNextButton.disabled = false;
  }

  function onQuizNext() {
    const r = state.advance();
    if (r.type === "noop") return;
    if (r.type === "question") { renderQuestion(); return; }
    if (r.courseDone) {
      paintSidebar(); paintProgress();
      el.quizNextButton.disabled = true; el.quizNextButton.textContent = S("quiz.done");
      el.answerFeedback.textContent = S("quiz.doneMsg", { course: courseName() }); el.answerFeedback.className = "answer-feedback check-feedback correct correct-answer";
      return;
    }
    renderLesson();
    win.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- sandboxed execution ----------
  let runner = null, exampleRunner = null, runId = 0, inputTimer = null;
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function stopRunners() { runId += 1; clearTimeout(inputTimer); if (runner) { runner.destroy(); runner = null; } if (exampleRunner) { exampleRunner.destroy(); exampleRunner = null; } }

  function themeColors() {
    const cs = win.getComputedStyle(doc.documentElement);
    return (cs.getPropertyValue("--fy-text").trim() || "#0d2830").replace(/[^#a-zA-Z0-9(),.%\s-]/g, "");
  }

  function stageDocument() {
    const css = `body{margin:0;padding:14px;font:16px/1.6 system-ui,"Segoe UI",Tahoma,sans-serif;color:${themeColors()};background:transparent;direction:${doc.dir || "rtl"}}` +
      "h1{font-size:1.15rem;margin:0 0 10px}p{margin:0 0 10px}button{font:inherit;padding:6px 14px;cursor:pointer}";
    const html = `<h1 id="lessonTitle">${esc(text(state.lesson.title))}</h1><p id="jsResult">${DEFAULT_RESULT}</p><button type="button" id="demoButton">${esc(S("stage.button"))}</button>`;
    return { css, html };
  }

  const demoHtml = () => (track.preview?.html ? text(track.preview.html) : "");

  function showOutput(msg) { el.output.textContent = msg; }

  /* TypeScript runtime: type-check + transpile in a Worker (js/engine/ts-core.js), then run the emitted JavaScript in the same console sandbox as the js runtime. */
  async function runTs(my, code) {
    let res;
    showOutput(S("output.tsLoading"));
    try { res = await compileTs(code); } catch { if (my === runId) showOutput(S("output.tsFail")); return; }
    if (my !== runId) return;
    const head = res.diagnostics.length ? S("output.tsErrors") + "\n" + formatDiagnostics(res.diagnostics) + "\n\n" + S("output.tsRun") + "\n" : "";
    const lines = []; let err = null, timedOut = false;
    showOutput(head + S("output.running"));
    runner = createRunner(el.previewHost, {
      runtime: "js", format: "text", title: S("preview.title"), timeoutMs: 3000,
      onConsole: (e) => { if (my === runId && e.level !== "result") lines.push(e.text); },
      onError: (e) => { if (my === runId && err === null) err = e.message; },
      onStatus: (st) => {
        if (my !== runId) return;
        if (st === "timeout") { timedOut = true; showOutput(head + S("output.timeout")); return; }
        if (st === "done" && !timedOut) showOutput(head + (err !== null ? S("output.error", { message: err }) : lines.join("\n") || S("output.ran")));
      },
    });
    runner.run({ js: PRELUDE + res.js });
  }

  // The preview shows the starter code without being asked: an empty box does not say that Run is needed. It waits until
  // the practice card is near the screen, so opening a lesson stays light.
  let previewWatch = null;
  function autoPreview() {
    previewWatch?.disconnect(); previewWatch = null;
    if (!livePreview || runtime === "dom-js") return; // dom-js writes into the example stage, which must keep the example
    const lesson = state.current;
    const go = () => { if (state.current === lesson) run(); };
    if (!win.IntersectionObserver) { go(); return; }
    previewWatch = new win.IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      previewWatch.disconnect(); previewWatch = null; go();
    }, { rootMargin: "600px 0px" });
    previewWatch.observe(el.practiceCard);
  }

  function run() {
    previewWatch?.disconnect(); previewWatch = null;
    el.previewHost.querySelector(".fy-empty")?.remove();
    const my = ++runId;
    clearTimeout(inputTimer);
    if (runner) { runner.destroy(); runner = null; }
    const code = el.jsEditor.value;

    if (runtime.startsWith("sim-")) { runSim(code); return; }

    if (runtime === "dom-js") { runDomJs(my, code); return; }

    if (runtime === "python") { runPy(my, code); return; }

    if (runtime === "js" || runtime === "ts") {
      const lines = []; let err = null, timedOut = false;
      showOutput(S("output.running"));
      if (runtime === "ts") { runTs(my, code); return; }
      runner = createRunner(el.previewHost, {
        runtime: "js", format: "text", title: S("preview.title"), timeoutMs: 3000,
        onConsole: (e) => { if (my === runId && e.level !== "result") lines.push(e.text); },
        onError: (e) => { if (my === runId && err === null) err = e.message; },
        onStatus: (st) => {
          if (my !== runId) return;
          if (st === "timeout") { timedOut = true; showOutput(S("output.timeout")); return; }
          if (st === "done" && !timedOut) showOutput(err !== null ? S("output.error", { message: err }) : lines.join("\n") || S("output.ran"));
        },
      });
      runner.run({ js: code });
      return;
    }

    // html / css: live preview, errors from the preview are shown in the output pane only when they happen
    el.outputWrap.hidden = true;
    runner = createRunner(el.previewHost, {
      runtime: "html", title: S("preview.title"), loopBudget: 5000000,
      onError: (e) => { if (my !== runId) return; el.outputWrap.hidden = false; showOutput(S("output.error", { message: e.message })); },
      onConsole: (e) => { if (my !== runId || e.level === "result") return; el.outputWrap.hidden = false; showOutput(e.text); },
    });
    if (runtime === "css") runner.run({ css: BASE_PREVIEW_CSS + code, html: demoHtml() });
    else {
      const pv = track.preview || {};
      runner.run({ css: pv.baseCss === false ? "" : BASE_PREVIEW_CSS, head: pv.head || "", html: code });
    }
  }

  async function runPy(my, code) {
    const en = lang === "en";
    showOutput(en ? "Running… the first run downloads Python (about 12 MB)." : "جارٍ التشغيل… أول مرة بتحمّل Python (حوالي 12 ميجا).");
    let r;
    try { r = await runPython(code); } catch { if (my === runId) showOutput(en ? "Python could not be loaded. Check your connection and try again." : "تعذّر تحميل Python. اتأكد من الاتصال وجرّب تاني."); return; }
    if (my !== runId) return;
    if (r.timeout) { showOutput(S("output.timeout")); return; }
    showOutput([r.out, r.error ? S("output.error", { message: r.error }) : ""].filter(Boolean).join("\n") || S("output.ran"));
  }

  function runDomJs(my, code) {
    const lines = []; let errorMsg = null, resultText = null, timedOut = false;
    showOutput(S("output.running"));
    el.jsResultStage.textContent = "";
    runner = createRunner(el.jsResultStage, {
      runtime: "html", title: S("preview.title"), collect: ["#jsResult"], loopBudget: 5000000,
      onConsole: (e) => { if (my === runId) lines.push(e.text); },
      onError: (e) => { if (my === runId && errorMsg === null) errorMsg = e.message; },
      onDom: (v) => { if (my === runId) resultText = v["#jsResult"]; },
      onStatus: (st) => {
        if (my !== runId) return;
        if (st === "timeout") { timedOut = true; showOutput(S("output.timeout")); return; }
        if (st !== "done" || timedOut) return;
        // a changed result element wins over console output; otherwise console; otherwise generic success
        let msg;
        if (errorMsg !== null) msg = S("output.error", { message: errorMsg });
        else if (resultText !== null && resultText !== DEFAULT_RESULT) msg = resultText;
        else msg = lines.join("\n") || S("output.ran");
        showOutput(msg);
      },
    });
    const { css, html } = stageDocument();
    runner.run({ css, html, js: code }); // learner code runs in the sandbox, never in this page
  }

  function runSim(code) {
    const labels = {}; for (const [k, v] of Object.entries(track.simLabels || {})) labels[k] = text(v);
    const r = sims[runtime](code, { labels });
    el.previewHost.textContent = "";
    el.previewNote.hidden = false; el.previewNote.textContent = S("preview.sim");
    const box = doc.createElement("div"); box.className = "sim-box";
    if (r.kind === "input") { const i = doc.createElement("input"); i.placeholder = r.text; i.setAttribute("aria-label", r.text); box.appendChild(i); }
    else box.textContent = r.text ?? S("output.ran");
    el.previewHost.appendChild(box);
    if (r.output) { el.outputWrap.hidden = false; showOutput(r.output); } else el.outputWrap.hidden = true;
  }

  // Clears the last result (the live preview is then filled again by autoPreview or Reset).
  function clearResult() {
    runId += 1; clearTimeout(inputTimer);
    if (runner) { runner.destroy(); runner = null; }
    el.output.textContent = S("output.placeholder");
    if (livePreview) {
      el.previewHost.textContent = "";
      const p = doc.createElement("p"); p.className = "fy-empty"; p.textContent = S("preview.empty"); el.previewHost.appendChild(p);
    }
  }
  // dom-js lessons: the authored example runs once in the result card so it is never an empty block
  function runExampleStageJs(code) {
    if (exampleRunner) exampleRunner.destroy();
    el.jsResultStage.textContent = "";
    // a module example (import/export across files) cannot run as one classic script: show no result instead of an error
    if (/^\s*(?:export|import)\s/m.test(code)) { el.resultCard.hidden = true; return; }
    exampleRunner = createRunner(el.jsResultStage, { runtime: "html", title: S("preview.title"), loopBudget: 5000000 });
    const { css, html } = stageDocument();
    exampleRunner.run({ css, html, js: code });
    el.resultCard.hidden = false;
  }

  // css lessons: the example itself is rendered (read-only) in the result card, in its own sandbox
  function runExampleStage() {
    if (exampleRunner) exampleRunner.destroy();
    el.jsResultStage.textContent = "";
    exampleRunner = createRunner(el.jsResultStage, { runtime: "html", title: S("preview.title") });
    exampleRunner.run({ css: BASE_PREVIEW_CSS + (state.lesson.example?.code ?? ""), html: demoHtml() });
    el.resultCard.hidden = false;
  }

  // ---------- wiring ----------
  async function copyCode() {
    const textToCopy = el.exampleCode.textContent;
    if (!textToCopy) return;
    const flash = (label) => { el.copyButton.textContent = label; setTimeout(() => { el.copyButton.textContent = S("copy"); }, 1500); };
    try { await win.navigator.clipboard.writeText(textToCopy); flash(S("copied")); } catch { flash(S("copyFailed")); }
  }

  function lessonFromHash() {
    const m = /^#lesson-(\d+)$/.exec(win.location.hash);
    if (m) return state.order[Number(m[1]) - 1] || null;
    const b = /^#(\d+)$/.exec(win.location.hash); // legacy foundation links: #14 -> <track>-14
    const id = b && `${track.id}-${b[1].padStart(2, "0")}`;
    return (id && state.order.includes(id) && id) || null;
  }

  function start() {
    applyChrome(); buildSidebar();
    el.previousButton.addEventListener("click", () => { const id = state.prevId(); if (id) { go(id); win.scrollTo({ top: 0, behavior: "smooth" }); } });
    el.nextButton.addEventListener("click", () => { const id = state.nextId(); if (id) { go(id); win.scrollTo({ top: 0, behavior: "smooth" }); } });
    el.quizNextButton.addEventListener("click", onQuizNext);
    // copy buttons of authored code examples (.code-ex) anywhere in the lesson (body or deep zone)
    doc.addEventListener("click", (e) => {
      const b = e.target.closest?.(".code-ex-copy"); if (!b) return;
      const code = b.closest(".code-ex")?.querySelector("code")?.textContent || "";
      const done = () => { const o = b.textContent; b.textContent = lang === "en" ? "Copied" : "تم النسخ"; setTimeout(() => { b.textContent = o; }, 1500); };
      try { win.navigator.clipboard.writeText(code).then(done, () => {}); } catch { /* clipboard unavailable */ }
    });
    el.runButton.addEventListener("click", run);
    // VS Code-like editor (lazy, optional): never blocks the lesson, the plain textarea keeps working if it fails to load
    const edLang = runtime === "css" ? "css" : runtime === "sim-react" ? "jsx" : runtime === "html" || runtime === "sim-angular" ? "html" : runtime === "ts" ? "ts" : runtime === "python" ? "py" : "js";
    const idle = win.requestIdleCallback || ((f) => win.setTimeout(f, 200));
    idle(() => upgradeEditor(el.jsEditor, { language: edLang, onRun: () => el.runButton.click(), labelOf: () => S("editor.aria") }));
    el.resetButton.addEventListener("click", () => { el.jsEditor.value = starterOf(state.lesson); clearResult(); if (livePreview) run(); });
    el.copyButton.addEventListener("click", copyCode);
    el.sidebarToggle.addEventListener("click", () => { const open = el.sidebar.classList.toggle("open"); el.sidebarToggle.setAttribute("aria-expanded", String(open)); doc.body.classList.toggle("sb-lock", open && win.matchMedia("(max-width:900px)").matches); });
    doc.addEventListener("keydown", (e) => { if (e.key === "Escape" && el.sidebar.classList.contains("open")) { closeSidebar(); el.sidebarToggle.focus(); } });
    el.sidebar.addEventListener("click", (e) => { if (e.target === el.sidebar) closeSidebar(); });
    doc.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSidebar(); });
    doc.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT")) return;
      const rtl = doc.dir === "rtl";
      const prev = rtl ? "ArrowLeft" : "ArrowRight", next = rtl ? "ArrowRight" : "ArrowLeft";
      if (e.key === prev && state.prevId()) go(state.prevId());
      else if (e.key === next && state.nextId()) go(state.nextId());
    });
    win.addEventListener("hashchange", () => { const id = lessonFromHash(); if (id && id !== state.current) go(id); });
    win.addEventListener("fayad:prefschange", (e) => { if (e.detail?.changed?.some((k) => k === "explainLang" || k === "sections")) renderLesson(); });
    win.addEventListener("fayad:langchange", () => { lang = readLang(); S = strings(lang); applyChrome(); buildSidebar(); renderLesson(); });
    go(lessonFromHash() || state.resumeId()); // deep links (#lesson-N) win over the saved resume position
  }

  return { start, go, run, destroy: stopRunners };
}
