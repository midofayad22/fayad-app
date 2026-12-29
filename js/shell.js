/*
  FAYAD shell: shared display controls (theme + language) and the "new version" prompt.
  - On the homepage the controls sit inside the navbar (.nav-actions).
  - Every page with a header (course, account, games, settings, about) gets them inside that header; only header-less pages (login, offline) keep the small floating dock.
  Requires js/prefs.js and js/i18n.js (loaded first).
*/
(function () {
  var prefs = window.FAYAD && window.FAYAD.prefs;
  var i18n = window.FAYAD && window.FAYAD.i18n;
  if (!prefs || !i18n) return;

  /* Account isolation for device-local progress (V5).
     Progress lives in browser localStorage under keys that are not per-account. To stop account A's local progress from
     being shown to / uploaded for account B on the same browser, the device remembers which account owns the local data:
       - first sign-in on a device adopts any guest progress (unchanged behaviour);
       - sign-out, or signing in as someone else, MOVES the local progress into a per-account stash (nothing is deleted)
         and starts the next person from a clean slate;
       - signing back in restores that account's stash (its cloud rows are pulled by the existing sync as before).
     No Supabase call, schema, scoring or sync logic is touched. */
  var OWNER_KEY = "fayad-device-owner", STASH = "fayad-stash-v1:";
  var PROGRESS_RE = /^fayad-(game-v1|last-track|progress-v1|.+-(progress|current-lesson|completed-lessons|stars|quiz-progress-v2|learning-progress))$/;
  function ls() { try { return window.localStorage; } catch (e) { return null; } }
  function progressKeys(st) { return Object.keys(st).filter(function (k) { return PROGRESS_RE.test(k); }); }
  function stashAndClear(st, owner) {
    var keys = progressKeys(st), box = {}; if (!keys.length) return false;
    keys.forEach(function (k) { box[k] = st.getItem(k); });
    try { st.setItem(STASH + owner, JSON.stringify({ v: 1, at: Date.now(), keys: box })); } catch (e) { return false; } // stash first: if it cannot be written, keep the data where it is
    keys.forEach(function (k) { st.removeItem(k); }); return true;
  }
  function restoreStash(st, uid) {
    var raw = st.getItem(STASH + uid); if (!raw) return false;
    try { var box = JSON.parse(raw).keys || {}; Object.keys(box).forEach(function (k) { if (PROGRESS_RE.test(k) && st.getItem(k) === null && box[k] !== null) st.setItem(k, box[k]); }); st.removeItem(STASH + uid); return true; } catch (e) { return false; }
  }
  function guardAccount(uid, event) {
    var st = ls(); if (!st) return false; var owner = st.getItem(OWNER_KEY), changed = false;
    if (event === "SIGNED_OUT") { if (owner) { changed = stashAndClear(st, owner); st.removeItem(OWNER_KEY); } }
    else if (uid && owner !== uid) {
      if (owner) changed = stashAndClear(st, owner);
      st.setItem(OWNER_KEY, uid); if (restoreStash(st, uid)) changed = true;
    }
    return changed;
  }
  (window.FAYAD = window.FAYAD || {}).deviceOwner = { guard: guardAccount };
  window.addEventListener("fayad-auth-changed", function (e) {
    var d = (e && e.detail) || {}; if (d.event !== "SIGNED_IN" && d.event !== "INITIAL_SESSION" && d.event !== "SIGNED_OUT") return;
    if (guardAccount(d.user && d.user.id, d.event) && !/\/login\.html/.test(location.pathname)) location.reload(); // repaint from the clean state
  });

  var ICON_GLOBE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9S14.6 18.4 12 21c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg>';
  var ICON_MOON =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var ICON_SUN =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  var themeBtn, langBtn, menuBtn, accountBtn;

  /* The signed-in learner, read from the session supabase-js itself persists (sb-<project>-auth-token). Exposed so every component
     (account button, sidebar, homepage) agrees on who is signed in. Expired sessions count as signed out. */
  /* Profile cache: profiles.display_name / avatar_url for the signed-in user, kept in sync with Supabase so the navbar, account menu, drawer, home
     and profile page all show the same name and picture immediately after a change (no logout/login). Cleared on sign-out. */
  var PKEY = "fayad-profile-v1";
  function readProfile(id) { try { var p = JSON.parse(localStorage.getItem(PKEY) || "null"); return p && p.id === id ? p : null; } catch (e) { return null; } }
  function writeProfile(p) { try { if (p) localStorage.setItem(PKEY, JSON.stringify(p)); else localStorage.removeItem(PKEY); } catch (e) { /* storage blocked */ } window.dispatchEvent(new CustomEvent("fayad-profile-changed", { detail: p })); }
  function loginHref() { var p = location.pathname + location.search; return /^\/(login|profile|settings|dashboard)/.test(location.pathname) || p === "/" ? "/login.html" : "/login.html?next=" + encodeURIComponent(p + location.hash); }
  function readUser() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!/^(sb-.*-auth-token|fayad-supabase-auth)$/.test(k)) continue;
        var raw = JSON.parse(localStorage.getItem(k) || "null"), u = raw && (raw.user || (raw.currentSession && raw.currentSession.user));
        if (!u) continue; var exp = raw.expires_at || (raw.currentSession && raw.currentSession.expires_at);
        if (exp && exp * 1000 < Date.now() - 7 * 864e5) continue; // access tokens refresh silently; only treat long-dead sessions as gone
        var m = u.user_metadata || {}, out = { id: u.id, email: u.email || "", name: m.full_name || m.name || m.username || "", avatar: m.avatar_url || m.picture || "" };
        var c = readProfile(u.id); if (c) { if (c.name) out.name = c.name; if ("avatar" in c) out.avatar = c.avatar || ""; } // profiles row is the source of truth once synced
        return out;
      }
    } catch (e) { /* storage blocked */ }
    return null;
  }
  window.FAYAD.user = readUser;
  window.FAYAD.setProfile = function (patch) { var u = readUser(); if (!u) return; var c = readProfile(u.id) || { id: u.id }; for (var k in patch) c[k] = patch[k]; c.id = u.id; writeProfile(c); };
  function refreshProfile(tries) {
    var u = readUser(), cl = window.FAYAD_AUTH && window.FAYAD_AUTH.client;
    if (!u) return; if (!cl) { if ((tries || 0) < 8) setTimeout(function () { refreshProfile((tries || 0) + 1); }, 400); return; }
    cl.from("profiles").select("display_name,avatar_url").eq("id", u.id).maybeSingle().then(function (r) {
      if (r && r.data) writeProfile({ id: u.id, name: r.data.display_name || "", avatar: r.data.avatar_url || "", at: Date.now() });
    }, function () { /* offline: keep the cached profile */ });
  }
  window.addEventListener("fayad-auth-changed", function (e) {
    var ev = e.detail && e.detail.event;
    if (ev === "SIGNED_OUT" || (e.detail && e.detail.loggedIn === false)) { writeProfile(null); closeMenu(); }
    else if (ev === "SIGNED_IN" || ev === "INITIAL_SESSION" || ev === "USER_UPDATED") refreshProfile(0);
  });
  window.addEventListener("fayad-profile-changed", function () { paintAccount(); });
  /* Lesson pages do not ship the Supabase client for guests. When a saved session exists, load it on demand so the session is refreshed,
     auth events fire (SIGNED_OUT in another tab, USER_UPDATED…) and progress/preferences sync works on every page, not only on the homepage. */
  function ensureAuth() {
    if (window.FAYAD_AUTH || document.querySelector("script[data-fy-auth]") || !readUser()) return;
    function load(src, done) { var sc = document.createElement("script"); sc.src = src; sc.async = false; sc.setAttribute("data-fy-auth", ""); sc.onload = done; sc.onerror = function () { /* offline: stay on the cached session */ }; document.head.appendChild(sc); }
    if (window.supabase) load("/js/main-auth.js"); else load("/vendor/supabase-js-2.119.2/supabase.js", function () { load("/js/main-auth.js"); });
  }
  document.addEventListener("DOMContentLoaded", ensureAuth);
  document.addEventListener("DOMContentLoaded", function () { refreshProfile(0); });
  var ICON_USER = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>';
  /* Account menu (signed-in): avatar button opens Dashboard / Profile / Settings / Sign out. Guests keep the plain Sign-in link. */
  var menuEl = null, menuOpener = null;
  function closeMenu(focusBack) {
    if (!menuEl) return; menuEl.remove(); menuEl = null; document.removeEventListener("keydown", menuKey, true); document.removeEventListener("pointerdown", menuOutside, true);
    if (menuOpener) { menuOpener.setAttribute("aria-expanded", "false"); if (focusBack) menuOpener.focus(); }
  }
  function menuKey(e) {
    if (!menuEl) return;
    if (e.key === "Escape") { e.preventDefault(); closeMenu(true); return; }
    var items = Array.prototype.slice.call(menuEl.querySelectorAll("[role=menuitem]")), i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Tab") closeMenu(false);
  }
  function menuOutside(e) { if (menuEl && !menuEl.contains(e.target) && !(menuOpener && menuOpener.contains(e.target))) closeMenu(false); }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "fy-toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); t.textContent = msg; document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add("on"); }); setTimeout(function () { t.classList.remove("on"); setTimeout(function () { t.remove(); }, 260); }, 4200);
  }
  function openMenu() {
    var u = readUser(); if (!u || !accountBtn) return; closeMenu(false); menuOpener = accountBtn; accountBtn.setAttribute("aria-expanded", "true");
    var ar = prefs.lang === "ar", label = u.name || (u.email ? u.email.split("@")[0] : "?");
    var m = document.createElement("div"); m.className = "fy-menu"; m.setAttribute("role", "menu"); m.setAttribute("aria-label", ar ? "قائمة الحساب" : "Account menu"); m.dir = ar ? "rtl" : "ltr";
    var head = document.createElement("div"); head.className = "fy-menu-head";
    var av = document.createElement("span"); av.className = "fy-avatar fy-avatar-lg"; av.setAttribute("aria-hidden", "true"); av.textContent = label.trim().charAt(0).toUpperCase();
    if (u.avatar) { var im = new Image(); im.alt = ""; im.referrerPolicy = "no-referrer"; im.onload = function () { av.textContent = ""; av.appendChild(im); }; im.src = u.avatar; }
    var who = document.createElement("span"); who.className = "fy-menu-who"; var b = document.createElement("b"); b.textContent = label; var em = document.createElement("small"); em.textContent = u.email; em.dir = "ltr"; who.append(b, em);
    head.append(av, who); m.appendChild(head);
    var IC = { trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8M10 17h4"/>', dash: '<path d="M4 13h6V4H4zM14 20h6V11h-6zM4 20h6v-3H4zM14 8h6V4h-6z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>', bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>', cog: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>', out: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>' };
    function item(href, text, onclick, ic, tone) {
      var a = document.createElement(href ? "a" : "button"); a.className = "fy-menu-item" + (tone ? " is-" + tone : ""); a.setAttribute("role", "menuitem");
      if (ic) { var i = document.createElement("i"); i.className = "fy-mi"; i.setAttribute("aria-hidden", "true"); i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + IC[ic] + "</svg>"; a.appendChild(i); }
      var t = document.createElement("span"); t.className = "fy-mt"; t.textContent = text; a.appendChild(t);
      if (href) a.href = href; else { a.type = "button"; a.addEventListener("click", onclick); } return a;
    }
    // learning numbers (same source as the navbar HUD); the row simply stays out when they are not available yet
    var hs = window.FAYAD && window.FAYAD.hud;
    if (hs) {
      var nf = new Intl.NumberFormat(ar ? "ar-EG-u-nu-latn" : "en"), st = document.createElement("div"); st.className = "fy-menu-stats";
      [["is-xp", nf.format(hs.xp), "XP"], ["is-st", nf.format(hs.streak), ar ? "يوم" : "day"], ["is-ht", nf.format(hs.hearts) + "/5", ar ? "قلوب" : "hearts"]].forEach(function (x) { var c = document.createElement("span"); c.className = "fy-ms " + x[0]; var bb = document.createElement("b"); bb.textContent = x[1]; var sm = document.createElement("small"); sm.textContent = x[2]; c.append(bb, sm); st.appendChild(c); });
      m.appendChild(st);
    }
    var un = window.FAYAD && window.FAYAD.unread, notif = item("/settings/notifications.html", ar ? "الإشعارات" : "Notifications", null, "bell");
    if (un) { var bd = document.createElement("em"); bd.className = "fy-mbadge"; bd.textContent = un > 9 ? "9+" : String(un); notif.appendChild(bd); }
    m.append(item("/dashboard.html", ar ? "لوحة التعلم" : "Learning dashboard", null, "dash"), item("/leaderboard.html", ar ? "الترتيب العام" : "Leaderboard", null, "trophy"), item("/profile.html", ar ? "الملف الشخصي" : "Profile", null, "user"), notif, item("/settings/index.html", ar ? "الإعدادات" : "Settings", null, "cog"));
    var sep = document.createElement("hr"); m.appendChild(sep);
    var out = item(null, ar ? "تسجيل الخروج" : "Sign out", function () {
      out.disabled = true; var cl = window.FAYAD_AUTH && window.FAYAD_AUTH.client;
      Promise.resolve(cl ? cl.auth.signOut() : null).catch(function () {}).then(function () {
        try { Object.keys(localStorage).filter(function (k) { return /^(sb-.*-auth-token|fayad-supabase-auth)$/.test(k) || k === PKEY; }).forEach(function (k) { localStorage.removeItem(k); }); } catch (e) { /* storage blocked */ }
        closeMenu(false); window.dispatchEvent(new CustomEvent("fayad-auth-changed", { detail: { event: "SIGNED_OUT", loggedIn: false, user: null, session: null } })); paintAccount();
        toast(ar ? "تم تسجيل الخروج." : "You have been signed out.");
      });
    }, "out", "danger");
    out.classList.add("fy-menu-out"); m.appendChild(out); document.body.appendChild(m);
    var r = accountBtn.getBoundingClientRect(), w = m.offsetWidth; m.style.top = Math.round(r.bottom + 8) + "px";
    var left = ar ? r.left : r.right - w; m.style.left = Math.max(8, Math.min(innerWidth - w - 8, left)) + "px";
    menuEl = m; requestAnimationFrame(function () { m.classList.add("on"); m.querySelector("[role=menuitem]").focus({ preventScroll: true }); });
    document.addEventListener("keydown", menuKey, true); document.addEventListener("pointerdown", menuOutside, true);
  }
  // one welcome per browser session and user, on a real sign-in event (never on a plain page load or token refresh)
  window.addEventListener("fayad-auth-changed", function (e) {
    if (!e.detail || e.detail.event !== "SIGNED_IN") return; var u = readUser(); if (!u) return;
    try { if (sessionStorage.getItem("fayad-welcomed") === u.id) return; sessionStorage.setItem("fayad-welcomed", u.id); } catch (x) { /* ignore */ }
    var n = (u.name || (u.email ? u.email.split("@")[0] : "")).split(/\s+/)[0]; toast(prefs.lang === "ar" ? "أهلاً بعودتك، " + n + "!" : "Welcome back, " + n + "!");
  });
  var authCta = null;
  function signupHref() { var h = loginHref(); return h.indexOf("?") > -1 ? h.replace("?", "?mode=signup&") : h + "?mode=signup"; }
  function paintAccount() {
    if (!accountBtn) return;
    var u = readUser(), ar = prefs.lang === "ar";
    document.documentElement.setAttribute("data-auth", u ? "in" : "out");
    var ba = document.getElementById("bnAccount");
    if (ba) { ba.href = u ? "/profile.html" : loginHref(); var bt = ba.querySelector("span"); if (bt) bt.textContent = u ? (ar ? "حسابي" : "Account") : (ar ? "دخول" : "Sign in"); }
    if (authCta) {
      authCta.hidden = !!u; accountBtn.classList.toggle("is-guest", !u);
      var ai = authCta.querySelector(".fy-auth-in"), au = authCta.querySelector(".fy-auth-up");
      ai.href = loginHref(); ai.textContent = ar ? "تسجيل الدخول" : "Sign in";
      au.href = signupHref(); au.textContent = ar ? "حساب جديد" : "Sign up";
    }
    accountBtn.textContent = "";
    if (u) {
      var label = u.name || (u.email ? u.email.split("@")[0] : "") || "?";
      accountBtn.href = "/profile.html"; accountBtn.classList.add("has-avatar"); accountBtn.setAttribute("aria-haspopup", "menu"); accountBtn.setAttribute("aria-expanded", menuEl ? "true" : "false");
      var av = document.createElement("span"); av.className = "fy-avatar"; av.setAttribute("aria-hidden", "true"); av.textContent = label.trim().charAt(0).toUpperCase();
      if (u.avatar) { var img = new Image(); img.alt = ""; img.decoding = "async"; img.referrerPolicy = "no-referrer"; img.onload = function () { av.textContent = ""; av.appendChild(img); }; img.src = u.avatar; }
      accountBtn.appendChild(av);
      var t = (ar ? "حسابي: " : "My account: ") + label; accountBtn.setAttribute("aria-label", t); accountBtn.setAttribute("title", t);
    } else {
      accountBtn.href = loginHref(); accountBtn.classList.remove("has-avatar"); accountBtn.removeAttribute("aria-haspopup"); accountBtn.removeAttribute("aria-expanded"); accountBtn.innerHTML = ICON_USER;
      var l = ar ? "تسجيل الدخول" : "Sign in"; accountBtn.setAttribute("aria-label", l); accountBtn.setAttribute("title", l);
    }
  }
  window.addEventListener("storage", paintAccount);
  window.addEventListener("fayad-auth-changed", paintAccount);

  // Global search: the overlay (js/search/ui.js, css/search.css, search/index.json) loads on first use only.
  var searchMod = null;
  function loadSearch() {
    if (!searchMod) {
      // the stylesheet must be applied before the overlay is inserted, otherwise focusing it scrolls the page
      var l = document.querySelector("link[data-sx]");
      if (!l) { l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/css/search.css"; l.setAttribute("data-sx", ""); document.head.appendChild(l); }
      var cssDone = l.sheet ? Promise.resolve() : new Promise(function (r) { l.addEventListener("load", r, { once: true }); l.addEventListener("error", r, { once: true }); setTimeout(r, 1500); });
      searchMod = Promise.all([import("/js/search/ui.js"), cssDone]).then(function (a) { return a[0]; });
    }
    return searchMod;
  }
  function preloadSearch() { loadSearch().then(function (m) { m.preload().catch(function () {}); }); }
  function openSearch(query) { return loadSearch().then(function (m) { return m.open({ query: query || "" }); }); }
  window.FAYAD.openSearch = openSearch;
  /* fetch the (small) palette code when the browser is idle, so the first press dims the page and opens at once; the index still waits for intent */
  (function idleSearch() {
    function run() { (window.requestIdleCallback || function (f) { setTimeout(f, 900); })(function () { loadSearch().catch(function () { searchMod = null; }); }); }
    if (document.readyState === "complete") run(); else window.addEventListener("load", run, { once: true });
  })();
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
    if (((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (k === "k" || k === "K")) || (k === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
      if (document.querySelector(".sx")) return;
      e.preventDefault(); openSearch();
    }
  });
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest && e.target.closest("[data-open-search]");
    if (t) { e.preventDefault(); openSearch(); }
  });

  function build() {
    var group = document.createElement("div");
    group.className = "fy-controls";
    group.setAttribute("role", "group");
    group.setAttribute("data-i18n-attr", "aria-label:dock.label");

    themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "fy-btn fy-btn-theme";
    themeBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var next = prefs.theme === "dark" ? "light" : "dark";
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (calm) { prefs.setTheme(next); return; }
      // slow, gradual day <-> night: every colour eases over ~1s while a sky overlay (stars + shooting star / sun glow) plays on top
      var r = themeBtn.getBoundingClientRect();
      var sky = document.createElement("div");
      sky.className = "fy-sky fy-sky--" + next; sky.setAttribute("aria-hidden", "true");
      sky.style.setProperty("--x", Math.round(r.left + r.width / 2) + "px"); sky.style.setProperty("--y", Math.round(r.top + r.height / 2) + "px");
      if (next === "dark") { var h = ""; for (var i = 0; i < 26; i++) h += '<i class="st" style="left:' + ((i * 37 + 11) % 97) + '%;top:' + ((i * 53 + 7) % 83) + '%;--s:' + (1 + (i % 3)) + 'px;--dl:' + ((i * 0.07) % 0.9).toFixed(2) + 's"></i>'; sky.innerHTML = h + '<b class="shoot"></b><b class="shoot shoot2"></b>'; }
      else sky.innerHTML = '<b class="sunburst"></b>';
      (document.body || root).appendChild(sky);
      root.classList.add("fy-theme-switching");
      void root.offsetWidth;
      prefs.setTheme(next);
      window.setTimeout(function () { root.classList.remove("fy-theme-switching"); }, 1250);
      window.setTimeout(function () { if (sky.parentNode) sky.parentNode.removeChild(sky); }, 2100);
    });

    langBtn = document.createElement("button");
    langBtn.type = "button";
    langBtn.className = "fy-btn fy-btn-lang";
    langBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var next = prefs.lang === "ar" ? "en" : "ar";
      if (calm) { prefs.setLang(next); return; }
      // two phases: content eases out, language/direction swap while hidden, content eases back in (no visible re-layout jump)
      langBtn.classList.remove("is-spin"); void langBtn.offsetWidth; langBtn.classList.add("is-spin");
      root.classList.add("fy-lang-out");
      window.setTimeout(function () {
        prefs.setLang(next);
        window.setTimeout(function () { root.classList.remove("fy-lang-out"); root.classList.add("fy-lang-in"); }, 90);
        window.setTimeout(function () { root.classList.remove("fy-lang-in"); langBtn.classList.remove("is-spin"); }, 800);
      }, 260);
    });

    menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "fy-btn fy-btn-menu";
    menuBtn.setAttribute("aria-haspopup", "dialog");
    menuBtn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    function loadDrawer() { return import("/js/nav-drawer.js"); }
    menuBtn.addEventListener("pointerenter", function () { loadDrawer().then(function (m) { m.preload(); }); }, { once: true });
    menuBtn.addEventListener("focus", function () { loadDrawer().then(function (m) { m.preload(); }); }, { once: true });
    menuBtn.addEventListener("click", function () { loadDrawer().then(function (m) { m.open(menuBtn); }); });

    var searchBtn = document.createElement("button");
    searchBtn.type = "button";
    searchBtn.className = "fy-btn fy-btn-search";
    searchBtn.setAttribute("aria-haspopup", "dialog");
    searchBtn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
    searchBtn.addEventListener("click", function () { openSearch(); });
    searchBtn.addEventListener("pointerenter", preloadSearch, { once: true });
    searchBtn.addEventListener("focus", preloadSearch, { once: true });

    // wide search field (desktop navbar only; CSS hides it elsewhere): looks like an input, opens the same palette
    var searchField = document.createElement("button");
    searchField.type = "button";
    searchField.className = "fy-search-field";
    searchField.setAttribute("aria-haspopup", "dialog");
    searchField.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span class="fy-sf-t"></span><kbd class="fy-sf-k" aria-hidden="true">Ctrl K</kbd>';
    searchField.addEventListener("click", function () { openSearch(); });
    searchField.addEventListener("pointerenter", preloadSearch, { once: true });
    searchField.addEventListener("focus", preloadSearch, { once: true });

    accountBtn = document.createElement("a");
    accountBtn.className = "fy-btn fy-btn-account";
    accountBtn.addEventListener("click", function (e) { if (readUser()) { e.preventDefault(); if (menuEl) closeMenu(false); else openMenu(); } });
    // guests get visible Sign in / Sign up actions (replacing the bare user icon); signed-in users keep the avatar control
    authCta = document.createElement("div");
    authCta.className = "fy-auth";
    authCta.innerHTML = '<a class="fy-auth-in" data-auth="in"></a><a class="fy-auth-up" data-auth="up"></a>';
    paintAccount();

    // order (start → end): search · language · theme · account · menu. The menu toggle always closes the group, at the far edge.
    group.appendChild(searchField);
    group.appendChild(searchBtn);
    group.appendChild(langBtn);
    group.appendChild(themeBtn);
    group.appendChild(accountBtn);
    group.appendChild(authCta);
    group.appendChild(menuBtn);
    return group;
  }

  function refresh() {
    if (!themeBtn) return;
    var dark = prefs.theme === "dark";
    if (!themeBtn.querySelector(".th-ic")) themeBtn.innerHTML = '<span class="th-ic">' + ICON_SUN.replace("<svg ", '<svg class="sun" ') + ICON_MOON.replace("<svg ", '<svg class="moon" ').replace("</svg>", '<circle class="tw tw1" cx="19" cy="4" r="1" fill="currentColor" stroke="none"/><circle class="tw tw2" cx="15.5" cy="2.5" r=".7" fill="currentColor" stroke="none"/></svg>') + "</span>";
    themeBtn.querySelector(".th-ic").setAttribute("data-t", dark ? "dark" : "light");
    themeBtn.setAttribute("aria-label", i18n.t(dark ? "theme.toLight" : "theme.toDark"));
    themeBtn.setAttribute("title", i18n.t(dark ? "theme.toLight" : "theme.toDark"));
    var ml = prefs.lang === "ar" ? "القائمة" : "Menu"; menuBtn.setAttribute("aria-label", ml); menuBtn.setAttribute("title", ml);
    langBtn.innerHTML = ICON_GLOBE;
    paintAccount();
    var next = prefs.lang === "ar" ? "lang.toEn" : "lang.toAr";
    langBtn.setAttribute("aria-label", i18n.t(next));
    langBtn.setAttribute("title", i18n.t(next));
    // The label is in the *target* language, so mark it for screen readers.
    langBtn.setAttribute("lang", prefs.lang === "ar" ? "en" : "ar");
    var sf = document.querySelector(".fy-search-field");
    if (sf) { var st = sf.querySelector(".fy-sf-t"); if (st) st.textContent = prefs.lang === "ar" ? "ابحث عن درس أو لعبة…" : "Search lessons & games…"; sf.setAttribute("aria-label", prefs.lang === "ar" ? "بحث (Ctrl+K)" : "Search (Ctrl+K)"); }
    var sb = document.querySelector(".fy-btn-search");
    if (sb) { var sl = prefs.lang === "ar" ? "بحث (Ctrl+K)" : "Search (Ctrl+K)"; sb.setAttribute("aria-label", sl); sb.setAttribute("title", sl); }
  }

  // Every page gets the controls inside a real header: use the page's own header when it has one, otherwise add a slim bar.
  var HOSTS = [".learning-actions", ".ac-top-in", ".ab-header-inner", ".st-top"];
  function findSlot() {
    var slot = document.querySelector(".nav-actions");
    if (slot) return slot;
    for (var i = 0; i < HOSTS.length; i++) {
      var host = document.querySelector(HOSTS[i]);
      if (!host) continue;
      slot = document.createElement("div");
      slot.className = "nav-actions fy-slot";
      host.appendChild(slot); // after page-specific actions (e.g. "Back") so the menu toggle is always the far-edge control
      return slot;
    }
    // hero-style course pages (Programming / Computer Basics): a slim sticky bar above the hero
    if (document.querySelector(".app-header")) {
      var bar = document.createElement("header");
      bar.className = "fy-bar";
      bar.innerHTML = '<a class="fy-bar-brand" href="/index.html" aria-label="FAYBIT"><img src="/assets/brand/logo-mark.svg" alt="" width="28" height="28" /><span>FAYBIT</span></a><div class="nav-actions fy-slot"></div>';
      document.body.insertBefore(bar, document.body.firstChild);
      return bar.querySelector(".fy-slot");
    }
    return null;
  }

  // One navbar on every page: pages that ship their own header (courses, account, games) get the same site header on top;
  // what was page-specific (course title, account tabs) stays underneath as a sub-bar.
  var NAV = [["/index.html", "nav.home", "الرئيسية"], ["/paths/index.html", "nav.courses", "المسارات"], ["/play/index.html", "menu.game", "الألعاب"], ["/reference/index.html", "nav.lab", "مختبر الكود"], ["/about/about.html", "nav.about", "عن المنصة"]];
  function unify() {
    if (document.querySelector("header.navbar") || /^\/(login|offline)/.test(location.pathname)) return;
    if (!document.querySelector("header.ac-top, header.learning-navbar, .app-header, header.gnav")) return;
    var p = location.pathname, on = /^\/play\//.test(p) ? "/play/index.html" : /learning|fundamentals|javascript\/advanced|advanced-javascript/.test(p) ? "/paths/index.html" : "";
    var h = document.createElement("header"); h.className = "navbar"; h.id = "navbar";
    h.innerHTML = '<a href="/index.html" class="logo" aria-label="FAYBIT"><span class="logo-mark" aria-hidden="true"><img src="/assets/brand/logo-mark.svg" alt="" width="36" height="36" /></span><span class="logo-text">FAYBIT</span></a><nav class="nav-links" data-i18n-attr="aria-label:nav.label">' +
      NAV.map(function (l) { return '<a href="' + l[0] + '" class="nav-link' + (l[0] === on ? ' active" aria-current="page' : "") + '" data-i18n="' + l[1] + '">' + l[2] + "</a>"; }).join("") + '</nav><div class="nav-actions"></div>';
    document.body.insertBefore(h, document.body.firstChild);
    document.documentElement.classList.add("fy-sub", "fy-hasstrip");
    var words = { ar: {}, en: {} }, en = ["Home", "Courses", "Games", "Code Lab", "About"];
    NAV.forEach(function (l, i) { words.ar[l[1]] = l[2]; words.en[l[1]] = en[i]; });
    words.ar["nav.label"] = "التنقل الرئيسي"; words.en["nav.label"] = "Main navigation";
    i18n.extend(words);
    i18n.apply(h);
  }

  if (window.FY_READY) window.FY_READY.need("navigation");
  function mount() {
    unify();
    var group = build();
    var navActions = findSlot();
    var authTools = document.getElementById("auTools"); // login/signup: no floating dock, only a quiet language + theme pair inside the card
    if (authTools) {
      group.classList.add("fy-controls--inline", "fy-controls--auth");
      authTools.appendChild(group);
    } else if (navActions) {
      group.classList.add("fy-controls--inline");
      navActions.insertBefore(group, navActions.firstChild);
    } else {
      group.classList.add("fy-controls--dock");
      document.body.appendChild(group);
    }
    i18n.apply(group);
    refresh();
    addStrip();
    if (window.FY_READY) window.FY_READY.done("navigation");
  }

  function showUpdatePrompt(worker) {
    if (document.getElementById("fy-update")) return;
    var bar = document.createElement("div");
    bar.id = "fy-update";
    bar.className = "fy-update";
    bar.setAttribute("role", "status");
    bar.innerHTML =
      '<span data-i18n="update.ready"></span>' +
      '<button type="button" class="fy-update-go" data-i18n="update.refresh"></button>' +
      '<button type="button" class="fy-update-later" data-i18n="update.dismiss"></button>';
    document.body.appendChild(bar);
    i18n.apply(bar);
    bar.querySelector(".fy-update-go").addEventListener("click", function () {
      if (!worker) { window.location.reload(); return; } // a newer release, no waiting service worker
      navigator.serviceWorker.addEventListener("controllerchange", function () { window.location.reload(); }, { once: true });
      worker.postMessage({ type: "SKIP_WAITING" });
    });
    bar.querySelector(".fy-update-later").addEventListener("click", function () { bar.remove(); });
  }

  // Pages whose lesson/interface content already has English; others show a one-time honest notice.
  var TRANSLATED_TRACKS = ["css", "angular", "home", "about", "com", "prg", "html", "js", "ajs", "ts", "bs", "tw", "react", "vue"];

  function maybeNotifyUntranslated() {
    if (prefs.lang !== "en") return;
    var track = document.documentElement.getAttribute("data-track");
    if (TRANSLATED_TRACKS.indexOf(track) !== -1) return;
    var key = "fayad-untranslated-" + location.pathname;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch (e) {}
    if (document.getElementById("fy-notice")) return;
    var bar = document.createElement("div");
    bar.id = "fy-notice";
    bar.className = "fy-update";
    bar.setAttribute("role", "status");
    bar.innerHTML = '<span data-i18n="notice.untranslated"></span><button type="button" class="fy-update-later" data-i18n="update.dismiss"></button>';
    document.body.appendChild(bar);
    i18n.apply(bar);
    bar.querySelector("button").addEventListener("click", function () { bar.remove(); });
  }

  // Remember which course page was opened last (read by the homepage "continue learning" section).
  function rememberTrack() {
    var track = document.documentElement.getAttribute("data-track");
    if (["com", "prg", "html", "css", "js", "react", "vue", "angular"].indexOf(track) === -1) return;
    try { localStorage.setItem("fayad-last-track", JSON.stringify({ id: track, ts: Date.now() })); } catch (e) {}
  }
  // site-wide interaction layer (progress bar, reveals, ripple, back-to-top); loaded once, never blocks rendering
  (function loadCodeThemes() {
    if (document.querySelector("link[data-code-themes]")) return;
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/css/code-themes.css"; l.setAttribute("data-code-themes", ""); document.head.appendChild(l);
  })();
  (function loadFx() {
    if (document.querySelector("link[data-fx]")) return;
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/css/fx.css"; l.setAttribute("data-fx", "");
    document.head.appendChild(l);
    var sc = document.createElement("script"); sc.src = "/js/fx.js"; sc.defer = true; document.head.appendChild(sc);
    var bt = document.createElement("script"); bt.src = "/js/byte-top.js"; bt.defer = true; document.head.appendChild(bt);
    var ab = document.createElement("script"); ab.src = "/js/app-bar.js"; ab.defer = true; document.head.appendChild(ab);
  })();
  document.addEventListener("DOMContentLoaded", rememberTrack);

  window.addEventListener("fayad:langchange", maybeNotifyUntranslated);
  document.addEventListener("DOMContentLoaded", maybeNotifyUntranslated);
  window.addEventListener("fayad:themechange", refresh);
  window.addEventListener("fayad:langchange", refresh);
  window.addEventListener("fayad:update-ready", function (e) { showUpdatePrompt(e.detail && e.detail.worker); });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  // Signed-in devices sync account preferences (guests never load Supabase).
  try {
    if (localStorage.getItem("fayad-supabase-auth") || localStorage.getItem("sb-vsrysitexadvmmikcmfs-auth-token"))
      {
        if (window.FY_READY) { window.FY_READY.need("account-stats", 3500); window.FY_READY.need("notifications", 3500); }   // the loader waits for the signed-in numbers (hearts, XP, unread) to be real
        import("/js/prefs-sync.js").then(function (m) { m.start(); }).catch(function () {});
        import("/js/notif-badge.js").then(function (m) { m.start(); }).catch(function () {});
        import("/js/hud.js").then(function (m) { m.start(); }).catch(function () {});
      }
  } catch (e) {}
})();

;(function () { var s = document.createElement("script"); s.src = "/js/nav-spy.js"; s.defer = true; document.head.appendChild(s); })();

/* ===== course strip under the navbar (W3Schools-style): one tap to any course ===== */
function addStrip() {
  try {
    var root = document.documentElement, bar = document.querySelector("header.navbar");
    if (!bar || !root.classList.contains("fy-hasstrip") || bar.querySelector(".fy-strip")) return;
    var C = [["html", "HTML", "/html-learning/html-learning.html"], ["css", "CSS", "/css-learning/css-learning.html"], ["js", "JavaScript", "/javascript-learning/javascript-learning.html"], ["ts", "TypeScript", "/typescript-learning/typescript-learning.html"], ["ajs", "Advanced JS", "/advanced-javascript/advanced-javascript.html"], ["bs", "Bootstrap", "/bootstrap-learning/bootstrap-learning.html"], ["tw", "Tailwind", "/tailwind-learning/tailwind-learning.html"], ["react", "React", "/react-learning/react-learning.html"], ["vue", "Vue", "/vue-learning/vue-learning.html"], ["angular", "Angular", "/angular-learning/angular-learning.html"], ["com", "Computer", "/fundamentals/computer-basics/com.html"], ["prg", "Programming", "/fundamentals/programming-basics/prg.html"]];
    var nav = document.createElement("nav"); nav.className = "fy-strip"; nav.setAttribute("aria-label", "Courses");
    var sc = document.createElement("div"); sc.className = "fy-strip-sc";
    C.forEach(function (c) { var a = document.createElement("a"); a.href = c[2]; a.textContent = c[1]; a.setAttribute("data-strip", c[0]); a.dir = "ltr"; sc.appendChild(a); });
    var nx = document.createElement("button"); nx.type = "button"; nx.className = "fy-strip-next"; nx.setAttribute("aria-label", "Next");
    nx.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    function upd() { var max = sc.scrollWidth - sc.clientWidth - 2, pos = Math.abs(sc.scrollLeft); nx.hidden = max <= 0 || pos >= max; }
    nx.addEventListener("click", function () { var rtl = getComputedStyle(sc).direction === "rtl"; sc.scrollBy({ left: (rtl ? -1 : 1) * sc.clientWidth * 0.8, behavior: "smooth" }); });
    sc.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd);
    nav.append(sc, nx); bar.appendChild(nav); upd(); setTimeout(upd, 400);
  } catch (e) {}
}

/* ---- warm the next page: fetch a same-origin page as soon as the pointer or finger lands on its link ---- */
(function () {
  var seen = {}, n = 0, c = navigator.connection;
  if (c && (c.saveData || /2g/.test(c.effectiveType || ""))) return;
  function warm(e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || a.target === "_blank" || a.hasAttribute("download") || a.origin !== location.origin) return;
    var url = a.pathname + a.search;
    if (seen[url] || n >= 12 || a.pathname === location.pathname || !/(\.html|\/)$/.test(a.pathname)) return;
    seen[url] = 1; n++;
    var l = document.createElement("link"); l.rel = "prefetch"; l.href = url; document.head.appendChild(l);
  }
  document.addEventListener("pointerover", warm, { passive: true });
  document.addEventListener("touchstart", warm, { passive: true });
})();
