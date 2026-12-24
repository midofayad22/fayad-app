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
      "rf.lead": "مرجع HTML وCSS وJavaScript بأمثلة تعمل، ومساعد يكتب لك الكود حسب طلبك، وأدوات Grid وFlexbox ترى فيها النتيجة قبل أن تنسخ.",
      "rf.m.ref": "المرجع", "rf.m.ask": "اطلب كود", "rf.m.grid": "Grid", "rf.m.flex": "Flexbox",
      "rf.search.l": "ابحث في المرجع", "rf.search.p": "ابحث: flex, fetch, <a>, margin…", "rf.clear": "مسح",
      "rf.idle.h": "ابدأ من قسم أو اكتب ما تبحث عنه", "rf.cat.n": "{n} مدخلًا", "rf.pop": "الأكثر بحثًا",
      "rf.cat.html": "وسوم الصفحة وهيكلها", "rf.cat.css": "الشكل والتخطيط والحركة", "rf.cat.js": "المنطق والبيانات والتفاعل",
      "rf.count": "{n} نتيجة", "rf.back": "كل الأقسام", "rf.copy": "نسخ", "rf.copied": "تم النسخ ✓", "rf.run": "تشغيل", "rf.preview": "معاينة", "rf.noout": "(لا يوجد ناتج)",
      "rf.none.h": "لا توجد نتيجة لـ «{q}»", "rf.none.p": "جرّب كلمة أخرى، أو اطلب من المساعد أن يكتب لك الكود.", "rf.none.cta": "اطلب كود لهذا",
      "rf.ask.l": "صف ما تريده بالعربية أو الإنجليزية", "rf.ask.p": "مثال: بطاقة منتج بصورة وسعر وزر", "rf.ask.go": "ولّد الكود", "rf.ask.busy": "جارٍ كتابة الكود…",
      "rf.ask.try": "جرّب:", "rf.ask.empty": "اكتب ما تحتاجه وسأكتب لك الكود هنا، مع معاينة ونسخ بضغطة.",
      "rf.ask.ai": "كتبه الذكاء الاصطناعي", "rf.ask.local": "قالب جاهز من FAYBIT (المساعد غير متاح الآن)", "rf.ask.nomatch": "لم أفهم الطلب بعد. جرّب وصفًا مثل: «زر»، «بطاقة»، «نموذج تسجيل دخول» أو «جريد بـ 3 أعمدة».",
      "rf.ask.note": "المعاينة تعرض الشكل فقط. راجع الكود قبل استخدامه في مشروعك.", "rf.tab.prev": "المعاينة", "rf.tab.code": "الكود", "rf.dl": "تنزيل .html",
      "rf.g.cols": "الأعمدة", "rf.g.items": "العناصر", "rf.g.gap": "المسافة", "rf.g.mode": "النمط", "rf.g.equal": "أعمدة متساوية", "rf.g.fit": "تلقائي (auto-fit)", "rf.g.side": "شريط جانبي + محتوى", "rf.g.holy": "ثلاثة أعمدة (200 / مرن / 200)", "rf.g.min": "أقل عرض",
      "rf.g.ji": "محاذاة أفقية", "rf.g.ai": "محاذاة رأسية", "rf.f.dir": "الاتجاه", "rf.f.wrap": "الالتفاف", "rf.f.jc": "توزيع على المحور الرئيسي", "rf.f.ai": "محاذاة على المحور الآخر",
      "rf.out.css": "CSS", "rf.out.html": "HTML", "rf.out.all": "ملف كامل", "rf.build.h": "التحكم", "rf.build.out": "النتيجة"
    },
    en: {
      "rf.kicker": "Code Lab", "rf.h1": "Search, ask, and take the code ready-made",
      "rf.lead": "An HTML, CSS and JavaScript reference with working examples, an assistant that writes code from your request, and Grid and Flexbox builders that show the result before you copy.",
      "rf.m.ref": "Reference", "rf.m.ask": "Ask for code", "rf.m.grid": "Grid", "rf.m.flex": "Flexbox",
      "rf.search.l": "Search the reference", "rf.search.p": "Search: flex, fetch, <a>, margin…", "rf.clear": "Clear",
      "rf.idle.h": "Pick a section or type what you need", "rf.cat.n": "{n} entries", "rf.pop": "Popular",
      "rf.cat.html": "Page elements and structure", "rf.cat.css": "Look, layout and motion", "rf.cat.js": "Logic, data and interaction",
      "rf.count": "{n} results", "rf.back": "All sections", "rf.copy": "Copy", "rf.copied": "Copied ✓", "rf.run": "Run", "rf.preview": "Preview", "rf.noout": "(no output)",
      "rf.none.h": "Nothing found for “{q}”", "rf.none.p": "Try another word, or ask the assistant to write the code.", "rf.none.cta": "Ask for code",
      "rf.ask.l": "Describe what you want in Arabic or English", "rf.ask.p": "Example: a product card with image, price and a button", "rf.ask.go": "Generate code", "rf.ask.busy": "Writing the code…",
      "rf.ask.try": "Try:", "rf.ask.empty": "Describe what you need and the code appears here, with a preview and one-click copy.",
      "rf.ask.ai": "Written by AI", "rf.ask.local": "FAYBIT ready-made template (assistant unavailable right now)", "rf.ask.nomatch": "I couldn't match that yet. Try something like “button”, “card”, “login form” or “grid with 3 columns”.",
      "rf.ask.note": "The preview shows the look only. Review the code before using it in your project.", "rf.tab.prev": "Preview", "rf.tab.code": "Code", "rf.dl": "Download .html",
      "rf.g.cols": "Columns", "rf.g.items": "Items", "rf.g.gap": "Gap", "rf.g.mode": "Layout", "rf.g.equal": "Equal columns", "rf.g.fit": "Auto-fit", "rf.g.side": "Sidebar + content", "rf.g.holy": "Three columns (200 / flexible / 200)", "rf.g.min": "Min width",
      "rf.g.ji": "Horizontal alignment", "rf.g.ai": "Vertical alignment", "rf.f.dir": "Direction", "rf.f.wrap": "Wrap", "rf.f.jc": "Main-axis distribution", "rf.f.ai": "Cross-axis alignment",
      "rf.out.css": "CSS", "rf.out.html": "HTML", "rf.out.all": "Full file", "rf.build.h": "Controls", "rf.build.out": "Result"
    }
  });
  var TL = window.FAYBIT_TOOLS, NORUN = { "querySelector()": 1, "addEventListener()": 1, "localStorage": 1, "<video> / <audio>": 1, "fetch()": 1 };
  var L = function () { return document.documentElement.lang === "en" ? "en" : "ar"; };
  var tr = function (k, v) { return F.i18n.t(k, v); };
  var nf = function (n) { return new Intl.NumberFormat(L() === "en" ? "en" : "ar-EG").format(n); };
  var ICON = {
    ref: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h6M8 11h6"/>',
    ask: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15v4M17 17h4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    flex: '<rect x="3" y="6" width="5" height="12" rx="1.5"/><rect x="10" y="6" width="5" height="8" rx="1.5"/><rect x="17" y="6" width="4" height="12" rx="1.5"/>',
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
  var MODES = ["ref", "ask", "grid", "flex"], panes = {}, modeBtns = {}, mode = "ref";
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
      r.idle.appendChild(grid); return;
    }
    var items = DATA.filter(matches);
    var head = el("div", "rf-head");
    var back = el("button", "rf-link", tr("rf.back")); back.type = "button"; back.addEventListener("click", function () { state.q = ""; state.topic = ""; r.input.value = ""; renderRef(); });
    head.append(el("p", "rf-count", tr("rf.count", { n: nf(items.length) })), back); r.res.appendChild(head);
    if (!items.length) {
      var none = el("div", "rf-none"); none.append(el("h3", null, tr("rf.none.h", { q: r.input.value.trim() })), el("p", null, tr("rf.none.p")));
      var cta = el("button", "rf-btn rf-run", tr("rf.none.cta")); cta.type = "button"; cta.addEventListener("click", function () { askEl.input.value = r.input.value.trim(); setMode("ask", true); askEl.input.focus(); }); none.appendChild(cta); r.res.appendChild(none); return;
    }
    var list = el("div", "rf-list"); items.forEach(function (e) { list.appendChild(entry(e)); }); r.res.appendChild(list);
  }

  /* ---------- ask pane ---------- */
  var askEl = {}, busy = false;
  (function buildAsk() {
    var p = panes.ask, wrap = el("div", "rf-two");
    var side = el("div", "rf-card");
    var lab = el("label", "rf-lab", tr("rf.ask.l")); lab.htmlFor = "rfAsk"; lab.dataset.i18n = "rf.ask.l";
    var ta = el("textarea", "rf-ta"); ta.id = "rfAsk"; ta.rows = 4; ta.maxLength = 400; ta.placeholder = tr("rf.ask.p");
    var go = el("button", "rf-btn rf-go", tr("rf.ask.go")); go.type = "button";
    var tryRow = el("div", "rf-try"); tryRow.appendChild(el("span", "rf-pop-l", tr("rf.ask.try")));
    side.append(lab, ta, go, tryRow);
    var out = el("div", "rf-card rf-answer"); out.setAttribute("aria-live", "polite");
    wrap.append(side, out); p.appendChild(wrap);
    askEl = { input: ta, go: go, out: out, tryRow: tryRow };
    go.addEventListener("click", ask);
    ta.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); ask(); } });
    showEmpty(); fillTry();
  })();
  function fillTry() {
    var row = askEl.tryRow; [].slice.call(row.querySelectorAll(".rf-pop-b")).forEach(function (n) { n.remove(); });
    TL.examples[L()].forEach(function (x) { var b = el("button", "rf-pop-b", x); b.type = "button"; b.addEventListener("click", function () { askEl.input.value = x; ask(); }); row.appendChild(b); });
  }
  function showEmpty() { askEl.out.textContent = ""; askEl.out.appendChild(el("p", "rf-empty", tr("rf.ask.empty"))); }
  function ask() {
    if (busy) return; var q = askEl.input.value.trim(); if (q.length < 2) { askEl.input.focus(); return; }
    busy = true; askEl.go.disabled = true; askEl.go.textContent = tr("rf.ask.busy");
    var lang = /[\u0600-\u06FF]/.test(q) ? "ar" : "en";
    var finish = function (res) { busy = false; askEl.go.disabled = false; askEl.go.textContent = tr("rf.ask.go"); showAnswer(res); };
    var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);
    fetch("/api/code", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: q, lang: lang }), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function (j) { if (!j || !j.code) throw new Error("empty"); finish({ code: j.code, ai: true }); })
      .catch(function () { var l = TL.local(q, lang); finish(l ? { code: l.code, ai: false } : { none: true }); })
      .then(function () { clearTimeout(t); });
  }
  function showAnswer(r) {
    var o = askEl.out; o.textContent = "";
    if (window.matchMedia("(max-width: 899px)").matches) o.scrollIntoView({ block: "start", behavior: "smooth" });
    if (r.none) { o.appendChild(el("p", "rf-empty", tr("rf.ask.nomatch"))); return; }
    var tabs = el("div", "rf-tabs2"); tabs.setAttribute("role", "tablist");
    var bp = el("button", "rf-t2", tr("rf.tab.prev")), bc = el("button", "rf-t2", tr("rf.tab.code")); bp.type = bc.type = "button"; bp.setAttribute("role", "tab"); bc.setAttribute("role", "tab");
    tabs.append(bp, bc); o.appendChild(tabs);
    var view = el("div", "rf-view"), pv = el("div", "rf-pv"); pv.appendChild(preview(r.code)); var cv = el("div", "rf-cv"); cv.appendChild(codeBlock(r.code)); view.append(pv, cv); o.appendChild(view);
    var sel = function (w) { bp.setAttribute("aria-selected", w === "p" ? "true" : "false"); bc.setAttribute("aria-selected", w === "c" ? "true" : "false"); pv.hidden = w !== "p"; cv.hidden = w !== "c"; };
    bp.onclick = function () { sel("p"); }; bc.onclick = function () { sel("c"); }; sel("p");
    var acts = el("div", "rf-acts"); var cp = el("button", "rf-btn", tr("rf.copy")); cp.type = "button"; cp.onclick = function () { copyText(cp, r.code); };
    var dl = el("button", "rf-btn", tr("rf.dl")); dl.type = "button"; dl.onclick = function () { var u = URL.createObjectURL(new Blob([r.code], { type: "text/html" })), a = document.createElement("a"); a.href = u; a.download = "faybit-snippet.html"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); };
    acts.append(cp, dl); o.appendChild(acts);
    o.appendChild(el("p", "rf-src", (r.ai ? tr("rf.ask.ai") : tr("rf.ask.local")) + " · " + tr("rf.ask.note")));
  }

  /* ---------- builders ---------- */
  function field(label, node) { var w = el("label", "rf-field"); w.appendChild(el("span", "rf-fl", label)); w.appendChild(node); return w; }
  function select(opts, val, on) { var s = el("select", "rf-sel"); opts.forEach(function (o) { var x = document.createElement("option"); x.value = o[0]; x.textContent = o[1]; s.appendChild(x); }); s.value = val; s.addEventListener("change", on); return s; }
  function range(min, max, val, on) { var w = el("span", "rf-range"), i = el("input"); i.type = "range"; i.min = min; i.max = max; i.value = val; var o = el("output", null, val); i.addEventListener("input", function () { o.textContent = i.value; on(); }); w.append(i, o); w.input = i; return w; }
  function builder(pane, kind) {
    var cfg = kind === "grid" ? { mode: "equal", cols: 3, items: 6, gap: 16, min: 160, justify: "stretch", align: "stretch" } : { dir: "row", wrap: "nowrap", justify: "flex-start", align: "stretch", items: 4, gap: 12 };
    var wrap = el("div", "rf-two"), ctl = el("div", "rf-card"), outC = el("div", "rf-card");
    ctl.appendChild(el("h2", "rf-h2", tr("rf.build.h"))); outC.appendChild(el("h2", "rf-h2", tr("rf.build.out")));
    var pv = el("div", "rf-pv"), tabs = el("div", "rf-tabs2"), code = el("div", "rf-cv"), acts = el("div", "rf-acts"), cur = "css", last = null;
    var tb = {}; [["css", "rf.out.css"], ["html", "rf.out.html"], ["all", "rf.out.all"]].forEach(function (x) { var b = el("button", "rf-t2", tr(x[1])); b.type = "button"; b.dataset.k = x[0]; tb[x[0]] = b; tabs.appendChild(b); });
    var copy = el("button", "rf-btn", tr("rf.copy")); copy.type = "button"; acts.appendChild(copy);
    function update() {
      last = kind === "grid" ? TL.grid(cfg) : TL.flex(cfg);
      pv.textContent = ""; pv.appendChild(preview(TL.doc("body{margin:14px;font-family:system-ui}" + last.css, last.html)));
      code.textContent = ""; code.appendChild(codeBlock(cur === "css" ? last.css : cur === "html" ? last.html : last.doc));
      Object.keys(tb).forEach(function (k) { tb[k].setAttribute("aria-selected", k === cur ? "true" : "false"); });
    }
    tabs.addEventListener("click", function (ev) { var b = ev.target.closest("button[data-k]"); if (b) { cur = b.dataset.k; update(); } });
    copy.addEventListener("click", function () { copyText(copy, cur === "css" ? last.css : cur === "html" ? last.html : last.doc); });
    var num = function (key, label, min, max) { var r = range(min, max, cfg[key], function () { cfg[key] = +r.input.value; update(); }); ctl.appendChild(field(label, r)); };
    if (kind === "grid") {
      var modeSel = select([["equal", tr("rf.g.equal")], ["fit", tr("rf.g.fit")], ["side", tr("rf.g.side")], ["holy", tr("rf.g.holy")]], "equal", function () { cfg.mode = modeSel.value === "side" ? "sidebar" : modeSel.value; update(); });
      ctl.appendChild(field(tr("rf.g.mode"), modeSel)); num("cols", tr("rf.g.cols"), 1, 12); num("items", tr("rf.g.items"), 1, 24); num("gap", tr("rf.g.gap"), 0, 48);
      var pos = [["stretch", "stretch"], ["start", "start"], ["center", "center"], ["end", "end"]];
      ctl.appendChild(field(tr("rf.g.ji"), select(pos, "stretch", function (e) { cfg.justify = e.target.value; update(); })));
      ctl.appendChild(field(tr("rf.g.ai"), select(pos, "stretch", function (e) { cfg.align = e.target.value; update(); })));
    } else {
      ctl.appendChild(field(tr("rf.f.dir"), select([["row", "row"], ["row-reverse", "row-reverse"], ["column", "column"], ["column-reverse", "column-reverse"]], "row", function (e) { cfg.dir = e.target.value; update(); })));
      ctl.appendChild(field(tr("rf.f.wrap"), select([["nowrap", "nowrap"], ["wrap", "wrap"]], "nowrap", function (e) { cfg.wrap = e.target.value; update(); })));
      ctl.appendChild(field(tr("rf.f.jc"), select(["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"].map(function (v) { return [v, v]; }), "flex-start", function (e) { cfg.justify = e.target.value; update(); })));
      ctl.appendChild(field(tr("rf.f.ai"), select(["stretch", "flex-start", "center", "flex-end", "baseline"].map(function (v) { return [v, v]; }), "stretch", function (e) { cfg.align = e.target.value; update(); })));
      num("items", tr("rf.g.items"), 1, 12); num("gap", tr("rf.g.gap"), 0, 48);
    }
    outC.append(pv, tabs, code, acts); wrap.append(ctl, outC); pane.appendChild(wrap); update();
  }
  builder(panes.grid, "grid"); builder(panes.flex, "flex");

  /* ---------- language + boot ---------- */
  function relabel() {
    MODES.forEach(function (m) { modeBtns[m].lastChild.textContent = tr("rf.m." + m); });
    refEl.input.placeholder = tr("rf.search.p"); askEl.input.placeholder = tr("rf.ask.p"); askEl.go.textContent = tr("rf.ask.go"); fillTry(); showEmpty(); renderRef();
    ["grid", "flex"].forEach(function (k) { panes[k].textContent = ""; builder(panes[k], k); });
  }
  window.addEventListener("fayad:langchange", relabel);
  var h = location.hash.slice(1);
  if (/^(html|css|js)$/.test(h)) { state.topic = h; h = "ref"; }
  F.i18n.apply(); renderRef(); setMode(MODES.indexOf(h) > -1 ? h : "ref", false);
})();
