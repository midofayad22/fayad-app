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
  "ts-22": E(
    [dp("fetch لا يرمي عند 404", "fetch does not throw on 404",
      ["<code>fetch</code> يرفض الوعد فقط عند أخطاء الشبكة؛ استجابة 404 أو 500 تُعدّ نجاحًا من ناحية الوعد و<code>res.ok</code> يكون false. لذلك تحتاج فحص <code>res.ok</code> يدويًا ورمي خطأ مخصص يحمل الحالة. ثم تحقق من الجسم قبل الاستخدام. اجمع الخطوات في دالة <code>getJson</code> مرة واحدة بدل تكرارها في كل مكان.",
        pre(`async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}`)],
      ["<code>fetch</code> rejects only on network failures; a 404 or 500 response counts as success for the promise and <code>res.ok</code> is false. So you must check <code>res.ok</code> yourself and throw a custom error carrying the status. Then validate the body before use. Gather the steps in one <code>getJson</code> function instead of repeating them everywhere.",
        pre(`async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}`)]),
     dp("ثلاثة مستويات لتعريف الأنواع في الـ DOM", "Three levels of typing in the DOM",
      ["(1) <code>getElementById</code> يعطي <code>HTMLElement | null</code>، (2) <code>querySelector&lt;T&gt;</code> يقبل معامل نوع لكنه تأكيد غير مفحوص، (3) التضييق بـ <code>instanceof</code> هو الأصدق لأنه يفحص وقت التشغيل. وأحداث DOM لها أنواعها: <code>MouseEvent</code> و<code>KeyboardEvent</code> و<code>SubmitEvent</code>، و<code>event.currentTarget</code> أدق من <code>target</code> في الغالب."],
      ["(1) <code>getElementById</code> gives <code>HTMLElement | null</code>, (2) <code>querySelector&lt;T&gt;</code> accepts a type parameter but it is an unchecked assertion, (3) narrowing with <code>instanceof</code> is the most honest because it checks at run time. DOM events have their own types: <code>MouseEvent</code>, <code>KeyboardEvent</code> and <code>SubmitEvent</code>, and <code>event.currentTarget</code> is usually more precise than <code>target</code>."])],
    [iq("junior", "لماذا لا تثق في <code>res.json()</code>؟", "Why not trust <code>res.json()</code>?",
        "لأنه يُرجع بيانات لم تُفحص قد تختلف عن النوع الذي تتوقعه.",
        "Because it returns unchecked data that may differ from the type you expect."),
      iq("mid", "كيف تكتب دالة fetch آمنة الأنواع؟", "How do you write a type-safe fetch helper?",
        "دالة عامة تأخذ guard أو مخططًا: تفحص <code>res.ok</code> ثم تتحقق من الجسم وتُرجع <code>T</code> أو ترمي خطأً محددًا.",
        "A generic function taking a guard or schema: it checks <code>res.ok</code> then validates the body and returns <code>T</code> or throws a specific error."),
      iq("mid", "ما الفرق بين <code>target</code> و<code>currentTarget</code>؟", "What is the difference between <code>target</code> and <code>currentTarget</code>?",
        "<code>target</code> العنصر الذي وقع عليه الحدث فعلًا (قد يكون ابنًا)، و<code>currentTarget</code> العنصر الذي رُبط به المستمع ونوعه أدق.",
        "<code>target</code> is the element the event actually occurred on (maybe a child), and <code>currentTarget</code> is the element the listener is attached to and its type is more precise."),
      iq("senior", "كيف تولّد أنواع API تلقائيًا؟", "How do you generate API types automatically?",
        "من مواصفة OpenAPI بأداة مثل <code>openapi-typescript</code> أو من مخطط GraphQL بـ codegen، فتبقى الأنواع مطابقة للخادم، ومع ذلك أتحقق وقت التشغيل للبيانات الحساسة.",
        "From an OpenAPI specification with a tool such as <code>openapi-typescript</code> or from a GraphQL schema with codegen, so types match the server, and I still validate at run time for sensitive data.")],
    [mdn("Web/API/Fetch_API/Using_Fetch", "MDN: استخدام fetch", "MDN: Using Fetch"),
      mdn("Web/API/Document/querySelector", "MDN: querySelector", "MDN: querySelector"),
      ts("handbook/dom-manipulation.html", "الدليل: التعامل مع DOM", "TypeScript Handbook: DOM Manipulation"),
      doc("https://nodejs.org/api/typescript.html", "Node.js: دعم TypeScript", "Node.js: TypeScript support")]),
};
