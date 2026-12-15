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
  };
  var ENUMS = {
    themeMode: ["light", "dark", "system"],
    accent: ["teal", "blue", "violet", "rose", "amber", "slate"],
    contrast: ["normal", "high"],
    motion: ["system", "reduce", "full"],
    reading: ["comfortable", "compact"],
    sections: ["expanded", "collapsed"],
    explainLang: ["auto", "ar", "en"],
    editorTheme: ["dark", "light"],
  };
  var RANGES = { fontScale: [90, 130], editorSize: [11, 22] };

  function clean(src) {
    var out = {}, k;
    src = src && typeof src === "object" ? src : {};
    for (k in DEFAULTS) {
      var v = src[k];
      if (ENUMS[k]) out[k] = ENUMS[k].indexOf(v) !== -1 ? v : DEFAULTS[k];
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
  function applyAll() {
    var theme = resolvedTheme();
    if (root.getAttribute("data-theme") !== theme) applyTheme(theme);
    root.setAttribute("data-accent", V().accent);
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
  function set(patch, opts) {
    opts = opts || {};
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

/* ===== FAYBIT boot loader =====
   First page of a visit only (sessionStorage). Cinematic but honest: the ring + percentage follow REAL readiness
   (DOM parsed -> fonts -> window load -> two painted frames); it can never block forever (hard cap 5s, any error removes it).
   Skipped for automation (navigator.webdriver) unless ?loader=1, and for bfcache restores. Silent on purpose: browsers block autoplay audio before a user gesture. */
(function () {
  try {
    var d = document, root = d.documentElement, ss = window.sessionStorage;
    var force = /[?&]loader=1\b/.test(location.search);
    if (!force && (navigator.webdriver || ss.getItem("fayad-boot") === "1")) return;
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (!force && nav && nav.type === "back_forward") return;
    ss.setItem("fayad-boot", "1");
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ar = (root.getAttribute("lang") || "ar") === "ar";
    var E = "cubic-bezier(.2,.8,.2,1)";
    var css =
      '#fy-boot{--bg:#061a1e;--fg:#e9f4f2;--mut:#95adb3;--ac:#2dd4bf;--ac2:#e5a45b;--tr:rgba(140,210,205,.16);position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;overflow:hidden;color:var(--fg);font-family:system-ui,sans-serif;background:var(--bg);opacity:1;transition:opacity .7s cubic-bezier(.4,0,.2,1)}' +
      'html[data-theme=light] #fy-boot{--bg:#f6f1e8;--fg:#0e2a30;--mut:#5b6b6e;--ac:#0f766e;--ac2:#85560f;--tr:rgba(48,38,22,.14)}' +
      '@media (prefers-color-scheme:light){html:not([data-theme]) #fy-boot{--bg:#f6f1e8;--fg:#0e2a30;--mut:#5b6b6e;--ac:#0f766e;--ac2:#85560f;--tr:rgba(48,38,22,.14)}}' +
      '#fy-boot.is-out{opacity:0;pointer-events:none}' +
      '#fy-boot .b-bg{position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 42%,color-mix(in srgb,var(--ac) 16%,transparent),transparent 72%)}' +
      '#fy-boot .b-grid{position:absolute;inset:0;background-image:radial-gradient(var(--tr) 1.2px,transparent 1.4px);background-size:26px 26px;-webkit-mask-image:radial-gradient(circle at 50% 44%,#000 0,transparent 66%);mask-image:radial-gradient(circle at 50% 44%,#000 0,transparent 66%);animation:fyb-fade-in 1s ease both}' +
      '#fy-boot .b-wrap{position:relative;display:grid;justify-items:center;gap:20px;direction:ltr;padding:0 24px;transition:transform .6s ' + E + ',opacity .5s ease}' +
      '#fy-boot.is-out .b-wrap{transform:translateY(-10px) scale(1.03);opacity:0}' +
      '#fy-boot .b-tile{position:relative;width:104px;height:104px;border-radius:26px;display:grid;place-items:center;background:color-mix(in srgb,var(--fg) 6%,var(--bg));border:1px solid var(--tr);box-shadow:0 18px 44px -18px color-mix(in srgb,var(--ac) 55%,transparent);animation:fyb-rise .7s ' + E + ' both}' +
      '#fy-boot .b-tile::after{content:"";position:absolute;inset:-1px;border-radius:inherit;border:2px solid var(--ac);opacity:0}' +
      '#fy-boot.is-done .b-tile::after{animation:fyb-ping .8s ease-out}' +
      '#fy-boot .b-mark{width:60px;height:60px;display:block;overflow:visible}' +
      '#fy-boot .b-mark .m{opacity:0;animation:fyb-pop .5s cubic-bezier(.2,.9,.3,1.1) forwards}' +
      '#fy-boot .b-mark .p1{animation-delay:.2s}#fy-boot .b-mark .p2{animation-delay:.34s}#fy-boot .b-mark .p3{animation-delay:.5s}#fy-boot .b-mark .q{animation-delay:.62s}' +
      '#fy-boot .b-word{display:flex;gap:.16em;font:800 1.7rem/1 system-ui,sans-serif;letter-spacing:.2em;text-indent:.2em}' +
      '#fy-boot .b-word i{font-style:normal;opacity:0;transform:translateY(40%);animation:fyb-let .5s ' + E + ' forwards}' +
      '#fy-boot .b-sub{margin:-4px 0 0;font:600 .68rem/1 system-ui,sans-serif;letter-spacing:.3em;text-indent:.3em;color:var(--mut);opacity:0;animation:fyb-fade .6s 1s ease forwards}' +
      '#fy-boot .b-bar{position:relative;width:min(240px,64vw);height:4px;border-radius:4px;background:var(--tr);overflow:hidden;margin-top:6px}' +
      '#fy-boot .b-fill{position:absolute;inset:0;transform-origin:left center;transform:scaleX(0);border-radius:4px;background:linear-gradient(90deg,var(--ac),var(--ac2))}' +
      '#fy-boot .b-pct{font:600 .72rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:var(--mut);font-variant-numeric:tabular-nums;min-width:4ch;text-align:center}' +
      '@keyframes fyb-rise{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}' +
      '@keyframes fyb-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}' +
      '@keyframes fyb-let{to{opacity:1;transform:none}}@keyframes fyb-fade{to{opacity:1}}@keyframes fyb-fade-in{from{opacity:0}to{opacity:1}}' +
      '@keyframes fyb-ping{from{opacity:.7;transform:scale(1)}to{opacity:0;transform:scale(1.22)}}' +
      '@media (max-width:420px){#fy-boot .b-word{font-size:1.45rem}#fy-boot .b-tile{width:92px;height:92px;border-radius:23px}#fy-boot .b-mark{width:52px;height:52px}}' +
      '@media (prefers-reduced-motion:reduce){#fy-boot,#fy-boot *{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.2s!important}}';
    var st = d.createElement("style"); st.id = "fy-boot-css"; st.textContent = css; (d.head || root).appendChild(st);
    root.classList.add("fy-booting");
    var el = d.createElement("div"); el.id = "fy-boot"; el.setAttribute("role", "progressbar"); el.setAttribute("aria-label", "FAYBIT"); el.setAttribute("aria-valuemin", "0"); el.setAttribute("aria-valuemax", "100"); el.setAttribute("aria-valuenow", "0");
    var word = "FAYBIT".split("").map(function (c, i) { return '<i style="animation-delay:' + (0.75 + i * 0.07).toFixed(2) + 's">' + c + "</i>"; }).join("");
    var px = ""; for (var k = 0; k < 0; k++) px += '<i style="left:' + (6 + k * 6.7) + '%;top:' + (55 + (k * 37) % 40) + '%;--d:' + (5 + (k * 13) % 5) + 's;--w:' + ((k * 0.43) % 4).toFixed(2) + 's;width:' + (4 + k % 3 * 2) + 'px;height:' + (4 + k % 3 * 2) + 'px"></i>';
    el.innerHTML = '<div class="b-bg"></div><div class="b-grid"></div>' +
      '<div class="b-wrap"><div class="b-tile"><svg class="b-mark" viewBox="0 0 100 100" aria-hidden="true"><path class="m p1" fill="#0d9488" d="M18 22Q18 8 33 8H78L68 24Q66 27 62 27H37Q33 27 30 30L18 43Z"/><path class="m p2" fill="#14b8a6" d="M18 62 30 46Q33 42 38 42H64Q74 42 74 52Q74 62 64 62H46V80Q46 84 43 86L24 98Q18 101 18 94Z"/><path class="m p3" fill="#2dd4bf" stroke="#2dd4bf" stroke-width="3" stroke-linejoin="round" d="M83 41 96 51 83 61Z"/><rect class="m q" x="2" y="46" width="8" height="8" fill="#e5a45b"/></svg></div>' +
      '<div class="b-word" aria-hidden="true">' + word + '</div><p class="b-sub" aria-hidden="true">LEARN · BUILD · BECOME</p><div class="b-bar" aria-hidden="true"><span class="b-fill"></span></div><span class="b-pct" aria-hidden="true">0%</span></div>';
    root.appendChild(el);
    var prog = el.querySelector(".b-fill"), pct = el.querySelector(".b-pct");
    var t0 = Date.now(), target = 8, shown = 0, finished = false;
    var stages = { dom: false, fonts: false, load: false, paint: false };
    /* ---- readiness ---- */
    function app() { return window.FY_READY ? window.FY_READY.stats() : { total: 0, done: 0 }; }
    function bump() { var a = app(), part = a.total ? a.done / a.total : 1; target = 6 + (stages.dom ? 20 : 0) + (stages.fonts ? 14 : 0) + (stages.load ? 24 : 0) + Math.round(part * 28) + (stages.paint ? 8 : 0); }
    function ready() { var a = app(); return stages.dom && stages.fonts && stages.load && stages.paint && a.done >= a.total; }
    if (window.FY_READY) window.FY_READY.onChange(bump);
    function tick() {
      var t = Date.now() - t0;
      var goal = ready() ? 100 : Math.min(target, 96);   // follows what has REALLY finished; never creeps on a timer
      shown += (goal - shown) * (calm ? 1 : 0.07);
      if (Math.abs(goal - shown) < 0.25) shown = goal;
      prog.style.transform = "scaleX(" + (shown / 100).toFixed(3) + ")";
      pct.textContent = Math.round(shown) + "%";
      el.setAttribute("aria-valuenow", String(Math.round(shown)));
      if (!finished && ready() && shown >= 99.5 && t > (calm ? 250 : 900)) return finish();
      if (!finished) requestAnimationFrame(tick);
    }
    function finish() {
      if (finished) return; finished = true;
      el.classList.add("is-done");
      setTimeout(function () { root.classList.remove("fy-booting"); root.classList.add("fy-booted"); el.classList.add("is-out"); }, calm ? 0 : 650);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); if (st.parentNode) st.parentNode.removeChild(st); }, calm ? 500 : 2000);
    }
    function mark(kx) { stages[kx] = true; bump(); }
    if (d.readyState !== "loading") mark("dom"); else d.addEventListener("DOMContentLoaded", function () { mark("dom"); });
    (d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(function () { mark("fonts"); }, function () { mark("fonts"); });
    function onLoad() { bump(); mark("load"); requestAnimationFrame(function () { requestAnimationFrame(function () { mark("paint"); }); }); }
    if (d.readyState === "complete") onLoad(); else window.addEventListener("load", onLoad);
    setTimeout(function () { stages.dom = stages.fonts = stages.load = stages.paint = true; bump(); }, 5500); // an external resource is stuck: open anyway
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
    if (!/^\/(?:(?:html|css|javascript|react|vue|angular|bootstrap|tailwind)-learning|advanced-javascript|fundamentals)\//.test(p) || !window.FY_READY) return;
    window.FY_READY.need("lesson", 2500);
    var booting = root.classList.contains("fy-booting");
    if (!booting) {
      var st = d.createElement("style"); st.textContent = "html.fy-veil body{opacity:0}html.fy-veil-in body{animation:fy-veil-in .2s ease-out}@keyframes fy-veil-in{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion:reduce){html.fy-veil-in body{animation:none}}";
      (d.head || root).appendChild(st); root.classList.add("fy-veil");
    }
    var finished = false;
    function release() {
      if (finished) return; finished = true; mo.disconnect();
      if (root.classList.contains("fy-veil")) { root.classList.remove("fy-veil"); root.classList.add("fy-veil-in"); setTimeout(function () { root.classList.remove("fy-veil-in"); }, 260); }
      window.FY_READY.done("lesson");
    }
    function check() { var b = d.getElementById("lessonBody"), t = d.getElementById("lessonTitle"); if (b && b.children.length && t && t.textContent.trim()) release(); }
    var mo = new MutationObserver(check); mo.observe(root, { childList: true, subtree: true, characterData: true });
    setTimeout(release, 2500); check();
  } catch (e) { document.documentElement.classList.remove("fy-veil"); }
})();

/* ===== Game pages: same rule, generic signal =====
   Arenas, the hub and the adventures are built by JS modules. Hide the page until every script has loaded (window "load")
   and the DOM has been quiet for a moment, so the visitor sees the finished game once instead of its static fallback first. Max 2.5s. */
(function () {
  try {
    var d = document, root = d.documentElement;
    if (!/^\/play\//.test(location.pathname) || !window.FY_READY) return;
    window.FY_READY.need("game", 2600);
    var booting = root.classList.contains("fy-booting");
    if (!booting) {
      if (!d.getElementById("fy-veil-css")) { var st = d.createElement("style"); st.id = "fy-veil-css"; st.textContent = "html.fy-veil body{opacity:0}html.fy-veil-in body{animation:fy-veil-in .2s ease-out}@keyframes fy-veil-in{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion:reduce){html.fy-veil-in body{animation:none}}"; (d.head || root).appendChild(st); }
      root.classList.add("fy-veil");
    }
    var done = false, quiet = null;
    function release() {
      if (done) return; done = true; try { mo.disconnect(); } catch (e) {}
      if (root.classList.contains("fy-veil")) { root.classList.remove("fy-veil"); root.classList.add("fy-veil-in"); setTimeout(function () { root.classList.remove("fy-veil-in"); }, 260); }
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
