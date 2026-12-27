/* FAYBIT Code Lab: reference search, AI/offline code assistant, Grid and Flexbox builders. */
(function () {
  var F = window.FAYAD, DATA = window.FAYBIT_REF || [];
  if (!F || !F.i18n) return;
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var LABEL = { html: "HTML", css: "CSS", js: "JavaScript" };
  F.i18n.extend({
    ar: { "nav.home": "الرئيسية", "nav.courses": "المسارات", "nav.about": "عن المنصة", "nav.lab": "مختبر الكود", "menu.game": "الألعاب", "nav.label": "التنقل الرئيسي", "rf.kicker": "المرجع السريع", "rf.h1": "كل ما تحتاجه من HTML وCSS وJavaScript في مكان واحد", "rf.lead": "وسوم وخصائص ودوال، كل واحدة بشرح مختصر ومثال جاهز للنسخ. ابحث، انسخ، وشغّل المثال مباشرة.", "rf.search.l": "ابحث في المرجع", "rf.search.p": "flex, fetch, <a>, margin…", "rf.all": "الكل", "rf.empty": "لا توجد نتائج. جرّب كلمة أخرى.", "rf.copy": "نسخ الكود", "rf.copied": "تم النسخ", "rf.run": "تشغيل", "rf.out": "الناتج", "rf.preview": "معاينة", "rf.count": "{n} عنصر", "rf.noout": "(لا ناتج)", "menu.ref": "المرجع السريع" },
    en: { "menu.game": "Games", "nav.lab": "Code Lab", "ft.tag": "An independent platform for learning web development in Arabic and English.", "ft.learnH": "Learn", "ft.platH": "Platform", "ft.settings": "Settings", "menu.profile": "Profile", "menu.dashboard": "Progress dashboard", "ft.learn": "Courses", "rf.kicker": "Quick reference", "rf.h1": "Everything you need from HTML, CSS and JavaScript in one place", "rf.lead": "Tags, properties and functions, each with a short explanation and a ready-to-copy example. Search, copy, and run the example right here.", "rf.search.l": "Search the reference", "rf.search.p": "flex, fetch, <a>, margin…", "rf.all": "All", "rf.empty": "No results. Try another word.", "rf.copy": "Copy code", "rf.copied": "Copied", "rf.run": "Run", "rf.out": "Output", "rf.preview": "Preview", "rf.count": "{n} entries", "rf.noout": "(no output)", "menu.ref": "Quick reference" }
  });  F.i18n.extend({
    ar: {
      "rf.kicker": "مختبر الكود", "rf.chat.t": "المحادثة", "rf.chat.new": "محادثة جديدة", "rf.h1": "ابحث، اطلب، وخُذ الكود جاهزًا",
      "rf.lead": "مرجع HTML وCSS وJavaScript بأمثلة تعمل، ومساعد يكتب لك الكود حسب طلبك مع معاينة ونسخ بضغطة.",
      "rf.m.ref": "المرجع السريع", "rf.m.ask": "اطلب كود", "rf.m.ask.s": "صف ما تريده بالعربية أو الإنجليزية ويكتب لك المساعد الكود مع معاينة حيّة", "rf.m.ref.s": "ابحث عن أي وسم أو خاصية أو دالة، واحصل على شرح قصير ومثال تشغّله",
      "rf.search.l": "ابحث في المرجع", "rf.search.p": "ابحث عن وسم أو خاصية أو دالة…", "rf.clear": "مسح",
      "rf.idle.h": "ابدأ من قسم أو اكتب ما تبحث عنه", "rf.cat.n": "{n} مدخلًا", "rf.pop": "الأكثر بحثًا", "rf.chat.h": "ماذا تريد أن تبني اليوم؟", "rf.chat.sub": "صف الشكل أو الوظيفة بالعربية أو الإنجليزية، وسأكتب لك الكود مع معاينة حيّة.", "rf.send": "إرسال", "rf.mic": "إدخال صوتي", "rf.mic.on": "أتحدث الآن… أنا أسمعك", "rf.thinking": "أكتب الكود…", "rf.done": "تفضّل، هذا ما طلبته.", "rf.done.local": "هذا قالب جاهز من FAYBIT يناسب طلبك.", "rf.game.t": "محاكي Flexbox وGrid يكتب لك الكود", "rf.game.d": "غيّر الإعدادات، شاهد الصناديق تتحرك فورًا، وانسخ كود CSS الجاهز.", "rf.game.go": "افتح المحاكي",
      "rf.cat.html": "وسوم الصفحة وهيكلها", "rf.cat.css": "الشكل والتخطيط والحركة", "rf.cat.js": "المنطق والبيانات والتفاعل",
      "rf.count": "{n} نتيجة", "rf.back": "كل الأقسام", "rf.copy": "نسخ الكود", "rf.copied": "تم النسخ ✓", "rf.run": "تشغيل", "rf.preview": "معاينة", "rf.noout": "(لا يوجد ناتج)",
      "rf.close": "إغلاق", "rf.dev.d": "كمبيوتر", "rf.dev.p": "هاتف", "rf.quota": "متبقي {n} من {m} رسالة اليوم", "rf.quota.t": "رصيدك المجاني اليومي من رسائل المساعد. يتجدد كل يوم.", "rf.quota.out": "انتهى رصيد المساعد اليوم، وهذا قالب جاهز من FAYBIT. يتجدد رصيدك غدًا.", "rf.rate": "طلبات كثيرة في وقت قصير. انتظر دقيقة ثم أعد المحاولة.",
      "rf.ai.fail": "تعذّر الوصول إلى المساعد الآن. هذا عطل مؤقت في الخدمة وليس في طلبك.", "rf.retry": "أعد المحاولة", "rf.usetpl": "استخدم قالبًا جاهزًا",
      "rf.dev": "نوع العرض", "rf.copied": "تم النسخ", "rf.mic.deny": "الميكروفون غير مسموح. اضغط أيقونة القفل بجانب عنوان الموقع واسمح بالميكروفون.", "rf.mic.none": "لم أسمع شيئًا. اضغط الميكروفون وتحدّث.", "rf.mic.err": "تعذّر التعرف على الصوت الآن. اكتب طلبك بدلًا من ذلك.",
      "rf.none.h": "لا توجد نتيجة لـ «{q}»", "rf.none.p": "جرّب كلمة أخرى، أو اطلب من المساعد أن يكتب لك الكود.", "rf.none.cta": "اطلب كود لهذا",
      "rf.ask.l": "صف ما تريده بالعربية أو الإنجليزية", "rf.ask.p": "مثال: بطاقة منتج بصورة وسعر وزر", "rf.ask.go": "ولّد الكود", "rf.ask.busy": "جارٍ كتابة الكود…",
      "rf.ask.try": "جرّب:", "rf.ask.empty": "اكتب ما تحتاجه وسأكتب لك الكود هنا، مع معاينة ونسخ بضغطة.",
      "rf.ask.ai": "كتبه الذكاء الاصطناعي", "rf.ask.local": "قالب جاهز من FAYBIT (المساعد غير متاح الآن)", "rf.ask.nomatch": "لم أفهم الطلب بعد. جرّب وصفًا مثل: «زر»، «بطاقة»، «نموذج تسجيل دخول» أو «جريد بـ 3 أعمدة».",
      "rf.ask.note": "المعاينة تعرض الشكل فقط. راجع الكود قبل استخدامه في مشروعك.", "rf.tab.prev": "المعاينة", "rf.tab.code": "الكود", "rf.dl": "تنزيل الملف"
    },
    en: {
      "rf.kicker": "Code Lab", "rf.chat.t": "Conversation", "rf.chat.new": "New chat", "rf.h1": "Search, ask, and take the code ready-made",
      "rf.lead": "An HTML, CSS and JavaScript reference with working examples, and an assistant that writes code from your request, with a preview and one-click copy.",
      "rf.m.ref": "Quick reference", "rf.m.ask": "Ask for code", "rf.m.ask.s": "Describe it in Arabic or English and the assistant writes the code with a live preview", "rf.m.ref.s": "Look up any tag, property or function and get a short explanation with a runnable example",
      "rf.search.l": "Search the reference", "rf.search.p": "Search a tag, property or method…", "rf.clear": "Clear",
      "rf.idle.h": "Pick a section or type what you need", "rf.cat.n": "{n} entries", "rf.pop": "Popular", "rf.chat.h": "What do you want to build today?", "rf.chat.sub": "Describe the look or the behaviour in Arabic or English and I will write the code with a live preview.", "rf.send": "Send", "rf.mic": "Voice input", "rf.mic.on": "Listening… go ahead", "rf.thinking": "Writing the code…", "rf.done": "Here you go.", "rf.done.local": "A ready-made FAYBIT template that matches your request.", "rf.game.t": "A Flexbox & Grid simulator that writes the code", "rf.game.d": "Change the settings, watch the boxes move, and copy the ready CSS.", "rf.game.go": "Open the simulator",
      "rf.cat.html": "Page elements and structure", "rf.cat.css": "Look, layout and motion", "rf.cat.js": "Logic, data and interaction",
      "rf.count": "{n} results", "rf.back": "All sections", "rf.copy": "Copy code", "rf.copied": "Copied ✓", "rf.run": "Run", "rf.preview": "Preview", "rf.noout": "(no output)",
      "rf.close": "Close", "rf.dev.d": "Desktop", "rf.dev.p": "Phone", "rf.quota": "{n} of {m} messages left today", "rf.quota.t": "Your free daily allowance of assistant messages. It resets every day.", "rf.quota.out": "Today's assistant allowance is used up, so this is a ready-made FAYBIT template. It resets tomorrow.", "rf.rate": "Too many requests in a short time. Wait a minute and try again.",
      "rf.ai.fail": "The assistant could not be reached right now. This is a temporary service issue, not a problem with your request.", "rf.retry": "Try again", "rf.usetpl": "Use a ready-made template",
      "rf.dev": "Preview size", "rf.copied": "Copied", "rf.mic.deny": "Microphone is blocked. Click the lock icon next to the address and allow the microphone.", "rf.mic.none": "I did not hear anything. Tap the microphone and speak.", "rf.mic.err": "Voice recognition is unavailable right now. Please type your request.",
      "rf.none.h": "Nothing found for “{q}”", "rf.none.p": "Try another word, or ask the assistant to write the code.", "rf.none.cta": "Ask for code",
      "rf.ask.l": "Describe what you want in Arabic or English", "rf.ask.p": "Example: a product card with image, price and a button", "rf.ask.go": "Generate code", "rf.ask.busy": "Writing the code…",
      "rf.ask.try": "Try:", "rf.ask.empty": "Describe what you need and the code appears here, with a preview and one-click copy.",
      "rf.ask.ai": "Written by AI", "rf.ask.local": "FAYBIT ready-made template (assistant unavailable right now)", "rf.ask.nomatch": "I couldn't match that yet. Try something like “button”, “card”, “login form” or “grid with 3 columns”.",
      "rf.ask.note": "The preview shows the look only. Review the code before using it in your project.", "rf.tab.prev": "Preview", "rf.tab.code": "Code", "rf.dl": "Download file"
    }
  });
  var TL = window.FAYBIT_TOOLS, NORUN = { "querySelector()": 1, "addEventListener()": 1, "localStorage": 1, "<video> / <audio>": 1, "fetch()": 1 };
  var L = function () { return document.documentElement.lang === "en" ? "en" : "ar"; };
  var tr = function (k, v) { return F.i18n.t(k, v); };
  var nf = function (n) { return new Intl.NumberFormat(L() === "en" ? "en" : "ar-EG").format(n); };
  var ICON = {
    ref: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6M8 11h6"/>',
    ask: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15v4M17 17h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
  };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + "</svg>"; };
  var copyText = function (btn, text) {
    var done = function () { btn.textContent = tr("rf.copied"); setTimeout(function () { btn.textContent = tr("rf.copy"); }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done); else done();
  };
  var preview = function (doc, title) {
    var f = document.createElement("iframe"); f.setAttribute("sandbox", ""); f.title = title || tr("rf.preview"); f.loading = "lazy"; f.srcdoc = doc; return f;
  };
  var codeBlock = function (code) { var pre = el("pre", "rf-code"); pre.setAttribute("dir", "ltr"); pre.tabIndex = 0; pre.appendChild(el("code", null, code)); return pre; };

  /* ---------- modes ---------- */
  var MODES = ["ask", "ref"], panes = {}, modeBtns = {}, mode = "ask";
  var modesEl = document.getElementById("rfModes"), host = document.getElementById("rfPanes");
  MODES.forEach(function (m) {
    var b = el("button", "rf-mode"); b.type = "button"; b.setAttribute("role", "tab"); b.id = "rfT-" + m; b.setAttribute("aria-controls", "rfP-" + m);
    b.innerHTML = svg(m); b.appendChild(el("span", "rf-mode-t", tr("rf.m." + m))); b.appendChild(el("small", "rf-mode-s", tr("rf.m." + m + ".s"))); b.dataset.k = "rf.m." + m;
    b.addEventListener("click", function () { setMode(m, true); }); modesEl.appendChild(b); modeBtns[m] = b;
    var p = el("div", "rf-pane"); p.id = "rfP-" + m; p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", b.id); p.hidden = true; host.appendChild(p); panes[m] = p;
  });
  function setMode(m, push) {
    mode = m;
    MODES.forEach(function (k) { var on = k === m; modeBtns[k].setAttribute("aria-selected", on ? "true" : "false"); modeBtns[k].tabIndex = on ? 0 : -1; panes[k].hidden = !on; });
    if (push && history.replaceState) history.replaceState(null, "", "#" + m);
  }
  modesEl.addEventListener("keydown", function (ev) {
    var i = MODES.indexOf(mode), d = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0; if (!d) return;
    if (document.documentElement.dir === "rtl") d = -d; ev.preventDefault();
    var n = MODES[(i + d + MODES.length) % MODES.length]; setMode(n, true); modeBtns[n].focus();
  });

  /* ---------- reference pane ---------- */
  var COUNTS = { html: 0, css: 0, js: 0 }; DATA.forEach(function (e) { COUNTS[e.t]++; });
  var POP = { html: ["<a href>", "<img>", "<form> / <input>", "<table>"], css: ["flex", "grid", "display", "margin"], js: ["fetch()", "map()", "addEventListener()", "Promise"] };
  var state = { q: "", topic: "" }, refEl = {};
  (function buildRef() {
    var p = panes.ref;
    var bar = el("div", "rf-bar");
    var lab = el("label", "rf-search"); var sr = el("span", "sr-only", tr("rf.search.l")); sr.dataset.i18n = "rf.search.l";
    lab.innerHTML = svg("search"); lab.insertBefore(sr, lab.firstChild);
    var input = el("input"); input.type = "search"; input.autocomplete = "off"; input.spellcheck = false; input.id = "rfQ"; input.placeholder = tr("rf.search.p"); input.setAttribute("dir", "ltr");
    lab.appendChild(input); bar.appendChild(lab);
    var chips = el("div", "rf-chips"); chips.setAttribute("role", "group"); chips.setAttribute("aria-label", "topic");
    ["html", "css", "js"].forEach(function (k) { var c = el("button", "rf-chip", LABEL[k]); c.type = "button"; c.dataset.t = k; c.setAttribute("aria-pressed", "false"); chips.appendChild(c); });
    bar.appendChild(chips); p.appendChild(bar);
    var idle = el("div", "rf-idle"); p.appendChild(idle);
    var res = el("div", "rf-res"); res.hidden = true; p.appendChild(res);
    refEl = { input: input, chips: chips, idle: idle, res: res };
    input.addEventListener("input", function () { state.q = input.value.trim().toLowerCase(); renderRef(); });
    chips.addEventListener("click", function (ev) { var b = ev.target.closest("button[data-t]"); if (!b) return; state.topic = state.topic === b.dataset.t ? "" : b.dataset.t; renderRef(); });
  })();
  function matches(e) {
    if (state.topic && e.t !== state.topic) return false;
    if (!state.q) return true;
    var s = (e.n + " " + e.ar + " " + e.en + " " + e.ex).toLowerCase();
    return state.q.split(/\s+/).every(function (w) { return s.indexOf(w) > -1; });
  }
  function entry(e) {
    var a = el("article", "rf-item"); a.dataset.t = e.t;
    var top = el("div", "rf-top"); var name = el("code", "rf-name", e.n); name.setAttribute("dir", "ltr"); top.append(name, el("span", "rf-tag", LABEL[e.t])); a.appendChild(top);
    a.appendChild(el("p", "rf-desc", e[L()]));
    a.appendChild(codeBlock(e.ex));
    var bar = el("div", "rf-acts");
    var copy = el("button", "rf-btn", tr("rf.copy")); copy.type = "button"; copy.addEventListener("click", function () { copyText(copy, e.ex); }); bar.appendChild(copy);
    var out = el("div", "rf-out"); out.hidden = true;
    if (!NORUN[e.n] && e.t !== "css") {
      var run = el("button", "rf-btn rf-run", e.t === "js" ? tr("rf.run") : tr("rf.preview")); run.type = "button";
      run.addEventListener("click", function () { e.t === "js" ? runJs(e, out) : runHtml(e, out); }); bar.appendChild(run);
    }
    a.append(bar, out); return a;
  }
  function runHtml(e, out) { out.hidden = false; out.className = "rf-out"; out.textContent = ""; out.appendChild(preview('<!doctype html><meta charset=utf-8><body style="font:16px system-ui;margin:12px;color:#102;background:#fff">' + e.ex)); }
  function runJs(e, out) {
    out.hidden = false; out.textContent = "…"; out.className = "rf-out rf-console";
    var w; try { w = new Worker("/js/playground/reference-worker.js"); } catch (x) { out.textContent = "Error: " + x.message; return; }
    var t = setTimeout(function () { w.terminate(); out.textContent = "Error: timeout"; }, 3000);
    w.onmessage = function (m) { clearTimeout(t); w.terminate(); out.textContent = m.data.out.join("\n") || tr("rf.noout"); };
    w.onerror = function () { clearTimeout(t); w.terminate(); out.textContent = "Error"; };
    w.postMessage(e.ex);
  }
  function renderRef() {
    var r = refEl, active = !!(state.q || state.topic);
    [].forEach.call(r.chips.children, function (c) { c.setAttribute("aria-pressed", c.dataset.t === state.topic ? "true" : "false"); });
    r.idle.hidden = active; r.res.hidden = !active; r.idle.textContent = ""; r.res.textContent = "";
    if (!active) {
      r.idle.appendChild(el("h2", "rf-idle-h", tr("rf.idle.h")));
      var grid = el("div", "rf-cats");
      ["html", "css", "js"].forEach(function (k) {
        var c = el("div", "rf-cat"); c.dataset.t = k;
        var open = el("button", "rf-cat-open"); open.type = "button";
        open.append(el("span", "rf-cat-t", LABEL[k]), el("span", "rf-cat-d", tr("rf.cat." + k)), el("span", "rf-cat-n", tr("rf.cat.n", { n: nf(COUNTS[k]) })));
        open.addEventListener("click", function () { state.topic = k; renderRef(); }); c.appendChild(open);
        var pop = el("div", "rf-pop"); pop.appendChild(el("span", "rf-pop-l", tr("rf.pop")));
        POP[k].forEach(function (w) { var b = el("button", "rf-pop-b", w); b.type = "button"; b.setAttribute("dir", "ltr"); b.addEventListener("click", function () { state.topic = k; state.q = w.toLowerCase(); r.input.value = w; renderRef(); }); pop.appendChild(b); });
        c.appendChild(pop); grid.appendChild(c);
      });
      r.idle.appendChild(grid);
      var g = el("a", "rf-game"); g.href = "/play/flex-quest.html#lab";
      var gi = el("span", "rf-game-ic"); gi.setAttribute("aria-hidden", "true"); gi.innerHTML = "<i></i><i></i><i></i><i></i>"; g.appendChild(gi); var gt = el("span", "rf-game-t"); gt.append(el("strong", null, tr("rf.game.t")), el("span", null, tr("rf.game.d")));
      g.append(gt, el("span", "rf-game-go", tr("rf.game.go"))); r.idle.appendChild(g); return;
    }
    var items = DATA.filter(matches);
    var head = el("div", "rf-head");
    var back = el("button", "rf-link", tr("rf.back")); back.type = "button"; back.addEventListener("click", function () { state.q = ""; state.topic = ""; r.input.value = ""; renderRef(); });
    head.append(el("p", "rf-count", tr("rf.count", { n: nf(items.length) })), back); r.res.appendChild(head);
    if (!items.length) {
      var none = el("div", "rf-none"); none.append(el("h3", null, tr("rf.none.h", { q: r.input.value.trim() })), el("p", null, tr("rf.none.p")));
      var cta = el("button", "rf-btn rf-run", tr("rf.none.cta")); cta.type = "button"; cta.addEventListener("click", function () { setMode("ask", true); ui.ta.value = r.input.value.trim(); ui.ta.focus(); }); none.appendChild(cta); r.res.appendChild(none); return;
    }
    var list = el("div", "rf-list"); items.forEach(function (e) { list.appendChild(entry(e)); }); r.res.appendChild(list);
  }

  /* ---------- ask pane: chat + artifact panel ---------- */
  var QMAX = 20;
  var chat = { msgs: [], busy: false, last: "", rec: null, cur: null, view: "p", dev: "d", hist: [] }, ui = {};
  var narrow = window.matchMedia ? window.matchMedia("(max-width: 999px)") : { matches: false };
  var quota = {
    get: function () { try { var q = JSON.parse(localStorage.getItem("fy-lab-q") || "{}"), d = new Date().toISOString().slice(0, 10); return q.d === d ? q.n | 0 : 0; } catch (e) { return 0; } },
    add: function () { try { localStorage.setItem("fy-lab-q", JSON.stringify({ d: new Date().toISOString().slice(0, 10), n: this.get() + 1 })); } catch (e) { /* private mode */ } }
  };
  var HL = /(&lt;!--[\s\S]*?--&gt;|\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(&lt;\/?[a-zA-Z][\w-]*)|([\w-]+)(?=\s*:(?!\/))|(\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|s|ms|deg)?\b)|\b(const|let|var|function|return|if|else|for|while|new|class|import|export|await|async|true|false|null)\b|(\s[\w:-]+)(?==)/g;
  function highlight(code) {
    var esc = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return esc.replace(HL, function (m, c, str, tag, prop, num, kw, attr) {
      var k = c ? "c" : str ? "s" : tag ? "t" : prop ? "p" : num ? "n" : kw ? "k" : attr ? "a" : ""; return k ? '<span class="hl-' + k + '">' + m + "</span>" : m;
    });
  }
  function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; }
  var IC = {
    btn: '<rect x="3" y="8" width="18" height="8" rx="4"/><path d="M8 12h8"/>', card: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 12h14M8 16h5"/>', nav: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9.5h18M6 7.3h1"/>', form: '<path d="M4 6h16M4 12h16M4 18h9"/><circle cx="18" cy="18" r="2"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>', desk: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>', phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>', dl: '<path d="M12 4v11m-5-4l5 5 5-5M5 20h14"/>', spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>', chev: '<path d="M9 6l6 6-6 6"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', check: '<path d="M5 12.5l4.5 4.5L19 7"/>'
  };
  // The preview gets a tiny safety reset (never shown in the code view): no sideways overflow, media never wider than the frame.
  function withBase(code) {
    var base = "<style>*,*::before,*::after{box-sizing:border-box}html,body{max-width:100%;overflow-x:hidden}img,svg,video,canvas,iframe{max-width:100%}</style>";
    return /<head[^>]*>/i.test(code) ? code.replace(/<head[^>]*>/i, function (h) { return h + base; }) : base + code;
  }
  function codeView(code) { var pre = el("pre", "cl-code"); pre.setAttribute("dir", "ltr"); pre.tabIndex = 0; var c = el("code"); c.innerHTML = highlight(code); pre.appendChild(c); return pre; }
  function lblBtn(cls, icon, key) { var b = el("button", cls); b.type = "button"; b.dataset.k = key; b.innerHTML = ico(icon) + '<span class="t"></span>'; b.querySelector(".t").textContent = tr(key); b.title = tr(key); return b; }
  function iconBtn(cls, icon, label) { var b = el("button", cls); b.type = "button"; b.innerHTML = ico(icon); b.setAttribute("aria-label", label); b.title = label; return b; }
  (function buildAsk() {
    var box = el("div", "cl"); box.setAttribute("data-state", "empty"); panes.ask.appendChild(box);
    var main = el("section", "cl-chat"), thread = el("div", "cl-thread"); thread.setAttribute("role", "log"); thread.setAttribute("aria-live", "polite");
    var comp = el("form", "cl-comp");
    var ta = el("textarea", "cl-ta"); ta.rows = 1; ta.maxLength = 400; ta.id = "rfAsk"; ta.setAttribute("aria-label", tr("rf.ask.l")); ta.placeholder = tr("rf.ask.p");
    var row = el("div", "cl-row"), meter = el("div", "cl-meter"); meter.innerHTML = '<span class="cl-mt"></span><i><b></b></i>';
    var mic = iconBtn("cl-ib cl-mic", IC.mic, tr("rf.mic")), go = iconBtn("cl-ib cl-send rf-go", IC.up, tr("rf.send")); go.type = "submit";
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) mic.hidden = true;
    row.append(mic, meter, go); var hintEl = el("p", "cl-hint"); hintEl.hidden = true; hintEl.setAttribute("role", "status"); comp.append(ta, hintEl, row);
    var sug = el("div", "cl-sug"), foot = el("p", "cl-foot", tr("rf.ask.note"));
    var top = el("div", "cl-top"), topT = el("span", "cl-top-t", tr("rf.chat.t")), nw = el("button", "cl-new"); nw.type = "button"; nw.innerHTML = ico('<path d="M12 5v14M5 12h14"/>') + '<span></span>'; nw.querySelector("span").textContent = tr("rf.chat.new");
    top.append(topT, nw);
    nw.addEventListener("click", function () { if (chat.busy) return; chat.msgs = []; chat.last = ""; chat.hist = []; chat.cur = null; ui.box.removeAttribute("data-art"); closeSheet(); renderThread(); ui.ta.focus({ preventScroll: true }); });
    main.append(top, thread, comp, sug, foot);
    /* artifact panel */
    var art = el("aside", "cl-art"); art.setAttribute("aria-label", tr("rf.preview"));
    var head = el("div", "cl-art-h"), xb = iconBtn("cl-x", IC.x, tr("rf.close")), at = el("div", "cl-art-t");
    var tabs = el("div", "cl-tabs"); tabs.setAttribute("role", "tablist");
    var bp = lblBtn("cl-tab", IC.eye, "rf.tab.prev"), bc = lblBtn("cl-tab", IC.code, "rf.tab.code"); bp.setAttribute("role", "tab"); bc.setAttribute("role", "tab"); tabs.append(bp, bc);
    var dev = el("div", "cl-seg"); dev.setAttribute("role", "group"); dev.setAttribute("aria-label", tr("rf.dev"));
    var bd = lblBtn("cl-sg", IC.desk, "rf.dev.d"), bph = lblBtn("cl-sg", IC.phone, "rf.dev.p"); dev.append(bd, bph);
    var cp = lblBtn("cl-tool", IC.copy, "rf.copy"), dl = lblBtn("cl-tool", IC.dl, "rf.dl"), tools = el("div", "cl-tools");
    tools.append(dev, cp, dl); head.append(xb, at, tabs, tools);
    var stage = el("div", "cl-stage"), prev = el("div", "cl-prev"), cv = el("div", "cl-cv"), load = el("div", "cl-load"); load.innerHTML = '<div class="cl-load-in"><i></i><i></i><i></i></div><p></p>';
    stage.append(prev, cv, load); art.append(head, stage); box.append(main, art);
    ui = { top: topT, nw: nw, hint: hintEl, dev: dev, box: box, thread: thread, ta: ta, go: go, mic: mic, foot: foot, sug: sug, art: art, at: at, bp: bp, bc: bc, bd: bd, bph: bph, cp: cp, dl: dl, xb: xb, prev: prev, cv: cv, load: load, meter: meter, tabs: tabs };
    var grow = function () { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 150) + "px"; };
    ta.addEventListener("input", grow);
    ta.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); comp.requestSubmit(); } });
    comp.addEventListener("submit", function (ev) { ev.preventDefault(); send(ta.value); });
    mic.addEventListener("click", function () {
      if (chat.rec) { chat.rec.stop(); return; }
      var r = new SR(); r.lang = L() === "en" ? "en-US" : "ar-EG"; r.interimResults = true; r.continuous = false; chat.rec = r; mic.classList.add("is-on"); ta.placeholder = tr("rf.mic.on");
      var base = ta.value ? ta.value + " " : "";
      r.onresult = function (e) { var t = ""; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; ta.value = base + t; grow(); };
      var end = function () { chat.rec = null; mic.classList.remove("is-on"); ta.placeholder = tr("rf.ask.p"); };
      r.onend = end; r.onerror = function (e) { end(); var c = e && e.error; hint(tr(c === "not-allowed" || c === "service-not-allowed" ? "rf.mic.deny" : c === "no-speech" ? "rf.mic.none" : "rf.mic.err")); }; try { r.start(); } catch (x) { end(); }
    });
    bp.onclick = function () { setView("p"); }; bc.onclick = function () { setView("c"); };
    bd.onclick = function () { setDev("d"); }; bph.onclick = function () { setDev("p"); };
    xb.onclick = closeSheet;
    cp.onclick = function () {
      if (!chat.cur) return; var done = function () { var t = cp.querySelector(".t"), sv = cp.querySelector("svg"); cp.classList.add("is-ok"); t.textContent = tr("rf.copied"); sv.innerHTML = IC.check; setTimeout(function () { cp.classList.remove("is-ok"); t.textContent = tr(cp.dataset.k); sv.innerHTML = IC.copy; }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(chat.cur.code).then(done, function () { copyText(cp, chat.cur.code); }); else copyText(cp, chat.cur.code);
    };
    dl.onclick = function () { if (!chat.cur) return; var u = URL.createObjectURL(new Blob([chat.cur.code], { type: "text/html" })), x = document.createElement("a"); x.href = u; x.download = "faybit-snippet.html"; document.body.appendChild(x); x.click(); x.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && art.getAttribute("data-sheet") === "open") closeSheet(); });
    setView("p"); setDev("d"); place(); if (narrow.addEventListener) narrow.addEventListener("change", place); renderSug(); renderThread(); paintMeter();
  })();
  function hint(t) { var h = ui.hint; h.textContent = t; h.hidden = false; clearTimeout(hint.t); hint.t = setTimeout(function () { h.hidden = true; }, 5000); }
  function paintMeter() {
    var n = quota.get(), left = Math.max(0, QMAX - n), m = ui.meter;
    m.querySelector(".cl-mt").textContent = tr("rf.quota").replace("{n}", left).replace("{m}", QMAX);
    m.querySelector("b").style.width = (left / QMAX * 100) + "%"; m.hidden = left > 5; m.setAttribute("data-low", left <= 3 ? "1" : "0"); m.title = tr("rf.quota.t");
  }
  function renderSug() {
    ui.sug.textContent = "";
    TL.examples[L()].slice(0, 4).forEach(function (x, i) { var b = el("button", "cl-chip"); b.type = "button"; b.innerHTML = '<span class="cl-ci">' + ico([IC.btn, IC.card, IC.nav, IC.form][i] || IC.spark) + "</span><span></span>"; b.lastChild.textContent = x; b.addEventListener("click", function () { send(x); }); ui.sug.appendChild(b); });
  }
  function setView(v) { chat.view = v; ui.bp.setAttribute("aria-selected", v === "p" ? "true" : "false"); ui.bc.setAttribute("aria-selected", v === "c" ? "true" : "false"); ui.prev.hidden = v !== "p"; ui.cv.hidden = v !== "c"; ui.art.setAttribute("data-view", v); }
  function setDev(d) { chat.dev = d; ui.bd.setAttribute("aria-pressed", d === "d" ? "true" : "false"); ui.bph.setAttribute("aria-pressed", d === "p" ? "true" : "false"); ui.prev.setAttribute("data-dev", d); }
  function closeSheet() { ui.art.removeAttribute("data-sheet"); document.documentElement.classList.remove("cl-lock"); }
  function openSheet() { if (!narrow.matches) return; place(); ui.art.setAttribute("data-sheet", "open"); document.documentElement.classList.add("cl-lock"); }
  // On phones/tablets the panel is a full-screen sheet; it must live on <body> so no transformed ancestor can trap or clip it.
  function place() { var want = narrow.matches ? document.body : ui.box; if (ui.art.parentNode !== want) want.appendChild(ui.art); if (!narrow.matches) closeSheet(); }
  function setLoad(on) { [ui.box, ui.art].forEach(function (n) { if (on) n.setAttribute("data-load", "1"); else n.removeAttribute("data-load"); }); }
  function showArt(m, open) {
    chat.cur = m; ui.at.textContent = m.title || tr("rf.preview"); ui.prev.textContent = ""; ui.cv.textContent = "";
    var wrap = el("div", "cl-dev"), f = el("iframe", "cl-frame"); f.setAttribute("sandbox", "allow-same-origin"); f.title = tr("rf.preview"); f.srcdoc = withBase(m.code);
    f.addEventListener("load", function () { ui.prev.classList.add("is-ready"); }); ui.prev.classList.remove("is-ready"); wrap.appendChild(f); ui.prev.appendChild(wrap); ui.cv.appendChild(codeView(m.code));
    ui.box.setAttribute("data-art", "1"); setLoad(false);
    [].forEach.call(ui.thread.querySelectorAll(".cl-artchip"), function (c) { c.setAttribute("aria-pressed", c._m === m ? "true" : "false"); });
    if (open) openSheet();
  }
  function renderThread() {
    var t = ui.thread; t.textContent = ""; ui.box.setAttribute("data-state", chat.msgs.length ? "active" : "empty");
    if (!chat.msgs.length) {
      var w = el("div", "cl-welcome"), mark = el("img", "cl-mark"); mark.src = "/assets/brand/logo-mark.svg"; mark.alt = ""; mark.width = 40; mark.height = 40;
      w.append(mark, el("h2", null, tr("rf.chat.h")), el("p", null, tr("rf.chat.sub"))); t.appendChild(w); return;
    }
    chat.msgs.forEach(function (m) { t.appendChild(msgNode(m)); });
  }
  function reveal(p, text) {
    var words = text.split(/(\s+)/), i = 0; p.textContent = "";
    words.forEach(function (w) { if (!w.trim()) { p.appendChild(document.createTextNode(w)); return; } var s = el("span", "cl-w", w); s.style.animationDelay = Math.min(i++ * 28, 900) + "ms"; p.appendChild(s); });
  }
  function msgNode(m) {
    if (m.role === "user") { var u = el("div", "cl-msg cl-user"); u.appendChild(el("div", "cl-bub", m.text)); return u; }
    var a = el("div", "cl-msg cl-bot"), av = el("img", "cl-av"); av.src = "/assets/brand/logo-mark.svg"; av.alt = ""; av.width = 26; av.height = 26; a.appendChild(av);
    var body = el("div", "cl-body"); a.appendChild(body);
    if (m.pending) { var tp = el("div", "cl-typing"); tp.innerHTML = "<i></i><i></i><i></i>"; body.append(tp, el("p", "cl-status", tr("rf.thinking"))); return a; }
    var txt = el("p", "cl-text"); body.appendChild(txt);
    var msg = m.none ? tr("rf.ask.nomatch") : m.err ? tr(m.err) : (m.note || (m.ai ? tr("rf.done") : tr("rf.done.local")));
    if (m.fresh) { reveal(txt, msg); m.fresh = false; a.classList.add("is-new"); } else txt.textContent = msg;
    if (m.retry) {
      var acts = el("div", "cl-acts"), rb = el("button", "cl-act", tr("rf.retry")); rb.type = "button"; rb.onclick = function () { send(m.retry); }; acts.appendChild(rb);
      if (m.tpl) { var tb = el("button", "cl-act cl-act-2", tr("rf.usetpl")); tb.type = "button"; tb.onclick = function () { sendLocal(m.retry); }; acts.appendChild(tb); }
      body.appendChild(acts);
    }
    if (m.code) {
      var chip = el("button", "cl-artchip"); chip.type = "button"; chip._m = m; chip.setAttribute("aria-pressed", m === chat.cur ? "true" : "false");
      chip.innerHTML = '<span class="cl-ac-i">' + ico(IC.code) + '</span><span class="cl-ac-t"></span><span class="cl-ac-k"></span><span class="cl-ac-c">' + ico(IC.chev) + "</span>";
      chip.querySelector(".cl-ac-t").textContent = m.title; chip.querySelector(".cl-ac-k").textContent = "HTML · " + tr("rf.tab.prev");
      chip.onclick = function () { showArt(m, true); }; body.appendChild(chip);
    }
    return a;
  }
  function sendLocal(text) {
    var lang = /[\u0600-\u06FF]/.test(text) ? "ar" : "en", l = TL.local(text, lang); if (!l) return;
    var m = { role: "bot", code: l.code, ai: false, note: tr("rf.done.local"), title: text.length > 44 ? text.slice(0, 42) + "…" : text, fresh: true };
    chat.msgs.push(m); chat.last = l.code; renderThread(); showArt(m, true); scrollEnd();
  }
  function scrollEnd() { var t = ui.thread; if (t.scrollTo) t.scrollTo({ top: t.scrollHeight, behavior: "smooth" }); else t.scrollTop = t.scrollHeight; }
  function send(text) {
    text = String(text || "").trim(); if (chat.busy || text.length < 2) { ui.ta.focus(); return; }
    var title = text.length > 44 ? text.slice(0, 42) + "…" : text, lang = /[\u0600-\u06FF]/.test(text) ? "ar" : "en", useAI = quota.get() < QMAX;
    chat.busy = true; ui.go.disabled = true; ui.ta.value = ""; ui.ta.style.height = "auto";
    chat.msgs.push({ role: "user", text: text }); var pend = { role: "bot", pending: true }; chat.msgs.push(pend);
    renderThread(); scrollEnd(); ui.load.querySelector("p").textContent = tr("rf.thinking"); setLoad(true);
    var done = function (r) {
      chat.busy = false; ui.go.disabled = false; setLoad(false);
      var i = chat.msgs.indexOf(pend), m = chat.msgs[i] = r.none ? { role: "bot", none: true, fresh: true } : { role: "bot", code: r.code || "", note: r.note, ai: r.ai, err: r.err, retry: r.retry, tpl: r.tpl, title: title, fresh: true };
      if (m.code) { chat.last = m.code; chat.hist.push(text); }
      renderThread(); if (m.code) showArt(m, true); scrollEnd(); paintMeter(); if (!narrow.matches) ui.ta.focus({ preventScroll: true });
    };
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 40000), t0 = Date.now();
    var settle = function (r) { setTimeout(function () { done(r); }, Math.max(0, 600 - (Date.now() - t0))); };
    var offline = function (why) { var l = TL.local(text, lang); settle(l && !chat.last ? { code: l.code, ai: false, note: why ? tr(why) : "" } : l ? { code: l.code, ai: false, note: why ? tr(why) : "" } : { none: true }); };
    if (!useAI) { offline("rf.quota.out"); return; }
    fetch("/api/code", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: text, lang: lang, code: chat.last || undefined, history: chat.last ? chat.hist.slice(-4) : undefined }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (r.status === 429) { var e = new Error("rate"); e.rate = 1; throw e; } if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function (j) { if (!j || (!j.code && !j.note)) throw new Error("empty"); quota.add(); settle({ code: j.code, note: j.note, ai: true }); })
      .catch(function (e) { if (e && e.rate) settle({ err: "rf.rate" }); else settle({ err: "rf.ai.fail", retry: text, tpl: !!TL.local(text, lang) }); })
      .then(function () { clearTimeout(t); });
  }

  /* ---------- language + boot ---------- */
  function relabel() {
    MODES.forEach(function (m) { modeBtns[m].querySelector(".rf-mode-t").textContent = tr("rf.m." + m); modeBtns[m].querySelector(".rf-mode-s").textContent = tr("rf.m." + m + ".s"); });
    ui.top.textContent = tr("rf.chat.t"); ui.nw.querySelector("span").textContent = tr("rf.chat.new"); refEl.input.placeholder = tr("rf.search.p"); ui.ta.placeholder = tr("rf.ask.p"); ui.foot.textContent = tr("rf.ask.note"); renderSug(); paintMeter(); ui.xb.setAttribute("aria-label", tr("rf.close")); [].forEach.call(ui.art.querySelectorAll("[data-k]"), function (n) { n.querySelector(".t").textContent = tr(n.dataset.k); n.title = tr(n.dataset.k); }); ui.ta.setAttribute("aria-label", tr("rf.ask.l")); renderThread(); renderRef();
  }
  window.addEventListener("fayad:langchange", relabel);
  var h = location.hash.slice(1);
  if (/^(html|css|js)$/.test(h)) { state.topic = h; h = "ref"; }
  F.i18n.apply(); renderRef(); setMode(MODES.indexOf(h) > -1 ? h : "ask", false);
  try { var qp = new URLSearchParams(location.search).get("q"); if (qp && refEl.input) { refEl.input.value = qp; refEl.input.dispatchEvent(new Event("input", { bubbles: true })); } } catch (e) {}
})();
