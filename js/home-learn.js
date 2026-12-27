/* Home "What do you want to learn?": language chips + a real code example + a button into the course. */
(function () {
  "use strict";
  var F = window.FAYAD; if (!F || !F.i18n) return;
  var chipsBox = document.getElementById("lnChips"); if (!chipsBox) return;
  var chips = [].slice.call(chipsBox.querySelectorAll(".ln-chip"));
  var codeEl = document.querySelector("#lnCode code"), fileEl = document.getElementById("lnFile"), go = document.getElementById("lnGo"), goT = document.getElementById("lnGoT");
  var NAMES = {}; chips.forEach(function (c) { NAMES[c.dataset.c] = c.textContent.trim(); });
  var FILE = { html: "index.html", css: "style.css", js: "script.js", ts: "greet.ts", ajs: "async.js", bs: "index.html", tw: "index.html", react: "Counter.jsx", vue: "Counter.vue", angular: "hello.component.ts", com: "how-it-works.txt", prg: "basics.js" };
  var CODE = {
    html: '<!DOCTYPE html>\n<html>\n<body>\n\n<h1>My First Heading</h1>\n<p>My first paragraph.</p>\n\n</body>\n</html>',
    css: 'body {\n  background-color: #f1f3f8;\n}\n\nh1 {\n  color: #0d9488;\n  text-align: center;\n}',
    js: 'let x = 5;\nlet y = 6;\nlet z = x + y;\n\nconsole.log(z); // 11',
    ts: 'function greet(name: string): string {\n  return "Hello " + name;\n}\n\nconsole.log(greet("FAYBIT"));',
    ajs: 'const wait = (ms) =>\n  new Promise((r) => setTimeout(r, ms));\n\nasync function run() {\n  await wait(500);\n  console.log("done");\n}',
    bs: '<button class="btn btn-primary">\n  Primary\n</button>\n\n<div class="alert alert-success">\n  Saved!\n</div>',
    tw: '<button class="rounded-lg bg-teal-500 px-4 py-2\n  font-semibold text-white hover:bg-teal-600">\n  Save\n</button>',
    react: 'function Counter() {\n  const [n, setN] = useState(0);\n  return (\n    <button onClick={() => setN(n + 1)}>\n      Clicked {n} times\n    </button>\n  );\n}',
    vue: '<script setup>\nimport { ref } from "vue";\nconst count = ref(0);\n</script>\n\n<template>\n  <button @click="count++">{{ count }}</button>\n</template>',
    angular: '@Component({\n  selector: "app-hello",\n  template: "<h1>Hello {{ name }}</h1>"\n})\nexport class Hello {\n  name = "FAYBIT";\n}',
    com: '# how a computer runs a program\ninput  -> keyboard, mouse\ncpu    -> executes instructions\nmemory -> holds data in use\noutput -> screen, speakers',
    prg: 'let age = 18;\n\nif (age >= 18) {\n  console.log("Welcome!");\n}\n\nfor (let i = 1; i <= 3; i++) {\n  console.log(i);\n}'
  };
  var KW = /^(let|const|var|function|return|if|else|for|while|async|await|new|export|import|from|class|true|false|null|useState|ref)$/;
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function hl(src) {
    var re = /(\/\/[^\n]*|#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(<\/?[A-Za-z][\w-]*|\/?>)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*\b)|([\s\S])/g;
    return src.replace(re, function (m, cm, str, tag, num, id, other) {
      if (cm) return '<span class="tk-c">' + esc(cm) + "</span>";
      if (str) return '<span class="tk-s">' + esc(str) + "</span>";
      if (tag) return '<span class="tk-t">' + esc(tag) + "</span>";
      if (num) return '<span class="tk-n">' + num + "</span>";
      if (id) return KW.test(id) ? '<span class="tk-k">' + id + "</span>" : id;
      return esc(other);
    });
  }
  var cur = null;
  function show(id, focus) {
    if (!CODE[id]) return; cur = id;
    chips.forEach(function (c) { var on = c.dataset.c === id; c.classList.toggle("is-on", on); c.setAttribute("aria-selected", on ? "true" : "false"); c.tabIndex = on ? 0 : -1; });
    codeEl.innerHTML = hl(CODE[id]);
    fileEl.textContent = FILE[id];
    var on = chips.filter(function (c) { return c.dataset.c === id; })[0];
    go.href = on.getAttribute("href");
    go.setAttribute("data-course", on.dataset.course); var card = document.getElementById("lnCard"); if (card) card.setAttribute("data-course", on.dataset.course);
    goT.textContent = F.i18n.t("ln.go", { n: NAMES[id] });
    if (focus && on.scrollIntoView) on.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }
  chips.forEach(function (c) {
    c.addEventListener("click", function (e) { e.preventDefault(); show(c.dataset.c, true); });
    c.addEventListener("keydown", function (e) {
      var i = chips.indexOf(c), n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (n === null) return; e.preventDefault(); n = (n + chips.length) % chips.length; chips[n].focus(); show(chips[n].dataset.c, true);
    });
  });
  function arrows() { chipsBox.classList.toggle("at-start", chipsBox.scrollLeft <= 2); chipsBox.classList.toggle("at-end", chipsBox.scrollWidth - chipsBox.clientWidth - chipsBox.scrollLeft <= 2); var max = chipsBox.scrollWidth - chipsBox.clientWidth - 2; document.querySelector(".ln-prev").hidden = chipsBox.scrollLeft <= 2; document.querySelector(".ln-next").hidden = max <= 0 || chipsBox.scrollLeft >= max; }
  document.querySelector(".ln-prev").addEventListener("click", function () { chipsBox.scrollBy({ left: -chipsBox.clientWidth * 0.7, behavior: "smooth" }); });
  document.querySelector(".ln-next").addEventListener("click", function () { chipsBox.scrollBy({ left: chipsBox.clientWidth * 0.7, behavior: "smooth" }); });
  chipsBox.addEventListener("scroll", arrows, { passive: true }); window.addEventListener("resize", arrows);
  show("html"); setTimeout(arrows, 50); setTimeout(arrows, 500);
  document.addEventListener("fayad:langchange", function () { if (cur) show(cur); });
})();
