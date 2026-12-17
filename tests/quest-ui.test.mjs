// JavaScript Career Quest in a real browser: every non-code level is solved through the UI (right answer wins and is stored),
// wrong answers explain themselves, progress/rank update, a streak appears, and five widths have no horizontal overflow.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
import { LEVELS, WORLDS } from "../js/game/quest/worlds.js";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });
async function open(path, { vp = { width: 1280, height: 900 }, lang = "en", theme = "dark" } = {}) {
  const ctx = await browser.newContext({ serviceWorkers: "block", viewport: vp, reducedMotion: "reduce" });
  await ctx.addInitScript(([l, t]) => { try { localStorage.setItem("fayad-language", l); localStorage.setItem("fayad-theme", t); } catch {} }, [lang, theme]);
  const page = await ctx.newPage(); await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort()); await page.route(/main-auth/, (r) => r.abort());
  const errors = []; page.on("pageerror", (e) => { if (!/serviceWorker/.test(e.message)) errors.push(e.message); });
  await page.goto(base + path); await page.waitForSelector("html[data-quest-ready]"); return { page, ctx, errors };
}

test("every content level can be solved through the UI and is stored", { timeout: 280000 }, async () => {
  const { page, ctx, errors } = await open("/play/js-arena.html");
  for (const lv of LEVELS) {
    await page.goto(`${base}/play/js-arena.html?l=${lv.n}`); await page.waitForSelector(".qs-title h2");
    if (["quiz", "predict", "decide"].includes(lv.type)) {
      const wrong = lv.options.findIndex((_, i) => i !== lv.answer); await page.click(`.qopt[data-i="${wrong}"]`); await page.waitForSelector("#qFb.bad");
      await page.click(`.qopt[data-i="${lv.answer}"]`);
    } else if (lv.type === "bug") {
      await page.click(`.qc-line[data-n="${lv.bad[0]}"]`); const t = lv.fixes[lv.fix].c;
      await page.locator(".qopts .qopt").filter({ has: page.locator("code", { hasText: t.split("\n")[0].trim().slice(0, 30) }) }).first().click();
    } else if (lv.type === "order") {
      for (let i = 0; i < lv.items.length; i++) await page.click(`.qo-it[data-i="${i}"]`);
      await page.click(".qs-actrow .qs-btn-p");
    } else if (lv.type === "fill") {
      const sels = page.locator("select.qfill"); for (let i = 0; i < lv.blanks.length; i++) await sels.nth(i).selectOption({ label: lv.blanks[i].o[lv.blanks[i].a] });
      await page.click(".qs-actrow .qs-btn-p");
    } else if (lv.type === "review") {
      for (let i = 0; i < lv.issues.length; i++) if (lv.issues[i].real) await page.check(`.qrv-it input[data-i="${i}"]`);
      await page.click(".qs-actrow .qs-btn-p");
    }
    await page.waitForSelector("#qFb.ok", { timeout: 4000 }).catch(() => { throw new Error(`level ${lv.n} (${lv.type}) did not win`); });
  }
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem("fayad-game-v1")));
  assert.equal(Object.keys(st.games.js.solved).length, LEVELS.length);
  await page.goto(base + "/play/js-arena.html"); await page.waitForSelector("#qWorlds .qw");
  assert.equal(await page.locator("#qWorlds .qw").count(), WORLDS.length);
  assert.notEqual((await page.textContent("#qStreak")).trim(), "0");
  await ctx.close(); assert.deepEqual(errors, []);
});

test("worlds map, deep links, hint-free English text and no overflow at 5 widths", { timeout: 120000 }, async () => {
  for (const w of [320, 360, 390, 768, 1366]) for (const lang of ["ar", "en"]) {
    const { page, ctx, errors } = await open("/play/js-arena.html", { vp: { width: w, height: 800 }, lang, theme: w % 2 ? "light" : "dark" });
    const ov = async () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok((await ov()) <= 1, `home overflow at ${w}/${lang}`);
    for (const n of [3, 77, 91, 87, 95]) { await page.goto(`${base}/play/js-arena.html?l=${n}`); await page.waitForSelector(".qs-title h2"); assert.ok((await ov()) <= 1, `level ${n} overflow at ${w}/${lang}`); }
    if (lang === "en") { await page.goto(`${base}/play/js-arena.html?l=89`); await page.waitForSelector(".qs-title h2"); assert.ok(!/[؀-ۿ]/.test(await page.evaluate(() => document.getElementById("qStage").innerText))); }
    await ctx.close(); assert.deepEqual(errors, []);
  }
});
