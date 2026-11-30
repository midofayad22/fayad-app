// Programming labs: the mini language, every mapped lesson mounts cleanly (also at 360px), and each mechanic reaches its goal.
import test from "node:test"; import assert from "node:assert/strict";
import { createRequire } from "node:module"; import { startServer } from "./static-server.mjs";
import { run, tokenize, parse, MiniError } from "../js/labs/mini.js"; import { PRG } from "../js/labs/prg.js";
const { chromium } = createRequire(import.meta.url)("playwright");
let srv, browser, base;
test.before(async () => { srv = await startServer(); base = `http://127.0.0.1:${srv.address().port}`; browser = await chromium.launch(); });
test.after(async () => { await browser.close(); srv.close(); });
async function open(id, w = 1100) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } }); const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", (e) => errors.push(String(e))); await page.addInitScript(() => localStorage.setItem("fayad-language", "ar"));
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(`${base}/fundamentals/programming-basics/prg.html#lesson-${id > 20 ? id - 1 : id}`); await page.waitForSelector(".fx-lab"); return { ctx, page, errors };
}
const done = (page) => page.locator(".fx-lab.is-done").count();
const num = (s) => Number(s.replace("prg-", ""));

test("mini language: precedence, logic, strings, errors, no eval", () => {
  assert.equal(run("2 + 3 * 4"), 14); assert.equal(run("(2 + 3) * 4"), 20); assert.equal(run("2 ** 3 ** 2"), 512); assert.equal(run("10 % 3 == 1 && !false"), true);
  assert.equal(run('"a" + "b"'), "ab"); assert.equal(run("x * 2", { x: 4 }), 8);
  for (const bad of ["2 +", "(1", "1 2", "$", "'abc", "1 / 0", "y", "1.2.3"]) assert.throws(() => run(bad), MiniError, bad);
  assert.equal(parse(tokenize("1+2*3")).op, "+"); assert.throws(() => run("constructor.constructor('1')()"), MiniError);
});
test("every mapped Programming lesson mounts a lab with no page errors", async () => {
  const ids = Object.keys(PRG).map(num); assert.ok(ids.length >= 28);
  for (const id of ids) { const o = await open(id); assert.ok(await o.page.locator(".fx-lab h3").innerText(), "lesson " + id); assert.deepEqual(o.errors, [], "lesson " + id); await o.ctx.close(); }
});
test("mobile 360px: no horizontal overflow for the new labs", async () => {
  for (const id of [2, 11, 14, 21, 22, 23, 26, 27, 17]) { const o = await open(id, 360); assert.ok((await o.page.evaluate(() => document.documentElement.scrollWidth)) <= 361, "lesson " + id); await o.ctx.close(); }
});
test("tracer: stepping through reaches the end and shows variable values", async () => {
  const { ctx, page } = await open(11); for (let i = 0; i < 7; i++) await page.locator(".fx-lab").getByRole("button", { name: /التالي/ }).click();
  assert.equal(await done(page), 1); assert.match(await page.locator(".fx-outline").innerText(), /6/); await ctx.close();
});
test("expression lab: three tasks", async () => {
  const { ctx, page } = await open(9); const inp = page.locator(".fx-lab .fx-input");
  for (const e of ["7 * 2", "3 > 2", "'a' + 'b'"]) await inp.fill(e);
  assert.equal(await done(page), 1); await inp.fill("2 +"); assert.match(await page.locator(".fx-outline").innerText(), /✗/); await ctx.close();
});
test("tokenizer + parser labs", async () => {
  let o = await open(26); await o.page.locator(".fx-lab .fx-input").fill("total = a + b * 10"); assert.equal(await done(o.page), 1); assert.ok((await o.page.locator(".fx-tok").count()) >= 7); await o.ctx.close();
  o = await open(27); const inp = o.page.locator(".fx-lab .fx-input"); await inp.fill("1 +"); await inp.fill("((1 + 2) * 3) - 4"); assert.equal(await done(o.page), 1); await o.ctx.close();
});
test("stack and queue", async () => {
  const { ctx, page } = await open(22); const b = (n) => page.locator(".fx-lab .fx-btn", { hasText: n });
  for (let i = 0; i < 3; i++) { await b("push").click(); await b("enqueue").click(); }
  for (let i = 0; i < 3; i++) { await b("pop").click(); await b("dequeue").click(); }
  assert.equal(await done(page), 1); await ctx.close();
});
test("big-o slider", async () => {
  const { ctx, page } = await open(23); await page.locator(".fx-lab input[type=range]").fill("1000"); assert.equal(await done(page), 1); await ctx.close();
});
test("recursion stack and bug hunter", async () => {
  let o = await open(21); for (let i = 0; i < 7; i++) await o.page.locator(".fx-lab").getByRole("button", { name: /التالي/ }).click(); assert.equal(await done(o.page), 1); await o.ctx.close();
  o = await open(17); const bugs = [1, 2, 1];
  for (const n of bugs) { await o.page.locator(".fx-line").nth(n).click(); const nx = o.page.getByRole("button", { name: /المسألة التالية/ }); if (await nx.count()) await nx.click(); }
  assert.equal(await done(o.page), 1); await o.ctx.close();
});
test("order and sort games map correctly", async () => {
  let o = await open(4); for (const t of ["افترض أن أول عنصر", "انتقل إلى العنصر التالي", "إن كان أكبر", "كرّر حتى", "أرجع الأكبر"]) await o.page.locator(".fx-tile:not([disabled])", { hasText: t }).click(); assert.equal(await done(o.page), 1); await o.ctx.close();
  o = await open(25); const map = { "يترجم البرنامج": 0, "ينفّذ سطرًا": 1, "ينتج ملفًا": 0, "قد تظهر": 1 };
  for (let i = 0; i < 4; i++) { const t = (await o.page.locator(".fx-card").innerText()).trim(); const k = Object.keys(map).find((x) => t.startsWith(x)); await o.page.locator(".fx-opts button").nth(map[k]).click(); } assert.equal(await done(o.page), 1); await o.ctx.close();
});
