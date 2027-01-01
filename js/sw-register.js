/*
  Releases reach every device by themselves: no "update now" button.
  - The service worker is network-first, so a new one takes over at once.
  - On opening (and when the app comes back to the screen, comes back online, or every 5 minutes) we ask which
    release is live. If it is not the one this device last ran, a short "updating" animation clears the old cache
    and reloads.
  - A page where the learner has typed or played is never reloaded under their hands: the update waits for the
    next lesson or page.
*/
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker
        .register("/service-worker.js", { updateViaCache: "none" })
        .then(function (registration) {
          // a worker left waiting by an older release of this file
          if (registration.waiting) registration.waiting.postMessage({ type: "SKIP_WAITING" });
          registration.update().catch(function () {});
        })
        .catch(function (error) {
          console.warn("[FAYAD] Service worker registration failed:", error);
        });
    });
  }
})();

(function () {
  if (!window.fetch || /^(localhost|127\.)/.test(location.hostname) && !window.__FY_VERSION_TEST) return;
  var KEY = "fy-release", loaded = null, pending = null, typed = false, last = 0, busy = false;
  document.addEventListener("input", function () { typed = true; }, true);
  // Games, quizzes and editors are played by clicking too: any touch there means there is something to lose.
  if (/\/(play|games|quiz|lab|playground|editor|try)|quiz|game/i.test(location.pathname)) {
    ["pointerdown", "keydown"].forEach(function (ev) { document.addEventListener(ev, function () { typed = true; }, true); });
  }
  function read(store) { try { return window[store].getItem(KEY); } catch (e) { return null; } }
  function write(store, v) { try { window[store].setItem(KEY, v); } catch (e) { /* storage blocked */ } }

  function overlay() {
    var ar = document.documentElement.getAttribute("data-lang") !== "en";
    var box = document.createElement("div");
    box.id = "fy-updating";
    box.setAttribute("role", "status");
    box.innerHTML = "<style>#fy-updating{position:fixed;inset:0;z-index:2147483647;display:grid;place-content:center;justify-items:center;gap:14px;background:#0b1f24;color:#e8f6f4;font:700 1rem/1.6 Tajawal,system-ui,sans-serif;animation:fyu-in .3s ease}" +
      "#fy-updating img{width:64px;height:64px;border-radius:16px}#fy-updating i{display:block;width:min(220px,60vw);height:5px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden}" +
      "#fy-updating b{display:block;height:100%;width:100%;background:#2dd4bf;transform-origin:left;animation:fyu-fill 1.1s cubic-bezier(.3,.1,.2,1) both}" +
      "@keyframes fyu-in{from{opacity:0}}@keyframes fyu-fill{from{transform:scaleX(0)}}@media (prefers-reduced-motion:reduce){#fy-updating,#fy-updating b{animation:none}}</style>" +
      '<img src="/icons/icon-192.png" alt=""><span></span><i aria-hidden="true"><b></b></i>';
    box.querySelector("span").textContent = ar ? "بنحدّث FAYBIT…" : "Updating FAYBIT…";
    document.body.appendChild(box);
  }

  function apply(v) {
    if (busy) return;
    // never loop: one automatic reload per release in a tab
    if (read("sessionStorage") === v) return;
    busy = true;
    write("localStorage", v);
    write("sessionStorage", v);
    overlay();
    var clear = window.caches ? caches.keys().then(function (names) {
      return Promise.all(names.filter(function (n) { return n.indexOf("fayad-") === 0; }).map(function (n) { return caches.delete(n); }));
    }) : Promise.resolve();
    var started = performance.now();
    clear.catch(function () {}).then(function () {
      setTimeout(function () { location.reload(); }, Math.max(0, 1100 - (performance.now() - started)));
    });
  }

  function ask() {
    return fetch("/api/version", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return j && j.v; }).catch(function () { return null; });
  }
  function check(force) {
    if (busy || document.hidden || (force !== true && Date.now() - last < 15000)) return;
    last = Date.now();
    ask().then(function (v) {
      if (!v) return;
      var seen = loaded || read("localStorage");
      if (!loaded) loaded = v;
      if (!seen) { write("localStorage", v); return; }
      if (v === seen) return;
      if (typed) pending = v;
      else apply(v);
    });
  }
  // moving to another lesson drops what was typed anyway: a waiting release goes in now
  window.addEventListener("hashchange", function () { if (pending) setTimeout(function () { apply(pending); }, 0); });
  window.addEventListener("load", function () { check(true); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) check(true); });
  window.addEventListener("online", check);
  window.addEventListener("focus", check);
  document.addEventListener("visibilitychange", check);
  setInterval(check, 300000);
})();
