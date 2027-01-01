// "Try it yourself": one lesson's code on a full page, editor on one side and the result on the other.
import "./tracks.js";
import { create as createRunner } from "./playground/playground.js";
import { upgradeEditor } from "./engine/editor.js";
import { runPython } from "./engine/py-client.js";
import { compileTs, formatDiagnostics, PRELUDE } from "./engine/ts-client.js";

const STR = {
  ar: { back: "الرجوع للدرس", run: "▶ تشغيل", reset: "إعادة ضبط", code: "الكود", view: "النتيجة", missing: "الدرس ده مالوش محرر كامل. ارجع للمسار واختار درس تاني.", ran: "تم التشغيل.", err: (m) => `خطأ: ${m}`, timeout: "انتهت مهلة التنفيذ. هل هناك حلقة لا تنتهي؟", loading: "جارٍ التحميل…" },
  en: { back: "Back to the lesson", run: "▶ Run", reset: "Reset", code: "Code", view: "Result", missing: "This lesson has no full-page editor. Go back to the course and pick another one.", ran: "Ran.", err: (m) => `Error: ${m}`, timeout: "Execution timed out. Is there a loop that never ends?", loading: "Loading…" },
};
const BASE_CSS = "body{font-family:Arial,Helvetica,sans-serif;padding:16px;line-height:1.7;color:#1b2b34;background:#fff}img{max-width:100%;height:auto}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:8px}a{color:#0066cc}";
const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const meta = window.FAYAD.TRACKS.find((t) => t.id === q.get("t"));
let runner = null, runId = 0, data = null;

const lang = () => (document.documentElement.getAttribute("data-lang") === "en" ? "en" : "ar");
const S = () => STR[lang()];
const tx = (v) => (v && typeof v === "object" ? v[lang()] ?? v.ar : v ?? "");

async function load() {
  if (!meta) return null;
  const { track, lessons } = await import(`../content/${meta.id}/index.js`);
  const n = lessons.findIndex((l) => l.id === q.get("l"));
  const runtime = track.runtime;
  if (n < 0 || !["html", "css", "dom-js", "js", "ts", "python"].includes(runtime)) return null;
  const lesson = lessons[n];
  return { track, lesson, number: n + 1, runtime, starter: lesson.practice?.starterCode ?? lesson.example?.code ?? "" };
}

function paintText() {
  $("tryBack").textContent = lang() === "en" ? "←" : "→";
  $("tryBack").title = S().back;
  $("tryBack").setAttribute("aria-label", S().back);
  $("tryRun").textContent = S().run;
  $("tryReset").title = S().reset;
  $("tryReset").setAttribute("aria-label", S().reset);
  $("tabCode").textContent = S().code;
  $("tabView").textContent = S().view;
  $("tryViewHead").textContent = S().view;
  if (meta) $("tryBack").href = meta.path + (data ? `#lesson-${data.number}` : "");
  $("tryTitle").textContent = data ? tx(data.lesson.title) : "";
}

function say(text) { const c = $("tryConsole"); c.textContent = text; c.hidden = !text; }

async function run() {
  if (!data) return;
  const my = ++runId;
  runner?.destroy(); runner = null;
  const { track, runtime, lesson } = data;
  const code = $("tryEditor").value;
  const frame = $("tryFrame");
  const lines = [];
  say("");
  const log = (e) => { if (my === runId && e.level !== "result") { lines.push(e.text); say(lines.join("\n")); } };
  const fail = (e) => { if (my === runId) { lines.push(S().err(e.message)); say(lines.join("\n")); } };
  const done = (st) => { if (my !== runId) return; if (st === "timeout") say(S().timeout); else if (st === "done" && !lines.length && (runtime === "js" || runtime === "ts")) say(S().ran); };
  let js = code;
  if (runtime === "ts") {
    say(S().loading);
    const res = await compileTs(code);
    if (my !== runId) return;
    say("");
    if (res.diagnostics.length) lines.push(formatDiagnostics(res.diagnostics));
    if (lines.length) say(lines.join("\n"));
    js = PRELUDE + res.js;
  }
  if (runtime === "python") {
    frame.hidden = true; $("tryConsole").classList.add("is-full");
    say(S().loading);
    try {
      const r = await runPython(code);
      if (my !== runId) return;
      say(r.timeout ? S().timeout : [r.out, r.error ? S().err(r.error) : ""].filter(Boolean).join("\n") || S().ran);
    } catch (e) { if (my === runId) say(S().err(e.message)); }
    return;
  }
  if (runtime === "js" || runtime === "ts") {
    runner = createRunner(frame, { runtime: "js", format: "text", title: S().view, timeoutMs: 3000, onConsole: log, onError: fail, onStatus: done });
    runner.run({ js });
    return;
  }
  runner = createRunner(frame, { runtime: "html", title: S().view, loopBudget: 5000000, onConsole: log, onError: fail, onStatus: done });
  const pv = track.preview || {};
  if (runtime === "css") runner.run({ css: BASE_CSS + code, html: tx(pv.html) });
  else if (runtime === "dom-js") runner.run({ css: BASE_CSS, html: `<h1 id="lessonTitle">${tx(lesson.title).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</h1><p id="jsResult">Hello FAYBIT</p><button type="button" id="demoButton">Button</button>`, js: code });
  else runner.run({ css: pv.baseCss === false ? "" : BASE_CSS, head: pv.head || "", html: code });
}

function show(which) {
  $("trySplit").dataset.show = which;
  $("tabCode").setAttribute("aria-pressed", String(which === "code"));
  $("tabView").setAttribute("aria-pressed", String(which === "view"));
}

async function start() {
  data = await load().catch(() => null);
  paintText();
  if (!data) { $("trySplit").hidden = true; $("tryRun").hidden = $("tryReset").hidden = true; $("tryTitle").textContent = S().missing; return; }
  const editor = $("tryEditor");
  // edits made inside the lesson travel here
  let carried = null;
  try { carried = sessionStorage.getItem(`fayad-try:${data.lesson.id}`); } catch { /* storage blocked */ }
  editor.value = carried ?? data.starter;
  $("tryLang").textContent = data.track.editorLabel || "Code";
  const edLang = data.runtime === "css" ? "css" : data.runtime === "html" ? "html" : data.runtime === "ts" ? "ts" : data.runtime === "python" ? "py" : "js";
  $("tryRun").addEventListener("click", () => { show("view"); run(); });
  $("tryReset").addEventListener("click", () => { editor.value = data.starter; run(); });
  $("tabCode").addEventListener("click", () => show("code"));
  $("tabView").addEventListener("click", () => show("view"));
  run();
  await upgradeEditor(editor, { language: edLang, onRun: () => $("tryRun").click(), labelOf: () => S().code });
}
window.addEventListener("fayad:langchange", () => { paintText(); run(); });
start();
