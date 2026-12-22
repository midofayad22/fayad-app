/* Footer: translations for the link columns + the FAYBIT wordmark (reveals when scrolled into view, per-letter hover). No dependencies. */
(function () {
  "use strict";
  var F = (window.FAYAD = window.FAYAD || {});
  if (F.i18n && F.i18n.extend) {
    F.i18n.extend({
      ar: { "ft.tag": "تعلّم الويب والبرمجة بالممارسة: اكتب، جرّب، أخطئ، ثم أصلح.", "ft.learn": "تعلّم", "ft.practice": "تدرّب", "ft.platform": "المنصة",
        "ft.html": "HTML", "ft.css": "CSS", "ft.js": "JavaScript", "ft.adv": "JavaScript المتقدم", "ft.ts": "TypeScript", "ft.fund": "أساسيات الحاسب", "ft.prg": "أساسيات البرمجة",
        "ft.games": "الألعاب والتحديات", "ft.arena": "مسار JavaScript المهني", "ft.dash": "لوحة التقدم", "ft.profile": "ملفي", "ft.settings": "الإعدادات", "ft.about": "عن المنصة", "ft.top": "العودة للأعلى", "ft.rights": "© 2026 FAYBIT. جميع الحقوق محفوظة." },
      en: { "ft.tag": "Learn web development and programming by doing: write, try, fail, fix.", "ft.learn": "Learn", "ft.practice": "Practice", "ft.platform": "Platform",
        "ft.html": "HTML", "ft.css": "CSS", "ft.js": "JavaScript", "ft.adv": "Advanced JavaScript", "ft.ts": "TypeScript", "ft.fund": "Computer basics", "ft.prg": "Programming basics",
        "ft.games": "Games & challenges", "ft.arena": "JavaScript career quest", "ft.dash": "Progress dashboard", "ft.profile": "My profile", "ft.settings": "Settings", "ft.about": "About", "ft.top": "Back to top", "ft.rights": "© 2026 FAYBIT. All rights reserved." }
    });
  }
  function init() {
    var word = document.querySelector(".ft-word"); if (!word) return;
    var letters = [].slice.call(word.querySelectorAll("span"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var tx = 0, ty = 0, cx = 0, cy = 0, k = 0, kt = 0, raf = 0, sweepAt = 0, SWEEP = 1700;
    function tick(now) {
      raf = 0;
      var wr = word.getBoundingClientRect();
      if (sweepAt) { var t = (now - sweepAt) / SWEEP; if (t >= 1) { sweepAt = 0; kt = 0; } else { tx = wr.left + wr.width * (-0.1 + 1.2 * t); ty = wr.top + wr.height * (.45 + .1 * Math.sin(t * 6.28)); kt = Math.sin(Math.min(1, t) * Math.PI) * .95 + .05; cx = tx; cy = ty; } }
      cx += (tx - cx) * .22; cy += (ty - cy) * .22; k += (kt - k) * .12;
      var rects = letters.map(function (l) { return l.getBoundingClientRect(); });
      letters.forEach(function (l, i) { var r = rects[i]; l.style.setProperty("--mx", (cx - r.left).toFixed(1) + "px"); l.style.setProperty("--my", (cy - r.top).toFixed(1) + "px"); l.style.setProperty("--k", k.toFixed(3)); });
      if (sweepAt || Math.abs(kt - k) > .01 || Math.abs(tx - cx) > .5 || Math.abs(ty - cy) > .5) raf = requestAnimationFrame(tick);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    // real pointer motion only: scrolling under a resting mouse fires no pointermove, so nothing changes
    word.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; sweepAt = 0; tx = e.clientX; ty = e.clientY; if (kt < .5) { cx = tx; cy = ty; } kt = 1; kick(); });
    word.addEventListener("pointerleave", function () { kt = 0; kick(); });
    var go = function () { word.classList.add("is-in"); if (!reduce) setTimeout(function () { sweepAt = performance.now(); kick(); }, 500); };
    if (!("IntersectionObserver" in window)) return go();
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { go(); io.disconnect(); } }); }, { threshold: 0.25 });
    io.observe(word);
    var top = document.querySelector(".ft-top");
    if (top) top.addEventListener("click", function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
