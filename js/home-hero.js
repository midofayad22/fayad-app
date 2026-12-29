/* FAYBIT home hero: decides between the discovery view (new visitors) and the continue view (signed in, or anyone
   with saved progress). The continue view is drawn by home.js; this file only sets the `hero-back` class that
   switches the hero layout, and keeps it in sync with sign-in / sign-out / progress changes. */
(function () {
  "use strict";
  var root = document.documentElement;
  function hasProgress() {
    try {
      var c = window.FAYAD && FAYAD.catalog; if (!c) return false;
      var p = c.progress();
      return Object.keys(p).some(function (id) { return p[id] && p[id].done > 0; });
    } catch (e) { return false; }
  }
  function returning() { var u = window.FAYAD && FAYAD.user && FAYAD.user(); return !!u || hasProgress(); }
  function setView() { root.classList.toggle("hero-back", returning()); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setView); else setView();
  window.addEventListener("fayad-auth-changed", setView);
  window.addEventListener("storage", setView);
  window.addEventListener("load", function () { setTimeout(setView, 120); }); // progress is filled in after the catalog is ready
})();

/* Live editor card: three editable files, the result runs in a sandboxed frame (demo-frame.html) as you type or on Run. */
(function () {
  var win = document.getElementById("hmWin"); if (!win) return;
  var tabs = [].slice.call(win.querySelectorAll(".hm-tab")), run = document.getElementById("hmRun"), reset = document.getElementById("hmReset");
  var input = document.getElementById("hmCode"), out = win.querySelector(".hm-ed-hl code"), frame = document.getElementById("hmFrame");
  if (!tabs.length || !input || !out || !frame) return;
  var START = {
    html: '<h1 class="title">\n  Hello, FAYBIT\n</h1>\n<button id="btn">\n  Click me\n</button>',
    css: '.title {\n  color: teal;\n}\n#btn {\n  padding: 8px 22px;\n  border: 0;\n  border-radius: 99px;\n  background: teal;\n  color: white;\n}',
    js: 'const btn = document.querySelector("#btn");\nlet n = 0;\n\nbtn.onclick = () => {\n  n++;\n  btn.textContent = n;\n};'
  };
  var files = { html: START.html, css: START.css, js: START.js }, current = "html", timer = 0;
  var esc = function (t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var RULES = {
    html: [/(&lt;\/?[\w-]+|\/?&gt;)|([\w-]+)(?==")|("[^"\n]*")/g, ["b", "em", "u"]],
    css: [/([.#]?[\w-]+(?=\s*\{))|([\w-]+(?=\s*:))|(:[^;{}\n]+)/g, ["b", "em", "u"]],
    js: [/\b(const|let|var|function|return|if|else|for|while|new)\b|(\b\d+\b)|("[^"\n]*"|'[^'\n]*')/g, ["em", "u", "u"]]
  };
  function paint() {
    var rule = RULES[current];
    out.innerHTML = esc(input.value).replace(rule[0], function (m, a, b, c) { var t = a !== undefined ? rule[1][0] : b !== undefined ? rule[1][1] : rule[1][2]; return "<" + t + ">" + m + "</" + t + ">"; }) + "\n";
    sync();
  }
  function sync() { out.parentNode.scrollTop = input.scrollTop; out.parentNode.scrollLeft = input.scrollLeft; }
  // a fresh document for every run, so old listeners and styles never pile up
  function preview() { clearTimeout(timer); frame.src = "/demo-frame.html?r=" + Date.now(); }
  window.addEventListener("message", function (e) {
    if (e.source === frame.contentWindow && e.data && e.data.type === "fy-demo-ready") frame.contentWindow.postMessage({ type: "fy-demo", html: files.html, css: files.css, js: files.js }, "*");
  });
  function show(name) {
    current = name; input.value = files[name]; input.scrollTop = input.scrollLeft = 0; paint();
    tabs.forEach(function (t) { var on = t.getAttribute("data-tab") === name; t.classList.toggle("on", on); t.setAttribute("aria-selected", String(on)); });
    win.setAttribute("data-state", name);
  }
  input.addEventListener("input", function () { files[current] = input.value; paint(); clearTimeout(timer); timer = setTimeout(preview, 600); });
  input.addEventListener("scroll", sync, { passive: true });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); preview(); }
  });
  tabs.forEach(function (t) { t.addEventListener("click", function () { show(t.getAttribute("data-tab")); }); });
  if (run) run.addEventListener("click", preview);
  if (reset) reset.addEventListener("click", function () { files = { html: START.html, css: START.css, js: START.js }; show(current); preview(); });
  tabs.forEach(function (t, i) { t.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; var n = tabs[(i + (document.documentElement.dir === "rtl" ? -d : d) + tabs.length) % tabs.length]; n.focus(); n.click(); }); });
  show("html"); preview();
})();
