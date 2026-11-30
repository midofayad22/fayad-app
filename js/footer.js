/* Footer: translations for the link columns + the FAYBIT wordmark (reveals when scrolled into view, per-letter hover). No dependencies. */
(function () {
  "use strict";
  var F = (window.FAYAD = window.FAYAD || {});
  if (F.i18n && F.i18n.extend) {
    F.i18n.extend({
      ar: { "ft.tag": "تعلّم الويب والبرمجة بالممارسة: اكتب، جرّب، أخطئ، ثم أصلح.", "ft.learn": "تعلّم", "ft.practice": "تدرّب", "ft.platform": "المنصة",
        "ft.html": "HTML", "ft.css": "CSS", "ft.js": "JavaScript", "ft.adv": "JavaScript المتقدم", "ft.fund": "أساسيات الحاسب", "ft.prg": "أساسيات البرمجة",
        "ft.games": "الألعاب والتحديات", "ft.arena": "ساحة CSS", "ft.dash": "لوحة التقدم", "ft.profile": "ملفي", "ft.settings": "الإعدادات", "ft.about": "عن المنصة", "ft.top": "العودة للأعلى", "ft.rights": "© 2026 FAYBIT. جميع الحقوق محفوظة." },
      en: { "ft.tag": "Learn web development and programming by doing: write, try, fail, fix.", "ft.learn": "Learn", "ft.practice": "Practice", "ft.platform": "Platform",
        "ft.html": "HTML", "ft.css": "CSS", "ft.js": "JavaScript", "ft.adv": "Advanced JavaScript", "ft.fund": "Computer basics", "ft.prg": "Programming basics",
        "ft.games": "Games & challenges", "ft.arena": "CSS arena", "ft.dash": "Progress dashboard", "ft.profile": "My profile", "ft.settings": "Settings", "ft.about": "About", "ft.top": "Back to top", "ft.rights": "© 2026 FAYBIT. All rights reserved." }
    });
  }
  function init() {
    var word = document.querySelector(".ft-word"); if (!word) return;
    var go = function () { word.classList.add("is-in"); };
    if (!("IntersectionObserver" in window)) return go();
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { go(); io.disconnect(); } }); }, { threshold: 0.25 });
    io.observe(word);
    word.addEventListener("pointerenter", function () { word.classList.remove("is-wave"); void word.offsetWidth; word.classList.add("is-wave"); });
    word.addEventListener("animationend", function (e) { if (e.animationName === "ft-wave") word.classList.remove("is-wave"); });
    var top = document.querySelector(".ft-top");
    if (top) top.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
