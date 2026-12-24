// Code Lab (/reference/): nothing is listed until the user searches; search/filter; offline "ask for code" fallback; Grid/Flex builders; /api/code guards.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
import handler, { extractCode } from "../api/code.js";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

async function open(lang, w = 1280) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await ctx.route(/\/api\/code/, (r) => r.fulfill({ status: 503, contentType: "application/json", body: '{"error":"unavailable"}' }));
  const page = await ctx.newPage();
  await page.addInitScript((l) => { if (location.protocol.startsWith("http")) try { localStorage.setItem("fayad-language", l); } catch {} }, lang);
  await page.goto(base + "/reference/index.html"); await page.waitForSelector(".rf-cat");
  return { ctx, page };
}

for (const lang of ["ar", "en"]) test(`reference (${lang}): idle lists nothing, search filters, empty result offers the assistant`, async () => {
  const { ctx, page } = await open(lang);
  assert.equal(await page.locator(".rf-item").count(), 0, "nothing is listed before the user searches");
  assert.equal(await page.locator(".rf-cat").count(), 3);
  await page.fill("#rfQ", "flex"); assert.ok((await page.locator(".rf-item").count()) >= 2);
  await page.fill("#rfQ", "zzzzqq"); assert.equal(await page.locator(".rf-none").count(), 1);
  await page.click(".rf-none .rf-btn"); assert.equal(await page.inputValue("#rfAsk"), "zzzzqq");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await ctx.close();
});

test("ask for code falls back to an offline template when the AI service is down, and previews it sandboxed", async () => {
  const { ctx, page } = await open("ar", 390);
  await page.click("#rfT-ask"); await page.fill("#rfAsk", "جريد بـ 4 أعمدة"); await page.click(".rf-go");
  await page.waitForSelector("#rfP-ask iframe");
  assert.equal(await page.getAttribute("#rfP-ask iframe", "sandbox"), "");
  await page.click("#rfP-ask .rf-t2:nth-child(2)");
  assert.match(await page.locator("#rfP-ask .rf-code").innerText(), /repeat\(4, 1fr\)/);
  await page.fill("#rfAsk", "qwertyuiop"); await page.click(".rf-go");
  await page.waitForSelector("#rfP-ask .rf-empty"); await ctx.close();
});

test("grid and flex builders write the code that matches the controls", async () => {
  const { ctx, page } = await open("en");
  await page.click("#rfT-grid");
  await page.locator("#rfP-grid select").first().selectOption("fit");
  assert.match(await page.locator("#rfP-grid .rf-code").innerText(), /auto-fit, minmax\(160px, 1fr\)/);
  await page.click("#rfT-flex");
  await page.locator("#rfP-flex select").nth(2).selectOption("space-between");
  assert.match(await page.locator("#rfP-flex .rf-code").innerText(), /justify-content: space-between/);
  await ctx.close();
});

test("/api/code rejects bad methods, foreign origins and empty prompts, and extracts fenced code", async () => {
  const mk = (method, headers, body) => { const r = { code: 0, h: {}, body: null }; const res = { setHeader: (k, v) => (r.h[k] = v), status(c) { r.code = c; return this; }, json(b) { r.body = b; return this; } }; return [{ method, headers, body }, res, r]; };
  let [rq, rs, r] = mk("GET", {}, {}); await handler(rq, rs); assert.equal(r.code, 405);
  [rq, rs, r] = mk("POST", { origin: "https://evil.example" }, { prompt: "a button" }); await handler(rq, rs); assert.equal(r.code, 403);
  [rq, rs, r] = mk("POST", { origin: "https://faybit.vercel.app", "x-forwarded-for": "9.9.9.9" }, { prompt: "a" }); await handler(rq, rs); assert.equal(r.code, 400);
  assert.equal(extractCode("x\n```html\n<b>hi</b>\n```\ny"), "<b>hi</b>"); assert.equal(extractCode("no code"), "");
});
