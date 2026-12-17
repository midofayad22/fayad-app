/*
  Challenge format (authored data, never learner input):
    { id, level: "beginner"|"intermediate"|"advanced"|"expert", lesson?: number (ordinal of the related lesson),
      title:{ar,en}, goal:{ar,en}, brief:{ar,en},
      runtime: "html" | "js",                       // html: live preview; js: console only
      edit: ["html","css","js"],                    // which tabs the learner can edit
      files: { html, css, js },                     // starter code (must FAIL the checks)
      head?: "<script src=...>",                    // trusted library tags (vendored)
      checks: [{ ar, en, test: "return ..." }],     // function bodies, run INSIDE the sandbox after the learner's code
      hints: [{ar,en}, ...], explain:{ar,en},
      solution: { html?, css?, js? } }              // used by tests to prove every challenge is solvable
  Checks run inside the sandboxed frame/worker; results come back as console lines "@@FY <0|1> <index>".
*/
export const LEVELS = ["beginner", "intermediate", "advanced", "expert"];
export const BASE_POINTS = { beginner: 10, intermediate: 15, advanced: 20, expert: 30 };

// a check may return a Promise (resolved through microtasks only: timers would outlive the run)
// Concept over typography: free-text comparisons ignore stray spaces around punctuation (a missing space after a comma is not a wrong concept).
// A near-match still passes; "@@FY ~" tells the UI to show a gentle note about the exact wording.
const SOFT = "function __sl(a,b){if(a===b)return true;if(typeof a!=='string')return false;var n=function(s){return s.replace(/\\s+/g,' ').replace(/\\s*([,.:;!?])\\s*/g,'$1').trim()};if(n(a)===n(b)){console.log('@@FY ~');return true}return false}";
const PRELUDE = SOFT + "function __FYT(i,f){function L(ok){console.log('@@FY '+(ok?1:0)+' '+i)}try{var r=f();if(r&&typeof r.then==='function'){r.then(function(v){L(!!v)},function(){L(false)})}else L(!!r)}catch(e){L(false)}}";

/** The JS that is appended to the learner's JS so the checks run in the same scope. */
/** Rewrites `EXPR==='free text'` to `__sl(EXPR,'free text')` for human-readable strings (spaces or punctuation inside); JSON-like and single-token strings stay strict. */
export function softenTest(src) {
  const re = /===\s*('(?:[^'\\]|\\.)*')/g; let out = "", last = 0, m;
  while ((m = re.exec(src))) {
    const lit = m[1], body = lit.slice(1, -1);
    if (!/[ ,.:;!?]/.test(body) || /^[\[{]/.test(body)) continue;
    let i = m.index, depth = 0;
    while (i > last) {
      const c = src[i - 1];
      if (c === ")" || c === "]" || c === "}") depth++;
      else if (c === "(" || c === "[" || c === "{") { if (depth === 0) break; depth--; }
      else if (depth === 0 && (c === ";" || c === "," || (c === "&" && src[i - 2] === "&") || (c === "|" && src[i - 2] === "|") || /\s/.test(c) && /return\s*$/.test(src.slice(last, i)))) break;
      i--;
    }
    out += src.slice(last, i) + "__sl(" + src.slice(i, m.index).trim() + "," + lit + ")"; last = m.index + m[0].length;
  }
  return out + src.slice(last);
}
export function checkScript(ch) {
  const calls = ch.checks.map((c, i) => `__FYT(${i},function(){${softenTest(c.test)}});`).join("");
  return ch.runtime === "js"
    ? `\n;${PRELUDE}${calls}`
    : `\n;${PRELUDE}window.addEventListener('load',function(){${calls}});`;
}
/** Files for the runner: learner files + checks. */
export function filesFor(ch, learner) {
  const f = { ...ch.files, ...learner };
  const out = { html: f.html || "", css: f.css || "", js: (f.js || "") + checkScript(ch) };
  if (ch.head) out.head = ch.head;
  return out;
}
/** True when a check passed only because of lenient text matching (a stray space or comma). */
export const nearMiss = (lines) => lines.includes("@@FY ~");
export function parseChecks(lines, n) {
  const r = new Array(n).fill(null);
  for (const l of lines) { const m = /^@@FY ([01]) (\d+)$/.exec(l); if (m && +m[2] < n) r[+m[2]] = m[1] === "1"; }
  return r;
}
