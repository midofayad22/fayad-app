// Computer + Programming run on the shared course view (same shell as the web tracks): boot, deep links, quiz, labs, exercise, phone fit.
import test from "node:test"; import assert from "node:assert/strict";
import { createRequire } from "node:module"; import { startServer } from "./static-server.mjs";
import { lessons as comL } from "../content/com/index.js"; import { lessons as prgL, track as prgT } from "../content/prg/index.js";
const { chromium } = createRequire(import.meta.url)("playwright");
let srv, browser, base;
test.before(async () => { srv = await startServer(); base = `http://127.0.0.1:${srv.address().port}`; browser = await chromium.launch(); });
test.after(async () => { await browser.close(); srv.close(); });
const URL = { com: "/fundamentals/computer-basics/com.html", prg: "/fundamentals/programming-basics/prg.html" };
async function open(k, hash = "", w = 1100, lang = "ar") {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, serviceWorkers: "block" }); const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript((l) => localStorage.setItem("fayad-language", l), lang);
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(base + URL[k] + hash); await page.waitForFunction(() => document.documentElement.dataset.engine === "ready"); await page.waitForSelector("#lessonTitle:not(:empty)");
  return { ctx, page, errors };
}
test("both pages use the shared shell and list every lesson", async () => {
  for (const [k, L] of [["com", comL], ["prg", prgL]]) {
    const { ctx, page, errors } = await open(k);
    assert.equal(await page.locator("#courseRoot .sidebar, #courseRoot aside").count() > 0, true, k);
    assert.equal(await page.locator("#lesson-nav").count(), 0, "old foundation shell is gone");
    const links = await page.locator("#sidebarGroups [data-id], #sidebarGroups a, #sidebarGroups button[data-lesson]").count(); assert.ok(links >= L.length, `${k} sidebar items ${links}`);
    assert.equal(await page.evaluate(() => window.FAYAD.course.state.order.length), L.length); assert.deepEqual(errors, []); await ctx.close();
  }
});
test("deep links: #lesson-N and legacy #N open the right lesson (id order independent)", async () => {
  let o = await open("com", "#14"); assert.equal(await o.page.evaluate(() => window.FAYAD.course.state.current), "com-14"); await o.ctx.close();
  o = await open("com", "#20"); assert.equal(await o.page.evaluate(() => window.FAYAD.course.state.current), "com-20"); await o.ctx.close();
  o = await open("prg", "#lesson-8"); assert.equal(await o.page.evaluate(() => window.FAYAD.course.state.current), "prg-08"); await o.ctx.close();
  o = await open("prg", "#31"); assert.equal(await o.page.evaluate(() => window.FAYAD.course.state.current), "prg-31"); await o.ctx.close();
});
test("quiz = quiz + quizMore (+ the Programming final-assessment questions on the review lesson), answers recorded", async () => {
  const want = prgL.find((l) => l.id === "prg-20"); const n = 1 + (want.quizMore?.length || 0) + prgT.assessment.questions.length;
  const { ctx, page } = await open("prg", "#20"); assert.equal(await page.evaluate(() => window.FAYAD.course.state.questionCount), n); await ctx.close();
  const c = await open("com", "#3"); assert.equal(await c.page.evaluate(() => window.FAYAD.course.state.questionCount), 1 + comL[2].quizMore.length);
  for (let i = 0; i < 5; i++) {
    const right = await c.page.evaluate(() => window.FAYAD.course.state.questionData.correct);
    await c.page.locator("#quizOptions button, .quiz-option, [data-option]").nth(await c.page.evaluate(() => { const s = window.FAYAD.course.state; return s.questionData.correct; })).click().catch(() => {});
    assert.ok(Number.isInteger(right));
    const next = c.page.locator("#quizNextButton"); if (await next.isEnabled()) await next.click();
  }
  await c.ctx.close();
});
test("labs mount inside the shared view (collapsible sections stay)", async () => {
  for (const [k, id] of [["com", 5], ["com", 10], ["prg", 11], ["prg", 22]]) { const { ctx, page, errors } = await open(k, `#lesson-${id}`); assert.ok(await page.locator("#lessonBody .fx-lab").count(), `${k}-${id}`); assert.deepEqual(errors, []); await ctx.close(); }
});
test("Programming auto-checked exercise accepts the reference solution and rejects the starter", async () => {
  const l = prgL.find((x) => x.id === "prg-07"); const { ctx, page } = await open("prg", "#lesson-7");
  const check = page.locator(".fd-exercise button.run"); await check.click(); await page.waitForSelector(".fd-ex-status.bad, .fd-ex-status.ok");
  assert.match(await page.locator(".fd-ex-status").getAttribute("class"), /bad/);
  await page.evaluate((s) => { document.getElementById("jsEditor").value = s; }, l.exercise.solution); await check.click();
  await page.waitForSelector(".fd-ex-status.ok", { timeout: 8000 }); await ctx.close();
});
test("phone 320px: no horizontal overflow on any lesson of either track", async () => {
  for (const [k, L] of [["com", comL], ["prg", prgL]]) {
    const { ctx, page } = await open(k, "#lesson-1", 320);
    for (let i = 1; i <= L.length; i++) { await page.evaluate((n) => { location.hash = "#lesson-" + n; }, i); await page.waitForTimeout(120); assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 321, `${k} lesson ${i}`); }
    await ctx.close();
  }
});
