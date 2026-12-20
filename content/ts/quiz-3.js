// Extra hard quiz questions, part 3 (see content/_quiz.js; Q helper from content/_deep.js).
import { Q } from "../_deep.js";

export const EXTRA = {
  "ts-15": [
    Q("ما ناتج الكود؟ class A { private x = 1; } const a = new A(); console.log(JSON.stringify(a), (a as any).x);", "What does this print? class A { private x = 1; } const a = new A(); console.log(JSON.stringify(a), (a as any).x);",
      [['{"x":1} 1', '{"x":1} 1'], ["{} undefined", "{} undefined"], ["خطأ وقت التشغيل عند as any", "A runtime error at as any"], ["{} 1", "{} 1"]], 0,
      "المعدّل private يُمحى عند الترجمة، فيصبح x خاصية عادية قابلة للتسلسل والقراءة. الخصوصية الحقيقية تحتاج #x.",
      "The private modifier is erased on compile, so x is an ordinary, serializable, readable property. Real privacy needs #x."),
    Q("لماذا يُرفض الكود التالي مع erasableSyntaxOnly؟ class P { constructor(public x: number) {} }", "Why is this rejected under erasableSyntaxOnly? class P { constructor(public x: number) {} }",
      [["لأن public محجوزة للواجهات", "Because public is reserved for interfaces"], ["لأن الباراميتر x بلا قيمة افتراضية", "Because the x parameter has no default"], ["لأن الـ parameter property تولّد إسنادًا في الكود الناتج ولا يكفي محو الأنواع", "Because a parameter property generates an assignment in the output, so erasing types is not enough"], ["لأن الكلاسات ممنوعة في ذلك الخيار", "Because classes are forbidden under that option"]], 2,
      "erasableSyntaxOnly يسمح فقط بما يختفي بمحو الأنواع. parameter properties و enum و namespace تحتاج توليد كود فتُرفض.",
      "erasableSyntaxOnly allows only syntax that disappears when types are stripped. Parameter properties, enum and namespace need generated code, so they are rejected."),
    Q("class Base { constructor() { this.init(); } init() {} } class Child extends Base { x = 5; init() { console.log(this.x); } } new Child(); ماذا يُطبع؟", "class Base { constructor() { this.init(); } init() {} } class Child extends Base { x = 5; init() { console.log(this.x); } } new Child(); What is printed?",
      [["5", "5"], ["undefined", "undefined"], ["خطأ ترجمة", "A compile error"], ["null", "null"]], 1,
      "حقول الابن تُهيّأ بعد عودة super()، فعند استدعاء init من مُنشئ الأب ما زال x غير موجود. لا تستدعِ دوالًا قابلة للتجاوز من المُنشئ.",
      "Subclass fields are initialized after super() returns, so when the base constructor calls init, x does not exist yet. Do not call overridable methods from a constructor."),
  ],
};
