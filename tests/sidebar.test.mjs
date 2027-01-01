// Phase A: ONE global sidebar (js/nav-drawer.js + css/sidebar.css) used by every page; course navigation stays contextual.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });

async function open(path, { w = 1280, h = 800, lang = "ar" } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block" });
  await ctx.addInitScript((lang) => { if (window !== window.top) return; localStorage.setItem("fayad-language", lang);
    localStorage.setItem("fayad-progress-v1", JSON.stringify({ v: 1, tracks: { html: { completed: ["html-01", "html-02", "html-03"], current: "html-04", quiz: {}, updatedAt: 5 } }, imported: {} })); }, lang);
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const page = await ctx.newPage(); await page.goto(base + path); await page.waitForTimeout(700); return { ctx, page };
}
const menu = (p) => p.locator(".fy-btn-menu:visible, #bnMenu:visible").first();
const openMenu = async (p) => { await menu(p).click(); await p.waitForSelector(".nd.on"); await p.waitForTimeout(350); };

test("structure: compact list, expandable courses with real progress, every link resolves and has an icon", async () => {
  const { ctx, page } = await open("/about/about.html");
  await openMenu(page);
  assert.equal(await page.locator(".nd-h").count(), 0);                       // compact drawer: no group headings, so it fits without scrolling
  assert.equal(await page.locator("#nd-courses-btn").getAttribute("aria-expanded"), "false");
  await page.click("#nd-courses-btn"); assert.equal(await page.locator("#nd-courses-btn").getAttribute("aria-expanded"), "true");
  assert.equal(await page.locator(".nd-course").count(), 12);
  assert.match(await page.locator('.nd-course[href*="html-learning"] .nd-count').innerText(), /^3\/30$/);
  assert.equal(await page.locator(".nd-item:visible").evaluateAll((n) => n.every((a) => a.querySelector("svg.nd-ico"))), true);
  const hrefs = await page.locator(".nd a[href]").evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")))]);
  for (const h of hrefs) { const [p, hash] = h.split("#"); const path = p.split("?")[0]; if (!path.startsWith("/")) continue;
    const r = await page.request.get(base + path); assert.equal(r.status(), 200, h);
    if (hash && !/^signup$/.test(hash)) assert.match(await r.text(), new RegExp(`id="${hash}"`), `${h}: anchor missing`); }
  const dupes = hrefs.filter((h, i) => hrefs.indexOf(h) !== i); assert.deepEqual(dupes, []);
  await ctx.close();
});

test("one sidebar: no leftover home menu, one menu button, the course list is contextual and the drawer never co-exists open with it", async () => {
  const { ctx, page } = await open("/index.html");
  assert.equal(await page.locator(".site-menu, #siteMenu, #menuToggle, .menu-overlay").count(), 0);
  assert.equal(await page.locator(".fy-btn-menu").count(), 1);
  await openMenu(page); assert.equal(await page.locator(".nd").count(), 1); await ctx.close();
  const c = await open("/css-learning/css-learning.html");
  assert.equal(await c.page.locator("aside.sidebar[data-cn]").count(), 1);   // contextual course navigation
  assert.equal(await c.page.locator(".nd").count(), 0);                      // global drawer only exists while open
  await openMenu(c.page);
  assert.equal(await c.page.locator(".nd-now").count(), 1);                  // "current course" shortcut, not a lesson list
  assert.equal(await c.page.locator(".nd .cn-lesson").count(), 0);
  await c.page.keyboard.press("Escape"); await c.page.waitForTimeout(550); assert.equal(await c.page.locator(".nd").count(), 0);
  await c.ctx.close();
});

for (const lang of ["ar", "en"]) test(`opens from the menu button's side (${lang}) and closes with Escape, backdrop and the close button`, async () => {
  const { ctx, page } = await open("/play/index.html", { lang });
  await openMenu(page);
  const box = await page.locator(".nd-panel").boundingBox(); const edge = lang === "ar" ? box.x : page.viewportSize().width - box.x - box.width; assert.ok(Math.abs(edge) <= 16, `panel gap=${edge}`);
  assert.equal(await page.locator(".nd-panel").getAttribute("dir"), lang === "ar" ? "rtl" : "ltr");
  await page.keyboard.press("Escape"); await page.waitForTimeout(550); assert.equal(await page.locator(".nd").count(), 0);
  assert.equal(await page.evaluate(() => document.activeElement.className.includes("fy-btn-menu")), true);
  await openMenu(page); await page.mouse.click(lang === "ar" ? 1100 : 60, 400); await page.waitForTimeout(550); assert.equal(await page.locator(".nd").count(), 0);
  await openMenu(page); await page.click(".nd-x"); await page.waitForTimeout(550); assert.equal(await page.locator(".nd").count(), 0);
  await ctx.close();
});

test("keyboard: focus starts inside, Tab wraps, the current page is marked", async () => {
  const { ctx, page } = await open("/play/index.html");
  await openMenu(page); assert.equal(await page.evaluate(() => !!document.activeElement.closest(".nd")), true);
  for (let i = 0; i < 40; i++) await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => !!document.activeElement.closest(".nd")), true);
  assert.equal(await page.locator('.nd-item[aria-current="page"]').getAttribute("href"), "/play/index.html"); await ctx.close();
});

test("phone: 320px has no horizontal overflow and the panel stays on screen", async () => {
  const { ctx, page } = await open("/fundamentals/programming-basics/prg.html", { w: 320, h: 640 });
  await openMenu(page); const box = await page.locator(".nd-panel").boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= 320 && box.y + box.height <= 641, JSON.stringify(box));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await ctx.close();
});

test("English sidebar contains no Arabic", async () => {
  const { ctx, page } = await open("/play/index.html", { lang: "en" });
  await openMenu(page); await page.click("#nd-courses-btn"); assert.doesNotMatch(await page.locator(".nd").innerText(), /[؀-ۿ]/); await ctx.close();
});

// ---------- navbar + sidebar refinement ----------
test("opening the sidebar or search never changes the scroll position (top, middle, bottom; stylesheets delayed to expose load-order bugs)", async () => {
  for (const [path, lang] of [["/index.html", "ar"], ["/index.html", "en"], ["/css-learning/css-learning.html", "en"], ["/about/about.html", "ar"]]) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block" });
    await ctx.addInitScript((l) => { localStorage.setItem("fayad-language", l); localStorage.setItem("fayad-prefs-v1", JSON.stringify({ v: 1, lang: l })); }, lang);
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    await ctx.route(/\/css\/(sidebar|search)\.css/, async (r) => { await new Promise((x) => setTimeout(x, 500)); r.continue(); });   // the original bug: unstyled panel at the end of <body> took focus
    const page = await ctx.newPage(); await page.goto(base + path); await page.waitForSelector(".fy-btn-menu"); await page.waitForTimeout(1200);
    const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (const y of [0, Math.round(max / 2), max]) {
      await page.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(500); const before = await page.evaluate(() => Math.round(scrollY));
      await page.locator(".fy-btn-menu").first().click(); await page.waitForSelector(".nd.on"); await page.waitForTimeout(400);
      assert.equal(await page.evaluate(() => Math.round(scrollY)), before, `${path} ${lang}: sidebar open moved scroll from ${before}`);
      await page.keyboard.press("Escape"); await page.waitForTimeout(400); assert.equal(await page.evaluate(() => Math.round(scrollY)), before, `${path} ${lang}: sidebar close moved scroll`);
      await page.locator(".fy-btn-search:visible, .fy-search-field:visible").first().click(); await page.waitForSelector(".sx.on"); await page.waitForTimeout(400);
      assert.equal(await page.evaluate(() => Math.round(scrollY)), before, `${path} ${lang}: search open moved scroll`);
      await page.keyboard.press("Escape"); await page.waitForTimeout(300); assert.equal(await page.evaluate(() => Math.round(scrollY)), before, `${path} ${lang}: search close moved scroll`);
    }
    await ctx.close();
  }
});

for (const [lang, dir] of [["ar", "rtl"], ["en", "ltr"]]) test(`navbar: balanced action group, menu toggle at the far edge, guest Sign in/up visible (${lang})`, async () => {
  for (const w of [1440, 768, 390, 320]) {
    const { ctx, page } = await open("/index.html", { w, lang });
    const r = await page.evaluate(() => { const bs = [...document.querySelectorAll(".navbar .fy-controls .fy-btn")].map((b) => { const x = b.getBoundingClientRect(); return { c: b.className.replace("fy-btn ", ""), l: Math.round(x.left), r: Math.round(x.right), w: Math.round(x.width), h: Math.round(x.height), t: Math.round(x.top) }; });
      const nav = document.querySelector(".navbar").getBoundingClientRect(); return { bs, signin: document.querySelectorAll(".navbar .nav-signin-btn, .navbar a[href*='login']:not(.fy-btn-account)").length, navL: nav.left, navR: nav.right, dir: document.documentElement.dir, over: document.documentElement.scrollWidth - innerWidth }; });
    if (w <= 720) { // phones: the menu toggle moves to the bottom navigation bar (#bnMenu), the header keeps only search (search, language, theme and the account icon stay)
      assert.equal(await page.locator(".bn #bnMenu").count(), 1, `${w}: bottom-bar menu present`);
      assert.equal(r.bs.find((b) => b.c === "fy-btn-menu").w, 0, `${w}: header menu toggle hidden`);
      r.bs = r.bs.filter((b) => b.c !== "fy-btn-menu");
    }
    r.bs = r.bs.map((b) => ({ ...b, c: b.c.replace(" is-guest", "").replace(" has-avatar", "") })).filter((b) => b.w > 0); // desktop guests get the Sign in / Sign up pair, the account icon is hidden
    assert.deepEqual(r.bs.map((b) => b.c), w <= 720 ? ["fy-btn-search", "fy-btn-lang", "fy-btn-theme", "fy-btn-account"] : w >= 1180 ? ["fy-btn-lang", "fy-btn-theme", "fy-btn-menu"] : ["fy-btn-search", "fy-btn-lang", "fy-btn-theme", "fy-btn-menu"], `${w}: order`);
    assert.equal(new Set(r.bs.map((b) => b.w)).size, 1, `${w}: equal widths`); assert.equal(new Set(r.bs.map((b) => b.h)).size, 1); assert.equal(new Set(r.bs.map((b) => b.t)).size, 1, `${w}: aligned`);
    const icons = r.bs.filter((b) => b.c !== "fy-btn-menu"); const gaps = icons.slice(1).map((b, i) => (dir === "ltr" ? b.l - icons[i].r : icons[i].l - b.r)); assert.ok(gaps.every((g) => g >= 0 && g <= 12), `${w}: gaps ${gaps}`);
    const menu = r.bs[r.bs.length - 1]; if (dir === "ltr") assert.ok(r.bs.every((b) => b.r <= menu.r)); else assert.ok(r.bs.every((b) => b.l >= menu.l)); // toggle is the last control in reading order
    assert.equal(await page.locator(".navbar .fy-auth-in").isVisible(), w > 720, `${w}: guest Sign in (phones use the account icon)`); assert.equal(await page.locator(".navbar .fy-auth-up").isVisible(), false, `${w}: one sign-in button only (sign-up lives on the login page)`); assert.ok(r.bs.every((b) => b.l >= 0 && b.r <= w), `${w}: controls inside viewport`); assert.ok(r.over <= 0, `${w}: overflow`); await ctx.close();
  }
});

test("sidebar account area: guests get Sign in + Create account and no account-only links; signed-in users get their profile row", async () => {
  const g = await open("/index.html", { lang: "en" }); await openMenu(g.page);
  assert.equal(await g.page.locator(".nd-account a.nd-cta-main").getAttribute("href"), "/login.html"); assert.match(await g.page.locator(".nd-account a.nd-cta-main").innerText(), /Sign in/);
  assert.equal(await g.page.locator(".nd-account a.nd-cta-ghost").getAttribute("href"), "/login.html?mode=signup"); assert.equal(await g.page.locator(".nd").count(), 1);
  assert.equal(await g.page.locator(".nd a[href=\"/profile.html\"]").count(), 0, "guests are not shown account-only links"); // profile/achievements/notifications are for signed-in users
  await g.ctx.close();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block" });
  await ctx.addInitScript(() => { localStorage.setItem("fayad-language", "en"); localStorage.setItem("sb-vsrysitexadvmmikcmfs-auth-token", JSON.stringify({ user: { id: "u1", email: "sara@example.com", user_metadata: { full_name: "Sara" } }, expires_at: 9999999999 })); });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort()); const page = await ctx.newPage(); await page.goto(base + "/index.html"); await page.waitForTimeout(700); await openMenu(page);
  assert.equal(await page.locator(".nd-account a.nd-acct").getAttribute("href"), "/profile.html"); assert.match(await page.locator(".nd-account .nd-who").innerText(), /Sara/); assert.equal(await page.locator(".nd-account .nd-acct-alt").count(), 0); await ctx.close();
});

test("motion: hover transitions are short, the drawer opens and closes gradually (≤ 380ms, decelerating), reduced-motion disables them", async () => {
  const { ctx, page } = await open("/index.html", { lang: "en" }); await openMenu(page);
  const t = await page.evaluate(() => { const d = (e) => getComputedStyle(e).transitionDuration.split(",").map((x) => parseFloat(x) * (x.includes("ms") ? 1 : 1000)); return { item: d(document.querySelector(".nd-item")), panel: d(document.querySelector(".nd-panel")), back: d(document.querySelector(".nd-back")), btn: d(document.querySelector(".fy-controls--inline .fy-btn")), ease: getComputedStyle(document.querySelector(".nd-panel")).transitionTimingFunction }; });
  for (const [k, v, max] of [["item", t.item, 300], ["panel", t.panel, 380], ["back", t.back, 380]]) assert.ok(Math.max(...v) <= max, `${k}: ${v}`); assert.ok(Math.max(...t.btn) <= 300, `navbar button hover: ${t.btn}`); assert.match(t.ease, /cubic-bezier\(0\.32, 0\.72, 0, 1\)/); await ctx.close();
  const c2 = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block", reducedMotion: "reduce" }); await c2.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const p2 = await c2.newPage(); await p2.goto(base + "/index.html"); await p2.waitForTimeout(800); await openMenu(p2);
  const rd = await p2.evaluate(() => [".nd-panel", ".nd-back", ".nd-item"].map((s) => parseFloat(getComputedStyle(document.querySelector(s)).transitionDuration))); assert.ok(rd.every((v) => v < 0.001), `reduced motion: ${rd}`); await c2.close();
});

test("navbar account control: guest → login icon (same box as siblings); real stored session → avatar linking to the profile; course marks are one colour", async () => {
  const g = await open("/index.html", { lang: "en" }); const a = g.page.locator(".fy-btn-account");
  assert.match(await a.getAttribute("href"), /^\/login\.html(\?next=.*)?$/); assert.equal(await g.page.locator(".fy-btn-account .fy-avatar").count(), 0); await g.ctx.close();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block" });
  await ctx.addInitScript(() => { localStorage.setItem("fayad-language", "en"); localStorage.setItem("sb-vsrysitexadvmmikcmfs-auth-token", JSON.stringify({ user: { id: "u1", email: "sara@example.com", user_metadata: { full_name: "Sara" } }, expires_at: Math.floor(Date.now() / 1000) + 3600 })); });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort()); const page = await ctx.newPage(); await page.goto(base + "/css-learning/css-learning.html"); await page.waitForSelector(".fy-btn-account");
  assert.equal(await page.locator(".fy-btn-account").getAttribute("href"), "/profile.html"); assert.equal((await page.locator(".fy-btn-account .fy-avatar").innerText()).trim(), "S");
  const b = await page.locator(".fy-btn-account").boundingBox(), t = await page.locator(".fy-btn-theme").boundingBox(); assert.equal(Math.round(b.width), Math.round(t.width)); assert.equal(Math.round(b.height), Math.round(t.height));
  const m = await page.evaluate(() => { const e = document.querySelector(".learning-logo .course-mark"), cs = getComputedStyle(e); return { bg: cs.backgroundColor, course: getComputedStyle(document.body).getPropertyValue("--fy-course").trim() || null, img: document.querySelectorAll(".learning-logo img").length, mask: cs.maskImage || cs.webkitMaskImage }; });
  assert.equal(m.img, 0, "course logo must be a single-colour mask, not a multi-colour image"); assert.match(m.mask, /mark-mono\.svg/); assert.notEqual(m.bg, "rgba(0, 0, 0, 0)"); await ctx.close();
});

test("every course: the course keeps its own colour; the title is kept for readers but never painted as a bar (no overflow)", async () => {
  const pages = { html: "/html-learning/html-learning.html", css: "/css-learning/css-learning.html", js: "/javascript-learning/javascript-learning.html", ajs: "/advanced-javascript/advanced-javascript.html", ts: "/typescript-learning/typescript-learning.html", bs: "/bootstrap-learning/bootstrap-learning.html", tw: "/tailwind-learning/tailwind-learning.html", react: "/react-learning/react-learning.html", angular: "/angular-learning/angular-learning.html", vue: "/vue-learning/vue-learning.html" };
  const colours = {};
  for (const [id, path] of Object.entries(pages)) for (const w of [390, 1280]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, serviceWorkers: "block" }); await ctx.addInitScript(() => localStorage.setItem("fayad-language", "en")); await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    const page = await ctx.newPage(); await page.goto(base + path); await page.waitForSelector(".navbar .logo"); await page.waitForTimeout(500);
    const r = await page.evaluate(() => { const probe = document.createElement("i"); probe.style.color = "var(--fy-course)"; document.body.append(probe); const want = getComputedStyle(probe).color; probe.remove();
      return { want, titleW: document.querySelector(".learning-title").getBoundingClientRect().width, over: document.documentElement.scrollWidth - innerWidth }; });
    assert.ok(r.over <= 0, `${id}@${w}: overflow`);
    assert.ok(r.titleW <= 2, `${id}@${w}: the title bar must not paint before the lesson`); assert.ok(await page.locator(".learning-title h1").count(), `${id}: heading kept`);
    colours[id] = r.want;
    await ctx.close();
  }
  assert.ok(new Set(Object.values(colours)).size >= 6, "courses should have distinct colours: " + JSON.stringify(colours));
});

test("phones: theme, language and search are reachable from the drawer, and inner pages get the same bottom app bar as home", async () => {
  const { ctx, page } = await open("/about/about.html", { w: 390, lang: "en" });
  assert.equal(await page.locator("nav.bn a").count(), 4, "bottom bar mounted on an inner page");
  await page.locator("#bnMenu").click(); await page.waitForSelector(".nd.on");
  const labels = await page.locator(".nd-prefs .nd-label").allInnerTexts();
  assert.deepEqual(labels, ["Search", "Switch theme (light / dark)", "العربية"]);
  const before = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
  await page.locator(".nd-prefs .nd-item").nth(1).click(); await page.waitForTimeout(400);
  assert.notEqual(await page.evaluate(() => document.documentElement.getAttribute("data-theme")), before);
  await ctx.close();
});
