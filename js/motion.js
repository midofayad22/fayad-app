/* FAYBIT motion layer (shared). Plain JS, no libraries.
   - reveal: elements with .rv fade/rise once as they enter the viewport
   - navbar: .is-scrolled state (no scroll-progress bar: it read as a template gimmick)
   - scroll spy: the active nav link follows the section in view, with a sliding indicator
   - bottom navigation (mobile): same spy
   Content is visible without JS; nothing here changes scroll behaviour. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* reveal: pages that did not mark anything still get the same light rise-in for content that starts below the fold */
  if (!reduce && !document.querySelector(".hm-hero")) {
    var cand = $$("main > section > *, main > section > * > *, main > .page-wrap > *");
    cand.forEach(function (n, i) {
      if (n.closest(".rv") || n.hidden || n.matches("script,style,link,template,[hidden],nav,header.navbar,.sr-only")) return;
      var r = n.getBoundingClientRect(); if (r.top < innerHeight * 1.05 || r.height < 24 || r.height > innerHeight * 1.2) return;
      var cs = getComputedStyle(n); if (cs.position === "fixed" || cs.position === "sticky") return;
      n.classList.add("rv"); n.style.setProperty("--i", String(Math.min(3, $$(":scope > .rv", n.parentNode).length)));
    });
  }
  var rv = $$(".rv");
  if (rv.length && "IntersectionObserver" in window && !reduce) {
    /* anything already on screen is shown as-is: arming the hidden state must never blink existing content */
    rv.forEach(function (n) { var r = n.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) n.classList.add("is-in"); });
    root.classList.add("rv-on");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var t = e.target; t.classList.add("is-in"); io.unobserve(t); /* hand control back to the component's own hover transitions once revealed */ setTimeout(function () { t.classList.remove("rv"); }, 900 + (parseFloat(getComputedStyle(t).getPropertyValue("--i")) || 0) * 80); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    rv.forEach(function (n) { io.observe(n); });
    setTimeout(function () { rv.forEach(function (n) { n.classList.add("is-in"); }); }, 5000); /* never leave content hidden */
  }

  /* navbar state */
  var nav = document.getElementById("navbar") || document.querySelector(".navbar");
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0;
      var s = y > 8;
      if (nav) nav.classList.toggle("is-scrolled", s);
      root.classList.toggle("is-scrolled", s);
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* bottom navigation: the Menu tab opens the same drawer as the header menu button */
  var bnMenu = document.getElementById("bnMenu");
  if (bnMenu) bnMenu.addEventListener("click", function () { var b = document.querySelector(".fy-btn-menu"); if (b) b.click(); });

  /* scroll spy */
  var links = $$('.bn a[href^="#"]'); /* the top navbar shows the current page only (no scroll-spy): stable, calmer, cheaper */
  if (!links.length) return;
  var map = {}; links.forEach(function (a) { var id = a.getAttribute("href").slice(1); (map[id] = map[id] || []).push(a); });
  var ids = Object.keys(map).filter(function (id) { return document.getElementById(id); });
  var navLinks = $$(".nav-links");
  var ind = null;
  if (navLinks[0]) { ind = document.createElement("span"); ind.className = "nav-ind"; ind.setAttribute("aria-hidden", "true"); navLinks[0].appendChild(ind); }
  function place() {
    if (!ind) return;
    var a = navLinks[0].querySelector(".nav-link.active"); if (!a) { ind.style.opacity = 0; return; }
    var pr = navLinks[0].getBoundingClientRect(), r = a.getBoundingClientRect(), rtl = getComputedStyle(navLinks[0]).direction === "rtl";
    var x = rtl ? -(pr.right - r.right) : r.left - pr.left;
    ind.style.opacity = 1; ind.style.width = r.width + "px"; ind.style.transform = "translateX(" + x + "px)";
  }
  var current = null;
  function set(id) {
    var shown = links.some(function (a) { return a.getAttribute("href") === "#" + id && a.getClientRects().length; });
    if (!shown || id === current) return; current = id; /* a section without a visible link keeps the previous indicator */
    links.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
    });
    place();
  }
  function spy() {
    var line = innerHeight * 0.38, best = ids[0];
    ids.forEach(function (id) { var r = document.getElementById(id).getBoundingClientRect(); if (r.top <= line) best = id; });
    if (window.scrollY < 40) best = ids[0];
    if (innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) best = ids[ids.length - 1] === "footer" ? best : best;
    set(best);
  }
  var t2 = false;
  addEventListener("scroll", function () { if (t2) return; t2 = true; requestAnimationFrame(function () { spy(); t2 = false; }); }, { passive: true });
  addEventListener("resize", function () { place(); });
  window.addEventListener("fayad-lang-changed", function () { setTimeout(place, 60); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(); });
  spy();
})();
