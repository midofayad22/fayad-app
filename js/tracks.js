/*
  FAYBIT track registry: the ONE place a course is declared. Everything that lists courses reads from here.
  Classic script (sets window.FAYAD.TRACKS); ES modules load it for its side effect: import "../tracks.js".
  To add a course: add one row here (see docs/adding-a-track.md). Order = learning order shown in menus.
  name [ar, en] · title = long English name · short = 2-3 letter tile · badge = home card · group = menu group
  stage = paths page stage (1-4) · total = lesson count (checked against content/<id> by tests) · list/current = saved progress keys
*/
(function (g) {
  g.FAYAD = g.FAYAD || {};
  var T = function (id, path, total, group, stage, name, title, short, badge, icon, keys) {
    return { id: id, path: path, total: total, group: group, stage: stage, name: name, title: title, short: short, badge: badge, icon: icon, list: keys[0], current: keys[1] };
  };
  g.FAYAD.TRACKS = [
    T("com", "/fundamentals/computer-basics/com.html", 30, "g1", 1, ["أساسيات الكمبيوتر", "Computer Basics"], "Computer Fundamentals", "PC", "CS", "cpu", ["fayad-computer-progress"]),
    T("prg", "/fundamentals/programming-basics/prg.html", 31, "g1", 1, ["أساسيات البرمجة", "Programming Basics"], "Programming Fundamentals", "{ }", "{ }", "terminal", ["fayad-programming-fundamentals-progress"]),
    T("html", "/html-learning/html-learning.html", 30, "g2", 2, ["HTML", "HTML"], "HTML", "HTML", "HTML", "code-xml", ["fayad-html-progress"]),
    T("css", "/css-learning/css-learning.html", 30, "g2", 2, ["CSS", "CSS"], "CSS", "CSS", "CSS", "palette", [undefined, "fayad-css-current-lesson"]),
    T("js", "/javascript-learning/javascript-learning.html", 25, "g2", 2, ["JavaScript", "JavaScript"], "JavaScript", "JS", "JS", "code-xml", ["fayad-js-completed-lessons", "fayad-js-current-lesson"]),
    T("ajs", "/advanced-javascript/advanced-javascript.html", 22, "g2", 3, ["جافاسكريبت المتقدم", "Advanced JavaScript"], "Advanced JavaScript", "JS+", "+JS", "rocket", ["fayad-ajs-completed-lessons", "fayad-ajs-current-lesson"]),
    T("ts", "/typescript-learning/typescript-learning.html", 28, "g2", 3, ["TypeScript", "TypeScript"], "TypeScript", "TS", "TS", "shield-check", ["fayad-ts-completed-lessons", "fayad-ts-current-lesson"]),
    T("bs", "/bootstrap-learning/bootstrap-learning.html", 20, "g3", 3, ["Bootstrap", "Bootstrap"], "Bootstrap 5", "B5", "BS", "layout-dashboard", ["fayad-bs-completed-lessons", "fayad-bs-current-lesson"]),
    T("tw", "/tailwind-learning/tailwind-learning.html", 20, "g3", 3, ["Tailwind CSS", "Tailwind CSS"], "Tailwind CSS", "TW", "TW", "sparkles", ["fayad-tw-completed-lessons", "fayad-tw-current-lesson"]),
    T("react", "/react-learning/react-learning.html", 30, "g3", 4, ["React", "React"], "React", "Re", "Re", "layers", ["fayad-react-completed-lessons", "fayad-react-current-lesson"]),
    T("vue", "/vue-learning/vue-learning.html", 22, "g3", 4, ["Vue", "Vue"], "Vue", "Vue", "Vue", "layers", ["fayad-vue-learning-progress"]),
    T("angular", "/angular-learning/angular-learning.html", 32, "g3", 4, ["Angular", "Angular"], "Angular", "Ng", "Ng", "layers", [undefined, "fayad-angular-current-lesson"])
  ];
  /** { id: value } built from the registry, e.g. FAYAD.trackMap("total") */
  g.FAYAD.trackMap = function (field) { var o = {}; g.FAYAD.TRACKS.forEach(function (t) { o[t.id] = t[field]; }); return o; };
})(typeof window !== "undefined" ? window : globalThis);
