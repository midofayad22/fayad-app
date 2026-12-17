// Free-text checks are lenient about stray spaces around punctuation (concept over typography); structural checks stay strict.
import test from "node:test"; import assert from "node:assert/strict";
import { softenTest, checkScript } from "../js/game/challenge-lib.js";

const run = (script) => { const logs = []; const fn = new Function("console", script); fn({ log: (x) => logs.push(x) }); return logs; };
const make = (learner, test) => run(checkScript({ runtime: "js", checks: [{ test }] }).replace(/^\n;/, learner + "\n;"));

test("softenTest rewrites only human-readable string comparisons", () => {
  assert.equal(softenTest("return greeting==='Hello Sara, you are 20'"), "return __sl(greeting,'Hello Sara, you are 20')");
  assert.equal(softenTest("return a==='x'"), "return a==='x'");
  assert.equal(softenTest("return JSON.stringify(a)==='[1, 2]'"), "return JSON.stringify(a)==='[1, 2]'");
});
test("a missing space after a comma still passes, with a near-miss marker", () => {
  const logs = make("var greeting='Hello Sara,you are 20';", "return greeting==='Hello Sara, you are 20'");
  assert.ok(logs.includes("@@FY 1 0")); assert.ok(logs.includes("@@FY ~"));
});
test("exact text passes without the marker; a wrong word still fails", () => {
  const ok = make("var greeting='Hello Sara, you are 20';", "return greeting==='Hello Sara, you are 20'");
  assert.ok(ok.includes("@@FY 1 0")); assert.ok(!ok.includes("@@FY ~"));
  const bad = make("var greeting='Hello Omar, you are 20';", "return greeting==='Hello Sara, you are 20'");
  assert.ok(bad.includes("@@FY 0 0"));
});
