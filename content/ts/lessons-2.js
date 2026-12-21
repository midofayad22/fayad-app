// TypeScript course, part 2: lessons (compact bilingual table, see docs/ts-authoring.md).
export const L = [
  {
    t: ["التضييق (Narrowing) وحُرّاس الأنواع", "Narrowing and type guards"],
    d: ["كيف يضيّق المترجم النوع بـ typeof وinstanceof وin وفحص الصدق، وكتابة type guards مخصصة بـ <code>is</code> ودوال assertion.", "How the compiler narrows with typeof, instanceof, in and truthiness, and writing custom type guards with <code>is</code> and assertion functions."],
    s: [
      [["التضييق المدمج", "Built-in narrowing"], [
        "<p>التضييق هو أن يعرف المترجم نوعًا أدق داخل فرع من الشيفرة. الأدوات: <code>typeof x === \"string\"</code> للبدائيات، <code>x instanceof Date</code> للكلاسات، <code>\"swim\" in animal</code> لوجود خاصية، المقارنة بقيمة حرفية، فحص الصدق <code>if (x)</code> الذي يستبعد <code>null</code> و<code>undefined</code>، و<code>Array.isArray</code>. يتتبع المترجم مسار التحكم (control flow) فيفهم <code>return</code> المبكر: بعد <code>if (!x) return;</code> يصبح <code>x</code> غير فارغ.</p>",
        "<p>Narrowing is the compiler knowing a more precise type inside a branch of code. The tools: <code>typeof x === \"string\"</code> for primitives, <code>x instanceof Date</code> for classes, <code>\"swim\" in animal</code> for a property's existence, comparison with a literal, a truthiness check <code>if (x)</code> which excludes <code>null</code> and <code>undefined</code>, and <code>Array.isArray</code>. The compiler follows control flow so it understands an early <code>return</code>: after <code>if (!x) return;</code> the <code>x</code> is non-empty.</p>"]],
      [["حرّاس الأنواع المخصصة", "Custom type guards"], [
        "<p>عندما لا يكفي الفحص المدمج تكتب دالة نوع إرجاعها «محمول نوع» <code>(x: unknown): x is User</code>. إذا رجعت <code>true</code> يضيّق المترجم المتغير إلى <code>User</code> في المستدعي. أنت مسؤول عن صحة الفحص داخلها؛ المترجم يصدّقك، فدالة تُرجع <code>true</code> دائمًا ستكذب على الأنواع. وهناك دوال التوكيد <code>asserts x is User</code> التي ترمي خطأ إن فشل الفحص وتضيّق بعدها السطر التالي.</p>",
        "<p>When the built-in checks are not enough you write a function whose return type is a \"type predicate\" <code>(x: unknown): x is User</code>. If it returns <code>true</code> the compiler narrows the variable to <code>User</code> in the caller. You are responsible for the check inside being correct; the compiler trusts you, so a function that always returns <code>true</code> lies to the types. There are also assertion functions <code>asserts x is User</code> which throw if the check fails and narrow the following lines.</p>"]],
      [["أخطاء شائعة", "Common pitfalls"], [
        "<p>(1) فحص الصدق يستبعد <code>0</code> و<code>\"\"</code> أيضًا فلا تستخدمه للأرقام؛ استعمل <code>!== undefined</code>. (2) التضييق يضيع داخل callbacks للمتغيرات القابلة للتغيير <code>let</code>، فاستعمل <code>const</code>. (3) <code>typeof null</code> يعطي <code>\"object\"</code> فافحص <code>null</code> منفصلًا. (4) type guard خاطئ أخطر من <code>as</code> لأنه يبدو آمنًا.</p>",
        "<p>(1) A truthiness check also excludes <code>0</code> and <code>\"\"</code> so do not use it for numbers; use <code>!== undefined</code>. (2) Narrowing is lost inside callbacks for mutable <code>let</code> variables, so use <code>const</code>. (3) <code>typeof null</code> gives <code>\"object\"</code> so check <code>null</code> separately. (4) A wrong type guard is more dangerous than <code>as</code> because it looks safe.</p>"]],
    ],
    key: ["ضيّق قبل الاستخدام، واكتب type guards دقيقة، وتذكّر أن المترجم يصدّق ما تعلنه.", "Narrow before use, write precise type guards, and remember the compiler trusts what you declare."],
    code: `function size(x: string | string[] | null): number {
  if (x === null) return 0;
  if (typeof x === "string") return x.length;
  return x.length; // here x is string[]
}
console.log(size(null), size("abc"), size(["a", "b"]));

class Cat { meow() { return "meow"; } }
class Dog { bark() { return "woof"; } }
function speak(a: Cat | Dog): string {
  return a instanceof Cat ? a.meow() : a.bark();
}
console.log(speak(new Cat()), speak(new Dog()));

interface User { name: string; age: number }
function isUser(v: unknown): v is User {
  return typeof v === "object" && v !== null &&
    typeof (v as User).name === "string" &&
    typeof (v as User).age === "number";
}
const raw: unknown = JSON.parse('{"name":"Sara","age":30}');
if (isUser(raw)) console.log(raw.name.toUpperCase(), raw.age + 1);
else console.log("not a user");

function assertString(v: unknown): asserts v is string {
  if (typeof v !== "string") throw new TypeError("expected string");
}
const maybe: unknown = "typed";
assertString(maybe);
console.log(maybe.length);

const count: number | undefined = 0;
console.log(count ? "truthy" : "falsy", count !== undefined ? "defined" : "missing");`,
    out: "0 3 2\nmeow woof\nSARA 31\n5\nfalsy defined",
    exp: [
      "<p><code>size</code> تضيّق على ثلاث مراحل: <code>null</code> أولًا ثم <code>typeof</code> فيتبقى <code>string[]</code>. <code>instanceof</code> يضيّق للكلاس. <code>isUser</code> تحوّل <code>unknown</code> إلى <code>User</code> بعد فحص حقيقي لكل خاصية. <code>assertString</code> ترمي إن لم يكن نصًا ويصبح <code>maybe</code> نصًا بعدها. وآخر سطرين يوضحان أن الصدق يعتبر <code>0</code> خطأ بينما <code>!== undefined</code> يعرف أنه معرّف.</p>",
      "<p><code>size</code> narrows in three stages: <code>null</code> first then <code>typeof</code>, leaving <code>string[]</code>. <code>instanceof</code> narrows to the class. <code>isUser</code> turns <code>unknown</code> into <code>User</code> after a real check of every property. <code>assertString</code> throws if the value is not a string and afterwards <code>maybe</code> is a string. The last two lines show that truthiness treats <code>0</code> as false while <code>!== undefined</code> knows it is defined.</p>",
    ],
    prompt: ["اكتب type guard باسم <code>isNumberArray</code> يتحقق أن القيمة مصفوفة كل عناصرها أرقام، ثم جرّبه على <code>[1,2]</code>.", "Write a type guard named <code>isNumberArray</code> that checks a value is an array whose elements are all numbers, then try it on <code>[1,2]</code>."],
    starter: `function isNumberArray(v: unknown): v is number[] {
  return Array.isArray(v) && v.every((x) => typeof x === "number");
}

const data: unknown = [1, 2];
if (isNumberArray(data)) {
  console.log(data.reduce((a, b) => a + b, 0));
}`,
    q: [
      [["ما الذي يستبعده <code>if (x)</code> عند <code>x: number | undefined</code>؟", "What does <code>if (x)</code> exclude when <code>x: number | undefined</code>?"], [["<code>undefined</code> وأيضًا <code>0</code>", "<code>undefined</code> and also <code>0</code>"], ["<code>undefined</code> فقط", "<code>undefined</code> only"], ["لا شيء", "Nothing"], ["الأرقام كلها", "All numbers"]], 0],
      [["ماذا تعني <code>v is User</code> في نوع الإرجاع؟", "What does <code>v is User</code> mean in a return type?"], [["إذا رجعت true فـ v من النوع User", "If it returns true then v is of type User"], ["الدالة ترجع كائن User", "The function returns a User object"], ["تحوّل v إلى User وقت التشغيل", "It converts v to User at run time"], ["تمنع null", "It forbids null"]], 0],
      [["ما حدود <code>typeof x === \"object\"</code>؟", "What is the limitation of <code>typeof x === \"object\"</code>?"], [["يشمل <code>null</code> والمصفوفات أيضًا", "It also includes <code>null</code> and arrays"], ["لا يعمل مع الكائنات", "It does not work for objects"], ["يرمي خطأ", "It throws"], ["يعمل للدوال فقط", "It works for functions only"]], 0],
    ],
  },
];
