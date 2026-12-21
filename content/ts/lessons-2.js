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
  {
    t: ["الأنواع العامة (Generics) ١: الأساسيات", "Generics I: the basics"],
    d: ["كتابة دوال وأنواع قابلة لإعادة الاستخدام بمعامل نوع <code>&lt;T&gt;</code>، وكيف يُستنتج T، وgenerics للواجهات والمصفوفات.", "Writing reusable functions and types with a type parameter <code>&lt;T&gt;</code>, how T is inferred, and generics for interfaces and arrays."],
    s: [
      [["لماذا Generics؟", "Why generics?"], [
        "<p>دالة <code>first(xs: any[]): any</code> تُضيّع العلاقة بين المدخل والمخرج. الـ generics تحافظ عليها: <code>function first&lt;T&gt;(xs: T[]): T | undefined</code>. <code>T</code> «متغير نوع» يُحدد عند الاستدعاء، وغالبًا يستنتجه المترجم من الوسائط فلا تكتبه: <code>first([1,2])</code> يعطي <code>number | undefined</code>. هي أداة لجعل الشيفرة مرنة <em>وآمنة</em> معًا بدل الاختيار بين any والتكرار.</p>",
        "<p>A function <code>first(xs: any[]): any</code> loses the relation between input and output. Generics keep it: <code>function first&lt;T&gt;(xs: T[]): T | undefined</code>. <code>T</code> is a \"type variable\" fixed at the call, and the compiler usually infers it from the arguments so you do not write it: <code>first([1,2])</code> gives <code>number | undefined</code>. It is the tool for making code flexible <em>and</em> safe instead of choosing between any and duplication.</p>"]],
      [["أنواع وواجهات عامة", "Generic types and interfaces"], [
        "<p>يمكن للأنواع أن تأخذ معاملات: <code>interface Box&lt;T&gt; { value: T }</code> و<code>type Pair&lt;A, B&gt; = [A, B]</code>. المصفوفات نفسها عامة (<code>Array&lt;T&gt;</code>) وكذلك <code>Promise&lt;T&gt;</code> و<code>Map&lt;K, V&gt;</code>. ويمكن إعطاء معامل النوع قيمة افتراضية <code>&lt;T = string&gt;</code>. اختر أسماء واضحة عندما يكثر عددها: <code>TItem</code>، <code>TKey</code>.</p>",
        "<p>Types can take parameters: <code>interface Box&lt;T&gt; { value: T }</code> and <code>type Pair&lt;A, B&gt; = [A, B]</code>. Arrays are generic themselves (<code>Array&lt;T&gt;</code>) and so are <code>Promise&lt;T&gt;</code> and <code>Map&lt;K, V&gt;</code>. A type parameter can have a default <code>&lt;T = string&gt;</code>. Choose clear names when there are many: <code>TItem</code>, <code>TKey</code>.</p>"]],
      [["قاعدة: استخدم T مرتين على الأقل", "Rule of thumb: use T at least twice"], [
        "<p>معامل النوع المفيد يربط شيئين: مدخلًا بمخرج، أو وسيطين ببعضهما. إن ظهر <code>T</code> مرة واحدة فقط فغالبًا لا حاجة له: <code>function log&lt;T&gt;(x: T): void</code> تعادل <code>(x: unknown)</code>. وتجنب الإفراط في التجريد: generics معقدة أصعب قراءة من تكرار بسيط.</p>",
        "<p>A useful type parameter relates two things: an input to an output, or two arguments to each other. If <code>T</code> appears only once it is probably unnecessary: <code>function log&lt;T&gt;(x: T): void</code> is equivalent to <code>(x: unknown)</code>. Avoid over-abstraction: complex generics are harder to read than simple repetition.</p>"]],
    ],
    key: ["معامل النوع يربط المدخل بالمخرج. دع المترجم يستنتجه، ولا تستخدمه إن ظهر مرة واحدة.", "A type parameter relates input to output. Let the compiler infer it, and do not use it if it appears once."],
    code: `function first<T>(xs: T[]): T | undefined {
  return xs[0];
}
const n = first([10, 20]);        // number | undefined
const s = first(["a", "b"]);      // string | undefined
console.log(n, s, first([]));

interface Box<T> { value: T }
const num: Box<number> = { value: 42 };
const txt: Box<string> = { value: "hi" };
console.log(num.value + 1, txt.value.toUpperCase());

function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
const p = pair("age", 30);        // [string, number]
console.log(p);

function map<T, U>(xs: T[], fn: (x: T) => U): U[] {
  const out: U[] = [];
  for (const x of xs) out.push(fn(x));
  return out;
}
const lens = map(["aa", "b", "cccc"], (w) => w.length); // number[]
console.log(lens);

type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
function safeDiv(a: number, b: number): Result<number> {
  return b === 0 ? { ok: false, error: "div by zero" } : { ok: true, value: a / b };
}
console.log(safeDiv(6, 3), safeDiv(1, 0));

const cache = new Map<string, Box<number>>();
cache.set("x", { value: 1 });
console.log(cache.get("x")?.value);`,
    out: "10 a undefined\n43 HI\n[ 'age', 30 ]\n[ 2, 1, 4 ]\n{ ok: true, value: 2 } { ok: false, error: 'div by zero' }\n1",
    exp: [
      "<p><code>first</code> تحافظ على نوع العناصر: مصفوفة أرقام تعطي رقمًا. <code>map</code> تستخدم معاملين <code>T</code> و<code>U</code> فيُستنتج <code>U</code> من ناتج الدالة (هنا <code>number</code>). <code>Result&lt;T, E = string&gt;</code> نوع عام باتحاد مميَّز ومعامل ثانٍ افتراضي، وهو نمط شائع لإرجاع النجاح أو الخطأ بلا استثناءات. و<code>Map&lt;string, Box&lt;number&gt;&gt;</code> مثال على توليف الأنواع العامة.</p>",
      "<p><code>first</code> preserves the element type: an array of numbers gives a number. <code>map</code> uses two parameters <code>T</code> and <code>U</code> so <code>U</code> is inferred from the function's result (here <code>number</code>). <code>Result&lt;T, E = string&gt;</code> is a generic discriminated union with a default second parameter, a common pattern for returning success or failure without exceptions. <code>Map&lt;string, Box&lt;number&gt;&gt;</code> shows composing generic types.</p>",
    ],
    prompt: ["اكتب دالة عامة <code>last</code> تُرجع آخر عنصر في مصفوفة (أو <code>undefined</code>) ثم اطبع <code>last([1,2,3])</code>.", "Write a generic function <code>last</code> returning the last element of an array (or <code>undefined</code>), then print <code>last([1,2,3])</code>."],
    starter: `function last<T>(xs: T[]): T | undefined {
  return xs[xs.length - 1];
}

console.log(last([1, 2, 3]));`,
    q: [
      [["ماذا يفيد <code>&lt;T&gt;</code> في <code>function id&lt;T&gt;(x: T): T</code>؟", "What does <code>&lt;T&gt;</code> do in <code>function id&lt;T&gt;(x: T): T</code>?"], [["يربط نوع المخرج بنوع المدخل", "Ties the output type to the input type"], ["يحوّل x إلى any", "Turns x into any"], ["يجعل الدالة أسرع", "Makes the function faster"], ["يمنع الأرقام", "Forbids numbers"]], 0],
      [["كيف يُحدَّد T عادةً؟", "How is T usually determined?"], [["يستنتجه المترجم من الوسائط", "The compiler infers it from the arguments"], ["يجب كتابته دائمًا", "It must always be written"], ["يُحدد وقت التشغيل", "It is determined at run time"], ["يساوي any", "It equals any"]], 0],
      [["متى لا حاجة لمعامل نوع؟", "When is a type parameter unnecessary?"], [["عندما يظهر مرة واحدة فقط", "When it appears only once"], ["عندما تكون الدالة async", "When the function is async"], ["عندما تأخذ مصفوفة", "When it takes an array"], ["أبدًا", "Never"]], 0],
    ],
  },
];
