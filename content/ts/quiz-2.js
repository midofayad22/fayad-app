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
  "ts-09": [
    Q("ما نوع <code>x</code>؟ <code>function f&lt;T&gt;(a: T, b: T): T { return a; } const x = f(1, \"a\");</code>", "What happens? <code>function f&lt;T&gt;(a: T, b: T): T { return a; } const x = f(1, \"a\");</code>",
      [["خطأ: لا يوجد T واحد يناسب الرقم والنص", "Error: no single T fits both the number and the string"], ["x من النوع <code>string | number</code>", "x is of type <code>string | number</code>"], ["x من النوع <code>any</code>", "x is of type <code>any</code>"], ["يعمل دون مشاكل", "Works with no problem"]], 0,
      "المترجم يستنتج T من أول وسيط (<code>number</code>) ثم يرفض النص. لحل ذلك اكتب <code>f&lt;string | number&gt;(1, \"a\")</code> أو استخدم معاملين.",
      "The compiler infers T from the first argument (<code>number</code>) then rejects the string. Fix it by writing <code>f&lt;string | number&gt;(1, \"a\")</code> or using two parameters."),
    Q("ما الخلل في <code>function parse&lt;T&gt;(json: string): T { return JSON.parse(json); }</code>؟", "What is wrong with <code>function parse&lt;T&gt;(json: string): T { return JSON.parse(json); }</code>?",
      [["T لا يرتبط بأي مدخل: هو تأكيد نوع مقنّع بلا تحقق", "T relates to no input: it is a disguised type assertion with no validation"], ["لا يترجم", "It does not compile"], ["بطيء", "It is slow"], ["JSON.parse ممنوع", "JSON.parse is forbidden"]], 0,
      "دالة تُرجع T دون أن يظهر في المعاملات تعد بنوع لا تضمنه؛ الأفضل إرجاع unknown والتحقق، أو مخطط تحقق.",
      "A function returning T with T absent from its parameters promises a type it cannot guarantee; better return unknown and validate, or use a validation schema."),
    Q("ما معنى <code>type Result&lt;T, E = string&gt;</code>؟", "What does <code>type Result&lt;T, E = string&gt;</code> mean?",
      [["E اختياري ويأخذ string إن لم يُحدد", "E is optional and defaults to string when not given"], ["E يجب أن يكون string دائمًا", "E must always be string"], ["T يساوي E", "T equals E"], ["نوع ثابت بلا معاملات", "A fixed type with no parameters"]], 0,
      "القيمة الافتراضية لمعامل النوع تعمل مثل الوسائط الافتراضية للدوال.",
      "A type parameter default works like default arguments of functions."),
  ],
};
