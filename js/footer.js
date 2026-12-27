/* Footer: translations for the link columns + the pixel FAYBIT wordmark. Its three letter pairs light up in step with "Learn. Build. Become." */
(function () {
  "use strict";
  var F = (window.FAYAD = window.FAYAD || {});
  if (F.i18n && F.i18n.extend) {
    F.i18n.extend({
      ar: { "ft.tag": "تعلّم الويب والبرمجة بالممارسة: اكتب، جرّب، أخطئ، ثم أصلح.", "ft.learn": "تعلّم", "ft.practice": "تدرّب", "ft.platform": "المنصة",
        "ft.html": "HTML", "ft.css": "CSS", "ft.js": "JavaScript", "ft.adv": "JavaScript المتقدم", "ft.ts": "TypeScript", "ft.fund": "أساسيات الحاسب", "ft.prg": "أساسيات البرمجة",
        "ft.games": "الألعاب والتحديات", "ft.arena": "مسار JavaScript المهني", "ft.dash": "لوحة التقدم", "ft.profile": "ملفي", "ft.settings": "الإعدادات", "ft.about": "عن المنصة", "ft.rights": "© 2026 FAYBIT. جميع الحقوق محفوظة." },
      en: { "ft.tag": "Learn web development and programming by doing: write, try, fail, fix.", "ft.learn": "Learn", "ft.practice": "Practice", "ft.platform": "Platform",
        "ft.html": "HTML", "ft.css": "CSS", "ft.js": "JavaScript", "ft.adv": "Advanced JavaScript", "ft.ts": "TypeScript", "ft.fund": "Computer basics", "ft.prg": "Programming basics",
        "ft.games": "Games & challenges", "ft.arena": "JavaScript career quest", "ft.dash": "Progress dashboard", "ft.profile": "My profile", "ft.settings": "Settings", "ft.about": "About", "ft.rights": "© 2026 FAYBIT. All rights reserved." }
    });
  }
  var GLYPHS = {
    F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"], A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"], B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
    I: ["111", "010", "010", "010", "010", "010", "111"], T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"]
  };
  var NS = "http://www.w3.org/2000/svg", STEP = 2200;
  function draw(span, offset) {
    var rows = GLYPHS[span.textContent.trim()]; if (!rows) return 0;
    var svg = document.createElementNS(NS, "svg"), w = rows[0].length; svg.setAttribute("viewBox", "0 0 " + w + " 7");
    rows.forEach(function (row, y) {
      for (var x = 0; x < w; x++) if (row[x] === "1") {
        var r = document.createElementNS(NS, "rect");
        r.setAttribute("x", x + 0.07); r.setAttribute("y", y + 0.07); r.setAttribute("width", 0.86); r.setAttribute("height", 0.86); r.setAttribute("rx", 0.18);
        r.style.setProperty("--d", ((offset + x) * 24 + (6 - y) * 32) + "ms"); svg.appendChild(r);
      }
    });
    span.textContent = ""; span.appendChild(svg); return w;
  }
  function init() {
    var mark = document.querySelector(".ft-mark"); if (!mark) return;
    var letters = [].slice.call(mark.querySelectorAll(".ft-word span")), words = [].slice.call(mark.querySelectorAll(".ft-motto b"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    letters.reduce(function (col, l) { return col + draw(l, col) + 1; }, 0);
    var on = 0, timer = 0, visible = false, held = false;
    function set(i) { on = i; mark.setAttribute("data-on", String(i)); }
    function run() { clearInterval(timer); if (visible && !held && !reduce) timer = setInterval(function () { set((on + 1) % 3); }, STEP); }
    /* pointing at a word or at its letters holds that pair */
    letters.concat(words).forEach(function (node) {
      var i = node.tagName === "B" ? words.indexOf(node) : Math.floor(letters.indexOf(node) / 2);
      node.addEventListener("pointerenter", function () { held = true; set(i); run(); });
      node.addEventListener("pointerleave", function () { held = false; run(); });
    });
    if (reduce || !("IntersectionObserver" in window)) { mark.classList.add("is-in", "is-still"); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { visible = e.isIntersecting; if (visible) mark.classList.add("is-in"); run(); });
    }, { threshold: 0.3 }).observe(mark);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
