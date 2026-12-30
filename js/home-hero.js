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

/* Live editor card: the tabs really switch files, "Run" replays the preview, and in main.js mode the preview button counts clicks. */
(function () {
  var win = document.getElementById("hmWin"); if (!win) return;
  var tabs = [].slice.call(win.querySelectorAll(".hm-tab")), run = document.getElementById("hmRun"), code = win.querySelector(".hm-win-code code"), btn = document.getElementById("hmBtn");
  if (!tabs.length || !code || !btn) return;
  var esc = function (t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var FILES = {
    html: ['<b>&lt;h1</b> <em>class</em>=<u>"title"</u><b>&gt;</b>', "  Hello, @", '<b>&lt;/h1&gt;</b>', '<b>&lt;button</b> <em>id</em>=<u>"btn"</u><b>&gt;</b>', "  Click me", '<b>&lt;/button&gt;</b>'],
    css: ['<b>.title</b> {', "  <em>color</em>: <u>teal</u>;", "  <em>font-size</em>: <u>1.6rem</u>;", "}", '<b>#btn</b> {', "  <em>border-radius</em>: <u>99px</u>;", "  <em>background</em>: <u>teal</u>;", "}"],
    js: ['<em>let</em> n = <u>0</u>;', '<b>btn</b>.onclick = () =&gt; {', "  n++;", '  <b>btn</b>.textContent = n;', "};"]
  };
  var hello = function () { var h = win.querySelector(".hm-win-out [data-hello]"); return esc((h && h.textContent) || "FAYBIT"); };
  var count = 0, current = "html", reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(name) {
    current = name; count = 0; btn.textContent = "Click me";
    code.innerHTML = FILES[name].map(function (l) { return '<span class="l">' + l.replace("@", '<span data-hello>' + hello() + "</span>") + "</span>"; }).join("");
    tabs.forEach(function (t) { var on = t.getAttribute("data-tab") === name; t.classList.toggle("on", on); t.setAttribute("aria-selected", String(on)); });
    win.setAttribute("data-state", name);
    btn.tabIndex = name === "js" ? 0 : -1; btn.setAttribute("aria-hidden", name === "js" ? "false" : "true");
  }
  function flash() { if (reduce) return; win.classList.remove("is-ran"); void win.offsetWidth; win.classList.add("is-ran"); }
  tabs.forEach(function (t) { t.addEventListener("click", function () { show(t.getAttribute("data-tab")); flash(); }); });
  if (run) run.addEventListener("click", function () { if (current === "js") { count++; btn.textContent = String(count); } flash(); });
  btn.addEventListener("click", function () { if (current !== "js") return; count++; btn.textContent = String(count); });
  tabs.forEach(function (t, i) { t.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; var n = tabs[(i + (document.documentElement.dir === "rtl" ? -d : d) + tabs.length) % tabs.length]; n.focus(); n.click(); }); });
})();

