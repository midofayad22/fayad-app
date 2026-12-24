/* FAYBIT Code Lab: reference search, AI/offline code assistant, Grid and Flexbox builders. */
(function () {
  var F = window.FAYAD, DATA = window.FAYBIT_REF || [];
  if (!F || !F.i18n) return;
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var LABEL = { html: "HTML", css: "CSS", js: "JavaScript" };
  F.i18n.extend({
    ar: { "nav.home": "الرئيسية", "nav.courses": "المسارات", "nav.about": "عن المنصة", "nav.label": "التنقل الرئيسي", "rf.kicker": "المرجع السريع", "rf.h1": "كل ما تحتاجه من HTML وCSS وJavaScript في مكان واحد", "rf.lead": "وسوم وخصائص ودوال، كل واحدة بشرح مختصر ومثال جاهز للنسخ. ابحث، انسخ، وشغّل المثال مباشرة.", "rf.search.l": "ابحث في المرجع", "rf.search.p": "flex, fetch, <a>, margin…", "rf.all": "الكل", "rf.empty": "لا توجد نتائج. جرّب كلمة أخرى.", "rf.copy": "نسخ", "rf.copied": "تم النسخ", "rf.run": "تشغيل", "rf.out": "الناتج", "rf.preview": "معاينة", "rf.count": "{n} عنصر", "rf.noout": "(لا ناتج)", "menu.ref": "المرجع السريع" },
    en: { "menu.game": "Games", "ft.tag": "An independent platform for learning web development in Arabic and English.", "ft.learnH": "Learn", "ft.platH": "Platform", "ft.settings": "Settings", "menu.profile": "Profile", "menu.dashboard": "Progress dashboard", "ft.learn": "Courses", "rf.kicker": "Quick reference", "rf.h1": "Everything you need from HTML, CSS and JavaScript in one place", "rf.lead": "Tags, properties and functions, each with a short explanation and a ready-to-copy example. Search, copy, and run the example right here.", "rf.search.l": "Search the reference", "rf.search.p": "flex, fetch, <a>, margin…", "rf.all": "All", "rf.empty": "No results. Try another word.", "rf.copy": "Copy", "rf.copied": "Copied", "rf.run": "Run", "rf.out": "Output", "rf.preview": "Preview", "rf.count": "{n} entries", "rf.noout": "(no output)", "menu.ref": "Quick reference" }
  });  F.i18n.extend({
    ar: {
      "rf.kicker": "مختبر الكود", "rf.h1": "ابحث، اطلب، وخُذ الكود جاهزًا",
      "rf.lead": "مرجع HTML وCSS وJavaScript بأمثلة تعمل، ومساعد يكتب لك الكود حسب طلبك مع معاينة ونسخ بضغطة.",
      "rf.m.ref": "المرجع", "rf.m.ask": "اطلب كود",
      "rf.search.l": "ابحث في المرجع", "rf.search.p": "ابحث: flex, fetch, <a>, margin…", "rf.clear": "مسح",
      "rf.idle.h": "ابدأ من قسم أو اكتب ما تبحث عنه", "rf.cat.n": "{n} مدخلًا", "rf.pop": "الأكثر بحثًا", "rf.chat.h": "ماذا تريد أن تبني اليوم؟", "rf.chat.sub": "صف الشكل أو الوظيفة بالعربية أو الإنجليزية، وسأكتب لك الكود مع معاينة حيّة.", "rf.send": "إرسال", "rf.mic": "إدخال صوتي", "rf.mic.on": "أتحدث الآن… أنا أسمعك", "rf.thinking": "أكتب الكود…", "rf.done": "تفضّل، هذا ما طلبته.", "rf.done.local": "هذا قالب جاهز من FAYBIT يناسب طلبك.", "rf.game.t": "تتعلم Grid وFlexbox بالتجربة؟", "rf.game.d": "العب Layout Harbor: 58 مرحلة ومحاكي يكتب لك الكود.", "rf.game.go": "افتح اللعبة",
      "rf.cat.html": "وسوم الصفحة وهيكلها", "rf.cat.css": "الشكل والتخطيط والحركة", "rf.cat.js": "المنطق والبيانات والتفاعل",
      "rf.count": "{n} نتيجة", "rf.back": "كل الأقسام", "rf.copy": "نسخ", "rf.copied": "تم النسخ ✓", "rf.run": "تشغيل", "rf.preview": "معاينة", "rf.noout": "(لا يوجد ناتج)",
      "rf.none.h": "لا توجد نتيجة لـ «{q}»", "rf.none.p": "جرّب كلمة أخرى، أو اطلب من المساعد أن يكتب لك الكود.", "rf.none.cta": "اطلب كود لهذا",
      "rf.ask.l": "صف ما تريده بالعربية أو الإنجليزية", "rf.ask.p": "مثال: بطاقة منتج بصورة وسعر وزر", "rf.ask.go": "ولّد الكود", "rf.ask.busy": "جارٍ كتابة الكود…",
      "rf.ask.try": "جرّب:", "rf.ask.empty": "اكتب ما تحتاجه وسأكتب لك الكود هنا، مع معاينة ونسخ بضغطة.",
      "rf.ask.ai": "كتبه الذكاء الاصطناعي", "rf.ask.local": "قالب جاهز من FAYBIT (المساعد غير متاح الآن)", "rf.ask.nomatch": "لم أفهم الطلب بعد. جرّب وصفًا مثل: «زر»، «بطاقة»، «نموذج تسجيل دخول» أو «جريد بـ 3 أعمدة».",
      "rf.ask.note": "المعاينة تعرض الشكل فقط. راجع الكود قبل استخدامه في مشروعك.", "rf.tab.prev": "المعاينة", "rf.tab.code": "الكود", "rf.dl": "تنزيل .html"
    },
    en: {
      "rf.kicker": "Code Lab", "rf.h1": "Search, ask, and take the code ready-made",
      "rf.lead": "An HTML, CSS and JavaScript reference with working examples, and an assistant that writes code from your request, with a preview and one-click copy.",
      "rf.m.ref": "Reference", "rf.m.ask": "Ask for code",
      "rf.search.l": "Search the reference", "rf.search.p": "Search: flex, fetch, <a>, margin…", "rf.clear": "Clear",
      "rf.idle.h": "Pick a section or type what you need", "rf.cat.n": "{n} entries", "rf.pop": "Popular", "rf.chat.h": "What do you want to build today?", "rf.chat.sub": "Describe the look or the behaviour in Arabic or English and I will write the code with a live preview.", "rf.send": "Send", "rf.mic": "Voice input", "rf.mic.on": "Listening… go ahead", "rf.thinking": "Writing the code…", "rf.done": "Here you go.", "rf.done.local": "A ready-made FAYBIT template that matches your request.", "rf.game.t": "Learning Grid and Flexbox by doing?", "rf.game.d": "Play Layout Harbor: 58 levels and a simulator that writes the code for you.", "rf.game.go": "Open the game",
      "rf.cat.html": "Page elements and structure", "rf.cat.css": "Look, layout and motion", "rf.cat.js": "Logic, data and interaction",
      "rf.count": "{n} results", "rf.back": "All sections", "rf.copy": "Copy", "rf.copied": "Copied ✓", "rf.run": "Run", "rf.preview": "Preview", "rf.noout": "(no output)",
      "rf.none.h": "Nothing found for “{q}”", "rf.none.p": "Try another word, or ask the assistant to write the code.", "rf.none.cta": "Ask for code",
      "rf.ask.l": "Describe what you want in Arabic or English", "rf.ask.p": "Example: a product card with image, price and a button", "rf.ask.go": "Generate code", "rf.ask.busy": "Writing the code…",
      "rf.ask.try": "Try:", "rf.ask.empty": "Describe what you need and the code appears here, with a preview and one-click copy.",
      "rf.ask.ai": "Written by AI", "rf.ask.local": "FAYBIT ready-made template (assistant unavailable right now)", "rf.ask.nomatch": "I couldn't match that yet. Try something like “button”, “card”, “login form” or “grid with 3 columns”.",
      "rf.ask.note": "The preview shows the look only. Review the code before using it in your project.", "rf.tab.prev": "Preview", "rf.tab.code": "Code", "rf.dl": "Download .html"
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
    b.innerHTML = svg(m); b.appendChild(el("span", null, tr("rf.m." + m))); b.dataset.k = "rf.m." + m;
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
      var g = el("a", "rf-game"); g.href = "/play/flex-quest.html";
      var gt = el("span", "rf-game-t"); gt.append(el("strong", null, tr("rf.game.t")), el("span", null, tr("rf.game.d")));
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

  /* ---------- ask pane: a chat ---------- */
  var chat = { msgs: [], busy: false, last: "", rec: null }, ui = {};
  var HL = /(&lt;!--[\s\S]*?--&gt;|\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(&lt;\/?[a-zA-Z][\w-]*)|([\w-]+)(?=\s*:(?!\/))|(\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|s|ms|deg)?\b)|\b(const|let|var|function|return|if|else|for|while|new|class|import|export|await|async|true|false|null)\b|(\s[\w:-]+)(?==)/g;
  function highlight(code) {
    var esc = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return esc.replace(HL, function (m, c, str, tag, prop, num, kw, attr) {
      var k = c ? "c" : str ? "s" : tag ? "t" : prop ? "p" : num ? "n" : kw ? "k" : attr ? "a" : ""; return k ? '<span class="hl-' + k + '">' + m + "</span>" : m;
    });
  }
  var codeView = function (code) {
    var pre = el("pre", "cl-code"); pre.setAttribute("dir", "ltr"); pre.tabIndex = 0; var c = el("code"); c.innerHTML = highlight(code); pre.appendChild(c); return pre;
  };
  function framePreview(code) {
    var f = el("iframe", "cl-frame"); f.setAttribute("sandbox", "allow-same-origin"); f.title = tr("rf.preview"); f.setAttribute("scrolling", "no"); f.srcdoc = code;
    f.addEventListener("load", function () {
      try { var d = f.contentDocument, h = Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0); f.style.height = Math.min(Math.max(h + 2, 120), 560) + "px"; } catch (e) { f.style.height = "320px"; }
      f.closest(".cl-prev") && f.closest(".cl-prev").classList.add("is-ready"); if (ui.thread && ui.thread.scrollHeight - ui.thread.scrollTop - ui.thread.clientHeight < 420) scrollEnd();
    });
    return f;
  }
  (function buildAsk() {
    var p = panes.ask, box = el("div", "cl"); p.appendChild(box);
    var thread = el("div", "cl-thread"); thread.setAttribute("role", "log"); thread.setAttribute("aria-live", "polite");
    var comp = el("form", "cl-comp");
    var ta = el("textarea", "cl-ta"); ta.rows = 1; ta.maxLength = 400; ta.id = "rfAsk"; ta.setAttribute("aria-label", tr("rf.ask.l")); ta.placeholder = tr("rf.ask.p");
    var mic = el("button", "cl-ib cl-mic"); mic.type = "button"; mic.setAttribute("aria-label", tr("rf.mic"));
    mic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
    var go = el("button", "cl-ib cl-send rf-go"); go.type = "submit"; go.setAttribute("aria-label", tr("rf.send"));
    go.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) mic.hidden = true;
    comp.append(ta, mic, go);
    var foot = el("p", "cl-foot", tr("rf.ask.note"));
    box.append(thread, comp, foot);
    ui = { box: box, thread: thread, ta: ta, go: go, mic: mic, foot: foot };
    var grow = function () { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 160) + "px"; };
    ta.addEventListener("input", grow);
    ta.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) { ev.preventDefault(); comp.requestSubmit(); } });
    comp.addEventListener("submit", function (ev) { ev.preventDefault(); send(ta.value); });
    mic.addEventListener("click", function () {
      if (chat.rec) { chat.rec.stop(); return; }
      var r = new SR(); r.lang = L() === "en" ? "en-US" : "ar-EG"; r.interimResults = true; r.continuous = false; chat.rec = r; mic.classList.add("is-on"); ta.placeholder = tr("rf.mic.on");
      var base = ta.value ? ta.value + " " : "";
      r.onresult = function (e) { var t = ""; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; ta.value = base + t; grow(); };
      var end = function () { chat.rec = null; mic.classList.remove("is-on"); ta.placeholder = tr("rf.ask.p"); };
      r.onend = end; r.onerror = end; try { r.start(); } catch (x) { end(); }
    });
    renderThread();
  })();
  function renderThread() {
    var t = ui.thread; t.textContent = "";
    if (!chat.msgs.length) {
      var w = el("div", "cl-welcome");
      var mark = el("img", "cl-mark"); mark.src = "/assets/brand/logo-mark.svg"; mark.alt = ""; mark.width = 44; mark.height = 44;
      w.append(mark, el("h2", null, tr("rf.chat.h")), el("p", null, tr("rf.chat.sub")));
      var sug = el("div", "cl-sug"); TL.examples[L()].slice(0, 6).forEach(function (x) { var b = el("button", "cl-chip", x); b.type = "button"; b.addEventListener("click", function () { send(x); }); sug.appendChild(b); });
      w.appendChild(sug); t.appendChild(w); return;
    }
    chat.msgs.forEach(function (m) { t.appendChild(msgNode(m)); });
  }
  function msgNode(m) {
    if (m.role === "user") { var u = el("div", "cl-msg cl-user"); u.appendChild(el("div", "cl-bub", m.text)); return u; }
    var a = el("div", "cl-msg cl-bot"); var av = el("img", "cl-av"); av.src = "/assets/brand/logo-mark.svg"; av.alt = ""; av.width = 28; av.height = 28; a.appendChild(av);
    var body = el("div", "cl-body"); a.appendChild(body);
    if (m.pending) { var tp = el("div", "cl-typing"); tp.innerHTML = "<i></i><i></i><i></i>"; body.append(tp, el("p", "cl-status", tr("rf.thinking")));
      var sk = el("div", "cl-skel"); sk.innerHTML = "<span></span><span></span><span></span>"; body.appendChild(sk); return a; }
    if (m.none) { body.appendChild(el("p", "cl-text", tr("rf.ask.nomatch"))); return a; }
    body.appendChild(el("p", "cl-text", m.ai ? tr("rf.done") : tr("rf.done.local")));
    var res = el("div", "cl-res");
    var bar = el("div", "cl-bar"), tabs = el("div", "cl-tabs"); tabs.setAttribute("role", "tablist");
    var bp = el("button", "cl-tab", tr("rf.tab.prev")), bc = el("button", "cl-tab", tr("rf.tab.code")); bp.type = bc.type = "button"; bp.setAttribute("role", "tab"); bc.setAttribute("role", "tab"); tabs.append(bp, bc);
    var tools = el("div", "cl-tools"), cp = el("button", "cl-tool", tr("rf.copy")); cp.type = "button"; cp.onclick = function () { copyText(cp, m.code); };
    var dl = el("button", "cl-tool", tr("rf.dl")); dl.type = "button"; dl.onclick = function () { var u = URL.createObjectURL(new Blob([m.code], { type: "text/html" })), x = document.createElement("a"); x.href = u; x.download = "faybit-snippet.html"; document.body.appendChild(x); x.click(); x.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); };
    tools.append(cp, dl); bar.append(tabs, tools);
    var prev = el("div", "cl-prev"), chrome = el("div", "cl-chrome"); chrome.innerHTML = "<i></i><i></i><i></i><span></span>"; prev.append(chrome, framePreview(m.code), el("div", "cl-sheen"));
    var cv = el("div", "cl-cv"); cv.appendChild(codeView(m.code));
    var sel = function (w) { bp.setAttribute("aria-selected", w === "p" ? "true" : "false"); bc.setAttribute("aria-selected", w === "c" ? "true" : "false"); prev.hidden = w !== "p"; cv.hidden = w !== "c"; };
    bp.onclick = function () { sel("p"); }; bc.onclick = function () { sel("c"); }; sel("p");
    res.append(bar, prev, cv); body.appendChild(res); return a;
  }
  function scrollEnd() { var t = ui.thread; if (t.scrollTo) t.scrollTo({ top: t.scrollHeight, behavior: "smooth" }); else t.scrollTop = t.scrollHeight; }
  function send(text) {
    text = String(text || "").trim(); if (chat.busy || text.length < 2) { ui.ta.focus(); return; }
    chat.busy = true; ui.go.disabled = true; ui.ta.value = ""; ui.ta.style.height = "auto";
    chat.msgs.push({ role: "user", text: text }); var pend = { role: "bot", pending: true }; chat.msgs.push(pend);
    renderThread(); scrollEnd();
    var lang = /[\u0600-\u06FF]/.test(text) ? "ar" : "en";
    var done = function (r) { chat.busy = false; ui.go.disabled = false; var i = chat.msgs.indexOf(pend); chat.msgs[i] = r.none ? { role: "bot", none: true } : { role: "bot", code: r.code, ai: r.ai }; if (r.code) chat.last = r.code; renderThread(); var last = ui.thread.lastElementChild; if (last) last.classList.add("is-new"); scrollEnd(); ui.ta.focus({ preventScroll: true }); };
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 30000), t0 = Date.now();
    var settle = function (r) { var wait = Math.max(0, 700 - (Date.now() - t0)); setTimeout(function () { done(r); }, wait); }; // never flash: the loading state is visible for at least 0.7s
    fetch("/api/code", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: text, lang: lang, code: chat.last || undefined }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function (j) { if (!j || !j.code) throw new Error("empty"); settle({ code: j.code, ai: true }); })
      .catch(function () { var l = TL.local(text, lang); settle(l ? { code: l.code, ai: false } : { none: true }); })
      .then(function () { clearTimeout(t); });
  }

  /* ---------- language + boot ---------- */
  function relabel() {
    MODES.forEach(function (m) { modeBtns[m].lastChild.textContent = tr("rf.m." + m); });
    refEl.input.placeholder = tr("rf.search.p"); ui.ta.placeholder = tr("rf.ask.p"); ui.foot.textContent = tr("rf.ask.note"); ui.ta.setAttribute("aria-label", tr("rf.ask.l")); renderThread(); renderRef();
  }
  window.addEventListener("fayad:langchange", relabel);
  var h = location.hash.slice(1);
  if (/^(html|css|js)$/.test(h)) { state.topic = h; h = "ref"; }
  F.i18n.apply(); renderRef(); setMode(MODES.indexOf(h) > -1 ? h : "ask", false);
})();
