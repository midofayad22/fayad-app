// Code Lab (/reference/): nothing is listed until the user searches; search/filter; offline "ask for code" fallback; /api/code guards.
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
  await page.goto(base + "/reference/index.html#ref"); await page.waitForSelector(".rf-cat");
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
  await page.click("#rfT-ask"); await page.fill("#rfAsk", "جريد بـ 4 أعمدة"); await page.keyboard.press("Enter");
  await page.waitForSelector(".cl-act-2"); await page.click(".cl-act-2"); await page.waitForSelector("iframe.cl-frame");
  assert.equal(await page.getAttribute("iframe.cl-frame", "sandbox"), "allow-same-origin", "preview never gets allow-scripts");
  await page.click(".cl-tab:nth-child(2)");
  assert.match(await page.locator(".cl-art .cl-code").innerText(), /repeat\(4, 1fr\)/);
  await page.fill("#rfAsk", "qwertyuiop"); await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.querySelectorAll(".cl-bot .cl-text").length >= 2); await ctx.close();
});

test("/api/code rejects bad methods, foreign origins and empty prompts, and extracts fenced code", async () => {
  const mk = (method, headers, body) => { const r = { code: 0, h: {}, body: null }; const res = { setHeader: (k, v) => (r.h[k] = v), status(c) { r.code = c; return this; }, json(b) { r.body = b; return this; } }; return [{ method, headers, body }, res, r]; };
  let [rq, rs, r] = mk("GET", {}, {}); await handler(rq, rs); assert.equal(r.code, 405);
  [rq, rs, r] = mk("POST", { origin: "https://evil.example" }, { prompt: "a button" }); await handler(rq, rs); assert.equal(r.code, 403);
  [rq, rs, r] = mk("POST", { origin: "https://faybit.vercel.app", "x-forwarded-for": "9.9.9.9" }, { prompt: "a" }); await handler(rq, rs); assert.equal(r.code, 400);
  assert.equal(extractCode("x\n```html\n<b>hi</b>\n```\ny"), "<b>hi</b>"); assert.equal(extractCode("no code"), "");
});
