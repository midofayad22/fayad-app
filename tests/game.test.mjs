import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

async function open() {
  const ctx = await browser.newContext({ serviceWorkers: "block" });
  const page = await ctx.newPage();
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const errors = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base + "/play/flex-quest.html");
  await page.waitForSelector("#fqControls select");
  return { page, errors, ctx };
}

test("games hub lists both games with progress from the shared store", async () => {
  const ctx = await browser.newContext({ serviceWorkers: "block" }); const page = await ctx.newPage();
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.addInitScript(() => localStorage.setItem("fayad-game-v1", JSON.stringify({ v: 1, flex: { solved: { 1: { at: 1 }, 2: { at: 1 } } }, points: 30 })));
  await page.goto(base + "/play/index.html"); await page.waitForSelector(".gh-card");
  assert.equal(await page.locator(".gh-card").count(), 4);
  assert.equal(await page.textContent("#ghPoints"), "30");
  assert.match(await page.locator(".gh-card").filter({ hasText: "Layout Harbor" }).textContent(), /2/);
  await ctx.close();
});

test("quest: solving a level awards points once, shows the explanation and persists", async () => {
  const ctx = await browser.newContext({ serviceWorkers: "block" }); await ctx.addInitScript(() => { try { localStorage.setItem("fayad-language", "en"); } catch {} });
  const page = await ctx.newPage(); await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const errors = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base + "/play/js-arena.html?l=77"); await page.waitForSelector(".qopt");
  await page.click('.qopt[data-i="0"]'); await page.waitForSelector("#qFb.bad");
  assert.equal(await page.textContent("#qPts"), "0");
  await page.click('.qopt[data-i="1"]'); await page.waitForSelector("#qFb.ok");
  assert.equal(await page.textContent("#qPts"), "10"); // a wrong try first counts as a hinted solve: base points only, no no-hint bonus
  assert.ok((await page.textContent("#qFb")).length > 40);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("fayad-game-v1")));
  assert.ok(saved.games.js.solved["77"]);
  assert.deepEqual(errors.filter((m) => !/serviceWorker/.test(m)), []); await ctx.close();
});
