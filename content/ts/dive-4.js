// Deep-dive layer, part 4 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D } from "../_deep.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const ts = (path, ar, en) => ({ s: "TS", u: "https://www.typescriptlang.org/docs/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const w3s = (path, ar, en) => ({ s: "W3S", u: "https://www.w3schools.com/typescript/" + path, t: D(ar, en) });
const doc = (u, ar, en) => ({ s: "DOCS", u, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

export const DEEP = {
};
