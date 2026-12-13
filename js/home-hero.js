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
