/* Site-wide interactivity: scroll reveals, card lift, button ripple, back-to-top.
   Skipped entirely under prefers-reduced-motion. Never hides content unless it can reveal it again. */
(function () {
  "use strict";
  if (window.__fyFx) return; window.__fyFx = true;
  var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (rm && rm.matches) return;
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // elements that get a reveal / lift. Lesson-engine internals are excluded (they re-render constantly).
  var REVEAL = ".ab-section, .ab-hero, .ab-two > *, .ab-steps > *, .ac-hero, .ac-stats > *, .ac-card, .ac-ach, .ac-tracks > *, .auth-feature, .welcome-back";
  var LIFT = ".ac-card, .ac-tracks > *, .ab-two > *, .ac-stats > *";
  var BTN = ".ab-btn, .ac-btn, .ac-btn-primary, .hm-cta, .ab3-btn, .hm-next-go, .btn, .auth-submit, button[type=submit]";

  function reveal() {
    if (!("IntersectionObserver" in window)) return;
    var els = $$(REVEAL).filter(function (e) { return !e.closest("[hidden]") && e.getBoundingClientRect().top > innerHeight * 0.9; });
    if (!els.length) return;
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("fx-in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e, i) { e.style.setProperty("--fx-d", (i % 4) * 0.07 + "s"); e.classList.add("fx-pre"); io.observe(e); });
    // safety net: never leave anything hidden
    setTimeout(function () { els.forEach(function (e) { e.classList.add("fx-in"); }); }, 6000);
  }

  function lift() { $$(LIFT).forEach(function (e) { e.classList.add("fx-lift"); }); }

  function ripple() {
    document.addEventListener("pointerdown", function (e) {
      var b = e.target.closest && e.target.closest(BTN);
      if (!b || b.disabled) return;
      var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2;
      if (getComputedStyle(b).position === "static") b.classList.add("fx-ripple-host"); else b.style.overflow = b.style.overflow || "hidden";
      var s = document.createElement("span"); s.className = "fx-ripple"; s.setAttribute("aria-hidden", "true");
      s.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
      b.appendChild(s); setTimeout(function () { s.remove(); }, 650);
    }, { passive: true });
  }

  function toTop() {
    if (document.documentElement.scrollHeight < innerHeight * 2.2) return;
    var b = document.createElement("button"); b.type = "button"; b.className = "fx-top";
    b.setAttribute("data-i18n-attr", "aria-label:fx.top"); b.setAttribute("aria-label", document.documentElement.lang === "en" ? "Back to top" : "العودة للأعلى");
    var R = function (c, x, y, w, h) { return '<rect class="fx-' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; };
    b.innerHTML = '<svg viewBox="0 0 12 17" width="36" height="51" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><g class="fx-flame">' + R("y", 4, 13, 4, 2) + R("c", 5, 15, 2, 2) + '</g><g class="fx-byte">' +
      R("y", 5, 0, 2, 1) + R("o", 5, 1, 2, 1) + R("o", 1, 2, 10, 8) + R("t", 2, 3, 8, 6) + R("d", 2, 8, 8, 1) + R("v", 3, 4, 6, 3) + R("g", 4, 5, 1, 2) + R("g", 7, 5, 1, 2) +
      R("o", 3, 10, 6, 3) + R("t", 4, 11, 4, 1) + R("o", 0, 10, 2, 3) + R("o", 10, 10, 2, 3) + '</g></svg>';
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, busy = false;
    var fly = function () {
      if (busy) return; busy = true; var y0 = scrollY;
      if (reduce) { scrollTo(0, 0); busy = false; return; }
      b.classList.add("launch"); var t0 = performance.now(), D = Math.min(1100, 500 + y0 / 6);
      (function step(t) { var k = Math.min(1, (t - t0) / D), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, y0 * (1 - e)); if (k < 1) requestAnimationFrame(step); else { b.classList.remove("launch", "on"); b.classList.add("land"); setTimeout(function () { b.classList.remove("land"); busy = false; }, 700); } })(t0);
    };
    b.addEventListener("click", fly);
    document.body.appendChild(b);
    addEventListener("scroll", function () { b.classList.toggle("on", scrollY > innerHeight * 0.8); }, { passive: true });
    addEventListener("fayad:langchange", function () { b.setAttribute("aria-label", document.documentElement.lang === "en" ? "Back to top" : "العودة للأعلى"); });
    // the footer has its own "top" button: do not float over the footer content
    var ft = document.querySelector("footer.ft");
    if (ft && "IntersectionObserver" in window) new IntersectionObserver(function (e) { b.classList.toggle("hide", e[0].isIntersecting); }).observe(ft);
  }

  function start() { reveal(); lift(); ripple(); toTop(); }
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
