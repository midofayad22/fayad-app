/* Phone app shell: on phones the inner pages get the same bottom app bar the home page has (Home · Paths · Games · Account · Menu),
   so the top bar can stay minimal (logo, search, language, theme, account). Phones only; running games keep their own immersive UI. */
(function () {
  if (!window.matchMedia || !matchMedia("(max-width: 720px)").matches || document.querySelector(".bn")) return;
  var p = location.pathname;
  if (/^\/(login|offline)(\.html)?$/.test(p) || /^\/play\/(?!index)[^/]+/.test(p)) return; // sign-in and running games stay full screen
  var S = {
    ar: { label: "التنقل السريع", home: "الرئيسية", paths: "المسارات", games: "الألعاب", acc: "حسابي", login: "دخول", menu: "القائمة" },
    en: { label: "Quick navigation", home: "Home", paths: "Paths", games: "Games", acc: "Account", login: "Sign in", menu: "Menu" }
  };
  var I = {
    home: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z"/>',
    paths: '<path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/>',
    games: '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 10.5v4M6 12.5h4M16 11h.01M18 14h.01"/>',
    acc: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1-3.4 3.8-5 7-5s6 1.6 7 5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>'
  };
  var lang = function () { return document.documentElement.lang === "en" ? "en" : "ar"; };
  var svg = function (k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">' + I[k] + "</svg>"; };
  var nav = document.createElement("nav"); nav.className = "bn";
  var tabs = [["home", "/index.html"], ["paths", "/paths/index.html"], ["games", "/play/index.html"], ["acc", "/login.html"]];
  tabs.forEach(function (t) { var a = document.createElement("a"); a.href = t[1]; a.dataset.k = t[0]; if (t[0] === "acc") a.id = "bnAccount"; a.innerHTML = svg(t[0]) + "<span></span>"; nav.appendChild(a); });
  var bare = document.body && document.body.classList.contains("lp"); // static lesson pages have no drawer
  var m = document.createElement("button"); m.type = "button"; m.id = "bnMenu"; m.dataset.k = "menu"; m.innerHTML = svg("menu") + "<span></span>"; if (!bare) nav.appendChild(m);
  m.addEventListener("click", function () { var b = document.querySelector(".fy-btn-menu"); if (b) b.click(); });
  function active() {
    var q = location.pathname;
    var k = /^\/paths\/|-(learning|javascript)\/|^\/(en\/)?fundamentals\//.test(q) ? "paths" : /^\/play\//.test(q) ? "games" : /^\/(dashboard|profile|leaderboard)\.html$|^\/settings\//.test(q) ? "acc" : null;
    [].forEach.call(nav.querySelectorAll("a"), function (a) { a.classList.toggle("active", a.dataset.k === k); if (a.classList.contains("active")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  }
  function signedIn() { try { return Object.keys(localStorage).some(function (k) { return /^sb-.*-auth-token$/.test(k); }); } catch (e) { return false; } }
  function paint() {
    var s = S[lang()], inn = document.documentElement.getAttribute("data-auth") === "in" || (bare && signedIn());
    nav.setAttribute("aria-label", s.label);
    [].forEach.call(nav.querySelectorAll("[data-k]"), function (n) {
      var k = n.dataset.k, t = k === "acc" ? (inn ? s.acc : s.login) : s[k]; n.querySelector("span").textContent = t;
      if (k === "acc") n.href = inn ? "/dashboard.html" : "/login.html";
    });
  }
  function mount() {
    document.body.appendChild(nav); document.body.classList.add("has-bn", "has-appbar"); active(); paint();
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-auth", "lang"] });
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
