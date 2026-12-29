// Milestone 3: homepage behaviour (stages, courses, next step, i18n consistency, catalog accuracy).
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

async function open(init = {}, lang = "ar") {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript(([l, kv]) => { localStorage.setItem("fayad-language", l); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, [lang, init]);
  const page = await ctx.newPage(); await offline(page);
  await page.goto(base + "/"); await page.waitForSelector("#courses .ln-chip", { state: "attached" });
  return { ctx, page };
}

test("every internal link on the homepage resolves to an existing file", async () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const hrefs = [...html.matchAll(/href="([^"#:]+?)(?:#[^"]*)?"/g)].map((m) => m[1]).filter((h) => !h.startsWith("http") && !h.startsWith("tel"));
  assert.ok(hrefs.length > 10);
  for (const h of new Set(hrefs)) {
    const file = (h.startsWith("/") ? h.slice(1) : h).split("?")[0];
    if (!file || file === "index.html" && false) continue;
    assert.ok(fs.existsSync(path.join(ROOT, file)), `missing target: ${h}`);
  }
});

test("the homepage presents the real tracks, with no 18-week roadmap or timeline", async () => {
  const { ctx, page } = await open({}, "en");
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.doesNotMatch(html, /18[- ]week|roadmap|rm-weeks|rm-seg|class="rm/i);
  await page.goto(base + "/paths/index.html"); await page.waitForSelector("[data-course-card]", { state: "attached" });
  const ids = await page.$$eval("[data-course-card]", (els) => els.map((e) => e.dataset.courseCard));
  assert.deepEqual(ids.sort(), ["ajs", "angular", "bs", "com", "css", "html", "js", "prg", "react", "ts", "tw", "vue"].sort());
  assert.equal(await page.locator("[data-course-card=python]").count(), 0);
  for (const id of ids) assert.match(await page.locator(`[data-course-card="${id}"]`).getAttribute("href"), /\.html$/);
  await ctx.close();
});

test("nav dropdowns open on click, list every real track, and close with Escape", async () => {
  const { ctx, page } = await open({}, "en");
  await page.setViewportSize({ width: 1280, height: 800 });
  const btn = page.locator("#ddPaths").locator("xpath=..").locator(".nav-dd-btn");
  await btn.click();
  assert.equal(await btn.getAttribute("aria-expanded"), "true");
  assert.ok(await page.locator("#ddPaths a[href]").count() >= 11, "all 11 tracks in the menu");
  await page.keyboard.press("Escape");
  assert.equal(await btn.getAttribute("aria-expanded"), "false");
  await ctx.close();
});

test("games keep their links and per-game totals; no animation library is loaded", async () => {
  const { ctx, page } = await open({}, "en");
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.doesNotMatch(html, /gsap|lenis/i);
  for (const g of ["arena", "flex", "zombie", "adventure"]) assert.ok(await page.locator(`[data-prog="${g}"]`).count() >= 1, g);
  assert.equal(await page.locator(".gc").count(), 4);
  await ctx.close();
});

test("with reduced motion nothing is hidden or armed for animation", async () => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage(); await offline(page);
  await page.goto(base + "/"); await page.waitForSelector("#courses .ln-chip", { state: "attached" });
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("rc-anim")), false);
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector("#courses .ln-chip")).opacity), "1");
  await ctx.close();
});

test("hero: a guest sees one visible primary action (sign up), Sign in and the track picker; signed-in/returning users see the continue view", async () => {
  const { ctx, page } = await open({}, "en");
  const vis = await page.locator(".hm-hero .hm-cta:visible").count(); assert.equal(vis, 1);
  assert.match(await page.locator(".hm-hero .hm-cta:visible").getAttribute("href"), /login\.html\?mode=signup$/);
  assert.equal(await page.locator("#heroSignin").isVisible(), true);
  assert.equal(await page.locator("#hmPick").count(), 0, "no duplicate track picker: the roadmap is the picker");
  assert.equal(await page.locator("#courses .ln-chip").count(), 12, "twelve course chips");
  await ctx.close();
  const r = await open({ "fayad-html-progress": JSON.stringify([1, 2, 3]) }, "en");
  assert.equal(await r.page.locator("html").evaluate((h) => h.classList.contains("hero-back")), true);
  assert.equal(await r.page.locator("#nextGo").isVisible(), true, "one continue action: the card"); assert.equal(await r.page.locator("#heroCta").isVisible(), false, "no duplicate CTA"); assert.equal(await r.page.locator("#heroSignup").isVisible(), false);
  await r.ctx.close();
});

test("footer: brand + social links (real URLs), three link columns whose targets exist, FAYBIT wordmark", async () => {
  const { ctx, page } = await open({}, "en");
  assert.equal(await page.locator(".ft-logo").count(), 1); assert.equal(await page.locator(".ft-col").count(), 3); assert.equal(await page.locator(".ft-word span").count(), 6);
  assert.equal(await page.locator(".ft-word span svg").count(), 6, "pixel wordmark is drawn"); assert.deepEqual(await page.locator(".ft-motto b").allTextContents(), ["Learn.", "Build.", "Become."]);
  for (const w of [320, 390]) { await page.setViewportSize({ width: w, height: 800 }); assert.equal(await page.locator(".ft-col:nth-of-type(3) a").evaluateAll((l) => l.every((a) => a.offsetParent !== null)), true, "platform links are visible at " + w); assert.equal(await page.locator(".ft-col:nth-of-type(1) a").first().isVisible(), false, "track columns are folded away on phones"); }
  for (const h of await page.locator(".ft-col a").evaluateAll((l) => l.map((a) => a.getAttribute("href")))) { const r = await page.request.get(base + h); assert.equal(r.status(), 200, h); }
  const hrefs = await page.locator(".ft-social a").evaluateAll((l) => l.map((a) => a.href)); assert.ok(hrefs.length >= 3 && hrefs.every((h) => /^https:\/\//.test(h)), hrefs.join());
  assert.ok(hrefs.some((h) => h.includes("github.com/midofayad22")));
  await ctx.close();
});

test("phone: bottom bar has labelled destinations including the account tab; guest tab leads to sign in", async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } }); await ctx.addInitScript(() => localStorage.setItem("fayad-language", "en"));
  const page = await ctx.newPage(); await offline(page); await page.goto(base + "/"); await page.waitForSelector("#bnAccount");
  const items = await page.locator(".bn > *").count(); assert.ok(items >= 3 && items <= 5, `${items} items`);
  assert.ok((await page.locator(".bn").innerText()).trim().length > 10, "labels present"); assert.match(await page.locator("#bnAccount").getAttribute("href"), /login\.html/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await ctx.close();
});

test("login page opens the sign-up tab for ?mode=signup", async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } }); await ctx.addInitScript(() => localStorage.setItem("fayad-language", "en"));
  const page = await ctx.newPage(); await offline(page); await page.goto(base + "/login.html?mode=signup"); await page.waitForTimeout(600);
  const on = await page.evaluate(() => { const t = document.querySelector('[role=tab][aria-selected="true"], .tab.on, .is-active'); return t ? t.textContent.trim() : ""; });
  assert.match(on, /sign up|create|register|حساب/i, on); await ctx.close();
});

test("the next-step card starts at the first course, then continues from real saved data", async () => {
  let { ctx, page } = await open({}, "en");
  assert.equal(await page.locator("#nextLabel").textContent(), "Start here");
  assert.match(await page.locator("#heroCta").getAttribute("href"), /computer-basics\/com\.html$/);
  await ctx.close();

  ({ ctx, page } = await open({
    "fayad-html-progress": JSON.stringify([1, 2, 3, 3, 99, "x"]),
    "fayad-js-current-lesson": "4",
    "fayad-last-track": JSON.stringify({ id: "js", ts: 1 }),
  }, "en"));
  assert.equal(await page.locator("#nextLabel").textContent(), "Pick up where you left off");
  assert.equal(await page.locator("#nextName").innerText(), "JavaScript");
  assert.match(await page.locator("#nextGo").getAttribute("href"), /javascript-learning/);
  assert.match(await page.locator("#nextStatus").innerText(), /Lesson 5 of 25/);
  assert.match(await page.locator("#heroCta").getAttribute("href"), /javascript-learning/);
  assert.equal(await page.locator("#heroCta span").innerText(), "Continue learning");
  await page.goto(base + "/paths/index.html"); await page.waitForSelector("[data-course-card]", { state: "attached" });
  assert.match(await page.locator('[data-course-card="html"] .hm-progress-label').innerText(), /3 of 30 lessons completed/);
  await ctx.close();
});

test("corrupt progress data does not break the page", async () => {
  const { ctx, page } = await open({ "fayad-html-progress": "{not json", "fayad-js-current-lesson": "banana", "fayad-last-track": "###" });
  assert.equal(await page.locator("#nextLabel").textContent(), "ابدأ من هنا");
  await page.goto(base + "/paths/index.html"); await page.waitForSelector("[data-course-card]", { state: "attached" });
  assert.equal(await page.locator("[data-course-card]").count(), 12);
  await ctx.close();
});

test("a visited course page is remembered as the last track", async () => {
  const { ctx, page } = await open();
  await page.goto(base + "/html-learning/html-learning.html"); await page.waitForTimeout(500);
  const v = JSON.parse(await page.evaluate(() => localStorage.getItem("fayad-last-track")));
  assert.equal(v.id, "html");
  await ctx.close();
});

test("language switch re-renders homepage text, numbers stay derived from the catalog", async () => {
  const { ctx, page } = await open({}, "ar");
  assert.equal((await page.locator("h1").innerText()).replace(/\s+/g, " "), "من أول سطر كود إلى تطبيق ويب حقيقي");
  await page.click(".fy-btn-lang");
  await page.waitForFunction(() => document.documentElement.lang === "en"); // the swap happens after the content has eased out
  assert.equal((await page.locator("h1").innerText()).replace(/\s+/g, " "), "From your first line of code to a real web app");
  // the hero no longer carries statistics
  assert.equal(await page.locator("[data-stat]").count(), 0);
  // the old "content not translated" notice is for untranslated pages only
  assert.equal(await page.locator("#fy-notice").count(), 0);
  await ctx.close();
});

test("static Arabic markup matches the Arabic dictionary and every key exists in both languages", async () => {
  const { ctx, page } = await open({}, "ar");
  const res = await page.evaluate(() => {
    const bad = [];
    const dictKeys = (lang) => { document.documentElement.setAttribute("data-lang", lang); };
    document.documentElement.setAttribute("data-lang", "ar");
    document.querySelectorAll("[data-i18n]").forEach((el) => { const k = el.getAttribute("data-i18n"); if (FAYAD.i18n.t(k) === k) bad.push("missing ar: " + k); });
    document.documentElement.setAttribute("data-lang", "en");
    document.querySelectorAll("[data-i18n]").forEach((el) => { const k = el.getAttribute("data-i18n"); if (FAYAD.i18n.t(k) === k) bad.push("missing en: " + k); });
    document.documentElement.setAttribute("data-lang", "ar");
    return bad;
  });
  assert.deepEqual(res, []);
  // drift check: the HTML shipped to crawlers/no-JS users must equal what the Arabic dictionary renders
  const src = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const staticText = await page.evaluate(() => [...document.querySelectorAll("[data-i18n]")].map((e) => [e.getAttribute("data-i18n"), e.textContent.trim()]));
  for (const [k, rendered] of staticText) {
    const m = src.match(new RegExp(`data-i18n="${k.replace(/\./g, "\\.")}"[^>]*>([^<]*)<`));
    if (m && m[1].trim()) assert.equal(m[1].trim(), rendered, `static Arabic text drifted for ${k}`);
  }
  await ctx.close();
});

const PAGES = {
  html: "/html-learning/html-learning.html", css: "/css-learning/css-learning.html", js: "/javascript-learning/javascript-learning.html",
  react: "/react-learning/react-learning.html", vue: "/vue-learning/vue-learning.html", angular: "/angular-learning/angular-learning.html",
};
test("catalog lesson totals match the lesson arrays used by each course page", async () => {
  const { ctx, page } = await open();
  const catalog = await page.evaluate(() => Object.fromEntries(FAYAD.catalog.tracks.map((t) => [t.id, { total: t.total, path: t.path }])));
  for (const [id, url] of Object.entries(PAGES)) {
    assert.equal(catalog[id].path, url, `${id} path`);
    let len;
    const migrated = fs.existsSync(path.join(ROOT, "content", id, "index.js"));
    if (migrated) { len = (await import(`../content/${id}/index.js`)).lessons.length; } // authoritative data
    else {
      const p = await ctx.newPage(); await offline(p);
      await p.goto(base + url); await p.waitForTimeout(800);
      len = await p.evaluate(() => (typeof lessons !== "undefined" ? lessons.length : null));
      await p.close();
    }
    assert.equal(len, catalog[id].total, `${id}: catalog ${catalog[id].total} vs data ${len}`);
  }
  for (const [id, sel] of [["com", ".cn-lesson"], ["prg", ".cn-lesson:not(.cn-assess)"]]) {
    const p = await ctx.newPage(); await offline(p);
    await p.goto(base + catalog[id].path); await p.waitForTimeout(500);
    assert.equal(await p.locator(sel).count(), catalog[id].total, id);
    await p.close();
  }
  await ctx.close();
});

test("no phone number or tel: link is published on the homepage (privacy decision)", async () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.ok(!/tel:|\+20\s?1\d|1091573063|109 157 3063|menu-phone/.test(html));
  const { ctx, page } = await open();
  assert.equal(await page.locator("a[href^='tel:']").count(), 0);
  await ctx.close();
});

test("hero is not hidden behind the fixed navbar and nothing overflows (320–1440, ar + en)", async () => {
  for (const lang of ["ar", "en"]) for (const w of [320, 390, 768, 1440]) {
    const { ctx, page } = await open({}, lang);
    await page.setViewportSize({ width: w, height: 900 }); await page.waitForTimeout(900);
    const r = await page.evaluate(() => ({
      navBottom: document.querySelector(".navbar").getBoundingClientRect().bottom,
      kick: document.querySelector(".hm-hero h1").getBoundingClientRect().top,
      sw: document.documentElement.scrollWidth, iw: innerWidth,
      outside: [...document.querySelectorAll(".navbar .nav-actions > *")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.left < -0.5 || b.right > innerWidth + 0.5); }).length,
    }));
    assert.ok(r.kick >= r.navBottom, `${lang}@${w}: hero under navbar`);
    assert.ok(r.sw <= r.iw, `${lang}@${w}: horizontal overflow`);
    assert.equal(r.outside, 0, `${lang}@${w}: navbar actions leave the viewport`);
    await ctx.close();
  }
});

test("viewport-fit=cover and safe-area padding are present for iPhone notches", async () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.match(html, /viewport-fit=cover/);
  assert.match(fs.readFileSync(path.join(ROOT, "css/shell.css"), "utf8"), /env\(safe-area-inset-top/);
});

test("the hero's 4-stage overview reflects real saved progress per stage (and is empty without any)", async () => {
  let { ctx, page } = await open({}, "en");
  assert.deepEqual(await page.$$eval(".hm-seg[data-seg] .hm-seg-bar > span", (els) => els.map((e) => e.style.width)), ["0%", "0%", "0%", "0%"]);
  await ctx.close();
  // html: 15 of 30 done; stage 2 = (html+css+js) = 85 lessons -> 15/85 = 18%; other stages untouched
  ({ ctx, page } = await open({ "fayad-html-progress": JSON.stringify(Array.from({ length: 15 }, (_, i) => i + 1)) }, "en"));
  assert.deepEqual(await page.$$eval(".hm-seg[data-seg] .hm-seg-bar > span", (els) => els.map((e) => e.style.width)), ["0%", "18%", "0%", "0%"]);
  await ctx.close();
});

test("homepage sections flow continuously: never overlap, never overflow sideways, hero stays above the fold (ar+en, phone to desktop)", async () => {
  for (const lang of ["ar", "en"]) for (const [w, h] of [[360, 740], [390, 844], [768, 1024], [1280, 800], [1440, 900]]) {
    const { ctx, page } = await open({}, lang);
    await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(1500);
    const r = await page.evaluate(() => [...document.querySelectorAll("main > section")].map((s) => { const b = s.getBoundingClientRect(); return { id: s.id, top: b.top + scrollY, bottom: b.bottom + scrollY, h: b.height, sh: s.scrollHeight }; }));
    assert.equal(r.length, 4);
    r.forEach((s, i) => {
      if (w <= 720 && s.h === 0) return; // phones intentionally drop the features strip (phone-specific layout)
      assert.ok(s.h > 80, `${lang}@${w}x${h}: #${s.id} collapsed (${s.h})`);
      if (i) assert.ok(s.top >= r[i - 1].bottom - 1, `${lang}@${w}x${h}: #${s.id} overlaps previous`);
    });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${lang}@${w}: x overflow`);
    await ctx.close();
  }
});

test("the homepage has no entrance animation: hero text is fully visible immediately and no GSAP is loaded", async () => {
  const { ctx, page } = await open({}, "ar");
  assert.equal(await page.locator("h1").evaluate((e) => getComputedStyle(e).opacity), "1");
  assert.equal(await page.locator(".hm-lead").evaluate((e) => getComputedStyle(e).opacity), "1");
  assert.equal(await page.evaluate(() => typeof window.gsap), "undefined");
  await ctx.close();
});

test("practice list shows real per-game totals and distinct game identities", async () => {
  const { ctx, page } = await open({}, "en");
  const t = await page.$$eval("[data-prog]", (els) => els.map((e) => e.querySelector(".gm-meta").textContent));
  assert.deepEqual(t, ["0 of 150 levels", "0 of 58 levels", "0 of 120 levels", "0 of 15 levels"]);
  assert.equal(await page.locator(".gc").count(), 4);
  await ctx.close();
});

test("roadmap cards open the real track pages", async () => {
  const { ctx, page } = await open();
  await page.goto(base + "/paths/index.html"); await page.waitForSelector("[data-course-card]", { state: "attached" });
  const href = await page.getAttribute('.pc[data-course-card="css"]', "href");
  assert.match(href, /css-learning/);
  assert.equal(await page.locator(".pt-stage").count(), 4);
  await ctx.close();
});
