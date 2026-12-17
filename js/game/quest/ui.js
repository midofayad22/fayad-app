/* Small DOM helpers + a safe JavaScript syntax highlighter (builds spans, never innerHTML). */
export const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const KW = new Set("const let var function return if else for while do switch case break continue new class extends async await try catch finally throw typeof instanceof in of this null undefined true false import export from default yield static get set delete void".split(" "));
const RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(=>|===|!==|==|!=|<=|>=|&&|\|\||\?\?|\.\.\.)/g;
export function highlight(code, into) {
  let last = 0, m; RE.lastIndex = 0;
  const put = (t, c) => { if (!t) return; if (!c) into.appendChild(document.createTextNode(t)); else { const s = h("span", c, t); into.appendChild(s); } };
  while ((m = RE.exec(code))) {
    put(code.slice(last, m.index), "");
    if (m[1]) put(m[0], "tk-c"); else if (m[2]) put(m[0], "tk-s"); else if (m[3]) put(m[0], "tk-n");
    else if (m[4]) { const rest = code.slice(RE.lastIndex).match(/^\s*\(/); put(m[0], KW.has(m[0]) ? "tk-k" : rest ? "tk-f" : ""); }
    else put(m[0], "tk-o");
    last = RE.lastIndex;
  }
  put(code.slice(last), "");
  return into;
}
/** A code block with line numbers. opts.onLine(n, el) makes each line a button (used by "find the bug"). */
export function codeBlock(code, opts = {}) {
  const box = h("div", "qc"); box.dir = "ltr"; if (opts.label) box.appendChild(h("div", "qc-bar", opts.label));
  const body = h("div", "qc-body"); const lines = String(code).replace(/\n$/, "").split("\n");
  lines.forEach((ln, i) => {
    const row = h(opts.onLine ? "button" : "div", "qc-line"); if (opts.onLine) { row.type = "button"; row.addEventListener("click", () => opts.onLine(i + 1, row)); }
    row.dataset.n = String(i + 1); row.appendChild(h("span", "qc-no", String(i + 1)));
    const t = h("span", "qc-tx"); highlight(ln || " ", t); row.appendChild(t); body.appendChild(row);
  });
  box.appendChild(body); return box;
}
export function seeded(arr, seed) { const a = arr.map((x, i) => [x, i]); let s = seed || 7; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
