/*
  Auto-checked exercise (Programming track): the learner's code plus the lesson's own test run in the sandboxed runner
  (never in the page). The test prints "__OK" or "__FB:<n>" (an index into x.feedback). Everything is shown via textContent.
*/
import { create as createRunner } from "../playground/playground.js";

const FX = {
  ar: { check: "تحقق من حلّي", hint: "تلميح", solution: "اعرض الحل", reset: "استرجاع الكود الأولي", pass: "✓ أحسنت! الحل صحيح.", err: (m) => `✕ في الكود خطأ: ${m}`, timeout: "✕ انتهت مهلة التنفيذ. هل هناك حلقة لا تنتهي؟", nothing: "✕ لم يصل الاختبار إلى نتيجة. تأكد أن الكود يعمل حتى النهاية.", title: "تمرين تفاعلي", sol: "الحل المقترح" },
  en: { check: "Check my solution", hint: "Hint", solution: "Show solution", reset: "Restore starter code", pass: "✓ Well done! Your solution is correct.", err: (m) => `✕ Your code has an error: ${m}`, timeout: "✕ Execution timed out. Is there a loop that never ends?", nothing: "✕ The test did not reach a result. Make sure your code runs to the end.", title: "Interactive exercise", sol: "Suggested solution" },
};

export function mountExercise({ doc, host, runnerHost, x, lang = "ar", getCode, setCode }) {
  host.querySelector(".fd-exercise")?.remove();
  if (!x) return null;
  const F = FX[lang] || FX.ar, tx = (p) => (p && typeof p === "object" ? p[lang] ?? p.ar : p);
  const box = doc.createElement("div"); box.className = "fd-exercise";
  const h = doc.createElement("h4"); h.textContent = F.title;
  const p = doc.createElement("p"); p.className = "fd-ex-prompt"; p.textContent = tx(x.prompt);
  const row = doc.createElement("div"); row.className = "fd-ex-actions";
  const status = doc.createElement("p"); status.className = "fd-ex-status"; status.setAttribute("role", "status");
  const extra = doc.createElement("div"); extra.className = "fd-ex-extra";
  const say = (kind, msg) => { status.className = "fd-ex-status " + kind; status.textContent = msg; };
  const mk = (txt, fn, cls = "") => { const b = doc.createElement("button"); b.type = "button"; b.className = "editor-btn " + cls; b.textContent = txt; b.addEventListener("click", fn); row.appendChild(b); return b; };
  let checker = null;
  mk(F.check, () => {
    const code = getCode(); const lines = []; let err = null, finished = false;
    for (const m of x.must || []) if (!new RegExp(m.re).test(code)) { say("bad", "✕ " + tx(m.msg)); return; }
    checker?.destroy();
    say("busy", "…");
    checker = createRunner(runnerHost, { runtime: "js", format: "json", title: "Check", timeoutMs: 3000,
      onConsole: (e) => { if (e.level !== "result") lines.push(e.text); }, onError: (e) => { if (err === null) err = e.message; },
      onStatus: (st) => {
        if (finished) return;
        if (st === "timeout") { finished = true; say("bad", F.timeout); return; }
        if (st !== "done") return; finished = true;
        if (err !== null) { say("bad", F.err(err)); return; }
        if (lines.includes("__OK")) { say("ok", F.pass); return; }
        const fb = lines.map((s) => /^__FB:(\d+)$/.exec(s)).find(Boolean);
        say("bad", fb && x.feedback?.[+fb[1]] ? "✕ " + tx(x.feedback[+fb[1]]) : F.nothing);
      } });
    checker.run({ js: code + "\n;\n" + x.test });
  }, "run");
  mk(F.hint, () => { extra.textContent = ""; const q = doc.createElement("p"); q.className = "fd-ex-hint"; q.textContent = "💡 " + tx(x.hint); extra.appendChild(q); });
  mk(F.solution, () => { extra.textContent = ""; const hd = doc.createElement("p"); hd.className = "fd-ex-hint"; hd.textContent = F.sol; const pre = doc.createElement("pre"); pre.className = "fd-code"; pre.dir = "ltr"; pre.textContent = x.solution; extra.append(hd, pre); });
  mk(F.reset, () => { setCode(x.starter); say("", ""); });
  box.append(h, p, row, status, extra);
  host.appendChild(box);
  return { destroy: () => { checker?.destroy(); box.remove(); } };
}
