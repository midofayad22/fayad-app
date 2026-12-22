/* Sign-in page: Byte the pixel mascot reacts to the selected tab (sign in / create account). Presentation only. */
(function () {
  "use strict";
  var F = window.FAYAD || {};
  var T = { ar: { signin: "أهلًا بعودتك!", signup: "يلا نبدأ معًا!" }, en: { signin: "Welcome back!", signup: "Let's start!" } };
  function mode() { var t = document.getElementById("tabUp"); return t && t.getAttribute("aria-selected") === "true" ? "signup" : "signin"; }
  function say() { var l = document.documentElement.lang === "en" ? "en" : "ar"; return T[l][mode()]; }
  function paint() {
    if (!F.mountMascot) return;
    ["auMascot", "auMascotM"].forEach(function (id) { var h = document.getElementById(id); if (h) F.mountMascot(h, { say: say() }); });
  }
  function init() {
    paint();
    var tabs = document.querySelector(".au-tabs");
    if (tabs && window.MutationObserver) new MutationObserver(paint).observe(tabs, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });
    addEventListener("fayad:langchange", paint);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
