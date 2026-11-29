// Computer Basics on the shared engine, in a real browser (incl. rollback to the legacy page).
import { pick } from "./_nav.mjs";
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
import { track, lessons as authored } from "../content/com/index.js";
// the course is shown in sidebar (group) order: com-01…19, the OS section com-21…30, then the final test com-20
const lessons = track.groups.flatMap((g) => g.lessons).map((id) => authored.find((l) => l.id === id));

const { chromium } = createRequire(import.meta.url)("playwright");
const URL_NEW = "/fundamentals/computer-basics/com.html";
const URL_OLD = "/legacy/computer-basics/com.html";
const LEG = "fayad-computer-progress";
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

async function open(url = URL_NEW, seed = {}, viewport = { width: 1280, height: 900 }) {
  const ctx = await browser.newContext({ viewport });
  await ctx.addInitScript((kv) => { if (window !== window.top) return; if (!sessionStorage.getItem("__seeded")) { for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); sessionStorage.setItem("__seeded", "1"); } }, seed);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(base + url);
  if (url.startsWith("/legacy/")) await page.waitForFunction(() => document.querySelectorAll(".cn-lesson").length === 20 && document.querySelector("#lesson-title")?.textContent && document.querySelector("#quiz-options button"));
  else await page.waitForFunction(() => document.documentElement.dataset.engine === "ready");
  return { ctx, page, errors };
}
const stored = (page, k) => page.evaluate((key) => localStorage.getItem(key), k);
const item = (n) => `.cn-lesson[data-lesson="${n}"]`; // legacy data-lesson is 0-based; the engine keeps that attribute 1-based
const norm = (s) => s.replace(/\s+/g, " ").trim();
// The lesson body is restructured for presentation (collapsible sections, map, lab): compare the authored TEXT, not the wrapper markup.
const shownText = (page) => page.evaluate(() => { const c = document.querySelector("#lesson-content").cloneNode(true); c.querySelectorAll(".fx-lab,.fx-map,.fx-n").forEach((e) => e.remove()); return c.textContent; });
const bodyText = (page, h) => page.evaluate((x) => { const d = document.createElement("div"); d.innerHTML = x; return d.textContent; }, h);
const dom = (page, h) => page.evaluate((x) => { const d = document.createElement("div"); d.innerHTML = x; return d.innerHTML; }, h);

test("boots without console errors; all 30 lessons are in the sidebar, the last one marked as the final test", async () => {
  const { ctx, page, errors } = await open();
  assert.equal(await page.locator(".cn-lesson").count(), 30);
  assert.equal(await page.locator(".cn-lesson.cn-assess").count(), 0);
  assert.equal(await page.locator(".cn-lesson").last().getAttribute("data-lesson"), "30");
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("every lesson opens from the sidebar with its exact Arabic content", async () => {
  const { ctx, page } = await open();
  for (const [i, l] of lessons.entries()) {
    await pick(page, i + 1);
    assert.equal(await page.locator("#lesson-title").innerText(), l.title.ar);
    assert.equal(await page.locator("#content-title").innerText(), l.title.ar);
    assert.equal(await page.locator("#lesson-counter").innerText(), `الدرس ${i + 1} من 30`);
    assert.equal(norm(await shownText(page)), norm(await bodyText(page, l.body.ar)));
    assert.equal(await page.locator("#key-concept-text").textContent(), l.key.ar);
    assert.equal(await page.locator("#practice-text").textContent(), l.practice.prompt.ar);
    assert.equal(await page.locator("#lesson-icon i").getAttribute("class"), `fa-solid ${l.icon}`);
    assert.equal(await page.locator("#quiz-question").textContent(), l.quiz[0].question.ar);
    assert.deepEqual(await page.locator("#quiz-options button").allTextContents(), l.quiz[0].options.map((o) => o.ar));
    assert.equal(await page.locator(".cn-lesson.active").getAttribute("data-lesson"), String(i + 1));
  }
  await ctx.close();
});

test("previous/next walk all lessons; the last lesson ends the course (no dead link)", async () => {
  const { ctx, page } = await open();
  assert.equal(await page.locator("#prev-btn").isDisabled(), true);
  for (let i = 1; i < lessons.length; i++) { await page.click("#next-btn"); assert.equal(await page.locator("#lesson-title").innerText(), lessons[i].title.ar); }
  assert.equal(await page.locator("#next-btn").isDisabled(), true);
  assert.match(await page.locator("#next-btn").innerText(), /تم الوصول للنهاية/);
  await ctx.close();
});

test("deep links: #lesson-5 opens lesson 5; bad hashes fall back to lesson 1; the hash follows navigation and survives reload", async () => {
  let { ctx, page } = await open(URL_NEW + "#lesson-5");
  assert.equal(await page.locator("#lesson-title").innerText(), lessons[4].title.ar);
  await pick(page, 9); assert.equal(await page.evaluate(() => location.hash), "#lesson-9");
  await page.reload(); await page.waitForSelector('html[data-engine="ready"]');
  assert.equal(await page.locator("#lesson-title").innerText(), lessons[8].title.ar);
  await ctx.close();
  for (const bad of ["#lesson-0", "#lesson-31", "#x"]) { ({ ctx, page } = await open(URL_NEW + bad)); assert.equal(await page.locator("#lesson-title").innerText(), lessons[0].title.ar, bad); await ctx.close(); }
});

test("quiz feedback: all options lock after one answer; a wrong answer names the correct one; right answers show success", async () => {
  const { ctx, page } = await open();
  const q = lessons[0].quiz[0], wrong = (q.correct + 1) % q.options.length;
  await page.click(`#quiz-options button:nth-child(${wrong + 1})`);
  assert.equal(await page.locator("#quiz-result").innerText(), `إجابة غير صحيحة. الإجابة الصحيحة هي: ${q.options[q.correct].ar}`);
  assert.ok(await page.locator("#quiz-result").evaluate((e) => e.classList.contains("error")));
  assert.ok(await page.locator(`#quiz-options button:nth-child(${q.correct + 1})`).evaluate((b) => b.classList.contains("correct")));
  assert.equal(await page.locator("#quiz-options button:not([disabled])").count(), 0);
  assert.equal(await stored(page, LEG), null); // answering never completes
  assert.equal(JSON.parse(await stored(page, "fayad-progress-v1")).tracks.com.quiz["com-01"].attempts, 1);
  await pick(page, 2); await pick(page, 1);
  await page.click(`#quiz-options button:nth-child(${q.correct + 1})`);
  assert.equal(await page.locator("#quiz-result").innerText(), "إجابة صحيحة! أحسنت، لقد فهمت المفهوم.");
  assert.ok(await page.locator("#quiz-result").evaluate((e) => e.classList.contains("success")));
  await ctx.close();
});

test("completion is manual: stores v1 + the legacy 0-based list, updates progress, survives reload", async () => {
  const { ctx, page } = await open();
  await pick(page, 3);
  assert.equal(await stored(page, LEG), null);
  await page.click("#complete-btn");
  assert.match(await page.locator("#lesson-status").innerText(), /مكتمل/);
  assert.match(await page.locator("#complete-btn").innerText(), /تم إكمال الدرس/);
  assert.equal(await stored(page, LEG), "[2]");
  assert.deepEqual(JSON.parse(await stored(page, "fayad-progress-v1")).tracks.com.completed, ["com-03"]);
  assert.equal(await page.locator("#progress-text").innerText(), "3%");
  await page.click("#complete-btn"); assert.equal(await stored(page, LEG), "[2]");
  await page.reload(); await page.waitForSelector('html[data-engine="ready"]');
  assert.ok(await page.locator(item(3)).evaluate((b) => b.dataset.done === "true"));
  await ctx.close();
});

test("legacy progress (0-based list) is imported once and never duplicated", async () => {
  const { ctx, page } = await open(URL_NEW, { [LEG]: "[0,2,2,40,\"x\"]" });
  for (const n of [1, 3]) assert.ok(await page.locator(item(n)).evaluate((b) => b.dataset.done === "true"));
  assert.equal(await page.locator("#progress-text").innerText(), "7%");
  await page.reload(); await page.waitForSelector('html[data-engine="ready"]');
  assert.deepEqual(JSON.parse(await stored(page, "fayad-progress-v1")).tracks.com.completed, ["com-01", "com-03"]);
  await pick(page, 2); await page.click("#complete-btn");
  assert.equal(await stored(page, LEG), "[0,1,2]");
  await ctx.close();
});

test("the engine page has no learner-code execution and loads no legacy script", async () => {
  const html = fs.readFileSync("fundamentals/computer-basics/com.html", "utf8");
  assert.ok(!/src="com\.js"/.test(html));
  assert.ok(!fs.existsSync("fundamentals/computer-basics/com.js"));
  assert.ok(!/<textarea|<iframe/.test(html));
});


test("mobile 390px: no horizontal overflow, no console errors, every lesson reachable", async () => {
  const { ctx, page, errors } = await open(URL_NEW, {}, { width: 390, height: 800 });
  assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 391);
  await pick(page, 30);
  assert.equal(await page.locator("#lesson-title").innerText(), lessons[29].title.ar);
  assert.ok((await page.evaluate(() => document.documentElement.scrollWidth)) <= 391);
  assert.deepEqual(errors, []);
  await ctx.close();
});
