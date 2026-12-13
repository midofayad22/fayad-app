/* About page v3: bilingual strings for the redesigned sections + live numbers.
   Numbers (tracks, lessons, games) are read from FAYAD.catalog / the page itself, never typed twice. Loaded before about/about.js. */
(function () {
  "use strict";
  var F = window.FAYAD;
  if (!F || !F.i18n) return;

  F.i18n.extend({
    ar: {
      "ab3.b.free": "مجانية", "ab3.b.bi": "بالعربية والإنجليزية", "ab3.b.live": "محرر كود حي", "ab3.b.theme": "وضع فاتح وداكن",
      "ab3.n.tracks": "مسارًا", "ab3.n.lessons": "درسًا", "ab3.n.games": "ألعاب وتحديات", "ab3.n.langs": "لغتان للدروس",
      "ab3.what.t": "أربع خطوات في كل درس", "ab3.what.p": "لا تكتفي بالقراءة: كل درس ينتهي بتجربة واختبار، وبعده ألعاب تثبّت الفكرة.",
      "ab3.f.read": "اقرأ", "ab3.f.read.d": "شرح قصير للفكرة ومعه مثال كامل في كل درس.",
      "ab3.f.code": "جرّب", "ab3.f.code.d": "أمثلة قابلة للتجربة في معظم الدروس، تُنفَّذ داخل بيئة معزولة في المتصفح.",
      "ab3.f.quiz": "اختبر", "ab3.f.quiz.d": "اختبار قصير بعد كل درس، ويُحتسب الدرس منجزًا عند الإجابة الصحيحة.",
      "ab3.f.play": "العب", "ab3.f.play.d": "ألعاب وتحديات برمجية تثبّت ما تعلمته وتقيس تقدمك.",
      "ab3.g.fund": "الأساسات", "ab3.g.fund.d": "الحاسوب والبرمجة قبل أي لغة.",
      "ab3.g.web": "لغات الويب وأدواتها", "ab3.g.web.d": "ما يعمل في كل متصفح.",
      "ab3.g.fw": "أطر العمل", "ab3.g.fw.d": "لبناء تطبيقات أكبر.",
      "ab3.t.com": "أساسيات الحاسوب", "ab3.t.prg": "أساسيات البرمجة", "ab3.t.ajs": "JavaScript المتقدم",
      "ab3.lessons": "درسًا",
      "ab3.en.full": "عربي + إنجليزي", "ab3.en.partial": "عربي + إنجليزي جزئيًا", "ab3.en.none": "عربي فقط",
      "ab3.how.p": "مسار مرتّب: أساسيات الحاسوب والبرمجة أولًا، ثم HTML وCSS وJavaScript، ثم أدوات وأطر عمل. كل درس يتبع الإيقاع نفسه.",
      "ab3.me.name": "عبد الحميد فياض", "ab3.me.role": "مطوّر FAYBIT",
      "ab3.pf.t": "معرض الأعمال", "ab3.pf.d": "رابط المعرض الشخصي سيُضاف هنا قريبًا.", "ab3.pf.tag": "قريبًا",
      "ab3.work.k": "من أعماله", "ab3.work.d": "المنصة التي تتصفحها الآن، مبنية بـ HTML وCSS وJavaScript عادية بلا إطار ثقيل، وتُقدَّم من Vercel.", "ab3.work.go": "افتح المنصة",
      "ab3.cta.p": "اختر مسارًا، أو ابدأ بلعبة. تقدمك محفوظ على جهازك."
    },
    en: {
      "ab3.b.free": "Free", "ab3.b.bi": "Arabic and English", "ab3.b.live": "Live code editor", "ab3.b.theme": "Light and dark themes",
      "ab3.n.tracks": "tracks", "ab3.n.lessons": "lessons", "ab3.n.games": "games and challenges", "ab3.n.langs": "languages for lessons",
      "ab3.what.t": "Four steps in every lesson", "ab3.what.p": "You do not just read: every lesson ends with a try-it and a quiz, followed by games that lock the idea in.",
      "ab3.f.read": "Read", "ab3.f.read.d": "A short explanation of the idea, with a complete example in every lesson.",
      "ab3.f.code": "Try", "ab3.f.code.d": "Most lessons have examples you can try, run inside an isolated sandbox in your browser.",
      "ab3.f.quiz": "Test", "ab3.f.quiz.d": "A short quiz follows every lesson, and a lesson counts as completed when you answer correctly.",
      "ab3.f.play": "Play", "ab3.f.play.d": "Coding games and challenges reinforce what you learned and track your progress.",
      "ab3.g.fund": "Foundations", "ab3.g.fund.d": "Computers and programming before any language.",
      "ab3.g.web": "Web languages and tools", "ab3.g.web.d": "What runs in every browser.",
      "ab3.g.fw": "Frameworks", "ab3.g.fw.d": "For building larger applications.",
      "ab3.t.com": "Computer Fundamentals", "ab3.t.prg": "Programming Fundamentals", "ab3.t.ajs": "Advanced JavaScript",
      "ab3.lessons": "lessons",
      "ab3.en.full": "Arabic + English", "ab3.en.partial": "Arabic + partial English", "ab3.en.none": "Arabic only",
      "ab3.how.p": "An ordered path: computer and programming fundamentals first, then HTML, CSS and JavaScript, then tools and frameworks. Every lesson follows the same rhythm.",
      "ab3.me.name": "Abdelhamid Fayad", "ab3.me.role": "Developer of FAYBIT",
      "ab3.pf.t": "Portfolio", "ab3.pf.d": "A link to his personal portfolio will be added here soon.", "ab3.pf.tag": "Soon",
      "ab3.work.k": "From his work", "ab3.work.d": "The platform you are browsing now, built with plain HTML, CSS and JavaScript and no heavy framework, served from Vercel.", "ab3.work.go": "Open the platform",
      "ab3.cta.p": "Pick a track or start with a game. Your progress is kept on your device."
    }
  });
  F.i18n.extend({
    ar: { "a.how.1": "في كل درس شرح للفكرة ومثال كامل.", "a.how.2": "أمثلة قابلة للتجربة في معظم الدروس، تُنفَّذ داخل بيئة معزولة في المتصفح.", "a.how.3": "اختبار قصير بعد كل درس، ويُحتسب الدرس منجزًا عند الإجابة الصحيحة عن أسئلته.", "a.how.4": "ألعاب وتحديات برمجية تثبّت ما تعلمته وتقيس تقدمك." },
    en: { "a.how.1": "Every lesson has an explanation of the idea and a complete example.", "a.how.2": "Most lessons have examples you can try, run inside an isolated sandbox in your browser.", "a.how.3": "A short quiz follows every lesson, and a lesson counts as completed when you answer its questions correctly.", "a.how.4": "Coding games and challenges reinforce what you learned and track your progress." }
  });

  // live numbers: every [data-ab-num] is filled from the catalog or the page, so they cannot drift
  function nums() {
    var tr = F.catalog ? F.catalog.tracks.length : null;
    var ls = F.catalog ? F.catalog.totalLessons() : null;
    var games = document.querySelectorAll("[data-ab-games] > li").length;
    var map = { tracks: tr, lessons: ls, games: games, langs: 2 };
    document.querySelectorAll("[data-ab-num]").forEach(function (el) {
      var v = map[el.getAttribute("data-ab-num")];
      if (v != null) el.textContent = String(v);
    });
  }
  nums();
  window.addEventListener("fayad:langchange", nums);
})();
