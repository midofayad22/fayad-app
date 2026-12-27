/* About page v3: bilingual strings for the redesigned sections, live numbers.
   Numbers (tracks, lessons, games) are read from FAYAD.catalog / the page itself, never typed twice. Loaded after about/about.js. */
(function () {
  "use strict";
  var F = window.FAYAD;
  if (!F || !F.i18n) return;

  F.i18n.extend({
    ar: {
      "nav.lab": "مختبر الكود",
      "ab3.b.free": "مجانية", "ab3.b.bi": "بالعربية والإنجليزية", "ab3.b.live": "محرر كود حي", "ab3.b.theme": "وضع فاتح وداكن",
      "ab3.n.tracks": "مسارًا", "ab3.n.lessons": "درسًا", "ab3.n.games": "ألعاب وتحديات", "ab3.n.langs": "لغتان للدروس",
      "ab3.what.t": "أربع خطوات في كل درس", "ab3.what.p": "لا تكتفي بالقراءة: كل درس ينتهي بتجربة واختبار، وبعده ألعاب تثبّت الفكرة.",
      "ab3.f.read": "اقرأ", "ab3.f.read.d": "شرح قصير للفكرة ومعه مثال كامل في كل درس.",
      "ab3.f.code": "جرّب", "ab3.f.code.d": "أمثلة قابلة للتجربة في معظم الدروس، تُنفَّذ داخل بيئة معزولة في المتصفح.",
      "ab3.f.quiz": "اختبر", "ab3.f.quiz.d": "اختبار قصير بعد كل درس، ويُحتسب الدرس منجزًا عند الإجابة الصحيحة.",
      "ab3.f.play": "العب", "ab3.f.play.d": "ألعاب وتحديات برمجية تثبّت ما تعلمته وتقيس تقدمك.",
      "ab3.g.fund": "الأساسات", "ab3.g.web": "لغات الويب وأدواتها", "ab3.g.fw": "أطر العمل", "ab3.stage": "المرحلة",
      "ab3.lessons": "درسًا",
      "ab3.me.name": "عبد الحميد فياض", "ab3.me.role": "مطوّر FAYBIT",
      "ab3.work.k": "كيف بُنيت المنصة", "ab3.work.d": "المنصة التي تتصفحها الآن مبنية بـ HTML وCSS وJavaScript عادية بلا إطار ثقيل، وتُقدَّم من Vercel.",
      "ab3.cta.p": "اختر مسارًا، أو ابدأ بلعبة. تقدمك محفوظ على جهازك.",
      "a.mk.title": "من يقف وراء FAYBIT", "a.mk.p": "FAYBIT مشروع مستقل يطوّره عبد الحميد فياض. تابعه أو تواصل معه من هنا.", "a.mk.ig": "يوميات البناء والتعلّم", "a.mk.fb": "أخبار المنصة والتواصل", "a.mk.open": "زيارة الحساب"
    },
    en: {
      "nav.lab": "Code Lab",
      "ab3.b.free": "Free", "ab3.b.bi": "Arabic and English", "ab3.b.live": "Live code editor", "ab3.b.theme": "Light and dark themes",
      "ab3.n.tracks": "tracks", "ab3.n.lessons": "lessons", "ab3.n.games": "games and challenges", "ab3.n.langs": "languages for lessons",
      "ab3.what.t": "Four steps in every lesson", "ab3.what.p": "You do not just read: every lesson ends with a try-it and a quiz, followed by games that lock the idea in.",
      "ab3.f.read": "Read", "ab3.f.read.d": "A short explanation of the idea, with a complete example in every lesson.",
      "ab3.f.code": "Try", "ab3.f.code.d": "Most lessons have examples you can try, run inside an isolated sandbox in your browser.",
      "ab3.f.quiz": "Test", "ab3.f.quiz.d": "A short quiz follows every lesson, and a lesson counts as completed when you answer correctly.",
      "ab3.f.play": "Play", "ab3.f.play.d": "Coding games and challenges reinforce what you learned and track your progress.",
      "ab3.g.fund": "Foundations", "ab3.g.web": "Web languages and tools", "ab3.g.fw": "Frameworks", "ab3.stage": "Stage",
      "ab3.lessons": "lessons",
      "ab3.me.name": "Abdelhamid Fayad", "ab3.me.role": "Developer of FAYBIT",
      "ab3.work.k": "How the platform is built", "ab3.work.d": "The platform you are browsing now is built with plain HTML, CSS and JavaScript and no heavy framework, served from Vercel.",
      "ab3.cta.p": "Pick a track or start with a game. Your progress is kept on your device.",
      "a.mk.title": "Who builds FAYBIT", "a.mk.p": "FAYBIT is an independent project built by Abdullhamid Fayad. Follow him or get in touch here.", "a.mk.ig": "Behind the scenes of building and learning", "a.mk.fb": "Platform news and contact", "a.mk.open": "Visit profile"
    }
  });

  // live numbers + the lesson-count unit on each track card; all derived, so they cannot drift
  function live() {
    var tr = F.catalog ? F.catalog.tracks.length : null;
    var ls = F.catalog ? F.catalog.totalLessons() : null;
    var games = document.querySelectorAll("[data-ab-games] > li").length;
    var map = { tracks: tr, lessons: ls, games: games, langs: 2 };
    document.querySelectorAll("[data-ab-num]").forEach(function (el) {
      var v = map[el.getAttribute("data-ab-num")];
      if (v != null) el.textContent = String(v);
    });
    var unit = F.i18n.t("ab3.lessons");
    document.querySelectorAll(".ab3-table tbody tr").forEach(function (r) { r.setAttribute("data-unit", unit); });
  }
  live();
  window.addEventListener("fayad:langchange", live);
})();
