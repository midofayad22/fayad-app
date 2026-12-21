// Extra hard quiz questions, part 2 (see content/_quiz.js; Q helper from content/_deep.js).
import { Q } from "../_deep.js";

export const EXTRA = {
  "ts-08": [
    Q("ما الخطأ في هذا الـ type guard؟ <code>function isStr(v: unknown): v is string { return true; }</code>", "What is wrong with this type guard? <code>function isStr(v: unknown): v is string { return true; }</code>",
      [["يكذب على المترجم: يضيّق كل قيمة إلى string دون فحص", "It lies to the compiler: it narrows every value to string without checking"], ["لا يترجم", "It does not compile"], ["يبطئ البرنامج", "It slows the program"], ["لا شيء، هو صحيح", "Nothing, it is correct"]], 0,
      "المترجم لا يتحقق من جسم الدالة المحمولة، فأنت تتحمل صحة الفحص؛ هنا ستعامل قيمًا غير نصية كنصوص وقت التشغيل.",
      "The compiler does not verify the body of a predicate function, so you carry the correctness; here non-string values will be treated as strings at run time."),
    Q("لماذا قد يضيع التضييق داخل callback؟", "Why might narrowing be lost inside a callback?",
      [["لأن المتغير <code>let</code> قد يتغير قبل تنفيذ الـ callback", "Because a <code>let</code> variable may change before the callback runs"], ["لأن callbacks لا تدعم الأنواع", "Because callbacks do not support types"], ["لأن TypeScript يعطّل التضييق في الدوال", "Because TypeScript disables narrowing in functions"], ["لأن const يمنع التضييق", "Because const prevents narrowing"]], 0,
      "مع <code>const</code> يبقى التضييق لأن القيمة لا تتغير؛ مع <code>let</code> قد يعيد المترجم النوع الأعم احتياطًا.",
      "With <code>const</code> narrowing persists because the value cannot change; with <code>let</code> the compiler may fall back to the wider type to be safe."),
    Q("ما نوع <code>x</code> بعد <code>if (typeof x === \"string\") return;</code> عندما <code>x: string | number</code>؟", "What is the type of <code>x</code> after <code>if (typeof x === \"string\") return;</code> when <code>x: string | number</code>?",
      [["<code>number</code>", "<code>number</code>"], ["<code>string</code>", "<code>string</code>"], ["<code>never</code>", "<code>never</code>"], ["<code>string | number</code>", "<code>string | number</code>"]], 0,
      "الـ return المبكر يستبعد string من المسار المتبقي فيفهم المترجم ذلك عبر تحليل التدفق.",
      "The early return removes string from the remaining path and the compiler understands this via flow analysis."),
  ],
};
