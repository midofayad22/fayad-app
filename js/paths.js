/* FAYBIT paths page: dictionary, catalogue-derived numbers and per-course progress. */
(function () {
  "use strict";
  var F = window.FAYAD;
  F.i18n.extend({ ar: {
 "c.done": "أنجزت {done} من {total} درسًا",
 "c.at": "الدرس {n} من {total}",
 "t.lessons": "{n} درسًا",
 "st.1": "الأساسيات",
 "st.1.s": "الأساسيات",
 "st.1.d": "افهم كيف يعمل الحاسوب وكيف يفكر المبرمج قبل أي لغة.",
 "st.2": "أساسيات الويب",
 "st.2.s": "أساسيات الويب",
 "st.2.d": "ابنِ الصفحة وصمّمها وأضف التفاعل: HTML وCSS وJavaScript.",
 "st.3": "تعمّق وأدوات",
 "st.3.s": "تعمّق",
 "st.3.d": "JavaScript المتقدم وTypeScript، وأطر CSS الجاهزة لتسريع العمل.",
 "st.4": "أطر العمل",
 "st.4.s": "أطر العمل",
 "st.4.d": "ابنِ واجهات كاملة بإطار حديث: اختر React أو Vue أو Angular.",
 "st.meta": "{c} مسار · {l} درسًا",
 "oc.com": "تفهم كيف يعمل الحاسوب من العتاد إلى الشبكات والأمن السيبراني.",
 "oc.prg": "تفكّر كمبرمج: متغيرات وشروط وحلقات ودوال، وتحلّ مسائل صغيرة بنفسك.",
 "oc.html": "تبني صفحة ويب سليمة البنية بعناصر دلالية ونماذج وجداول وإمكانية وصول.",
 "oc.css": "تصمّم صفحات متجاوبة: المحددات والتتابع ونموذج الصندوق وFlexbox وGrid.",
 "oc.js": "تجعل الصفحة تتفاعل: أساسيات اللغة وDOM والأحداث والوحدات وPromises وFetch.",
 "oc.ts": "اكتب JavaScript بأنواع آمنة: نظام الأنواع والـ generics والـ narrowing وربطها بالأطر.",
 "oc.ajs": "تفهم ما تحت الغطاء: النطاق والـ Closures وحلقة الأحداث والمولدات وأنماط التصميم.",
 "oc.bs": "تبني واجهات جاهزة بسرعة بالشبكة والمكونات والأدوات المساعدة.",
 "oc.tw": "تصمّم مباشرة في الـ HTML بفئات Utility، مع التجاوب والوضع الداكن والتخصيص.",
 "oc.angular": "تبني تطبيقًا منظمًا: مكونات وقوالب وخدمات وتوجيه ونماذج وRxJS.",
 "oc.react": "تبني واجهات من مكونات: JSX وProps وState وHooks والتوجيه.",
 "oc.vue": "تبني واجهات تفاعلية بقوالب بسيطة وComposition API وVue Router.",
 "lv.b": "مبتدئ",
 "lv.i": "متوسط",
 "lv.a": "متقدم",
 "pr.com": "دون متطلبات",
 "pr.prg": "مفضّل: أساسيات الحاسوب",
 "pr.html": "دون متطلبات",
 "pr.css": "يتطلب: HTML",
 "pr.js": "يتطلب: HTML وCSS",
 "pr.ajs": "يتطلب: JavaScript",
 "pr.ts": "يتطلب: JavaScript",
 "pr.bs": "يتطلب: HTML وCSS",
 "pr.tw": "يتطلب: CSS",
 "pr.angular": "يتطلب: JavaScript",
 "pr.react": "يتطلب: JavaScript",
 "pr.vue": "يتطلب: JavaScript",
 "st.4.d2": "ابنِ تطبيقًا كاملًا بإطار حديث. الخطة المعتمدة تعتمد Angular؛ React وVue بدائل إضافية.",
 "nav.home": "الرئيسية",
 "nav.courses": "المسارات",
 "menu.game": "الألعاب",
 "nav.lab": "مختبر الكود",
 "nav.about": "عن المنصة",
 "nav.label": "التنقل الرئيسي",
 "rc.go": "ابدأ الآن",
 "pt.kicker": "خريطة التعلّم",
 "pt.h1": "المسارات",
 "pt.lead": "ابدأ من المرحلة الأولى أو ادخل مباشرة على المسار الذي تحتاجه. تقدّمك في كل مسار يُحفظ تلقائيًا.",
 "pt.tabs": "المراحل",
 "pt.s.tracks": "مسارًا",
 "pt.s.lessons": "درسًا",
 "pt.s.stages": "مراحل",
 "pt.s.free": "مجاني بالكامل",
 "pt.cta": "ابدأ من أول مسار",
 "pt.cta2": "ساعدني أختار",
 "pt.map.k": "الترتيب",
 "pt.map.t": "رحلتك في 4 مراحل",
 "pt.map.d": "كل مرحلة تبني على اللي قبلها. ابدأ من الأولى، أو اقفز للمرحلة التي تناسب مستواك.",
 "pt.map.go": "استعرض المرحلة",
 "pt.how.k": "داخل كل مسار",
 "pt.how.t": "كيف تتعلم هنا",
 "pt.how.1": "اقرأ الدرس",
 "pt.how.1d": "شرح قصير بعربية واضحة وأمثلة من الواقع.",
 "pt.how.2": "جرّب الكود",
 "pt.how.2d": "حرّر المثال وشغّله داخل الصفحة وشاهد النتيجة فورًا.",
 "pt.how.3": "اختبر نفسك",
 "pt.how.3d": "أسئلة بعد كل درس تثبّت الفكرة وتكشف مستواك.",
 "pt.how.4": "تابع تقدّمك",
 "pt.how.4d": "نقاطك ومستواك وتقدّمك في كل مسار يُحفظ تلقائيًا.",
 "pt.pick.k": "من أين أبدأ؟",
 "pt.pick.t": "اختر حسب هدفك",
 "pt.pick.d": "لا تعرف أي مسار تفتح أولًا؟ اختر ما تريد تحقيقه وسنوجّهك.",
 "pt.pick.1": "أفهم كيف يعمل الحاسوب",
 "pt.pick.2": "أبني أول صفحة ويب",
 "pt.pick.3": "أصمّم موقعًا جميلًا",
 "pt.pick.4": "أضيف تفاعلًا لصفحتي",
 "pt.pick.5": "أبني تطبيقًا كاملًا",
 "pt.stage": "المرحلة",
 "pt.start": "ابدأ هنا",
 "pt.end.t": "جاهز تبدأ؟",
 "pt.end.d": "اختر مسارك الأول الآن. لا تسجيل مطلوب للبدء، وتقدّمك يُحفظ على جهازك.",
 "pt.end.lab": "جرّب مختبر الكود",
 "pt.lv.t": "المستوى",
 "pt.rd.sub": "أنهِ المرحلة السابقة أولًا لنتيجة أفضل."
}, en: {
 "c.done": "{done} of {total} lessons completed",
 "c.at": "Lesson {n} of {total}",
 "t.lessons": "{n} lessons",
 "st.1": "Fundamentals",
 "st.1.s": "Fundamentals",
 "st.1.d": "Understand how a computer works and how a programmer thinks, before any language.",
 "st.2": "Web foundations",
 "st.2.s": "Web foundations",
 "st.2.d": "Build, style and add behaviour to a page: HTML, CSS and JavaScript.",
 "st.3": "Go deeper",
 "st.3.s": "Go deeper",
 "st.3.d": "Advanced JavaScript and TypeScript, and ready-made CSS frameworks to speed up your work.",
 "st.4": "Frameworks",
 "st.4.s": "Frameworks",
 "st.4.d": "Build complete interfaces with a modern framework: pick React, Vue or Angular.",
 "st.meta": "{c} courses · {l} lessons",
 "oc.com": "Understand how a computer works, from hardware to networks and cybersecurity.",
 "oc.prg": "Think like a programmer: variables, conditions, loops and functions, and solve small problems yourself.",
 "oc.html": "Build a well-structured web page with semantic elements, forms, tables and accessibility.",
 "oc.css": "Design responsive pages: selectors, the cascade, the box model, Flexbox and Grid.",
 "oc.js": "Make the page interactive: language basics, the DOM, events, modules, Promises and Fetch.",
 "oc.ts": "Write safer JavaScript with types: the type system, generics, narrowing and using it with frameworks.",
 "oc.ajs": "Understand what is under the hood: scope, closures, the event loop, generators and design patterns.",
 "oc.bs": "Build ready-made interfaces fast with the grid, components and utilities.",
 "oc.tw": "Style directly in HTML with utility classes, including responsive design, dark mode and theming.",
 "oc.angular": "Build a structured app: components, templates, services, routing, forms and RxJS.",
 "oc.react": "Build interfaces from components: JSX, props, state, hooks and routing.",
 "oc.vue": "Build interactive interfaces with simple templates, the Composition API and Vue Router.",
 "lv.b": "Beginner",
 "lv.i": "Intermediate",
 "lv.a": "Advanced",
 "pr.com": "No prerequisites",
 "pr.prg": "Suggested: computer basics",
 "pr.html": "No prerequisites",
 "pr.css": "Requires: HTML",
 "pr.js": "Requires: HTML and CSS",
 "pr.ajs": "Requires: JavaScript",
 "pr.ts": "Requires: JavaScript",
 "pr.bs": "Requires: HTML and CSS",
 "pr.tw": "Requires: CSS",
 "pr.angular": "Requires: JavaScript",
 "pr.react": "Requires: JavaScript",
 "pr.vue": "Requires: JavaScript",
 "st.4.d2": "Build a complete app with a modern framework. The approved plan uses Angular; React and Vue are extra alternatives.",
 "tk.title": "Choose your track",
 "tk.sub": "Start from the fundamentals or jump straight to what you need. Your progress in every track is saved automatically.",
 "st.label": "Platform features",
 "rc.go": "Start now",
 "tk.found": "Before you start",
 "tk.core": "The core: three languages behind every web page",
 "tk.more": "Go further: tools and frameworks",
 "tk.prev": "Previous",
 "tk.next": "Next",
 "ft.tag": "An independent platform for learning web development in Arabic and English.",
 "ft.learnH": "Learn",
 "ft.platH": "Platform",
 "ft.settings": "Settings",
 "ft.learn": "Courses",
 "nav.home": "Home",
 "nav.courses": "Courses",
 "menu.game": "Games",
 "nav.lab": "Code Lab",
 "nav.about": "About",
 "nav.label": "Main navigation",
 "pt.kicker": "Learning map",
 "pt.h1": "Courses",
 "pt.lead": "Start at the first stage or jump straight to the course you need. Your progress in each course is saved automatically.",
 "pt.tabs": "Stages",
 "pt.s.tracks": "courses",
 "pt.s.lessons": "lessons",
 "pt.s.stages": "stages",
 "pt.s.free": "completely free",
 "pt.cta": "Start with the first course",
 "pt.cta2": "Help me choose",
 "pt.map.k": "The order",
 "pt.map.t": "Your journey in 4 stages",
 "pt.map.d": "Each stage builds on the one before. Start at the first, or jump to the stage that fits your level.",
 "pt.map.go": "View the stage",
 "pt.how.k": "Inside every course",
 "pt.how.t": "How you learn here",
 "pt.how.1": "Read the lesson",
 "pt.how.1d": "A short, clear explanation with real-world examples.",
 "pt.how.2": "Try the code",
 "pt.how.2d": "Edit the example, run it in the page and see the result instantly.",
 "pt.how.3": "Test yourself",
 "pt.how.3d": "Questions after each lesson lock in the idea and show your level.",
 "pt.how.4": "Track progress",
 "pt.how.4d": "Your points, level and progress in each course are saved automatically.",
 "pt.pick.k": "Where do I start?",
 "pt.pick.t": "Choose by your goal",
 "pt.pick.d": "Not sure which course to open first? Pick what you want to achieve and we will point you there.",
 "pt.pick.1": "Understand how computers work",
 "pt.pick.2": "Build my first web page",
 "pt.pick.3": "Design a beautiful site",
 "pt.pick.4": "Make my page interactive",
 "pt.pick.5": "Build a complete app",
 "pt.stage": "Stage",
 "pt.start": "Start here",
 "pt.end.t": "Ready to begin?",
 "pt.end.d": "Pick your first course now. No sign-up needed to start, and your progress is saved on your device.",
 "pt.end.lab": "Try the Code Lab",
 "pt.lv.t": "Level",
 "pt.rd.sub": "Finish the previous stage first for the best results."
} });

  var tracksById = {};
  F.catalog.tracks.forEach(function (t) { tracksById[t.id] = t; });
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function fill() {
    var tr = document.querySelector("[data-stat='tracks']"), ls = document.querySelector("[data-stat='lessons']");
    if (tr) tr.textContent = String(F.catalog.tracks.length);
    if (ls) ls.textContent = String(F.catalog.totalLessons());
    $$("[data-lessons-for]").forEach(function (el) {
      var t = tracksById[el.getAttribute("data-lessons-for")];
      if (t) el.textContent = F.i18n.t("t.lessons", { n: t.total });
    });
    $$("[data-stage-meta]").forEach(function (el) {
      var ids = el.getAttribute("data-stage-meta").split(","), lessons = 0;
      ids.forEach(function (id) { if (tracksById[id]) lessons += tracksById[id].total; });
      el.textContent = F.i18n.t("st.meta", { c: ids.length, l: lessons });
    });
  }

  function progress() {
    var p = F.catalog.progress();
    $$("[data-course-card]").forEach(function (card) {
      var info = p[card.getAttribute("data-course-card")];
      var bar = card.querySelector(".hm-bar"), label = card.querySelector(".hm-progress-label");
      if (!bar || !label || !info) return;
      if (info.done !== null && info.done > 0) {
        bar.hidden = false; bar.firstElementChild.style.width = info.percent + "%"; bar.setAttribute("aria-valuenow", String(info.percent));
        label.hidden = false; label.textContent = F.i18n.t("c.done", { done: info.done, total: info.total });
      } else if (info.current !== null) {
        bar.hidden = true; label.hidden = false; label.textContent = F.i18n.t("c.at", { n: info.current + 1, total: info.total });
      } else { bar.hidden = true; label.hidden = true; }
    });
  }

  function paint() { fill(); progress(); }
  paint();

  /* stage spy + entrance animation: one IntersectionObserver, indicator moves by transform only */
  var tabs = $$(".pt-tabs a"), ind = document.querySelector(".pt-tab-ind"), stages = $$(".pt-stage"), tabsIn = document.querySelector(".pt-tabs-in");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 0;
  function moveInd(a) {
    if (!a || !ind) return;
    ind.style.width = a.offsetWidth + "px";
    ind.style.transform = "translateX(" + a.offsetLeft + "px)";
    if (tabsIn.scrollWidth > tabsIn.clientWidth) a.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }
  function setOn(n) {
    if (n === current) return; current = n;
    tabs.forEach(function (a) { var on = a.getAttribute("data-tab") === String(n); a.classList.toggle("is-on", on); if (on) { a.setAttribute("aria-current", "true"); moveInd(a); } else a.removeAttribute("aria-current"); });
  }
  if (!reduce && "IntersectionObserver" in window) document.documentElement.classList.add("pt-anim");
  if ("IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); seen.unobserve(e.target); } }); }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setOn(+e.target.id.replace("stage-", "")); });
    }, { rootMargin: "-35% 0px -55% 0px" });
    stages.forEach(function (s) { seen.observe(s); spy.observe(s); });
  } else stages.forEach(function (s) { s.classList.add("is-in"); });
  window.addEventListener("resize", function () { var a = tabs[current - 1]; if (a) moveInd(a); });
  document.addEventListener("fayad:langchange", function () { setTimeout(function () { var a = tabs[current - 1]; if (a) moveInd(a); }, 60); });
  setOn(1); var first = tabs[0]; if (first) setTimeout(function () { moveInd(first); }, 0);
  document.addEventListener("fayad:langchange", function () { setTimeout(paint, 0); });
  window.addEventListener("pageshow", progress);
})();
