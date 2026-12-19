import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

test("leaderboard never starts as a blank page: skeleton rows are in the HTML itself", async () => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, serviceWorkers: "block" });
  const page = await ctx.newPage(); await page.goto(base + "/leaderboard.html");
  assert.equal(await page.locator("#lbList .lbp-sk").count(), 6);
  await ctx.close();
});

test("leaderboard shows the last known table instantly while the fresh one loads", async () => {
  const ctx = await browser.newContext({ serviceWorkers: "block" });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await ctx.addInitScript(() => { if (!sessionStorage.getItem("fayad-lb-all-out")) sessionStorage.setItem("fayad-lb-all-out", JSON.stringify([{ rank: 1, display_name: "Cached Ada", learn_points: 10, game_points: 5, total_points: 15 }])); });
  const page = await ctx.newPage(); await page.goto(base + "/leaderboard.html");
  await page.waitForSelector("#lbList li[data-rank]", { timeout: 4000 });
  assert.match(await page.locator("#lbList li[data-rank]").first().innerText(), /Cached Ada/);
  await ctx.close();
});
