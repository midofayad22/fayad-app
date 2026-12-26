/* FAYBIT home: staggered reveal, arena check ticking.
   Plain JS, no libraries. Content is visible without JS; animation is armed only when JS runs
   and the user has not asked for reduced motion. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canIO = "IntersectionObserver" in window;

  /* staggered reveal for track tiles */
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".rc"));
  if (tiles.length && canIO && !reduce) {
    root.classList.add("rc-anim");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    tiles.forEach(function (t) { io.observe(t); });
    /* safety: never leave content hidden */
    setTimeout(function () { tiles.forEach(function (t) { t.classList.add("is-in"); }); }, 4000);
  }

  /* arena demo: checks tick once when it enters the viewport */
  var demo = document.getElementById("plDemo");
  if (demo) {
    if (canIO && !reduce) {
      root.classList.add("pl-anim");
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { demo.classList.add("is-in"); io2.disconnect(); } });
      }, { threshold: 0.4 });
      io2.observe(demo);
      setTimeout(function () { demo.classList.add("is-in"); }, 4000);
    } else demo.classList.add("is-in");
  }
})();

/* Roadmap stage navigator: highlights the stage in view and glides to a stage on click (hash links keep working without JS). */
(function () {
  var links = [].slice.call(document.querySelectorAll(".rd-nav a[data-stage]"));
  if (!links.length || !links[0].getClientRects().length) return; /* navigator hidden (single flowing grid): no per-frame scroll work */
  var stages = links.map(function (a) { return document.getElementById("rdS" + a.getAttribute("data-stage")); });
  var on = function (i) { links.forEach(function (a, k) { a.classList.toggle("is-on", k === i); if (k === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); };
  /* active stage = the last one whose top has passed ~40% of the viewport (the old observer kept the tall previous stage active) */
  var tick = 0;
  var update = function () {
    tick = 0; var line = window.innerHeight * 0.4, cur = 0;
    for (var i = 0; i < stages.length; i++) if (stages[i] && stages[i].getBoundingClientRect().top <= line) cur = i;
    var last = stages[stages.length - 1];
    if (last && last.getBoundingClientRect().bottom < window.innerHeight * 0.6) cur = stages.length - 1;
    on(cur);
    stages.forEach(function (st, k) { var sec = st && st.closest(".rd-stage"); if (sec) sec.classList.toggle("is-cur", k === cur); });
  };
  var req = function () { if (!tick) tick = requestAnimationFrame(update); };
  window.addEventListener("scroll", req, { passive: true }); window.addEventListener("resize", req); update();
})();

/* Stage navigator captions: "3 courses" per stage, counted from the real cards (so it never drifts from the catalogue). */
(function () {
  var items = [].slice.call(document.querySelectorAll(".rd-nav a[data-stage]"));
  if (!items.length) return;
  function label(n) {
    if (document.documentElement.lang === "en" || document.documentElement.getAttribute("data-lang") === "en") return n + (n === 1 ? " course" : " courses");
    return n === 1 ? "مسار واحد" : n === 2 ? "مساران" : n + (n <= 10 ? " مسارات" : " مسارًا");
  }
  function paint() {
    items.forEach(function (a) {
      var st = document.getElementById("rdS" + a.getAttribute("data-stage")), sec = st && st.closest(".rd-stage"), n = sec ? sec.querySelectorAll(".rc").length : 0, sm = a.querySelector(".rd-n");
      if (sm) sm.textContent = n ? label(n) : "";
    });
  }
  paint(); document.addEventListener("fayad:langchange", function () { setTimeout(paint, 0); });
})();
