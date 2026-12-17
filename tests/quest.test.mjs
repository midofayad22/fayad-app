// JavaScript Career Quest content: structure, world coverage, and (for "predict" levels) the claimed output is produced by really running the code.
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { LEVELS, WORLDS, RANKS } from "../js/game/quest/worlds.js";
import { CHALLENGES } from "../js/game/challenges/js.js";

const ok = (o) => o && typeof o.ar === "string" && o.ar.length > 1 && typeof o.en === "string" && o.en.length > 1;
const TYPES = ["quiz", "predict", "decide", "bug", "order", "fill", "review"], DIFFS = ["easy", "medium", "hard", "master"];

test("every non-code level is well formed and bilingual", () => {
  const seen = new Set();
  for (const lv of LEVELS) {
    assert.ok(Number.isInteger(lv.n) && lv.n > 57 && lv.n <= 220, "level number " + lv.n);
    assert.ok(!seen.has(lv.n), "duplicate " + lv.n); seen.add(lv.n);
    assert.ok(TYPES.includes(lv.type), lv.n + " type"); assert.ok(DIFFS.includes(lv.diff), lv.n + " diff");
    assert.ok(ok(lv.title), lv.n + " title"); assert.ok(ok(lv.story), lv.n + " story"); assert.ok(ok(lv.why), lv.n + " why");
    if (lv.real) assert.ok(ok(lv.real), lv.n + " real"); if (lv.hint) assert.ok(ok(lv.hint), lv.n + " hint"); if (lv.org) assert.ok(ok(lv.org), lv.n + " org");
    if (["quiz", "predict", "decide"].includes(lv.type)) {
      assert.ok(ok(lv.q), lv.n + " q"); assert.ok(lv.options.length >= 3 && lv.options.length <= 5, lv.n + " options");
      assert.ok(Number.isInteger(lv.answer) && lv.options[lv.answer], lv.n + " answer");
      lv.options.forEach((o, i) => { assert.ok(ok(o.t) || typeof o.c === "string", lv.n + " option " + i); if (o.why) assert.ok(ok(o.why), lv.n + " option why"); if (i !== lv.answer && lv.type === "decide") assert.ok(o.why, lv.n + " decide options explain themselves"); });
      assert.equal(new Set(lv.options.map((o) => o.c ?? o.t.en)).size, lv.options.length, lv.n + " duplicate options");
    }
    if (lv.type === "bug") {
      const lines = lv.code.split("\n").length; assert.ok(lv.bad.length && lv.bad.every((b) => b >= 1 && b <= lines), lv.n + " bad lines");
      assert.ok(lv.fixes.length >= 3 && lv.fixes[lv.fix], lv.n + " fixes"); lv.fixes.forEach((f, i) => { assert.ok(typeof f.c === "string", lv.n + " fix code"); if (i !== lv.fix) assert.ok(f.why && ok(f.why), lv.n + " wrong fix " + i + " explains itself"); });
    }
    if (lv.type === "order") { assert.ok(lv.items.length >= 3 && lv.items.length <= 8, lv.n + " items"); lv.items.forEach((x) => assert.ok(x.c != null || ok(x), lv.n + " item")); }
    if (lv.type === "fill") { const m = [...lv.code.matchAll(/\{\{(\d+)\}\}/g)].map((x) => Number(x[1])); assert.ok(m.length === lv.blanks.length && m.every((i) => lv.blanks[i]), lv.n + " blanks"); lv.blanks.forEach((b) => assert.ok(b.o.length >= 3 && b.o[b.a] != null, lv.n + " blank answer")); }
    if (lv.type === "review") { assert.ok(lv.issues.length >= 4, lv.n + " issues"); assert.ok(lv.issues.filter((i) => i.real).length >= 2, lv.n + " real issues"); assert.ok(lv.issues.some((i) => !i.real), lv.n + " decoys"); lv.issues.forEach((i) => assert.ok(ok(i.t), lv.n + " issue text")); }
  }
});

test("worlds reference only existing levels, once each, and cover every level", () => {
  const known = new Set([...CHALLENGES.map((_, i) => i + 1), ...LEVELS.map((l) => l.n)]); const used = new Map();
  for (const w of WORLDS) { assert.ok(ok(w.t) && ok(w.story) && ok(w.tag) && /^#[0-9a-f]{6}$/i.test(w.c), w.id); for (const n of w.levels) { assert.ok(known.has(n), `${w.id}: unknown level ${n}`); assert.ok(!used.has(n), `level ${n} in two worlds`); used.set(n, w.id); } }
  for (const n of known) assert.ok(used.has(n), `level ${n} is not in any world`);
  assert.ok(RANKS.length >= 5 && RANKS[0].min === 0);
});

test("predict levels: the correct option is exactly what the code prints", async () => {
  const fmt = (x) => (typeof x === "string" ? x : typeof x === "object" && x !== null ? JSON.stringify(x) : String(x));
  const runs = LEVELS.filter((l) => l.type === "predict").map((lv) => {
    const lines = []; const ctx = vm.createContext({ console: { log: (...a) => lines.push(a.map(fmt).join(" ")) }, setTimeout, queueMicrotask, Promise });
    vm.runInContext(lv.code, ctx, { timeout: 2000 }); return { lv, lines };
  });
  await new Promise((r) => setTimeout(r, 120));
  for (const { lv, lines } of runs) assert.equal(lv.options[lv.answer].c, lines.join("\n"), `level ${lv.n}: claimed output differs from the real output`);
  assert.ok(runs.length >= 1);
});
