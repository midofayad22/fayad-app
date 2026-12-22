/* Back-to-top = "Byte" the pixel robot (replaces the plain arrow).
   Shows after a short scroll on every page that loads the shell, including over the footer.
   Click: thrusters ignite and the PAGE scrolls up smoothly while Byte stays put on screen, shaking and trailing pixel sparks.
   Animation: GSAP 3 (vendored, loaded on first click). Without GSAP/reduced motion it scrolls with a plain tween/instant jump. */
(function () {
  "use strict";
  if (window.__byteTop) return; window.__byteTop = true;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS = "http://www.w3.org/2000/svg", btn, svg, flame, busy = false, gsapP = null, tween = null;

  function load(tag, attrs) { return new Promise(function (ok, no) { var n = document.createElement(tag); for (var k in attrs) n[k] = attrs[k]; n.onload = ok; n.onerror = no; document.head.appendChild(n); }); }
  function needMascot() { return window.FAYAD && window.FAYAD.byteSprite ? Promise.resolve() : load("script", { src: "/js/pixel-mascot.js" }); }
  function needGsap() { return window.gsap ? Promise.resolve() : (gsapP = gsapP || load("script", { src: "/vendor/gsap-3.13.0/gsap.min.js" })); }
  function label() { return document.documentElement.lang === "en" ? "Back to top" : "العودة للأعلى"; }

  function build() {
    btn = document.createElement("button"); btn.type = "button"; btn.className = "bt"; btn.setAttribute("aria-label", label());
    svg = window.FAYAD.byteSprite();
    svg.setAttribute("viewBox", "0 0 26 34"); svg.setAttribute("width", "58"); svg.setAttribute("height", "76"); svg.removeAttribute("height");
    svg.setAttribute("class", "pm-svg bt-svg");
    flame = document.createElementNS(NS, "g"); flame.setAttribute("class", "bt-flame");
    [["pm-y", "M8 26h3v2H8zM13 26h3v2h-3z"], ["pm-c", "M8 28h3v2H8zM13 28h3v2h-3z"], ["pm-o", "M9 30h1v2H9zM14 30h1v2h-1z"]].forEach(function (a) {
      var p = document.createElementNS(NS, "path"); p.setAttribute("class", a[0]); p.setAttribute("d", a[1]); flame.appendChild(p);
    });
    svg.insertBefore(flame, svg.firstChild);
    btn.appendChild(svg);
    var sparks = document.createElement("span"); sparks.className = "bt-sparks"; sparks.setAttribute("aria-hidden", "true"); btn.appendChild(sparks);
    document.body.appendChild(btn);
    btn.addEventListener("click", launch);
    addEventListener("fayad:langchange", function () { btn.setAttribute("aria-label", label()); });
    toggle(); addEventListener("scroll", toggle, { passive: true });
  }
  function toggle() { if (!btn || busy) return; btn.classList.toggle("on", scrollY > Math.min(420, innerHeight * 0.6)); }

  function spark() {
    var s = document.createElement("i"), c = ["pm-y", "pm-c", "pm-t", "pm-w"][Math.floor(Math.random() * 4)];
    s.className = "bt-spark " + c; s.style.left = 18 + Math.random() * 22 + "px"; btn.querySelector(".bt-sparks").appendChild(s);
    if (window.gsap) gsap.to(s, { y: 40 + Math.random() * 50, x: (Math.random() - .5) * 18, opacity: 0, duration: .6 + Math.random() * .3, ease: "power1.in", onComplete: function () { s.remove(); } });
    else setTimeout(function () { s.remove(); }, 400);
  }

  function launch() {
    if (busy) return; busy = true;
    var y0 = scrollY; if (y0 < 4) { busy = false; return; }
    if (reduce) { scrollTo(0, 0); busy = false; toggle(); return; }
    var dur = Math.max(.9, Math.min(1.9, .6 + y0 / 3500));
    btn.classList.add("flying"); document.documentElement.style.scrollBehavior = "auto";
    needGsap().then(function () {
      var proxy = { y: y0 }, tl = gsap.timeline(), sp;
      var stop = function () { if (tween) tween.kill(); };
      addEventListener("wheel", stop, { once: true, passive: true }); addEventListener("touchstart", stop, { once: true, passive: true });
      // thrusters: pre-launch crouch, then flame + vibration while the page climbs
      tl.to(btn, { y: 4, scaleY: .94, duration: .12, ease: "power1.out" })
        .to(flame, { opacity: 1, scaleY: 1, duration: .08 }, "<")
        .add(function () {
          sp = setInterval(spark, 55);
          gsap.to(flame, { scaleY: 1.7, transformOrigin: "50% 0", duration: .09, repeat: -1, yoyo: true, ease: "steps(1)" });
          gsap.to(svg, { x: 1.5, duration: .05, repeat: -1, yoyo: true, ease: "steps(1)" });
          tween = gsap.to(proxy, { y: 0, duration: dur, ease: "power3.inOut", onUpdate: function () { scrollTo({ top: proxy.y, behavior: "instant" }); }, onComplete: land, onInterrupt: land });
        })
        .to(btn, { y: -10, scaleY: 1.05, duration: .35, ease: "power2.out" }, ">");
      function land() {
        clearInterval(sp); gsap.killTweensOf([flame, svg]); gsap.set(svg, { x: 0 });
        gsap.to(flame, { opacity: 0, scaleY: .2, duration: .15 });
        gsap.timeline({ onComplete: function () { btn.classList.remove("flying"); document.documentElement.style.scrollBehavior = ""; busy = false; gsap.set(btn, { clearProps: "transform" }); toggle(); } })
          .to(btn, { y: 0, scaleY: .88, duration: .16, ease: "power2.in" })
          .to(btn, { scaleY: 1, duration: .3, ease: "elastic.out(1,.5)" });
      }
    }).catch(function () { document.documentElement.style.scrollBehavior = ""; scrollTo({ top: 0, behavior: "smooth" }); busy = false; btn.classList.remove("flying"); });
  }

  function start() {
    Promise.all([needMascot(), load("link", { rel: "stylesheet", href: "/css/pixel-mascot.css" }), load("link", { rel: "stylesheet", href: "/css/byte-top.css" })]).then(build).catch(function () {});
  }
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
