/*
  Shared service-worker registration for every page.
  Dispatches a "fayad:update-ready" event on window when a new version has been
  installed and is waiting, so the UI can offer a refresh (wired up in the
  design-system milestone). It never reloads the page by itself, so learners
  never lose code they are typing.
*/
(function () {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then(function (registration) {
        function announce(worker) {
          window.dispatchEvent(new CustomEvent("fayad:update-ready", { detail: { worker: worker } }));
        }

        if (registration.waiting && navigator.serviceWorker.controller) {
          announce(registration.waiting);
        }

        registration.addEventListener("updatefound", function () {
          var worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", function () {
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              announce(worker);
            }
          });
        });

        registration.update().catch(function () {});
      })
      .catch(function (error) {
        console.warn("[FAYAD] Service worker registration failed:", error);
      });
  });
})();

/* Open tabs and the installed app learn about new releases: when the visitor comes back (and every 10 minutes) we ask
   which release is live. If it changed and nothing was typed on this page, reload right away; otherwise offer the
   refresh button, so nobody loses code they were writing. */
(function () {
  if (!window.fetch || /^(localhost|127\.)/.test(location.hostname) && !window.__FY_VERSION_TEST) return;
  var loaded = null, typed = false, last = 0, done = false;
  document.addEventListener("input", function () { typed = true; }, true);
  // Games, quizzes and editors are played by clicking too: any touch there means there is something to lose.
  if (/\/(play|games|quiz|lab|playground|editor)|quiz|game/i.test(location.pathname)) {
    ["pointerdown", "keydown"].forEach(function (ev) { document.addEventListener(ev, function () { typed = true; }, true); });
  }
  function ask() {
    return fetch("/api/version", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return j && j.v; }).catch(function () { return null; });
  }
  function check() {
    if (done || document.hidden || Date.now() - last < 30000) return;
    last = Date.now();
    ask().then(function (v) {
      if (!v) return;
      if (!loaded) { loaded = v; return; }
      if (v === loaded) return;
      done = true;
      if (typed) window.dispatchEvent(new CustomEvent("fayad:update-ready", { detail: {} }));
      else location.reload();
    });
  }
  window.addEventListener("load", check);
  document.addEventListener("visibilitychange", check);
  setInterval(check, 600000);
})();
