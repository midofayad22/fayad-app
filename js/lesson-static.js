/* Static lesson pages: the small app chrome they need (theme switch); the phone bottom bar comes from app-bar.js. */
(function () {
  "use strict";
  var nav = document.querySelector(".lp-nav"); if (!nav) return;
  var root = document.documentElement, en = root.lang === "en";
  var b = document.createElement("button"); b.type = "button"; b.className = "lp-ic lp-theme";
  function paint() {
    var dark = root.getAttribute("data-theme") === "dark";
    b.setAttribute("aria-label", en ? (dark ? "Light mode" : "Dark mode") : (dark ? "الوضع الفاتح" : "الوضع الداكن"));
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>' : '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>') + "</svg>";
  }
  b.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next); try { localStorage.setItem("fayad-theme", next); } catch (e) {} paint();
  });
  paint(); nav.appendChild(b);
})();
