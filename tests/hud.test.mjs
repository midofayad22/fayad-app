// Navbar HUD: hearts/XP/streak come from the (mocked) server RPCs, a wrong quiz answer calls lose_heart once and animates.
// NOTE: this uses a mocked Supabase client; it does not prove real auth or real RPCs work (the sandbox cannot reach supabase.co).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

test("HUD shows server hearts/XP and loses exactly one heart per wrong answer", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await ctx.addInitScript(() => {
    let hearts = 5; window.__calls = [];
    const mock = { client: { auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) }, rpc: async (name) => {
      window.__calls.push(name);
      if (name === "lose_heart") { hearts = Math.max(0, hearts - 1); return { data: hearts, error: null }; }
      if (name === "get_hearts") return { data: [{ hearts, next_in_seconds: 1500 }], error: null };
      if (name === "get_my_gamification") return { data: [{ xp_total: 16, streak_days: 2, level: 1 }], error: null };
      return { data: [], error: null };
    } } };
    Object.defineProperty(window, "FAYAD_AUTH", { get: () => mock, set: () => {}, configurable: true }); // the page's own auth script must not replace the mock
  });
  const page = await ctx.newPage();
  await page.goto(base + "/index.html");
  await page.evaluate(async () => { const m = await import("/js/hud.js"); m.start(); });
  await page.waitForSelector(".fy-hud:not([hidden])");
  const txt = async (k) => (await page.locator(`.fy-hud .${k} b`).textContent()).replace(/[^\d٠-٩]/g, "");
  assert.match(await txt("hud-h"), /^(5|٥)$/); assert.match(await txt("hud-x"), /^(16|١٦)$/);
  await page.evaluate(() => document.dispatchEvent(new CustomEvent("fayad:wrong-answer")));
  await page.waitForFunction(() => document.querySelector(".fy-hud.is-lost"));
  await page.waitForFunction(() => /^(4|٤)$/.test(document.querySelector(".fy-hud .hud-h b").textContent.trim()));
  assert.equal(await page.evaluate(() => window.__calls.filter((c) => c === "lose_heart").length), 1);
  await ctx.close();
});
