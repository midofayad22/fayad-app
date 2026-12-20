// Extra hard quiz questions, part 1 (see content/_quiz.js; Q helper from content/_deep.js).
import { Q } from "../_deep.js";

export const EXTRA = {
  "ts-01": [
    Q("ماذا يطبع الكود بعد التحويل؟ <code>const n = JSON.parse('\"5\"') as number; console.log(n + 1);</code>", "What does this print after compilation? <code>const n = JSON.parse('\"5\"') as number; console.log(n + 1);</code>",
      [["6", "6"], ["51", "51"], ["خطأ مترجم لأن as لا تحول النص", "A compile error because as does not convert the string"], ["NaN", "NaN"]], 1,
      "<code>as number</code> لا تغير القيمة، هي فقط تخبر المترجم بنوعها. القيمة الفعلية نص <code>\"5\"</code> فيكون الجمع دمج نصوص ويطبع <code>51</code>.",
      "<code>as number</code> does not change the value; it only tells the compiler its type. The actual value is the string <code>\"5\"</code>, so + concatenates and prints <code>51</code>."),
    Q("فريقك يريد أن يوقف الإخراج تلقائيًا عندما توجد أخطاء أنواع. أي خيار تستخدم؟", "Your team wants emit to stop automatically when there are type errors. Which option do you use?",
      [["<code>noEmitOnError</code>", "<code>noEmitOnError</code>"], ["<code>strict</code>", "<code>strict</code>"], ["<code>noImplicitAny</code>", "<code>noImplicitAny</code>"], ["<code>skipLibCheck</code>", "<code>skipLibCheck</code>"]], 0,
      "افتراضيًا يُخرج <code>tsc</code> الملفات رغم الأخطاء. <code>noEmitOnError</code> يمنع الإخراج عند وجود أي خطأ، أما <code>strict</code> فيزيد الفحوص فقط.",
      "By default <code>tsc</code> emits even when there are errors. <code>noEmitOnError</code> blocks emit on any error, while <code>strict</code> only adds more checks."),
    Q("أي سطر يفشل وقت التشغيل لأن النوع غير موجود هناك؟", "Which line fails at run time because the type does not exist there?",
      [["<code>x instanceof Date</code>", "<code>x instanceof Date</code>"], ["<code>typeof x === \"string\"</code>", "<code>typeof x === \"string\"</code>"], ["<code>x instanceof Course</code> حيث Course هو interface", "<code>x instanceof Course</code> where Course is an interface"], ["<code>Array.isArray(x)</code>", "<code>Array.isArray(x)</code>"]], 2,
      "<code>interface</code> يُمحى بالكامل، فلا يوجد قيمة اسمها <code>Course</code> وقت التشغيل لتكون الطرف الأيمن لـ <code>instanceof</code>، والمترجم نفسه يرفض هذا الاستخدام.",
      "An <code>interface</code> is erased completely, so there is no run-time value called <code>Course</code> to be the right side of <code>instanceof</code>; the compiler itself rejects that usage."),
  ],
};
