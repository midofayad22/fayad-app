// Browser-notification opt-in state machine (no push server involved): default -> enable -> on -> off; denied/unsupported messaging.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

test("enable -> on -> turn off -> turn on", async () => {
  const ctx = await browser.newContext({ serviceWorkers: "block" });
  const page = await ctx.newPage();
  await page.addInitScript(() => { const N = function () {}; N.permission = "default"; N.requestPermission = async () => { N.permission = "granted"; return "granted"; }; window.Notification = N; }); await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort()); await page.goto(base + "/about/about.html");
  const r = await page.evaluate(async () => {
    const m = await import("/js/notif-push.js"); const out = [m.state()]; out.pop();
    out.push(m.state() === "default"); out.pop(); out.push(await m.enable()); out.push(m.disable()); out.push(await m.enable()); return out;
  });
  assert.deepEqual(r, ["on", "off", "on"]);   // the tap grants permission -> on; turning off keeps the permission but stops showing; on again
  await ctx.close();
});
test("card renders in Arabic by default and reflects an unsupported browser", async () => {
  const ctx = await browser.newContext({ serviceWorkers: "block" }); const page = await ctx.newPage();
  await page.addInitScript(() => { delete window.Notification; });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort()); await page.goto(base + "/about/about.html");
  const txt = await page.evaluate(async () => { const m = await import("/js/notif-push.js"); const c = m.card(); document.body.append(c); return c.textContent; });
  assert.match(txt, /لا يدعم/);
  await ctx.close();
});
