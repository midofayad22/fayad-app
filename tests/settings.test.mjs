import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { startServer } from "./static-server.mjs";
import { validateAvatar, validateName } from "../js/settings/validate.js";
const { chromium } = createRequire(import.meta.url)("playwright");
let server, browser, base;
before(async () => { server = await startServer(); base = `http://127.0.0.1:${server.address().port}`; browser = await chromium.launch(); });
after(async () => { await browser?.close(); server?.close(); });
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");
async function open(path, { w = 1200, h = 900, lang = "ar", init, stub } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block" });
  await ctx.addInitScript((l) => { if (window === window.top && !localStorage.getItem("fayad-language")) localStorage.setItem("fayad-language", l); }, lang);
  if (init) await ctx.addInitScript(init);
  if (stub) await ctx.addInitScript(stub);
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const page = await ctx.newPage(); const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto(base + path); await page.waitForSelector("#stRoot .st-card, #stRoot .st-notifs, #stRoot .st-empty"); await page.waitForTimeout(250); page.errs = errs; return { ctx, page };
}
const prefs = (p) => p.evaluate(() => FAYAD.prefs.all);

test("avatar/name validation rules", () => {
  assert.equal(validateAvatar({ size: 1000, type: "image/png" }), null);
  assert.equal(validateAvatar({ size: 1000, type: "image/gif" }), "type");
  assert.equal(validateAvatar({ size: 6 * 1024 * 1024, type: "image/jpeg" }), "size");
  assert.equal(validateAvatar({ size: 0, type: "image/png" }), "empty");
  assert.equal(validateName("  Ali   Ahmed "), "Ali Ahmed"); assert.equal(validateName("   "), null); assert.equal(validateName("x".repeat(81)), null);
});

// ---- profile, with an in-memory Supabase stub ----
const STUB = () => {
  const db = { profile: { display_name: "Old Name", avatar_url: "" }, calls: [], uploads: [], removed: [], meta: {} };
  window.__db = db;
  window.FAYAD_AUTH = { client: {
    auth: { getUser: async () => ({ data: { user: { id: "u1", email: "a@b.co", email_confirmed_at: "2026-01-01T00:00:00Z", created_at: "2026-01-01T00:00:00Z", last_sign_in_at: "2026-11-05T00:00:00Z", app_metadata: { providers: ["email"] }, user_metadata: {} } } }),
      updateUser: async ({ data }) => { Object.assign(db.meta, data); return { error: null }; } },
    from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: db.profile, error: null }) }) }),
      upsert: async (r) => { if (db.fail) return { error: { message: "network down" } }; db.calls.push(r); Object.assign(db.profile, r); return { error: null }; } }),
    storage: { from: () => ({ upload: async (path, blob, o) => { if (db.fail) return { error: { message: "network down" } }; db.uploads.push({ path, type: blob.type, size: blob.size, o }); return { error: null }; },
      getPublicUrl: (p) => ({ data: { publicUrl: "https://x.supabase.co/storage/v1/object/public/avatars/" + p } }), remove: async (l) => { db.removed.push(...l); return {}; } }) },
  } };
};

test("settings is ONE page: guests see appearance/language/learning only; English has no stray Arabic", async () => {
  for (const lang of ["ar", "en"]) {
    const { ctx, page } = await open("/settings/index.html", { lang });
    assert.deepEqual(page.errs, [], lang);
    assert.deepEqual(await page.locator(".st-sec").evaluateAll((n) => n.map((x) => x.id)), ["look", "learn"]);
    assert.equal(await page.locator("#look .st-sw-row").count(), 2, "primary + secondary colour rows");
    assert.equal(await page.locator("a.st-btn[href='/login.html']").count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.dir), lang === "ar" ? "rtl" : "ltr");
    if (lang === "en") { const txt = await page.evaluate(() => { const c = document.body.cloneNode(true); c.querySelectorAll("[role=radio],noscript").forEach((e) => e.remove()); return c.innerText + document.title; }); assert.doesNotMatch(txt, /[؀-ۿ]/, txt.match(/[؀-ۿ].{0,20}/)?.[0]); }
    await ctx.close();
  }
});

test("old settings URLs forward to the right section of the single page", async () => {
  const map = { profile: "account", security: "sec", appearance: "look", language: "look", learning: "learn", accessibility: "look" };
  const ctx = await browser.newContext({ serviceWorkers: "block" }); const page = await ctx.newPage();
  for (const [p, anchor] of Object.entries(map)) { await page.goto(base + `/settings/${p}.html`); await page.waitForURL(new RegExp(`/settings/index\\.html#${anchor}$`)); }
  await ctx.close();
});

test("320px / 390px: no horizontal overflow (guest, signed-in, notification center)", async () => {
  for (const w of [320, 390]) for (const [p, st] of [["/settings/index.html", null], ["/settings/index.html", STUB], ["/settings/notifications.html", STUB]]) {
    const { ctx, page } = await open(p, { w, h: 800, stub: st || undefined }); if (st) await page.waitForTimeout(400);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth); assert.ok(sw <= w, `${p}@${w}${st ? " signed-in" : ""}: ${sw}`); await ctx.close();
  }
});

test("theme applies instantly and persists on other pages; language switches interface and direction", async () => {
  const { ctx, page } = await open("/settings/index.html");
  await page.locator('#look [role="radio"][data-v="light"]').click();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "light"); assert.equal((await prefs(page)).themeMode, "light");
  await page.goto(base + "/about/about.html"); await page.waitForTimeout(300);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), "light");
  await page.goto(base + "/settings/index.html"); await page.waitForSelector("#look");
  await page.locator('#look [role="radio"][data-v="en"]').last().click(); await page.waitForTimeout(400);
  assert.deepEqual(await page.evaluate(() => [document.documentElement.lang, document.documentElement.dir]), ["en", "ltr"]);
  assert.match(await page.locator("h1").innerText(), /Settings/);
  await ctx.close();
});

test("theme: arrow keys move within the radio group", async () => {
  const { ctx, page } = await open("/settings/index.html");
  await page.locator('#look [role="radio"][data-v="light"]').focus(); await page.keyboard.press("ArrowLeft");   // RTL: left = next
  assert.equal(await page.locator('#look [role="radio"][aria-checked="true"]').first().getAttribute("data-v"), "dark");
  await ctx.close();
});

test("learning: lesson language and editor theme write the real preferences", async () => {
  const { ctx, page } = await open("/settings/index.html", { lang: "en" });
  await page.locator('#learn [role="radio"][data-v="en"]').click(); await page.locator('#learn [role="radio"][data-v="light"]').click();
  const a = await prefs(page); assert.deepEqual([a.explainLang, a.editorTheme], ["en", "light"]);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.editorTheme), "light");
  await ctx.close();
});

const sec = (p, id) => p.locator("#" + id);
test("signed in: all five sections appear; display name saves to profiles + auth metadata and validates", async () => {
  const { ctx, page } = await open("/settings/index.html", { lang: "en", stub: STUB });
  await page.waitForSelector("#dispName");
  assert.deepEqual(await page.locator(".st-sec").evaluateAll((n) => n.map((x) => x.id)), ["account", "look", "learn", "notif", "sec"]);
  assert.equal(await page.locator("#dispName").inputValue(), "Old Name");
  assert.match(await sec(page, "account").locator(".st-facts").innerText(), /a@b\.co/);
  await page.fill("#dispName", "   "); await page.getByRole("button", { name: "Save name" }).click();
  assert.match(await sec(page, "account").locator(".st-status[data-kind=err]").innerText(), /1 to 80/);
  await page.fill("#dispName", "New  Name"); await page.getByRole("button", { name: "Save name" }).click(); await page.waitForTimeout(150);
  assert.match(await sec(page, "account").locator(".st-status[data-kind=ok]").innerText(), /Name saved/);
  assert.deepEqual(await page.evaluate(() => [__db.profile.display_name, __db.meta.full_name]), ["New Name", "New Name"]);
  await page.evaluate(() => { __db.fail = true; }); await page.fill("#dispName", "Fail"); await page.getByRole("button", { name: "Save name" }).click(); await page.waitForTimeout(150);
  assert.match(await sec(page, "account").locator(".st-status[data-kind=err]").innerText(), /reached|save/i);
  await ctx.close();
});

test("leaderboard privacy: picture and name switches write the profile columns", async () => {
  const { ctx, page } = await open("/settings/index.html", { lang: "en", stub: STUB }); await page.waitForSelector("#showName");
  await page.locator("#showName").uncheck(); await page.waitForTimeout(100); await page.locator("#avatarPublic").uncheck(); await page.waitForTimeout(100);
  assert.deepEqual(await page.evaluate(() => [__db.profile.show_on_leaderboard, __db.profile.avatar_public]), [false, false]);
  await ctx.close();
});

test("avatar: rejects bad type/size, previews, uploads a WebP into <uid>/, updates profile, removes it", async () => {
  const { ctx, page } = await open("/settings/index.html", { lang: "en", stub: STUB });
  await page.waitForSelector("#avatarFile", { state: "attached" });
  const st = page.locator(".st-avatar-ctl .st-status");
  await page.setInputFiles("#avatarFile", { name: "a.txt", mimeType: "text/plain", buffer: Buffer.from("hi") });
  assert.match(await st.innerText(), /Unsupported/);
  await page.setInputFiles("#avatarFile", { name: "big.png", mimeType: "image/png", buffer: Buffer.alloc(6 * 1024 * 1024) });
  assert.match(await st.innerText(), /larger than 5 MB/);
  assert.equal(await page.evaluate(() => __db.uploads.length), 0);
  await page.setInputFiles("#avatarFile", { name: "ok.png", mimeType: "image/png", buffer: PNG });
  await page.waitForSelector(".crop-dlg");                       // the cropper opens first: drag/zoom, then apply
  assert.equal(await page.evaluate(() => __db.uploads.length), 0);
  await page.getByRole("button", { name: "Use this crop" }).click(); await page.waitForSelector(".crop-ov", { state: "detached" });
  assert.equal(await page.locator(".st-avatar img").count(), 1);
  assert.equal(await page.evaluate(() => __db.uploads.length), 0);
  await page.getByRole("button", { name: "Save picture" }).click(); await page.waitForFunction(() => __db.uploads.length === 1);
  const up = await page.evaluate(() => __db.uploads[0]); assert.match(up.path, /^u1\/avatar-\d+\.webp$/); assert.equal(up.type, "image/webp");
  await page.waitForTimeout(200);
  assert.match(await page.evaluate(() => __db.profile.avatar_url), /\/avatars\/u1\/avatar-\d+\.webp$/);
  assert.match(await st.innerText(), /updated/);
  await page.getByRole("button", { name: "Remove picture" }).click(); await page.waitForTimeout(200);
  assert.deepEqual(await page.evaluate(() => [__db.profile.avatar_url, __db.removed.length]), [null, 1]);
  await ctx.close();
});

test("appearance studio: colours, size, contrast, motion and reading write real preferences and change the real tokens; survive reload; reset restores", async () => {
  const { ctx, page } = await open("/settings/index.html");
  const brand = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--fy-brand").trim());
  const before = await brand();
  await page.locator('#look .st-sw-row').first().locator('[data-v="violet"]').click();
  assert.equal((await prefs(page)).accent, "violet"); assert.notEqual(await brand(), before);
  await page.locator('#look .st-sw-row').nth(1).locator('[data-v="rose"]').click();
  assert.equal((await prefs(page)).accent2, "rose"); assert.ok(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--fy-gold").trim()));
  await page.locator("#look .st-sw-pick").first().evaluate((e) => { e.value = "#00aa55"; e.dispatchEvent(new Event("input", { bubbles: true })); });
  const p1 = await prefs(page); assert.deepEqual([p1.accent, p1.accentHex], ["custom", "#00aa55"]);
  await page.locator("#fontScale").fill("120"); assert.equal((await prefs(page)).fontScale, 120);
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--fy-scale")), "1.2");
  await page.locator("#hiContrast").check(); assert.equal(await page.evaluate(() => document.documentElement.dataset.contrast), "high");
  await page.locator('#learn [role="radio"][data-v="reduce"]').click(); assert.equal(await page.evaluate(() => document.documentElement.dataset.motion), "reduce");
  await page.locator('#learn [role="radio"][data-v="compact"]').click(); assert.equal(await page.evaluate(() => document.documentElement.dataset.reading), "compact");
  await page.locator("#editorSize").fill("19"); assert.equal((await prefs(page)).editorSize, 19);
  await page.waitForTimeout(400);
  assert.match(await page.locator(".st-save-t").innerText(), /device|الجهاز/);
  await page.reload(); await page.waitForSelector("#look .st-card");
  const p2 = await prefs(page); assert.deepEqual([p2.accent, p2.accentHex, p2.fontScale, p2.contrast], ["custom", "#00aa55", 120, "high"]);
  await page.locator(".st-savebar .st-btn").click(); await page.waitForTimeout(500);
  const p3 = await prefs(page); assert.deepEqual([p3.accent, p3.accent2, p3.fontScale, p3.contrast, p3.accentHex], ["teal", "auto", 100, "normal", ""]);
  assert.equal(await brand(), before);
  await ctx.close();
});
