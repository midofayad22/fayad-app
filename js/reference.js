/* Quick reference page: search + topic tabs + copy + safe "run" (HTML preview in a sandboxed iframe, JS in a Worker). */
(function () {
  var F = window.FAYAD, DATA = window.FAYBIT_REF || [];
  if (!F || !F.i18n) return;
  F.i18n.extend({
    ar: { "nav.home": "الرئيسية", "nav.courses": "المسارات", "nav.about": "عن المنصة", "nav.label": "التنقل الرئيسي", "rf.kicker": "المرجع السريع", "rf.h1": "كل ما تحتاجه من HTML وCSS وJavaScript في مكان واحد", "rf.lead": "وسوم وخصائص ودوال، كل واحدة بشرح مختصر ومثال جاهز للنسخ. ابحث، انسخ، وشغّل المثال مباشرة.", "rf.search.l": "ابحث في المرجع", "rf.search.p": "flex, fetch, <a>, margin…", "rf.all": "الكل", "rf.empty": "لا توجد نتائج. جرّب كلمة أخرى.", "rf.copy": "نسخ", "rf.copied": "تم النسخ", "rf.run": "تشغيل", "rf.out": "الناتج", "rf.preview": "معاينة", "rf.count": "{n} عنصر", "rf.noout": "(لا ناتج)", "menu.ref": "المرجع السريع" },
    en: { "menu.game": "Games", "ft.tag": "An independent platform for learning web development in Arabic and English.", "ft.learnH": "Learn", "ft.platH": "Platform", "ft.settings": "Settings", "menu.profile": "Profile", "menu.dashboard": "Progress dashboard", "ft.learn": "Courses", "rf.kicker": "Quick reference", "rf.h1": "Everything you need from HTML, CSS and JavaScript in one place", "rf.lead": "Tags, properties and functions, each with a short explanation and a ready-to-copy example. Search, copy, and run the example right here.", "rf.search.l": "Search the reference", "rf.search.p": "flex, fetch, <a>, margin…", "rf.all": "All", "rf.empty": "No results. Try another word.", "rf.copy": "Copy", "rf.copied": "Copied", "rf.run": "Run", "rf.out": "Output", "rf.preview": "Preview", "rf.count": "{n} entries", "rf.noout": "(no output)", "menu.ref": "Quick reference" }
  });
  var NORUN = { "querySelector()": 1, "addEventListener()": 1, "localStorage": 1, "<video> / <audio>": 1, "<iframe>": 1, "<link rel=\"stylesheet\">": 1, "<script>": 1, "<meta name=\"viewport\">": 1, "<img>": 1 };
  var tab = "all", q = "";
  var list = document.getElementById("rfList"), count = document.getElementById("rfCount"), empty = document.getElementById("rfEmpty"), input = document.getElementById("rfQ");
  var L = function () { return document.documentElement.lang === "en" ? "en" : "ar"; };
  var tr = function (k, v) { return F.i18n.t(k, v); };
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var LABEL = { html: "HTML", css: "CSS", js: "JavaScript" };

  function matches(e) {
    if (tab !== "all" && e.t !== tab) return false;
    if (!q) return true;
    var s = (e.n + " " + e.ar + " " + e.en + " " + e.ex).toLowerCase();
    return q.split(/\s+/).every(function (w) { return s.indexOf(w) > -1; });
  }
  function card(e) {
    var a = el("article", "rf-item"); a.dataset.t = e.t;
    var top = el("div", "rf-top"); var name = el("code", "rf-name", e.n); name.setAttribute("dir", "ltr"); top.append(name, el("span", "rf-tag", LABEL[e.t])); a.appendChild(top);
    a.appendChild(el("p", "rf-desc", e[L()]));
    var pre = el("pre", "rf-code"); pre.setAttribute("dir", "ltr"); pre.appendChild(el("code", null, e.ex)); a.appendChild(pre);
    var bar = el("div", "rf-bar");
    var copy = el("button", "rf-btn", tr("rf.copy")); copy.type = "button";
    copy.addEventListener("click", function () { var done = function () { copy.textContent = tr("rf.copied"); setTimeout(function () { copy.textContent = tr("rf.copy"); }, 1400); }; if (navigator.clipboard) navigator.clipboard.writeText(e.ex).then(done, done); else done(); });
    bar.appendChild(copy);
    if (!NORUN[e.n] && e.t !== "css") {
      var run = el("button", "rf-btn rf-run", e.t === "js" ? tr("rf.run") : tr("rf.preview")); run.type = "button";
      var out = el("div", "rf-out"); out.hidden = true;
      run.addEventListener("click", function () { e.t === "js" ? runJs(e, out) : runHtml(e, out); });
      bar.appendChild(run); a.append(bar, out);
    } else a.appendChild(bar);
    return a;
  }
  function runHtml(e, out) {
    out.hidden = false; out.textContent = "";
    var f = document.createElement("iframe"); f.setAttribute("sandbox", ""); f.title = tr("rf.preview");
    f.srcdoc = "<!doctype html><meta charset=utf-8><body style=\"font:16px system-ui;margin:12px;color:#102;background:#fff\">" + e.ex;
    out.appendChild(f);
  }
  function runJs(e, out) {
    out.hidden = false; out.textContent = "…"; out.className = "rf-out rf-console";
    var w; try { w = new Worker("/js/reference-worker.js"); } catch (x) { out.textContent = "Error: " + x.message; return; }
    var t = setTimeout(function () { w.terminate(); out.textContent = "Error: timeout"; }, 3000);
    w.onmessage = function (m) { clearTimeout(t); w.terminate(); out.textContent = m.data.out.join("\n") || tr("rf.noout"); };
    w.onerror = function () { clearTimeout(t); w.terminate(); out.textContent = "Error"; };
    w.postMessage(e.ex);
  }
  function render() {
    var items = DATA.filter(matches); list.textContent = "";
    items.forEach(function (e) { list.appendChild(card(e)); });
    count.textContent = tr("rf.count", { n: new Intl.NumberFormat(L() === "en" ? "en" : "ar-EG").format(items.length) });
    empty.hidden = items.length > 0;
  }
  document.getElementById("rfTabs").addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-t]"); if (!b) return; tab = b.dataset.t;
    [].forEach.call(this.children, function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); }); render();
  });
  input.addEventListener("input", function () { q = input.value.trim().toLowerCase(); render(); });
  window.addEventListener("fayad:langchange", render);
  F.i18n.apply(); render();
  var hash = location.hash.slice(1); if (/^(html|css|js)$/.test(hash)) { var b = document.querySelector('#rfTabs [data-t="' + hash + '"]'); if (b) b.click(); }
})();
