// Python course content (shared lesson schema, docs/lesson-schema.md). Authored as compact [ar, en] rows in part-*.js and expanded here.
// Lesson ids are frozen (py-NN): progress is stored against them. OUT holds what each example really prints (tools/build-py-outputs.mjs).
import { PART as P1 } from "./part-1.js";
import { PART as P2 } from "./part-2.js";
import { PART as P3 } from "./part-3.js";
import { OUT } from "./outputs.js";

const RAW = [...P1, ...P2, ...P3];
const id = (i) => `py-${String(i + 1).padStart(2, "0")}`;
const T = (v) => (Array.isArray(v) ? { ar: v[0], en: v[1] } : { ar: v, en: v });
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => id(a - 1 + i));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const track = {
  id: "py",
  title: { ar: "Python", en: "Python" },
  editorLabel: "Python",
  exampleHeading: { ar: "كود Python", en: "Python code" },
  practiceHeading: { ar: "جرّب بنفسك", en: "Try it yourself" },
  runtime: "python",
  quiz: { shuffle: true },
  groups: [
    { id: "py-g1", title: { ar: "الأساسيات", en: "Foundations" }, lessons: range(1, 8) },
    { id: "py-g2", title: { ar: "برامج تتحمل الواقع", en: "Programs that survive reality" }, lessons: range(9, 16) },
    { id: "py-g3", title: { ar: "الشغل المحترف والمشروع", en: "Professional work and a project" }, lessons: range(17, 20) },
    { id: "py-g4", title: { ar: "تخصص: تحليل البيانات", en: "Specialisation: data analysis" }, lessons: range(21, 22) },
    { id: "py-g5", title: { ar: "تخصص: الذكاء الاصطناعي", en: "Specialisation: AI" }, lessons: range(23, 24) },
  ],
};

export const lessons = RAW.map((l, i) => {
  const out = OUT[id(i)] ?? "";
  const result = `<pre dir="ltr">${esc(out)}</pre>`;
  return {
    id: id(i),
    title: T(l.t),
    description: T(l.d),
    body: T(l.b),
    key: T(l.k),
    example: { code: l.code, result: { ar: result, en: result }, explanation: T(l.x) },
    practice: { prompt: T(l.p), starterCode: l.s },
    quiz: l.q.map(([question, options, why]) => ({ question: T(question), options: options.map(T), correct: 0, explain: T(why) })),
  };
});
