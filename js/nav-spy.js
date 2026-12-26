/* FAYBIT navbar indicator: one sliding underline under the active link.
   Home page: an IntersectionObserver picks the section in view (no per-frame work).
   Other pages: the link marked .active. Hover previews the position and returns on leave. */
(function () {
  "use strict";
  var bar = document.querySelector("header.navbar .nav-links");
  if (!bar) return;
  var links = [].slice.call(bar.querySelectorAll(".nav-link"));
  if (!links.length) return;
  var ind = document.createElement("i"); ind.className = "nv-ind"; ind.setAttribute("aria-hidden", "true"); bar.appendChild(ind);
  var cur = null, ready = false;

  function place(a, instant) {
    if (!a) { ind.style.opacity = "0"; return; }
    var b = bar.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (!r.width) return;
    if (instant) ind.style.transition = "none";
    ind.style.width = Math.max(0, r.width - 20) + "px";
    ind.style.transform = "translateX(" + Math.round(r.left - b.left + 10) + "px)";
    ind.style.opacity = "1";
    if (instant) { void ind.offsetWidth; ind.style.transition = ""; }
  }
  function setActive(a) {
    if (a === cur) return; cur = a;
    links.forEach(function (l) { var on = l === a; l.classList.toggle("active", on); if (on) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
    place(a, !ready); ready = true;
  }
  function find(re) { for (var i = 0; i < links.length; i++) if (re.test(links[i].getAttribute("href") || "")) return links[i]; return null; }

  var isHome = /^\/(index\.html)?$/.test(location.pathname);
  var start = links.filter(function (l) { return l.classList.contains("active"); })[0] || null;
  if (isHome) {
    var map = [
      [".hm-hero", find(/^\/?(index\.html)?$/) || links[0]],
      ["#courses", find(/paths/)],
      ["#how", find(/paths/)],
      ["#games", find(/games|play/)],
      ["#lab", find(/reference/)]
    ].map(function (m) { return { el: document.querySelector(m[0]), link: m[1] }; }).filter(function (m) { return m.el && m.link; });
    if ("IntersectionObserver" in window && map.length) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (!e.isIntersecting) return; for (var i = 0; i < map.length; i++) if (map[i].el === e.target) setActive(map[i].link); });
      }, { rootMargin: "-38% 0px -58% 0px" });
      map.forEach(function (m) { io.observe(m.el); });
    }
    setActive(map.length ? map[0].link : start);
  } else setActive(start);

  /* hover preview */
  links.forEach(function (l) {
    l.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") place(l); });
    l.addEventListener("focus", function () { place(l); });
    l.addEventListener("blur", function () { place(cur); });
  });
  bar.addEventListener("pointerleave", function () { place(cur); });
  window.addEventListener("resize", function () { place(cur, true); });
  document.addEventListener("fayad:langchange", function () { setTimeout(function () { place(cur, true); }, 80); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(cur, true); });
  window.addEventListener("load", function () { place(cur, true); });
})();
