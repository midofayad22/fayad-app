// TypeScript runtime in the real lesson page: the Worker loads the vendored compiler, type errors are reported with TS codes,
// valid code runs in the sandbox, the exact example text is shown, and a runaway loop is stopped.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
import { lessons } from "../content/ts/index.js";

const { chromium } = createRequire(import.meta.url)("playwright");
const URL_TS = "/typescript-learning/typescript-learning.html";
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

async function open(url = URL_TS) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(base + url);
  await page.waitForFunction(() => document.documentElement.dataset.engine === "ready");
  return { ctx, page, errors };
}
const out = (page) => page.locator("#output").textContent();

test("ts page: lessons listed, exact content of the first lesson, no console errors", async () => {
  const { ctx, page, errors } = await open();
  assert.equal(await page.locator(".sidebar a.cn-lesson").count(), lessons.length);
  assert.equal(await page.locator("#lessonTitle").innerText(), lessons[0].title.ar);
  assert.equal(await page.locator("#exampleCode").textContent(), lessons[0].example.code);
  assert.equal(await page.locator("#jsEditor").inputValue(), lessons[0].practice.starterCode);
  assert.deepEqual(errors, []);
  await ctx.close();
});

test("ts: the lesson example runs through the real compiler and prints the documented output", async () => {
  const { ctx, page } = await open();
  await page.fill("#jsEditor", lessons[0].example.code);
  await page.click("#runButton");
  await page.waitForFunction(() => /erased: function 1/.test(document.getElementById("output").textContent), null, { timeout: 30000 });
  assert.ok(!/TS\d+/.test(await out(page)), "no type errors for a valid example");
  await ctx.close();
});

test("ts: a type error is reported with its TS code and position, and the emitted code still runs", async () => {
  const { ctx, page } = await open();
  await page.fill("#jsEditor", 'const n: number = "x";\nconsole.log("ran");');
  await page.click("#runButton");
  await page.waitForFunction(() => /ran/.test(document.getElementById("output").textContent), null, { timeout: 30000 });
  const text = await out(page);
  assert.match(text, /TS2322 \(1:7\)/);
  assert.match(text, /not assignable to type 'number'/);
  await ctx.close();
});

test("ts: a runaway loop is stopped and the page stays usable", async () => {
  const { ctx, page } = await open();
  await page.fill("#jsEditor", "while (true) {}");
  await page.click("#runButton");
  await page.waitForFunction(() => /\S/.test(document.getElementById("output").textContent) && !/جاري/.test(document.getElementById("output").textContent), null, { timeout: 30000 });
  await page.fill("#jsEditor", "console.log(1 + 1);");
  await page.click("#runButton");
  await page.waitForFunction(() => /^2$/m.test(document.getElementById("output").textContent), null, { timeout: 30000 });
  await ctx.close();
});
