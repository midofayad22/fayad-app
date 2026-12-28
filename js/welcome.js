/* Phones only, first visit only: after the entrance, Byte says hello and points to the two useful first steps.
   Nothing shows for signed-in or returning learners, on wide screens, or to automation (unless ?welcome=1). */
(function () {
  "use strict";
  var F = window.FAYAD || {}, KEY = "fayad-welcomed";
  var force = /[?&]welcome=1\b/.test(location.search);
  try {
    if (!force) {
      if (navigator.webdriver || localStorage.getItem(KEY) || !matchMedia("(max-width: 899px)").matches) return;
      if (Object.keys(localStorage).some(function (k) { return /^(sb-.*-auth-token|fayad-supabase-auth)$/.test(k) || /^fayad-[\w-]*progress$/.test(k); })) return;
    }
  } catch (e) { return; }

  var TEXT = {
    ar: { hi: "أهلًا! أنا Byte", body: "سجّل دخولك ليتحفظ تقدّمك، أو ابدأ من المسارات مباشرة.", paths: "ابدأ من المسارات", sign: "تسجيل الدخول", close: "إغلاق" },
    en: { hi: "Hi! I'm Byte", body: "Sign in to keep your progress, or jump straight into the paths.", paths: "Go to the paths", sign: "Sign in", close: "Close" }
  };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function show() {
    var box = el("aside", "wl"), who = el("div", "wl-byte"), close = el("button", "wl-x", "×"), title = el("h2", "wl-hi"), body = el("p", "wl-body"), paths = el("a", "wl-go"), sign = el("a", "wl-sign");
    close.type = "button"; paths.href = "/paths/index.html"; sign.href = "/login.html"; who.setAttribute("aria-hidden", "true");
    if (window.FAYAD && window.FAYAD.byteSprite) who.appendChild(window.FAYAD.byteSprite());
    var act = el("div", "wl-act"); act.append(paths, sign);
    var head = el("div", "wl-text"); head.append(title, body);
    box.append(close, who, head, act);
    function paint() {
      var t = TEXT[document.documentElement.lang === "en" ? "en" : "ar"];
      title.textContent = t.hi; body.textContent = t.body; paths.textContent = t.paths; sign.textContent = t.sign;
      close.setAttribute("aria-label", t.close); box.setAttribute("aria-label", t.hi);
    }
    function dismiss() { box.classList.remove("is-in"); setTimeout(function () { box.remove(); }, 350); }
    paint(); window.addEventListener("fayad:langchange", paint);
    close.addEventListener("click", dismiss);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.isConnected) dismiss(); });
    document.body.appendChild(box);
    try { localStorage.setItem(KEY, "1"); } catch (e) { /* storage blocked: it may greet again */ }
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add("is-in"); }); });
  }
  /* wait for the entrance screen to leave before saying hello */
  function when() { if (document.getElementById("fy-boot")) return setTimeout(when, 200); setTimeout(show, 450); }
  if (document.readyState === "complete") when(); else window.addEventListener("load", when);
})();
