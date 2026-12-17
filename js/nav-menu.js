/* FAYBIT nav dropdowns: <div class="nav-dd"> = link + chevron button + menu. Click/Enter toggles, Esc closes and returns focus,
   focusing or clicking elsewhere closes, hover opens on pointer devices. Content is reachable without JS through the link itself. */
(function () {
  "use strict";
  var dds = Array.prototype.slice.call(document.querySelectorAll(".nav-dd"));
  if (!dds.length) return;
  var canHover = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  function parts(d) { return { btn: d.querySelector(".nav-dd-btn"), menu: d.querySelector(".nav-menu") }; }
  function set(d, open) {
    var p = parts(d); if (!p.btn || !p.menu) return;
    p.btn.setAttribute("aria-expanded", String(open)); d.classList.toggle("is-open", open);
    clearTimeout(p.menu._h);
    if (open) { p.menu.hidden = false; void p.menu.offsetWidth; p.menu.classList.add("is-in"); }
    else { p.menu.classList.remove("is-in"); p.menu._h = setTimeout(function () { if (!d.classList.contains("is-open")) p.menu.hidden = true; }, 400); }
  }
  function closeAll(except) { dds.forEach(function (d) { if (d !== except) set(d, false); }); }
  dds.forEach(function (d) {
    var p = parts(d), t = 0;
    if (!p.btn || !p.menu) return;
    p.btn.addEventListener("click", function () { var was = p.btn.getAttribute("aria-expanded") === "true"; closeAll(d);
      /* on hover devices the pointer already opened it: the click pins it open instead of closing it straight away */
      if (was && d._hov) { d._hov = false; return; } set(d, !was); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && p.btn.getAttribute("aria-expanded") === "true") { set(d, false); p.btn.focus(); } });
    d.addEventListener("focusout", function (e) { if (!d.contains(e.relatedTarget)) set(d, false); });
    if (canHover) {
      d.addEventListener("mouseenter", function () { clearTimeout(t); closeAll(d); d._hov = true; t = setTimeout(function () { if (d._hov) set(d, true); }, 70); });
      d.addEventListener("mouseleave", function () { d._hov = false; clearTimeout(t); t = setTimeout(function () { set(d, false); }, 200); });
    }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".nav-dd")) closeAll(); });
})();
