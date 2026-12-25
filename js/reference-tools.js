/* FAYBIT code lab helpers: Grid / Flexbox builders and offline "ask for code" templates.
   Pure functions on window.FAYBIT_TOOLS; no network, no storage. */
(function () {
  var T = (window.FAYBIT_TOOLS = {});
  var esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); };
  var cl = function (n, a, b) { n = parseInt(n, 10); return isNaN(n) ? a : Math.max(a, Math.min(b, n)); };

  /* ---------- Grid ---------- */
  T.grid = function (o) {
    var cols = cl(o.cols, 1, 12), items = cl(o.items, 1, 24), gap = cl(o.gap, 0, 64), tpl;
    if (o.mode === "fit") tpl = "repeat(auto-fit, minmax(" + cl(o.min, 80, 480) + "px, 1fr))";
    else if (o.mode === "sidebar") tpl = "260px 1fr";
    else if (o.mode === "holy") tpl = "200px 1fr 200px";
    else tpl = "repeat(" + cols + ", 1fr)";
    var css = ".grid {\n  display: grid;\n  grid-template-columns: " + tpl + ";\n  gap: " + gap + "px;\n" +
      (o.justify && o.justify !== "stretch" ? "  justify-items: " + o.justify + ";\n" : "") +
      (o.align && o.align !== "stretch" ? "  align-items: " + o.align + ";\n" : "") + "}\n.grid > div {\n  padding: 16px;\n  border-radius: 10px;\n  background: #0d9488;\n  color: #fff;\n  text-align: center;\n}";
    var html = '<div class="grid">\n';
    for (var i = 1; i <= items; i++) html += "  <div>" + i + "</div>\n";
    html += "</div>";
    return { css: css, html: html, doc: doc(css, html) };
  };

  /* ---------- Flexbox ---------- */
  T.flex = function (o) {
    var items = cl(o.items, 1, 12), gap = cl(o.gap, 0, 64);
    var css = ".row {\n  display: flex;\n  flex-direction: " + (o.dir || "row") + ";\n  flex-wrap: " + (o.wrap || "nowrap") + ";\n  justify-content: " + (o.justify || "flex-start") + ";\n  align-items: " + (o.align || "stretch") + ";\n  gap: " + gap + "px;\n}\n.row > div {\n  padding: 16px 22px;\n  border-radius: 10px;\n  background: #0d9488;\n  color: #fff;\n}";
    var html = '<div class="row">\n';
    for (var i = 1; i <= items; i++) html += "  <div>" + i + "</div>\n";
    html += "</div>";
    return { css: css, html: html, doc: doc(css, html) };
  };

  function doc(css, html, lang) {
    lang = lang || "en";
    return '<!doctype html>\n<html lang="' + lang + '"' + (lang === "ar" ? ' dir="rtl"' : "") + '>\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>\n' + css + "\n</style>\n</head>\n<body>\n" + html + "\n</body>\n</html>";
  }
  T.doc = doc;

  /* ---------- Offline templates for "ask for code" (used when the AI service is unreachable) ---------- */
  var BASE = "* { box-sizing: border-box; }\nbody {\n  margin: 0;\n  padding: clamp(14px, 3vw, 28px);\n  font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;\n  line-height: 1.6;\n  color: #0f172a;\n}";
  var CENTER = "body {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}";
  var X = {
    product: function (a) {
      return [".product {\n  width: min(100%, 320px);\n  border-radius: 20px;\n  overflow: hidden;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(15,23,42,.06), 0 22px 44px -24px rgba(15,23,42,.38);\n  transition: transform .25s ease, box-shadow .25s ease;\n}\n.product:hover { transform: translateY(-4px); }\n.product-img { position: relative; aspect-ratio: 4 / 3; background: radial-gradient(circle at 30% 25%, #5eead4, #0d9488 55%, #134e4a); }\n.badge { position: absolute; inset: 14px auto auto 14px; padding: 4px 12px; border-radius: 999px; background: #fff; color: #0f766e; font-size: .78rem; font-weight: 700; }\n.product-body { display: grid; gap: 8px; padding: 18px 20px 20px; }\n.product h3 { margin: 0; font-size: 1.1rem; }\n.rating { color: #f59e0b; font-size: .9rem; letter-spacing: 2px; }\n.row { display: flex; align-items: center; justify-content: space-between; margin-top: 6px; }\n.price { font-size: 1.35rem; font-weight: 800; }\n.add { padding: 10px 18px; border: 0; border-radius: 999px; background: #0f172a; color: #fff; font: 600 .9rem inherit; cursor: pointer; transition: background .2s; }\n.add:hover { background: #0d9488; }\n.add:focus-visible { outline: 3px solid #5eead4; outline-offset: 2px; }",
        '<article class="product">\n  <div class="product-img"><span class="badge">' + (a ? "جديد" : "New") + '</span></div>\n  <div class="product-body">\n    <h3>' + (a ? "سماعة لاسلكية" : "Wireless headphones") + '</h3>\n    <div class="rating" aria-label="4.8">★★★★★</div>\n    <div class="row">\n      <span class="price">' + (a ? "٢٤٩ ر.س" : "$49") + '</span>\n      <button class="add" type="button">' + (a ? "أضف للسلة" : "Add to cart") + "</button>\n    </div>\n  </div>\n</article>", true];
    },
    button: function (a, r) {
      var pill = /دائر|pill|round|بيضاوي/i.test(r);
      return [".btn {\n  padding: 12px 26px;\n  border: 0;\n  border-radius: " + (pill ? "999px" : "10px") + ";\n  background: linear-gradient(135deg, #14b8a6, #0d9488);\n  color: #fff;\n  font: 600 1rem inherit;\n  cursor: pointer;\n  transition: transform .15s, box-shadow .15s;\n}\n.btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px -10px #0d9488; }\n.btn:focus-visible { outline: 3px solid #99f6e4; outline-offset: 3px; }", '<button class="btn" type="button">' + (a ? "ابدأ الآن" : "Get started") + "</button>"];
    },
    card: function (a) {
      return [".card {\n  max-width: 340px;\n  border: 1px solid #e2e8f0;\n  border-radius: 16px;\n  overflow: hidden;\n  background: #fff;\n  box-shadow: 0 10px 30px -18px rgba(15,23,42,.35);\n}\n.card-img { height: 150px; background: linear-gradient(135deg, #14b8a6, #6366f1); }\n.card-body { padding: 18px; }\n.card h3 { margin: 0 0 6px; }\n.card p { margin: 0 0 14px; color: #475569; }\n.card a { color: #0d9488; font-weight: 600; text-decoration: none; }",
        '<article class="card">\n  <div class="card-img"></div>\n  <div class="card-body">\n    <h3>' + (a ? "عنوان البطاقة" : "Card title") + "</h3>\n    <p>" + (a ? "وصف قصير يشرح محتوى البطاقة." : "A short description of the card content.") + '</p>\n    <a href="#">' + (a ? "اقرأ المزيد" : "Read more") + "</a>\n  </div>\n</article>"];
    },
    navbar: function (a) {
      return [".nav {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 12px 20px;\n  background: #0f172a;\n  color: #fff;\n}\n.nav ul { display: flex; gap: 20px; margin: 0; padding: 0; list-style: none; }\n.nav a { color: #cbd5e1; text-decoration: none; }\n.nav a:hover { color: #5eead4; }\n@media (max-width: 560px) { .nav { flex-direction: column; } }",
        '<nav class="nav">\n  <strong>Logo</strong>\n  <ul>\n    <li><a href="#">' + (a ? "الرئيسية" : "Home") + '</a></li>\n    <li><a href="#">' + (a ? "الخدمات" : "Services") + '</a></li>\n    <li><a href="#">' + (a ? "تواصل" : "Contact") + "</a></li>\n  </ul>\n</nav>"];
    },
    hero: function (a) {
      return [".hero {\n  display: grid;\n  place-items: center;\n  min-height: 70vh;\n  padding: 32px 16px;\n  text-align: center;\n  background: radial-gradient(60% 60% at 50% 0, #99f6e4, transparent), #f0fdfa;\n}\n.hero h1 { margin: 0 0 10px; font-size: clamp(1.8rem, 5vw, 3.2rem); }\n.hero p { margin: 0 0 20px; color: #475569; }\n.hero a { display: inline-block; padding: 12px 26px; border-radius: 10px; background: #0d9488; color: #fff; text-decoration: none; font-weight: 600; }",
        '<section class="hero">\n  <div>\n    <h1>' + (a ? "ابنِ موقعك بثقة" : "Build your site with confidence") + "</h1>\n    <p>" + (a ? "سطر واحد يشرح القيمة التي تقدمها." : "One line explaining the value you offer.") + '</p>\n    <a href="#">' + (a ? "ابدأ" : "Start") + "</a>\n  </div>\n</section>"];
    },
    login: function (a) {
      var L = a ? ["تسجيل الدخول", "البريد الإلكتروني", "كلمة المرور", "دخول"] : ["Sign in", "Email", "Password", "Sign in"];
      return [".form {\n  display: grid;\n  gap: 14px;\n  max-width: 360px;\n  margin: 24px auto;\n  padding: 24px;\n  border: 1px solid #e2e8f0;\n  border-radius: 16px;\n}\n.form label { display: grid; gap: 6px; font-weight: 600; }\n.form input { padding: 11px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font: inherit; }\n.form input:focus { outline: 3px solid #99f6e4; border-color: #0d9488; }\n.form button { padding: 12px; border: 0; border-radius: 10px; background: #0d9488; color: #fff; font: 600 1rem inherit; cursor: pointer; }",
        '<form class="form">\n  <h2>' + L[0] + '</h2>\n  <label>' + L[1] + '\n    <input type="email" required autocomplete="email">\n  </label>\n  <label>' + L[2] + '\n    <input type="password" required autocomplete="current-password">\n  </label>\n  <button type="submit">' + L[3] + "</button>\n</form>"];
    },
    spinner: function () {
      return [".spinner {\n  width: 44px;\n  height: 44px;\n  margin: 40px auto;\n  border: 5px solid #ccfbf1;\n  border-top-color: #0d9488;\n  border-radius: 50%;\n  animation: spin .8s linear infinite;\n}\n@keyframes spin { to { transform: rotate(360deg); } }\n@media (prefers-reduced-motion: reduce) { .spinner { animation-duration: 3s; } }", '<div class="spinner" role="status" aria-label="Loading"></div>'];
    },
    accordion: function (a) {
      return ["details {\n  max-width: 520px;\n  margin: 8px auto;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 12px 16px;\n}\nsummary { cursor: pointer; font-weight: 600; }\ndetails[open] summary { margin-bottom: 8px; color: #0d9488; }",
        "<details>\n  <summary>" + (a ? "ما هو FAYBIT؟" : "What is FAYBIT?") + "</summary>\n  <p>" + (a ? "منصة مجانية لتعلم تطوير الويب بالممارسة." : "A free platform for learning web development by practice.") + "</p>\n</details>\n<details>\n  <summary>" + (a ? "هل هو مجاني؟" : "Is it free?") + "</summary>\n  <p>" + (a ? "نعم، بالكامل." : "Yes, completely.") + "</p>\n</details>"];
    },
    table: function (a) {
      var H = a ? ["الاسم", "المسار", "المستوى"] : ["Name", "Track", "Level"];
      return ["table { width: 100%; max-width: 560px; border-collapse: collapse; }\nth, td { padding: 10px 14px; text-align: start; border-bottom: 1px solid #e2e8f0; }\nthead th { background: #f0fdfa; color: #0f766e; }\ntbody tr:hover { background: #f8fafc; }",
        "<table>\n  <thead><tr><th>" + H[0] + "</th><th>" + H[1] + "</th><th>" + H[2] + "</th></tr></thead>\n  <tbody>\n    <tr><td>Sara</td><td>HTML</td><td>1</td></tr>\n    <tr><td>Omar</td><td>CSS</td><td>2</td></tr>\n  </tbody>\n</table>"];
    },
    gradient: function (a) {
      return [".gradient-text {\n  font-size: clamp(2rem, 6vw, 3.4rem);\n  font-weight: 800;\n  background: linear-gradient(90deg, #14b8a6, #6366f1);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}", '<h1 class="gradient-text">' + (a ? "نص بتدرج لوني" : "Gradient text") + "</h1>"];
    },
    center: function () {
      return [".stage {\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n}\n.box { padding: 24px 40px; border-radius: 14px; background: #0d9488; color: #fff; }", '<div class="stage">\n  <div class="box">Centered</div>\n</div>'];
    },
    footer: function (a) {
      return [".foot {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 20px;\n  background: #0f172a;\n  color: #94a3b8;\n}\n.foot a { color: #cbd5e1; margin-inline-start: 14px; text-decoration: none; }", '<footer class="foot">\n  <span>© 2026 FAYBIT</span>\n  <nav><a href="#">' + (a ? "الخصوصية" : "Privacy") + '</a><a href="#">' + (a ? "تواصل" : "Contact") + "</a></nav>\n</footer>"];
    }
  };
  var RULES = [
    ["grid", /grid|شبك|جريد/i], ["flex", /flex|فليكس/i], ["button", /button|btn|زر|أزرار|ازرار/i], ["product", /product|منتج|منتجات/i], ["card", /card|بطاق|كارت/i],
    ["navbar", /nav|قائمة علوية|شريط علوي|ناف/i], ["hero", /hero|landing|هيرو|واجهة رئيسية|صفحة هبوط/i], ["login", /login|sign ?in|form|تسجيل|نموذج|فورم/i],
    ["spinner", /spinner|loader|loading|تحميل|دوران/i], ["accordion", /accordion|faq|details|أكورديون|اكورديون|اسئلة|أسئلة/i], ["table", /table|جدول/i],
    ["gradient", /gradient|تدرج/i], ["center", /center|centre|توسيط|منتصف|وسط/i], ["footer", /footer|فوتر|تذييل/i]
  ];
  T.local = function (prompt, lang) {
    var a = lang !== "en", p = String(prompt || "");
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(p)) {
      var k = RULES[i][0];
      if (k === "grid") {
        var m = /(\d+)\s*(?:column|col|عمود|اعمدة|أعمدة)/i.exec(p), g = T.grid({ cols: m ? m[1] : 3, items: 6, gap: 16 });
        return { code: doc(BASE + "\n" + g.css, g.html, a ? "ar" : "en") };
      }
      if (k === "flex") { var f = T.flex({ justify: "space-between", align: "center", items: 4, gap: 12 }); return { code: doc(BASE + "\n" + f.css, f.html, a ? "ar" : "en") }; }
      var r = X[k](a, p), mid = r[2] || /^(button|card|login|spinner|accordion|gradient|center)$/.test(k); return { code: doc(BASE + (mid ? "\n" + CENTER : "") + "\n" + r[0], r[1], a ? "ar" : "en") };
    }
    return null;
  };
  T.examples = {
    ar: ["زر بحواف دائرية وتدرج", "بطاقة منتج", "شريط تنقل متجاوب", "نموذج تسجيل دخول", "جريد بـ 4 أعمدة", "نص بتدرج لوني", "مؤشر تحميل دوّار", "أسئلة شائعة أكورديون"],
    en: ["A rounded gradient button", "A product card", "A responsive navbar", "A login form", "A 4-column grid", "Gradient text", "A loading spinner", "FAQ accordion"]
  };
  T.esc = esc;
})();
