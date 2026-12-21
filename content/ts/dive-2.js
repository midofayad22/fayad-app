// Deep-dive layer, part 2 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D } from "../_deep.js";

const T = "https://www.typescriptlang.org/docs/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const ts = (path, ar, en) => ({ s: "TS", u: T + path, t: D(ar, en) });
const node = (path, ar, en) => ({ s: "NODE", u: "https://nodejs.org/api/" + path, t: D(ar, en) });
const w3 = (path, ar, en) => ({ s: "W3S", u: "https://www.w3schools.com/typescript/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

export const DEEP = {
  "ts-08": E(
    [dp("تحليل التدفق (control flow analysis)", "Control flow analysis",
      ["لا يكتفي المترجم بفحص الفروع المباشرة؛ بل يبني مخطط تدفق لكل دالة ويحسب نوع كل متغير عند كل نقطة. لذلك يفهم <code>return</code> وthrow وcontinue و<code>||</code> و<code>&amp;&amp;</code> و<code>??</code>. وهذا يفسّر لماذا يضيع التضييق بعد استدعاء دالة قد تعدّل المتغير في حالة <code>let</code> المشتركة.",
        pre(`function f(x: string | number | null) {
  if (x == null) return;        // removes null and undefined
  if (typeof x === "number") return x.toFixed();
  return x.toUpperCase();       // string here
}`)],
      ["The compiler does not only check the direct branches; it builds a flow graph for every function and computes each variable's type at each point. So it understands <code>return</code>, throw, continue, <code>||</code>, <code>&amp;&amp;</code> and <code>??</code>. This also explains why narrowing is lost after a call that might modify a shared <code>let</code> variable.",
        pre(`function f(x: string | number | null) {
  if (x == null) return;        // removes null and undefined
  if (typeof x === "number") return x.toFixed();
  return x.toUpperCase();       // string here
}`)]),
     dp("التحقق من البيانات الخارجية: type guard أم مكتبة؟", "Validating external data: type guard or library?",
      ["كتابة type guard يدوي لكائن كبير مملة وعرضة للخطأ. المكتبات مثل Zod وValibot تعرّف مخططًا واحدًا تستنتج منه النوع (<code>z.infer</code>) وتتحقق من البيانات وقت التشغيل فلا يتفرق التعريف والفحص. تُستخدم على حدود النظام: استجابات API وملفات الإعداد ومدخلات النماذج. وسنعود لهذا في درس معالجة الأخطاء."],
      ["Writing a manual type guard for a large object is tedious and error-prone. Libraries such as Zod and Valibot define one schema from which the type is inferred (<code>z.infer</code>) and the data is validated at run time, so definition and check never drift apart. They are used at the system boundary: API responses, config files and form input. We return to this in the error handling lesson."])],
    [iq("junior", "ما هو type narrowing؟", "What is type narrowing?",
        "أن يستنتج المترجم نوعًا أدق لمتغير داخل فرع بعد فحص مثل <code>typeof</code>.",
        "The compiler inferring a more precise type for a variable inside a branch after a check such as <code>typeof</code>."),
      iq("mid", "متى تكتب type guard مخصصًا؟", "When do you write a custom type guard?",
        "عندما لا تكفي الفحوص المدمجة، كالتحقق من شكل كائن قادم من الخارج، فأعيد <code>v is T</code> وأتحقق فعليًا من الخصائص.",
        "When built-in checks are not enough, such as verifying the shape of an external object; I return <code>v is T</code> and genuinely check the properties."),
      iq("mid", "ما الفرق بين <code>x is T</code> و<code>asserts x is T</code>؟", "What is the difference between <code>x is T</code> and <code>asserts x is T</code>?",
        "الأول يرجع boolean ويضيّق داخل الشرط، والثاني لا يرجع قيمة بل يرمي خطأ إن فشل ويضيّق كل ما بعده.",
        "The first returns a boolean and narrows inside the condition; the second returns no value but throws on failure and narrows everything after it."),
      iq("senior", "لماذا قد يكون <code>as</code> أفضل أحيانًا من type guard ضعيف؟", "Why might <code>as</code> sometimes be better than a weak type guard?",
        "كلاهما غير آمن، لكن <code>as</code> واضح للمراجع أنه افتراض، أما guard يُرجع true دون فحص حقيقي فيعطي إحساسًا زائفًا بالأمان. الأفضل التحقق الحقيقي بمكتبة مخططات.",
        "Both are unsafe, but <code>as</code> is visibly an assumption to a reviewer, while a guard returning true without a real check gives a false sense of safety. Best is real validation with a schema library.")],
    [ts("handbook/2/narrowing.html", "الدليل: Narrowing", "TypeScript Handbook: Narrowing"),
      ts("handbook/2/functions.html#assertion-functions", "الدليل: دوال التوكيد", "TypeScript Handbook: Assertion Functions"),
      mdn("Web/JavaScript/Reference/Operators/typeof", "MDN: typeof", "MDN: typeof"),
      w3("typescript_casting.php", "W3Schools: التحويل", "W3Schools: TypeScript Casting")]),
};
