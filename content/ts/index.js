// TypeScript course content (shared lesson schema, see docs/lesson-schema.md; authoring format in docs/ts-authoring.md).
// Written directly in both languages: every text is an [ar, en] pair in the compact table, expanded here to { ar, en }.
// Lesson ids are frozen (ts-NN): progress is stored against them. Parts: 1 = ts-01..07, 2 = 08..14, 3 = 15..21, 4 = 22..28.
import { L as L1 } from "./lessons-1.js";
import { L as L2 } from "./lessons-2.js";
import { L as L3 } from "./lessons-3.js";
import { L as L4 } from "./lessons-4.js";

// Ids come from fixed part offsets (part 1 = ts-01..07, 2 = 08..14, 3 = 15..21, 4 = 22..28), so a part that is still being written never shifts the others.
const RAW = [...L1.map((l, i) => [i, l]), ...L2.map((l, i) => [7 + i, l]), ...L3.map((l, i) => [14 + i, l]), ...L4.map((l, i) => [21 + i, l])];
const id = (i) => `ts-${String(i + 1).padStart(2, "0")}`;
const T = ([ar, en]) => ({ ar, en });
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => id(a - 1 + i));

export const track = {
  id: "ts",
  title: { ar: "TypeScript", en: "TypeScript" },
  editorLabel: "TypeScript",
  exampleHeading: { ar: "كود TypeScript", en: "TypeScript code" },
  practiceHeading: { ar: "جرّب بنفسك", en: "Try it yourself" },
  runtime: "ts",
  quiz: { shuffle: true },
  groups: [
    { id: "ts-g1", title: { ar: "الانطلاق وبيئة العمل", en: "Getting Started and Tooling" }, lessons: range(1, 6) },
    { id: "ts-g2", title: { ar: "نظام الأنواع", en: "The Type System" }, lessons: range(7, 14) },
    { id: "ts-g3", title: { ar: "الكلاسات والوحدات والإعدادات", en: "Classes, Modules and Configuration" }, lessons: range(15, 19) },
    { id: "ts-g4", title: { ar: "الشغل العملي والأنماط", en: "Real-World Patterns" }, lessons: range(20, 24) },
    { id: "ts-g5", title: { ar: "الأطر والترحيل والمقابلات", en: "Frameworks, Migration and Interviews" }, lessons: range(25, 28) },
  ],
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const lessons = RAW.map(([i, l]) => ({
  id: id(i),
  title: T(l.t),
  description: T(l.d),
  sections: l.s.map(([title, html]) => ({ title: T(title), html: T(html) })),
  key: T(l.key),
  example: { code: l.code, result: { ar: `<pre dir="ltr">${esc(l.out)}</pre>`, en: `<pre dir="ltr">${esc(l.out)}</pre>` }, explanation: T(l.exp) },
  practice: { prompt: T(l.prompt), starterCode: l.starter },
  quiz: l.q.map(([question, options, correct]) => ({ question: T(question), options: options.map(T), correct })),
}));

import { applyExtraQuiz } from "../_quiz.js";
import { EXTRA as X1 } from "./quiz-1.js"; import { EXTRA as X2 } from "./quiz-2.js"; import { EXTRA as X3 } from "./quiz-3.js"; import { EXTRA as X4 } from "./quiz-4.js";
applyExtraQuiz(lessons, { ...X1, ...X2, ...X3, ...X4 }, "quiz");

import { applyDeep } from "../_deep.js";
import { DEEP as D1 } from "./dive-1.js"; import { DEEP as D2 } from "./dive-2.js"; import { DEEP as D3 } from "./dive-3.js"; import { DEEP as D4 } from "./dive-4.js";
applyDeep(lessons, { ...D1, ...D2, ...D3, ...D4 });

import { applyAI } from "../_ai.js";
applyAI("ts", lessons);
