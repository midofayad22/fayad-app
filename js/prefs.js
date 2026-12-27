/*
  FAYAD preferences bootstrap — MUST load synchronously in <head>, before any stylesheet paints.
  Resolves theme + language + course accent and sets them on <html> so there is no flash of the
  wrong theme/direction. Keep this file tiny and dependency-free.

  Storage keys:
    fayad-prefs-v1  JSON {themeMode,accent,fontScale,contrast,motion,reading,sections,explainLang,editorSize,editorTheme,updatedAt}
    fayad-theme     "light" | "dark"      (legacy mirror of themeMode; kept so older pages/tests keep working)
    fayad-language  "ar" | "en"           (absent = Arabic, the platform's primary language)
  ("fayad-language" is the key the Angular track already used, so existing choices are preserved.)
*/
(function () {
  var root = document.documentElement;

  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      /* storage unavailable (private mode / blocked): preference lasts for this page only */
    }
  }

  function trackFromPath(path) {
    var map = [
      ["html-learning", "html"],
      ["css-learning", "css"],
      ["advanced-javascript", "ajs"],
      ["typescript-learning", "ts"],
      ["javascript-learning", "js"],
      ["bootstrap-learning", "bs"],
      ["tailwind-learning", "tw"],
      ["react-learning", "react"],
      ["vue-learning", "vue"],
      ["angular-learning", "angular"],
      ["computer-basics", "com"],
      ["programming-basics", "prg"],
      ["/about/", "about"],
      ["login", "login"],
    ];
    for (var i = 0; i < map.length; i++) {
      if (path.indexOf(map[i][0]) !== -1) return map[i][1];
    }
    return "home";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f8f9" : "#07121c");
  }

  function applyLang(lang) {
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    root.setAttribute("data-lang", lang);
    /* Markup is authored in Arabic and translated by i18n.js on DOMContentLoaded. For other languages hide the page body until the first translation pass (
       DCL, well under a second) so users never see a flash of Arabic or the layout jump of the swap; i18n.js clears the flag, a timer is the fallback. */
    if (lang !== "ar" && document.readyState === "loading" && !root.hasAttribute("data-i18n-pending")) {
      root.setAttribute("data-i18n-pending", "");
      var st = document.createElement("style"); st.id = "i18n-pending-css"; st.textContent = "html[data-i18n-pending] body{opacity:0}";
      (document.head || root).appendChild(st);
      setTimeout(function () { root.removeAttribute("data-i18n-pending"); }, 2500);
    }
  }

  /* ---- unified preference store: one JSON object (key fayad-prefs-v1) + legacy keys kept in step ---- */
  var KEY = "fayad-prefs-v1";
  var DEFAULTS = {
    themeMode: "dark", accent: "teal", fontScale: 100, contrast: "normal", motion: "system",
    reading: "comfortable", sections: "expanded", explainLang: "auto", editorSize: 16, editorTheme: "dark",
    accentHex: "", accent2: "auto", accent2Hex: "",
  };
  var ENUMS = {
    themeMode: ["light", "dark", "system"],
    accent: ["teal", "blue", "violet", "rose", "amber", "slate", "custom"],
    accent2: ["auto", "gold", "blue", "violet", "rose", "teal", "slate", "custom"],
    contrast: ["normal", "high"],
    motion: ["system", "reduce", "full"],
    reading: ["comfortable", "compact"],
    sections: ["expanded", "collapsed"],
    explainLang: ["auto", "ar", "en"],
    editorTheme: ["dark", "light"],
  };
  var RANGES = { fontScale: [90, 130], editorSize: [11, 22] };
  var HEXES = { accentHex: 1, accent2Hex: 1 }; // "" or #rrggbb
  var SECOND = { gold: "#d9a21b", blue: "#3b82f6", violet: "#8b5cf6", rose: "#e11d48", teal: "#14b8a6", slate: "#64748b" };

  function clean(src) {
    var out = {}, k;
    src = src && typeof src === "object" ? src : {};
    for (k in DEFAULTS) {
      var v = src[k];
      if (HEXES[k]) out[k] = typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : "";
      else if (ENUMS[k]) out[k] = ENUMS[k].indexOf(v) !== -1 ? v : DEFAULTS[k];
      else {
        v = Math.round(Number(v));
        out[k] = isFinite(v) && v >= RANGES[k][0] && v <= RANGES[k][1] ? v : DEFAULTS[k];
      }
    }
    out.updatedAt = Number(src.updatedAt) > 0 ? Number(src.updatedAt) : 0;
    return out;
  }

  var state;
  try {
    state = clean(JSON.parse(read(KEY) || "null"));
  } catch (e) {
    state = clean(null);
  }
  var storedTheme = read("fayad-theme"); // legacy toggle: honour it when no unified record exists yet
  if (!read(KEY) && (storedTheme === "light" || storedTheme === "dark")) state.themeMode = storedTheme;
  var storedLang = read("fayad-language");
  var lang = storedLang === "en" ? "en" : "ar";

  var mqDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var mqMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  var view = null; // transient, non-persisted preview (settings pages); null = show the saved state
  function V() {
    return view || state;
  }
  function resolvedTheme() {
    if (V().themeMode === "system") return mqDark && mqDark.matches ? "dark" : "light";
    return V().themeMode;
  }
  function reducedMotion() {
    return V().motion === "reduce" || (V().motion === "system" && !!(mqMotion && mqMotion.matches));
  }
  /* ---- colour engine: custom primary / secondary colours derived per theme (readable on both) ---- */
  function hsl(hex) {
    var r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, sat = 0, d = mx - mn;
    if (d) { sat = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return [h, sat, l];
  }
  function rgb(h, sat, l) {
    var c = (1 - Math.abs(2 * l - 1)) * sat, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2, r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }
  function hex2(a) { return "#" + a.map(function (n) { return ("0" + n.toString(16)).slice(-2); }).join(""); }
  function lum(a) { var f = a.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }
  function derive(hex, theme) {
    var x = hsl(hex), dark = theme === "dark", s2 = Math.min(1, Math.max(0.35, x[1]));
    var base = rgb(x[0], s2, dark ? Math.max(0.62, Math.min(0.74, x[2])) : Math.min(0.34, Math.max(0.24, x[2])));
    var light = rgb(x[0], s2, dark ? 0.84 : 0.42), strong = rgb(x[0], s2, dark ? 0.55 : 0.22);
    return { brand: hex2(base), light: hex2(light), strong: hex2(strong), soft: "rgba(" + base.join(",") + "," + (dark ? 0.14 : 0.09) + ")", on: lum(base) > 0.4 ? "#07121c" : "#ffffff" };
  }
  var BRAND_VARS = ["--fy-brand", "--fy-brand-light", "--fy-brand-strong", "--fy-brand-soft", "--fy-on-brand"];
  var SEC_VARS = ["--fy-gold", "--fy-gold-light", "--fy-gold-soft", "--fy-accent", "--fy-accent-strong", "--fy-accent-soft", "--fy-on-accent", "--fy-accent-warm"];
  function applyColours(v, theme) {
    var st = root.style, i, c;
    if (v.accent === "custom" && v.accentHex) {
      c = derive(v.accentHex, theme);
      st.setProperty("--fy-brand", c.brand); st.setProperty("--fy-brand-light", c.light); st.setProperty("--fy-brand-strong", c.strong); st.setProperty("--fy-brand-soft", c.soft); st.setProperty("--fy-on-brand", c.on);
    } else for (i = 0; i < BRAND_VARS.length; i++) st.removeProperty(BRAND_VARS[i]);
    var hexS = v.accent2 === "custom" ? v.accent2Hex : SECOND[v.accent2] || "";
    if (v.accent2 !== "auto" && hexS) {
      c = derive(hexS, theme);
      st.setProperty("--fy-gold", c.brand); st.setProperty("--fy-gold-light", c.light); st.setProperty("--fy-gold-soft", c.soft);
      st.setProperty("--fy-accent", c.brand); st.setProperty("--fy-accent-strong", c.strong); st.setProperty("--fy-accent-soft", c.soft); st.setProperty("--fy-on-accent", c.on); st.setProperty("--fy-accent-warm", c.brand);
    } else for (i = 0; i < SEC_VARS.length; i++) st.removeProperty(SEC_VARS[i]);
  }
  function applyAll() {
    var theme = resolvedTheme();
    if (root.getAttribute("data-theme") !== theme) applyTheme(theme);
    root.setAttribute("data-accent", V().accent);
    root.setAttribute("data-accent2", V().accent2);
    applyColours(V(), theme);
    root.setAttribute("data-contrast", V().contrast);
    root.setAttribute("data-motion", reducedMotion() ? "reduce" : "full");
    root.setAttribute("data-reading", V().reading);
    root.setAttribute("data-sections", V().sections);
    root.setAttribute("data-editor-theme", V().editorTheme);
    root.style.setProperty("--fy-scale", String(V().fontScale / 100));
    root.style.setProperty("--fy-editor-size", V().editorSize + "px");
  }

  root.setAttribute("data-track", trackFromPath(location.pathname));
  applyLang(lang);
  applyAll();

  function persist() {
    write(KEY, JSON.stringify(state));
    if (state.themeMode !== "system") write("fayad-theme", state.themeMode);
  }
  function emit(changed) {
    window.dispatchEvent(new CustomEvent("fayad:prefschange", { detail: { prefs: snapshot(), changed: changed || [] } }));
  }
  function snapshot() {
    var o = {};
    for (var k in DEFAULTS) o[k] = state[k];
    o.updatedAt = state.updatedAt;
    return o;
  }
  // set(patch, opts): validates, persists, applies. opts.remote = true keeps the remote timestamp (no re-upload).
  var morphTimer = 0;
  function morph() { // soft cross-fade of colours when a setting changes (skipped for reduced motion)
    if (reducedMotion()) return;
    root.classList.add("fy-morph"); clearTimeout(morphTimer); morphTimer = setTimeout(function () { root.classList.remove("fy-morph"); }, 480);
  }
  function set(patch, opts) {
    opts = opts || {};
    if (!opts.remote) morph();
    var next = clean(Object.assign({}, state, patch));
    var changed = [];
    for (var k in DEFAULTS) if (next[k] !== state[k]) changed.push(k);
    next.updatedAt = opts.remote && patch && patch.updatedAt ? Number(patch.updatedAt) : changed.length || opts.touch ? Date.now() : state.updatedAt;
    var prevTheme = root.getAttribute("data-theme");
    view = null;
    state = next;
    persist();
    applyAll();
    var t = root.getAttribute("data-theme");
    if (t !== prevTheme) window.dispatchEvent(new CustomEvent("fayad:themechange", { detail: { theme: t } }));
    if (changed.length) emit(changed);
    return changed;
  }

  var P = (window.FAYAD = window.FAYAD || {}).prefs = {
    get theme() {
      return root.getAttribute("data-theme");
    },
    get lang() {
      return root.getAttribute("data-lang");
    },
    get all() {
      return snapshot();
    },
    defaults: Object.assign({}, DEFAULTS),
    enums: ENUMS,
    ranges: RANGES,
    get reducedMotion() {
      return reducedMotion();
    },
    set: set,
    // Show a draft without saving it (live preview). preview(null) / discard() returns to the saved state.
    preview: function (patch) {
      morph();
      var t0 = root.getAttribute("data-theme");
      view = patch ? clean(Object.assign({}, state, patch)) : null;
      applyAll();
      if (root.getAttribute("data-theme") !== t0)
        window.dispatchEvent(new CustomEvent("fayad:themechange", { detail: { theme: root.getAttribute("data-theme") } }));
      return view ? Object.assign({}, view) : null;
    },
    reset: function () {
      return set(Object.assign({}, DEFAULTS), { touch: true });
    },
    // Replace local state with a remote copy (cloud sync); never re-uploads.
    applyRemote: function (data, updatedAt) {
      return set(Object.assign({}, data, { updatedAt: updatedAt }), { remote: true });
    },
    setTheme: function (next) {
      if (next !== "light" && next !== "dark" && next !== "system") return;
      set({ themeMode: next });
    },
    setLang: function (next, remoteTs) {
      if (next !== "ar" && next !== "en") return;
      if (next === root.getAttribute("data-lang") && !remoteTs) return;
      state.updatedAt = remoteTs ? Number(remoteTs) : Date.now();
      persist();
      write("fayad-language", next);
      applyLang(next);
      window.dispatchEvent(new CustomEvent("fayad:langchange", { detail: { lang: next } }));
      emit(["lang"]);
    },
  };

  window.addEventListener("storage", function (event) {
    if (event.key === KEY && event.newValue) {
      try {
        var next = clean(JSON.parse(event.newValue));
        var t0 = root.getAttribute("data-theme");
        state = next;
        applyAll();
        if (root.getAttribute("data-theme") !== t0)
          window.dispatchEvent(new CustomEvent("fayad:themechange", { detail: { theme: root.getAttribute("data-theme") } }));
        emit(["sync"]);
      } catch (e) {}
    }
    if (event.key === "fayad-language" && (event.newValue === "ar" || event.newValue === "en")) {
      applyLang(event.newValue);
      window.dispatchEvent(new CustomEvent("fayad:langchange", { detail: { lang: event.newValue } }));
    }
  });
  function onSys() {
    if (state.themeMode === "system" || state.motion === "system") {
      var t0 = root.getAttribute("data-theme");
      applyAll();
      if (root.getAttribute("data-theme") !== t0)
        window.dispatchEvent(new CustomEvent("fayad:themechange", { detail: { theme: root.getAttribute("data-theme") } }));
    }
  }
  [mqDark, mqMotion].forEach(function (m) {
    if (m && m.addEventListener) m.addEventListener("change", onSys);
  });
})();

/* ===== Readiness registry (real loading, not a timer) =====
   Parts of the site that matter for a correct first screen register themselves with need(name[, maxMs]) as soon as their script
   runs and call done(name) when they really finished (language applied, nav mounted, session checked, page rendered, signed-in
   stats fetched). The boot loader's percentage is computed from these, and it only opens when all are done. A part that never
   answers is released after maxMs (default 4s) so a slow service can never trap the visitor. */
(function () {
  if (window.FY_READY) return;
  var need = {}, done = {}, subs = [];
  function emit() { for (var i = 0; i < subs.length; i++) try { subs[i](); } catch (e) { /* subscriber failed */ } }
  window.FY_READY = {
    need: function (n, ms) { if (done[n] || need[n]) return; need[n] = true; setTimeout(function () { window.FY_READY.done(n); }, ms || 4000); emit(); },
    done: function (n) { if (done[n]) return; done[n] = true; emit(); },
    stats: function () { var t = 0, c = 0; for (var k in need) { t++; if (done[k]) c++; } return { total: t, done: c }; },
    onChange: function (f) { subs.push(f); }
  };
})();

/* ===== FAYBIT boot loader (entrance) =====
   First page of a visit only (sessionStorage). A short brand entrance, not a status screen: the mark assembles from pixels ("bits"),
   resolves into the vector logo, the wordmark wipes in with a gradient sheen, then the screen cross-fades into the app.
   It is tied to REAL readiness (DOM parsed -> fonts -> window load -> two painted frames -> every FY_READY part) so the entrance
   covers the time the page genuinely needs; it never lasts less than ~1.5s, and can never block forever (hard cap 5.5s, any error removes it).
   Skipped for automation (navigator.webdriver) unless ?loader=1, and for bfcache restores. */
(function () {
  try {
    var d = document, root = d.documentElement, ss = window.sessionStorage;
    var force = /[?&]loader=1\b/.test(location.search);
    if (!force && (navigator.webdriver || ss.getItem("fayad-boot") === "1")) return;
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (!force && nav && nav.type === "back_forward") return;
    ss.setItem("fayad-boot", "1");
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var E = "cubic-bezier(.2,.8,.2,1)";
    var css =
      '#fy-boot{--bg:#101a1e;--fg:#ecf4f4;--mut:#879a9e;--ac:#2dd4bf;--ac2:#e5a45b;--tr:rgba(255,255,255,.12);--fyr:0%;position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;overflow:hidden;color:var(--fg);font-family:system-ui,sans-serif;background:var(--bg)}' +
      'html[data-theme=light] #fy-boot{--bg:#edf2f2;--fg:#162126;--mut:#5b6b6e;--ac:#0f766e;--ac2:#85560f;--tr:rgba(48,38,22,.14)}' +
      '@media (prefers-color-scheme:light){html:not([data-theme]) #fy-boot{--bg:#edf2f2;--fg:#162126;--mut:#5b6b6e;--ac:#0f766e;--ac2:#85560f;--tr:rgba(48,38,22,.14)}}' +
      '#fy-boot{transition:opacity .75s cubic-bezier(.4,0,.2,1)}#fy-boot.is-open{opacity:0;pointer-events:none}' +
      '#fy-boot .b-bg{position:absolute;inset:0;background:radial-gradient(55% 45% at 50% 44%,color-mix(in srgb,var(--ac) 18%,transparent),transparent 72%);opacity:0;animation:fyb-fade 1s .1s ease forwards}' +
      '#fy-boot .b-grid{position:absolute;inset:0;background-image:linear-gradient(var(--tr) 1px,transparent 1px),linear-gradient(90deg,var(--tr) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(circle at 50% 46%,#000,transparent 62%);mask-image:radial-gradient(circle at 50% 46%,#000,transparent 62%);opacity:0;animation:fyb-fade 1.2s ease forwards}' +
      '#fy-boot .b-wrap{position:relative;display:grid;justify-items:center;gap:26px;direction:ltr;padding:0 24px;transition:transform .8s ' + E + ',opacity .5s ease}' +
      '#fy-boot.is-open .b-wrap{transform:scale(.94);opacity:0;transition:transform .7s cubic-bezier(.4,0,.2,1),opacity .45s ease}' +
      'html.fy-booted body{animation:fyb-app .8s cubic-bezier(.2,.8,.2,1) both}' +
      '@keyframes fyb-app{from{opacity:.0;transform:scale(1.012)}to{opacity:1;transform:none}}' +
      '#fy-boot .b-logo{position:relative;width:112px;height:112px}' +
      '#fy-boot .b-px,#fy-boot .b-vec{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}' +
      '#fy-boot .b-px rect{shape-rendering:crispEdges;opacity:0;transform-box:fill-box;transform-origin:center;animation:fyb-bit .5s var(--d) cubic-bezier(.2,.9,.3,1.2) forwards}' +
      '#fy-boot .b-px{animation:fyb-pxout .35s .95s ease forwards}' +
      '#fy-boot .b-vec{opacity:0;transform:scale(.94);animation:fyb-vec .6s .85s ' + E + ' forwards;filter:drop-shadow(0 10px 26px color-mix(in srgb,var(--ac) 35%,transparent))}' +
      '#fy-boot .b-word{position:relative;font:800 clamp(1.9rem,8vw,2.7rem)/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.26em;text-indent:.26em;white-space:nowrap;color:transparent;background:linear-gradient(100deg,var(--fg) 0%,var(--fg) 30%,var(--ac) 48%,var(--ac2) 56%,var(--fg) 72%,var(--fg) 100%);background-size:260% 100%;background-position:100% 0;-webkit-background-clip:text;background-clip:text;clip-path:inset(-10% 100% -10% 0);animation:fyb-wipe .8s 1s ' + E + ' forwards,fyb-sheen 1.5s 1s ease-in-out forwards}' +
      '#fy-boot .b-sub{margin:-8px 0 0;font:600 .66rem/1 system-ui,sans-serif;letter-spacing:.34em;text-indent:.34em;color:var(--mut);opacity:0;animation:fyb-fade .7s 1.45s ease forwards}' +
      '#fy-boot .b-line{width:min(150px,40vw);height:2px;border-radius:2px;background:var(--tr);overflow:hidden;opacity:0;animation:fyb-fade .5s 1.2s ease forwards}' +
      '#fy-boot .b-fill{display:block;height:100%;transform-origin:left center;transform:scaleX(0);background:linear-gradient(90deg,var(--ac),var(--ac2));border-radius:2px}' +
      '@keyframes fyb-bit{from{opacity:0;transform:translate(var(--x),var(--y)) scale(.2)}60%{opacity:1}to{opacity:1;transform:none}}' +
      '@keyframes fyb-pxout{to{opacity:0;transform:scale(1.04)}}' +
      '@keyframes fyb-vec{to{opacity:1;transform:none}}' +
      '@keyframes fyb-wipe{to{clip-path:inset(-10% 0 -10% 0)}}' +
      '@keyframes fyb-sheen{to{background-position:0% 0}}' +
      '@keyframes fyb-fade{to{opacity:1}}' +
      '@media (max-width:420px){#fy-boot .b-logo{width:96px;height:96px}#fy-boot .b-word{letter-spacing:.2em;text-indent:.2em}}' +
      '@media (prefers-reduced-motion:reduce){#fy-boot,#fy-boot *{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.2s!important}}';
    var st = d.createElement("style"); st.id = "fy-boot-css"; st.textContent = css; (d.head || root).appendChild(st);
    root.classList.add("fy-booting");
    /* the logo mark, rasterised to a 25x25 grid of "bits" (each cell takes its real colour) */
    var P = [["M18 22Q18 8 33 8H78L68 24Q66 27 62 27H37Q33 27 30 30L18 43Z", "#0F766E"], ["M18 62 30 46Q33 42 38 42H64Q74 42 74 52Q74 62 64 62H46V80Q46 84 43 86L24 98Q18 101 18 94Z", "#0D9488"], ["M83 41 96 51 83 61Z", "#14B8A6"]];
    var R = [[3, 41, 8, 8, "#14B8A6"], [0, 55, 6, 6, "#0F766E"], [7, 69, 7, 7, "#0D9488"]];
    var px = "";
    try {
      var N = 25, cv = d.createElement("canvas"); cv.width = cv.height = N; var cx = cv.getContext("2d", { willReadFrequently: true }); cx.scale(N / 100, N / 100);
      P.forEach(function (p) { var pa = new Path2D(p[0]); cx.fillStyle = p[1]; cx.fill(pa); cx.strokeStyle = p[1]; cx.lineWidth = 3; cx.stroke(pa); });
      R.forEach(function (r) { cx.fillStyle = r[4]; cx.fillRect(r[0], r[1], r[2], r[3]); });
      var img = cx.getImageData(0, 0, N, N).data, seed = 7;
      var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
        var o = (y * N + x) * 4; if (img[o + 3] < 120) continue;
        var ang = rnd() * 6.283, dist = 40 + rnd() * 60, delay = (x * 0.012 + y * 0.016 + rnd() * 0.22).toFixed(2);
        px += '<rect x="' + x + '" y="' + y + '" width="1.04" height="1.04" fill="rgb(' + img[o] + "," + img[o + 1] + "," + img[o + 2] + ')" style="--x:' + (Math.cos(ang) * dist).toFixed(0) + "px;--y:" + (Math.sin(ang) * dist).toFixed(0) + "px;--d:" + delay + 's"/>';
      }
    } catch (e) { px = ""; }
    var vec = '<svg class="b-vec" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="bma" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0F766E"/><stop offset="1" stop-color="#0D9488"/></linearGradient><linearGradient id="bmb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D9488"/><stop offset="1" stop-color="#0B5F59"/></linearGradient></defs><path fill="url(#bma)" d="' + P[0][0] + '"/><path fill="url(#bmb)" d="' + P[1][0] + '"/><path fill="#14B8A6" stroke="#14B8A6" stroke-width="3" stroke-linejoin="round" d="' + P[2][0] + '"/>' + R.map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + r[4] + '"/>'; }).join("") + "</svg>";
    var el = d.createElement("div"); el.id = "fy-boot"; el.setAttribute("role", "progressbar"); el.setAttribute("aria-label", "FAYBIT"); el.setAttribute("aria-valuemin", "0"); el.setAttribute("aria-valuemax", "100"); el.setAttribute("aria-valuenow", "0");
    el.innerHTML = '<div class="b-bg"></div><div class="b-grid"></div><div class="b-wrap"><div class="b-logo">' + (px ? '<svg class="b-px" viewBox="0 0 25 25" aria-hidden="true">' + px + "</svg>" : "") + vec + '</div><div class="b-word" aria-hidden="true">FAYBIT</div><p class="b-sub" aria-hidden="true">LEARN · BUILD · BECOME</p><div class="b-line" aria-hidden="true"><i class="b-fill"></i></div></div>';
    root.appendChild(el);
    var fill = el.querySelector(".b-fill");
    var t0 = Date.now(), target = 8, shown = 0, finished = false, MIN = calm ? 250 : 2200;
    var stages = { dom: false, fonts: false, load: false, paint: false };
    /* ---- readiness ---- */
    function app() { return window.FY_READY ? window.FY_READY.stats() : { total: 0, done: 0 }; }
    function bump() { var a = app(), part = a.total ? a.done / a.total : 1; target = 6 + (stages.dom ? 20 : 0) + (stages.fonts ? 14 : 0) + (stages.load ? 24 : 0) + Math.round(part * 28) + (stages.paint ? 8 : 0); }
    function ready() { var a = app(); return stages.dom && stages.fonts && stages.load && stages.paint && a.done >= a.total; }
    if (window.FY_READY) window.FY_READY.onChange(bump);
    function tick() {
      var t = Date.now() - t0, goal = ready() ? 100 : Math.min(target, 96);
      shown += (goal - shown) * (calm ? 1 : 0.07); if (Math.abs(goal - shown) < 0.25) shown = goal;
      fill.style.transform = "scaleX(" + (shown / 100).toFixed(3) + ")"; el.setAttribute("aria-valuenow", String(Math.round(shown)));
      if (!finished && ready() && shown >= 99.5 && t > MIN) return finish();
      if (!finished) requestAnimationFrame(tick);
    }
    function finish() {
      if (finished) return; finished = true; el.classList.add("is-done");
      setTimeout(function () { root.classList.remove("fy-booting"); root.classList.add("fy-booted"); el.classList.add("is-open"); }, calm ? 0 : 260);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); if (st.parentNode) st.parentNode.removeChild(st); }, calm ? 500 : 1300);
    }
    function mark(kx) { stages[kx] = true; bump(); }
    if (d.readyState !== "loading") mark("dom"); else d.addEventListener("DOMContentLoaded", function () { mark("dom"); });
    (d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(function () { mark("fonts"); }, function () { mark("fonts"); });
    function onLoad() { bump(); mark("load"); requestAnimationFrame(function () { requestAnimationFrame(function () { mark("paint"); }); }); }
    if (d.readyState === "complete") onLoad(); else window.addEventListener("load", onLoad);
    setTimeout(function () { stages.dom = stages.fonts = stages.load = stages.paint = true; bump(); }, 5500);
    window.addEventListener("pageshow", function (e) { if (e.persisted) finish(); });
    requestAnimationFrame(tick);
  } catch (e) { var n = document.getElementById("fy-boot"); if (n && n.parentNode) n.parentNode.removeChild(n); document.documentElement.classList.remove("fy-booting"); }
})();

/* ===== Course pages: never show a half-built page =====
   A lesson page paints its chrome (nav, sidebar) first and fills the lesson from JS a moment later. On a slow connection that
   looked like "a different page, then a refresh". Now the page stays hidden (for at most 2.5s) until the lesson body really
   exists, then fades in once. The first page of a visit is covered by the boot loader, which waits for the same signal. */
(function () {
  try {
    var d = document, root = d.documentElement, p = location.pathname;
    if (!/^\/(?:(?:html|css|javascript|react|vue|angular|bootstrap|tailwind|typescript)-learning|advanced-javascript|fundamentals)\//.test(p) || !window.FY_READY) return;
    window.FY_READY.need("lesson", 2500);
    if (!root.classList.contains("fy-booting")) veil(d, root);
    var finished = false;
    function release() {
      if (finished) return; finished = true; mo.disconnect();
      if (root.classList.contains("fy-veil")) { root.classList.remove("fy-veil"); root.classList.add("fy-veil-in"); setTimeout(function () { root.classList.remove("fy-veil-in"); }, 360); }
      window.FY_READY.done("lesson");
    }
    function check() { var b = d.getElementById("lessonBody"), t = d.getElementById("lessonTitle"); if (b && b.children.length && t && t.textContent.trim()) release(); }
    var mo = new MutationObserver(check); mo.observe(root, { childList: true, subtree: true, characterData: true });
    setTimeout(release, 2500); check();
  } catch (e) { document.documentElement.classList.remove("fy-veil"); }
})();

/* ===== Page veil =====
   While a page is being built only its content is held back: the background and the top bar paint at once, a light skeleton
   stands in for the content (after a short delay, so fast loads never flash it) and the content then fades in once. */
function veil(d, root) {
  if (!d.getElementById("fy-veil-css")) {
    var bar = "linear-gradient(var(--sk),var(--sk))";
    var st = d.createElement("style"); st.id = "fy-veil-css";
    st.textContent = "html.fy-veil main,html.fy-veil footer{opacity:0}"
      + "html.fy-veil body::after{content:'';position:fixed;z-index:1;pointer-events:none;top:96px;left:50%;width:min(880px,calc(100% - 32px));height:380px;--sk:rgba(128,150,155,.16);opacity:0;"
      + "translate:-50% 0;background:" + bar + " 100% 0/34% 18px," + bar + " 100% 44px/62% 34px," + bar + " 100% 104px/100% 12px," + bar + " 100% 128px/88% 12px," + bar + " 0 176px/100% 200px;background-repeat:no-repeat;"
      + "animation:fy-sk-in .3s .2s ease forwards,fy-sk 1.1s .5s ease-in-out infinite alternate}"
      + "html[dir=ltr].fy-veil body::after{scale:-1 1}"
      + "@keyframes fy-sk-in{to{opacity:1}}@keyframes fy-sk{to{opacity:.5}}"
      + "html.fy-veil-in main,html.fy-veil-in footer{animation:fy-veil-in .32s ease-out}@keyframes fy-veil-in{from{opacity:0}to{opacity:1}}"
      + "@media (prefers-reduced-motion:reduce){html.fy-veil body::after{animation:fy-sk-in 0s .2s forwards}html.fy-veil-in main,html.fy-veil-in footer{animation:none}}";
    (d.head || root).appendChild(st);
  }
  root.classList.add("fy-veil");
}

/* ===== Game pages: same rule, generic signal =====
   Arenas, the hub and the adventures are built by JS modules. Hide the page until every script has loaded (window "load")
   and the DOM has been quiet for a moment, so the visitor sees the finished game once instead of its static fallback first. Max 2.5s. */
(function () {
  try {
    var d = document, root = d.documentElement;
    if (!/^\/play\//.test(location.pathname) || !window.FY_READY) return;
    window.FY_READY.need("game", 2600);
    if (!root.classList.contains("fy-booting")) veil(d, root);
    var done = false, quiet = null;
    function release() {
      if (done) return; done = true; try { mo.disconnect(); } catch (e) {}
      if (root.classList.contains("fy-veil")) { root.classList.remove("fy-veil"); root.classList.add("fy-veil-in"); setTimeout(function () { root.classList.remove("fy-veil-in"); }, 360); }
      window.FY_READY.done("game");
    }
    var loaded = d.readyState === "complete";
    function arm() { if (!loaded) return; clearTimeout(quiet); quiet = setTimeout(function () { requestAnimationFrame(function () { requestAnimationFrame(release); }); }, 90); }
    var mo = new MutationObserver(arm); mo.observe(root, { childList: true, subtree: true });
    window.addEventListener("load", function () { loaded = true; arm(); });
    if (loaded) arm();
    setTimeout(release, 2500);
  } catch (e) { document.documentElement.classList.remove("fy-veil"); }
})();

/* course strip pages: reserve the strip height before first paint (no layout shift) */
(function () { try { if (/^\/(index\.html)?$|^\/(paths|reference|about)\//.test(location.pathname)) document.documentElement.classList.add("fy-hasstrip"); } catch (e) {} })();
