// Extra hard quiz questions, part 4 (see content/_quiz.js; Q helper from content/_deep.js).
import { Q } from "../_deep.js";
export const EXTRA = {
  "ts-22": [
    Q("ما الخطر في <code>const data = (await res.json()) as User;</code>؟", "What is the danger in <code>const data = (await res.json()) as User;</code>?",
      [["لا يتحقق أي شيء وقت التشغيل: أي شكل يُعامل كـ User", "Nothing is checked at run time: any shape is treated as User"], ["لا يترجم", "It does not compile"], ["json() بطيئة", "json() is slow"], ["as ممنوعة مع await", "as is forbidden with await"]], 0,
      "<code>res.json()</code> يعطي <code>any</code> أو <code>unknown</code> والتأكيد يسكت المترجم فقط. استخدم guard أو مخططًا.",
      "<code>res.json()</code> gives <code>any</code> or <code>unknown</code> and the assertion just silences the compiler. Use a guard or a schema."),
    Q("لماذا يعيد <code>document.querySelector(\"#x\")</code> النوع <code>Element | null</code>؟", "Why does <code>document.querySelector(\"#x\")</code> return <code>Element | null</code>?",
      [["قد لا يوجد العنصر، وهو عام فلا يعرف المترجم نوع العنصر المحدد", "The element may not exist, and it is generic so the compiler does not know the specific element type"], ["لأن DOM قديمة", "Because the DOM is old"], ["لأن null ممنوع", "Because null is forbidden"], ["لا يعيد null أبدًا", "It never returns null"]], 0,
      "للوصول إلى خصائص محددة تضيّق بـ <code>instanceof HTMLInputElement</code> أو تمرر معامل النوع <code>querySelector&lt;HTMLInputElement&gt;</code>.",
      "To reach specific properties narrow with <code>instanceof HTMLInputElement</code> or pass the type parameter <code>querySelector&lt;HTMLInputElement&gt;</code>."),
    Q("ماذا يضيف <code>@types/node</code>؟", "What does <code>@types/node</code> add?",
      [["أنواع <code>process</code> و<code>Buffer</code> والوحدات المدمجة مثل <code>fs</code>", "Types for <code>process</code>, <code>Buffer</code> and built-in modules such as <code>fs</code>"], ["مُشغّل Node", "The Node runtime"], ["أنواع المتصفح", "Browser types"], ["محوّل JavaScript", "A JavaScript transformer"]], 0,
      "هي تعريفات فقط؛ Node نفسه يجب أن يكون مثبّتًا.",
      "They are declarations only; Node itself must be installed."),
  ],
};
