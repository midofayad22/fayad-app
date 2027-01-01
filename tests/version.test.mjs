import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import test from "node:test"; import assert from "node:assert/strict"; import { startServer } from "./static-server.mjs";
let server, browser, base;
test.before(async () => { server = await startServer(); browser = await chromium.launch(); base = `http://127.0.0.1:${server.address().port}`; });
test.after(async () => { await browser.close(); server.close(); });

async function run(type) {
  const ctx = await browser.newContext({ serviceWorkers: "block" }); let v = "a", loads = 0;
  await ctx.addInitScript(() => { window.__FY_VERSION_TEST = true; const real = Date.now; let shift = 0; Date.now = () => real() + shift; window.__later = () => { shift += 60000; document.dispatchEvent(new Event("visibilitychange")); }; });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await ctx.route("**/api/version", (r) => r.fulfill({ json: { v } }));
  const page = await ctx.newPage(); page.on("load", () => loads++);
  await page.goto(base + "/index.html"); await page.waitForTimeout(600);
  if (type) { await page.evaluate(() => { const t = document.createElement("textarea"); t.id = "typed"; t.style.cssText = "position:fixed;top:0;left:0;z-index:2147483646"; document.body.appendChild(t); }); await page.locator("#typed").pressSequentially("x", { timeout: 8000 }); }
  v = "b"; await page.evaluate(() => window.__later()); await page.waitForTimeout(2400);
  const prompt = await page.locator("#fy-update, #fy-updating").count(); const before = loads;
  await page.evaluate(() => { location.hash = "next"; }); await page.waitForTimeout(2200);
  await ctx.close(); return { loads: before, prompt, after: loads };
}
test("a new release reloads an untouched page by itself, once", async () => { assert.deepEqual(await run(false), { loads: 2, prompt: 0, after: 2 }); });
test("typed code is never reloaded over; the update goes in at the next lesson", async () => { assert.deepEqual(await run(true), { loads: 1, prompt: 0, after: 2 }); });
