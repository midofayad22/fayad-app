// Navbar bell: unread badge on every page, panel with the latest notifications, ring + chime only when the count RISES.
// Uses a mocked Supabase client (the sandbox cannot reach supabase.co), so this does not prove the real tables/RPCs.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

const STUB = () => {
  const rows = [
    { id: "1", category: "points", kind: "points_total", params: { points: 50 }, created_at: new Date().toISOString(), read_at: null },
    { id: "2", category: "milestone", kind: "lessons_total", params: { count: 10 }, created_at: new Date(Date.now() - 3600e3).toISOString(), read_at: null },
    { id: "3", category: "points", kind: "first_solve", params: {}, created_at: new Date(Date.now() - 864e5).toISOString(), read_at: new Date().toISOString() },
  ];
  window.__calls = []; window.__rows = rows;
  const q = () => { const o = { _head: false, select(_c, opt) { o._head = !!(opt && opt.head); return o; }, is() { return o; }, order() { return o; }, limit() { return o; }, lt() { return o; }, in() { return o; }, update() { return o; },
    then(res) { if (o._head) res({ count: rows.filter((r) => !r.read_at).length, error: null }); else res({ data: rows, error: null }); } }; return o; };
  const mock = { auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) }, rpc: async (n) => { window.__calls.push(n); return { data: 0, error: null }; }, from: () => q() };
  Object.defineProperty(window, "FAYAD_AUTH", { get: () => ({ client: mock }), set: () => {}, configurable: true });
};

test("bell shows the unread count and opens a panel with the latest notifications", async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block" });
  await ctx.addInitScript(() => localStorage.setItem("fayad-supabase-auth", "{}"));
  await ctx.addInitScript(STUB);
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const page = await ctx.newPage(); await page.goto(base + "/about/about.html");
  await page.waitForSelector('.fy-btn-bell[data-n="2"]');
  await page.click(".fy-btn-bell"); await page.waitForSelector(".fy-bellp .bp-i");
  assert.equal(await page.locator(".fy-bellp .bp-i").count(), 3);
  assert.equal(await page.locator(".fy-bellp .bp-i.is-unread").count(), 2);
  assert.equal(await page.locator(".fy-btn-bell").getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Escape"); await page.waitForSelector(".fy-bellp", { state: "hidden" });
  await ctx.close();
});
test("bell exists on a game page too", async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: "block" });
  await ctx.addInitScript(() => localStorage.setItem("fayad-supabase-auth", "{}"));
  await ctx.addInitScript(STUB);
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const page = await ctx.newPage(); await page.goto(base + "/play/zombie.html");
  await page.waitForSelector(".fy-btn-bell"); await ctx.close();
});
