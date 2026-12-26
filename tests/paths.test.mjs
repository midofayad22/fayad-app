// Paths page: 12 real courses in 4 stages, tab spy, no overflow, English has no Arabic, links resolve.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = path.resolve(import.meta.dirname, "..");
let server, browser, base;
const offline = (p) => p.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

async function open(lang, w = 1280, init = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  await ctx.addInitScript(([l, kv]) => { localStorage.setItem("fayad-language", l); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, [lang, init]);
  const page = await ctx.newPage(); await offline(page);
  await page.goto(base + "/paths/index.html"); await page.waitForSelector("[data-course-card]", { state: "attached" });
  return { ctx, page };
}

test("12 real courses in 4 stages, every link resolves, counts come from the catalog", async () => {
  const { ctx, page } = await open("en");
  assert.equal(await page.locator(".pt-stage").count(), 4);
  const hrefs = await page.$$eval(".pc", (a) => a.map((x) => x.getAttribute("href")));
  assert.equal(hrefs.length, 12);
  for (const h of hrefs) assert.ok(fs.existsSync(path.join(ROOT, h)), h);
  assert.equal((await page.locator("[data-stat=lessons]").innerText()).trim(), "320");
  assert.match(await page.locator('[data-course-card="html"] [data-lessons-for]').innerText(), /^30 lessons$/);
  assert.equal(await page.locator(".pc-title").first().evaluate((e) => /[\u0600-\u06FF]/.test(document.body.innerText)), false);
  await ctx.close();
});

test("progress shows on the course card; stage tabs follow the scroll", async () => {
  const { ctx, page } = await open("ar", 1280, { "fayad-html-progress": JSON.stringify([1, 2, 3]) });
  assert.match(await page.locator('[data-course-card="html"] .hm-progress-label').innerText(), /3/);
  assert.equal(await page.locator('.pt-tabs a[data-tab="1"]').getAttribute("aria-current"), "true");
  await page.evaluate(() => document.querySelector("#stage-3").scrollIntoView());
  await page.waitForFunction(() => document.querySelector('.pt-tabs a[data-tab="3"]')?.getAttribute("aria-current") === "true");
  await ctx.close();
});

test("no sideways overflow from 320 to 1440 in ar and en", async () => {
  for (const lang of ["ar", "en"]) for (const w of [320, 390, 768, 1440]) {
    const { ctx, page } = await open(lang, w);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, `${lang} ${w}`);
    await ctx.close();
  }
});
