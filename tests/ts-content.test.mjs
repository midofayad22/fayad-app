// TypeScript course: every example must type-check under `strict` with the REAL TypeScript compiler (the same js/engine/ts-core.js the browser worker uses)
// and print exactly the output shown in the lesson; practice starters must also compile cleanly and run. Parts are checked independently so authors can
// verify their own part while the others are still empty. Whole-track rules (28 lessons, schema, English) are in the last tests.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import util from "node:util";
import vm from "node:vm";
import { createRequire } from "node:module";
import { makeChecker, PRELUDE } from "../js/engine/ts-core.js";

const V = "vendor/typescript-6.0.3/";
const ts = createRequire(import.meta.url)("../" + V + "typescript.min.js");
const checker = makeChecker(ts, { lib: fs.readFileSync(V + "lib.bundle.d.ts", "utf8"), globals: fs.readFileSync(V + "globals.d.ts", "utf8") });

function exec(js, ms = 600) {
  const lines = [], errors = [];
  const sandbox = {
    console: { log: (...a) => lines.push(util.format(...a)), error: (...a) => lines.push(util.format(...a)), warn: (...a) => lines.push(util.format(...a)), info: (...a) => lines.push(util.format(...a)), table: (d) => lines.push(util.inspect(d)) },
    setTimeout, clearTimeout, setInterval, clearInterval, queueMicrotask, structuredClone, AbortController, AbortSignal, URL, URLSearchParams, Intl, performance,
  };
  const ctx = vm.createContext(sandbox);
  const onRej = (e) => errors.push(e);
  process.on("unhandledRejection", onRej);
  try { vm.runInContext(PRELUDE + js, ctx, { timeout: 2000 }); } catch (e) { errors.push(e); }
  return new Promise((resolve) => setTimeout(() => { process.off("unhandledRejection", onRej); resolve({ lines, errors }); }, ms));
}
const fmt = (d) => d.map((x) => `${x.line}:${x.col} TS${x.code} ${x.message}`);

for (const part of [1, 2, 3, 4]) {
  const { L } = await import(`../content/ts/lessons-${part}.js`);
  L.forEach((l, i) => {
    const name = `ts part ${part} #${i + 1} (${l.t?.[1] ?? "?"})`;
    test(`${name}: shape`, () => {
      for (const k of ["t", "d", "key", "exp", "prompt"]) assert.ok(Array.isArray(l[k]) && l[k].length === 2 && l[k][0] && l[k][1], `${k} must be [ar, en]`);
      assert.ok(l.s.length >= 3, "at least 3 sections");
      for (const [t, h] of l.s) { assert.ok(t[0] && t[1] && h[0] && h[1], "section pair"); assert.ok(!/[\u0600-\u06ff]/.test(t[1] + h[1].replace(/<(code|pre)\b[^>]*>[\s\S]*?<\/\1>/gi, "")), "English text must contain no Arabic"); }
      assert.ok(l.q.length >= 3 && l.q.every(([q, o, c]) => q[0] && q[1] && o.length === 4 && o.every((x) => x[0] && x[1]) && c >= 0 && c < 4), "3+ questions with 4 options");
      assert.ok(l.code && l.out !== undefined && l.starter);
    });
    test(`${name}: example type-checks (strict) and prints the documented output`, async () => {
      const r = checker.run(l.code);
      assert.deepEqual(fmt(r.diagnostics), []);
      const { lines, errors } = await exec(r.js);
      assert.deepEqual(errors, []);
      assert.equal(lines.join("\n"), l.out);
    });
    test(`${name}: practice starter compiles cleanly and runs`, async () => {
      const r = checker.run(l.starter);
      assert.deepEqual(fmt(r.diagnostics), []);
      const { lines, errors } = await exec(r.js, 200);
      assert.deepEqual(errors, []);
      assert.ok(lines.length > 0, "starter prints something");
    });
  });
}

test("ts: deep-dive and extra quiz only reference real lessons, with the full shape", async () => {
  const { lessons } = await import("../content/ts/index.js");
  const ids = new Set(lessons.map((l) => l.id));
  for (const p of [1, 2, 3, 4]) {
    const { EXTRA } = await import(`../content/ts/quiz-${p}.js`); const { DEEP } = await import(`../content/ts/dive-${p}.js`);
    for (const [id, qs] of Object.entries(EXTRA)) { assert.ok(ids.has(id), `quiz-${p}: unknown ${id}`); assert.ok(qs.length >= 3, `${id}: 3+ extra questions`); for (const q of qs) { assert.equal(q.options.length, 4); assert.ok(q.explain?.ar && q.explain?.en); assert.ok(q.correct >= 0 && q.correct < 4); } }
    for (const [id, e] of Object.entries(DEEP)) { assert.ok(ids.has(id), `dive-${p}: unknown ${id}`); assert.ok(e.deep?.length >= 2 && e.interview?.length >= 3 && e.refs?.length >= 3, `${id}: 2+ deep cards, 3+ interview questions, 3+ refs`); }
  }
});

test("ts: the whole track is complete and valid", async () => {
  const { track, lessons } = await import("../content/ts/index.js");
  const { validateTrack } = await import("../js/engine/schema.js");
  assert.equal(lessons.length, 28);
  assert.deepEqual(validateTrack(track, lessons), []);
  assert.ok(lessons.every((l) => l.quiz.length >= 6 && l.sections.length >= 3), "every lesson ends with at least 6 questions");
});
