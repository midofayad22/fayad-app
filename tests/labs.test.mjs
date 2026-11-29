// Simulation labs (js/labs/*): every mapped lesson mounts without errors, and the interactive mechanics reach their goal.
import test from "node:test"; import assert from "node:assert/strict";
import { createRequire } from "node:module"; import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
let srv, browser, base;
test.before(async () => { srv = await startServer(); base = `http://127.0.0.1:${srv.address().port}`; browser = await chromium.launch(); });
test.after(async () => { await browser.close(); srv.close(); });
async function open(path, w = 1100) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } }); const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", (e) => errors.push(String(e))); await page.addInitScript(() => { localStorage.setItem("fayad-language", "ar"); localStorage.removeItem("fy-lab:x"); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort()); await page.goto(base + path); await page.waitForSelector(".fx-lab"); return { ctx, page, errors };
}
// The hash counts lessons without the final-quiz stub (com-20 / prg-20 are not addressable), so ids above 20 shift down by one.
const at = (base) => (id) => base + (id > 20 ? id - 1 : id);
const COM = at("/fundamentals/computer-basics/com.html#lesson-"), PRG = at("/fundamentals/programming-basics/prg.html#lesson-");
const done = (page) => page.locator(".fx-lab.is-done").count();

test("bits: building 65 completes the lab", async () => {
  const { ctx, page, errors } = await open(COM(12)); const bits = page.locator(".fx-bits .fx-bit");
  await bits.nth(1).click(); await bits.nth(7).click(); assert.equal(await done(page), 1); assert.match(await page.locator(".fx-out").first().innerText(), /65/); assert.deepEqual(errors, []); await ctx.close();
});
test("terminal: the four tasks complete through real commands, with a persistent sandbox", async () => {
  const { ctx, page, errors } = await open(COM(10)); const inp = page.locator(".fx-term-in");
  for (const c of ["mkdir projects", "cd projects", "touch notes.txt", 'echo "hello" > notes.txt']) { await inp.fill(c); await inp.press("Enter"); }
  assert.equal(await done(page), 1); await inp.fill("rm nothing"); await inp.press("Enter"); assert.match(await page.locator(".fx-term-out .err").last().innerText(), /rm/); assert.deepEqual(errors, []); await ctx.close();
});
test("terminal lab 30: chmod tasks", async () => {
  const { ctx, page } = await open(COM(30)); const inp = page.locator(".fx-term-in");
  for (const c of ["ls -l", "chmod 600 secret.txt", "chmod +x script.sh"]) { await inp.fill(c); await inp.press("Enter"); }
  assert.equal(await done(page), 1); await ctx.close();
});
test("cpu: stepping through the program finishes it", async () => {
  const { ctx, page } = await open(COM(2)); for (let i = 0; i < 12; i++) await page.getByRole("button", { name: /خطوة/ }).click();
  assert.equal(await done(page), 1); assert.match(await page.locator(".fx-mem span.on").first().innerText(), /12/); await ctx.close();
});
test("ram: overflow then recover completes", async () => {
  const { ctx, page } = await open(COM(5)); const apps = page.locator(".fx-app"); await apps.nth(3).click(); await apps.nth(4).click(); await apps.nth(0).click(); assert.equal(await done(page), 0); await apps.nth(4).click(); assert.equal(await done(page), 1); await ctx.close();
});
test("perm: 640", async () => {
  const { ctx, page } = await open(COM(29)); const c = page.locator(".fx-perm .fx-bit");
  // start 755 → want 640: owner rw- (turn x off), group r-- (turn x off), others --- (turn r and x off)
  await c.nth(2).click(); await c.nth(5).click(); await c.nth(6).click(); await c.nth(8).click(); assert.equal(await done(page), 1); await ctx.close();
});
test("order game (boot) accepts the right order and rejects a wrong click", async () => {
  const { ctx, page } = await open(COM(28)); const texts = ["تشغيل الطاقة", "فحص POST", "البحث عن جهاز الإقلاع", "تحميل نواة", "بدء أول عملية", "ظهور شاشة"];
  await page.locator(".fx-tile", { hasText: texts[3] }).click(); assert.match(await page.locator(".fx-cap").innerText(), /ليست/);
  for (const t of texts) await page.locator(".fx-tile:not([disabled])", { hasText: t }).click(); assert.equal(await done(page), 1); await ctx.close();
});
test("sort game completes (hardware/software)", async () => {
  const { ctx, page } = await open(COM(3)); const hw = /^(الشاشة|المعالج|ذاكرة RAM|الفأرة)$/;
  for (let i = 0; i < 40 && !(await done(page)); i++) { const card = (await page.locator(".fx-card").innerText()).trim(); await page.locator(".fx-opts button").nth(hw.test(card) ? 0 : 1).click(); }
  assert.equal(await done(page), 1); await ctx.close();
});
test("sched + vmem + net + storage + pass reach their goals", async () => {
  let o = await open(COM(23)); for (const n of [1, 2, 0]) await o.page.locator(".fx-seg .fx-pill").nth(n).click(); assert.equal(await done(o.page), 1); await o.ctx.close();
  o = await open(COM(25)); await o.page.locator(".fx-input").first().fill("0x2010"); await o.page.locator(".fx-input").first().fill("0x1A3C"); assert.equal(await done(o.page), 1); await o.ctx.close();
  o = await open(COM(15)); for (let i = 0; i < 6; i++) await o.page.locator(".fx-lab").getByRole("button", { name: /التالي/ }).click(); assert.equal(await done(o.page), 1); await o.ctx.close();
  o = await open(COM(6)); for (const n of [0, 2, 4]) await o.page.locator(".fx-pill").nth(n).click(); assert.equal(await done(o.page), 1); await o.ctx.close();
  o = await open(COM(17)); await o.page.locator(".fx-input").first().fill("Tr0ub4dor&3-purple-Giraffe!"); await o.page.waitForTimeout(200); assert.equal(await done(o.page), 1); await o.ctx.close();
});
test("mobile: labs never widen the page", async () => {
  for (const id of [2, 5, 10, 12, 23, 25, 29]) { const o = await open(COM(id), 360); assert.ok((await o.page.evaluate(() => document.documentElement.scrollWidth)) <= 361, "lesson " + id); await o.ctx.close(); }
});
