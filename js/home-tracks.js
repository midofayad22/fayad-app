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
  if (!links.length || !("IntersectionObserver" in window)) return;
  var stages = links.map(function (a) { return document.getElementById("rdS" + a.getAttribute("data-stage")); });
  var on = function (i) { links.forEach(function (a, k) { a.classList.toggle("is-on", k === i); if (k === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }); };
  var seen = {};
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
    for (var i = 0; i < stages.length; i++) if (stages[i] && seen[stages[i].id]) { on(i); return; }
  }, { rootMargin: "-20% 0px -55% 0px" });
  stages.forEach(function (h) { if (h) io.observe(h); });
})();
