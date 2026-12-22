/* "Byte": FAYBIT's pixel-art (limited palette) mascot that greets a returning learner.
   Original character, drawn on a 24x26 grid from axis-aligned rectangles, coloured by CSS variables so it follows the theme.
   Entry animation (pop + wave + blink + pixel confetti) plays once per browser session; reduced motion gets the still sprite. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  // [class, path-or-rect]; classes map to palette variables in css/home-back.css
  var SHAPES = [
    ["o", "M11 2h2v2h-2z"], ["y", "M10 0h4v2h-4z"],
    ["o", "M6 4h12v1h1v1h1v8h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z"],
    ["t", "M7 5h10v1h1v1h1v6h-1v1h-1v1H7v-1H6v-1H5V7h1V6h1z"],
    ["d", "M7 14h10v1H7zM17 7h1v6h-1z"],
    ["v", "M8 7h8v1h1v3h-1v1H8v-1H7V8h1z"],
    ["o", "M10 16h4v1h-4z"],
    ["o", "M6 17h12v7H6z"], ["t", "M7 18h10v5H7z"], ["d", "M7 22h10v1H7z"],
    ["w", "M8 19h8v3H8z"],
    ["o", "M7 24h4v2H7zM13 24h4v2h-4z"], ["d", "M8 24h2v1H8zM14 24h2v1h-2z"]
  ];
  var EYES = [["g", "M9 8h2v3H9z"], ["g", "M13 8h2v3h-2z"]];
  var MOUTH = [["c", "M11 13h2v1h-2z"]];
  var CHEST = [["o", "M10 19h1v1h-1zM9 20h1v1H9zM10 21h1v1h-1zM13 19h1v1h-1zM14 20h1v1h-1zM13 21h1v1h-1zM12 19h1v1h-1zM11 21h1v1h-1z"]];
  var ARM_DOWN_L = [["o", "M3 18h3v6H3z"], ["t", "M4 19h1v4H4z"], ["y", "M3 24h3v1H3z"]];
  var ARM_DOWN_R = [["o", "M18 18h3v6h-3z"], ["t", "M19 19h1v4h-1z"], ["y", "M18 24h3v1h-3z"]];
  var ARM_WAVE = [["o", "M18 18h5v2h-5zM21 9h3v10h-3z"], ["t", "M22 10h1v8h-1z"], ["y", "M21 7h3v2h-3z"]];

  function mk(tag, attrs) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
  function group(list, cls) { var g = mk("g", cls ? { "class": cls } : {}); list.forEach(function (s) { g.appendChild(mk("path", { "class": "pm-" + s[0], d: s[1] })); }); return g; }

  function sprite() {
    var svg = mk("svg", { viewBox: "0 0 26 27", width: "156", height: "162", "class": "pm-svg", "shape-rendering": "crispEdges", "aria-hidden": "true", focusable: "false" });
    var body = mk("g", { "class": "pm-body" });
    body.appendChild(group(ARM_DOWN_L));
    body.appendChild(group(ARM_DOWN_R, "pm-arm-idle"));
    SHAPES.forEach(function (s) { body.appendChild(group([s])); });
    body.appendChild(group(CHEST));
    body.appendChild(group(EYES, "pm-eyes"));
    body.appendChild(group(MOUTH));
    body.appendChild(group(ARM_WAVE, "pm-arm-wave"));
    svg.appendChild(body);
    return svg;
  }

  function confetti(host) {
    var cols = ["t", "y", "c", "w", "g"];
    for (var i = 0; i < 16; i++) {
      var p = document.createElement("i"); p.className = "pm-conf pm-c-" + cols[i % cols.length];
      var a = (i / 16) * Math.PI * 2, r = 70 + (i % 4) * 22;
      p.style.setProperty("--dx", Math.round(Math.cos(a) * r) + "px");
      p.style.setProperty("--dy", Math.round(Math.sin(a) * r * 0.8 - 20) + "px");
      p.style.animationDelay = (i % 5) * 45 + "ms";
      host.appendChild(p);
    }
    setTimeout(function () { host.querySelectorAll(".pm-conf").forEach(function (n) { n.remove(); }); }, 2200);
  }

  function typeInto(el, text, done) {
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !text) { el.textContent = text; done && done(); return; }
    var i = 0; el.textContent = "";
    var t = setInterval(function () { i++; el.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(t); done && done(); } }, 55);
  }

  /* host: the stage element. opts.say: speech-bubble text. Safe to call again (re-renders text only). */
  function mount(host, opts) {
    if (!host) return;
    opts = opts || {};
    var bubble = host.querySelector(".pm-say");
    if (!host.querySelector(".pm-svg")) {
      host.textContent = "";
      var halo = document.createElement("span"); halo.className = "pm-halo"; halo.setAttribute("aria-hidden", "true");
      var floor = document.createElement("span"); floor.className = "pm-floor"; floor.setAttribute("aria-hidden", "true");
      bubble = document.createElement("span"); bubble.className = "pm-say"; bubble.setAttribute("aria-hidden", "true");
      host.append(halo, sprite(), floor, bubble);
      var first = true;
      try { first = sessionStorage.getItem("fayad-hello") !== "1"; sessionStorage.setItem("fayad-hello", "1"); } catch (e) { /* storage blocked */ }
      host.classList.toggle("pm-play", first);
      if (first && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) confetti(host);
      host._pmFirst = first;
    }
    if (bubble && opts.say && bubble.dataset.t !== opts.say) { bubble.dataset.t = opts.say; typeInto(bubble, opts.say); }
  }

  window.FAYAD = window.FAYAD || {};
  window.FAYAD.mountMascot = mount;
  window.FAYAD.byteSprite = sprite;
})();
