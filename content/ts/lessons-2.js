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
  {
    t: ["الأنواع العامة ٢: القيود والكلاسات العامة", "Generics II: constraints and generic classes"],
    d: ["تقييد T بـ <code>extends</code>، وربط المفاتيح بالقيم بـ <code>K extends keyof T</code>، وكلاسات وواجهات عامة، ومعاملات افتراضية.", "Constraining T with <code>extends</code>, tying keys to values with <code>K extends keyof T</code>, generic classes and interfaces, and default parameters."],
    s: [
      [["القيود بـ extends", "Constraints with extends"], [
        "<p>أحيانًا تحتاج أن يملك <code>T</code> شيئًا محددًا: <code>function longest&lt;T extends { length: number }&gt;(a: T, b: T): T</code>. يقبل النصوص والمصفوفات لأن لكليهما <code>length</code>، ويرفض الأرقام. القيد لا يضيّق النوع المُرجع: يعود <code>T</code> نفسه (النص يبقى نصًا) وهذا ما يميزه عن كتابة النوع المقيِّد مباشرة.</p>",
        "<p>Sometimes <code>T</code> must have something specific: <code>function longest&lt;T extends { length: number }&gt;(a: T, b: T): T</code>. It accepts strings and arrays because both have <code>length</code>, and rejects numbers. The constraint does not widen the returned type: <code>T</code> itself comes back (a string stays a string), which is what distinguishes it from writing the constraint type directly.</p>"]],
      [["ربط المفاتيح بالقيم", "Tying keys to values"], [
        "<p>النمط الكلاسيكي: <code>function get&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K]</code>. هنا <code>K</code> يجب أن يكون اسم خاصية موجودة في <code>T</code>، ونوع الناتج هو نوع هذه الخاصية بالضبط. خطأ إملائي في اسم المفتاح يُرفض، والإكمال التلقائي يقترح المفاتيح. وسنفصّل <code>keyof</code> و<code>T[K]</code> في درس لاحق.</p>",
        "<p>The classic pattern: <code>function get&lt;T, K extends keyof T&gt;(obj: T, key: K): T[K]</code>. Here <code>K</code> must be the name of a property that exists in <code>T</code>, and the result type is exactly that property's type. A typo in the key name is rejected and autocomplete suggests keys. We detail <code>keyof</code> and <code>T[K]</code> in a later lesson.</p>"]],
      [["كلاسات وواجهات عامة", "Generic classes and interfaces"], [
        "<p>يمكن للكلاس أن يكون عامًا: <code>class Stack&lt;T&gt; { private items: T[] = []; push(x: T) {...} pop(): T | undefined {...} }</code>. المعامل ينتشر لكل الأعضاء، ويُحدد عند الإنشاء <code>new Stack&lt;number&gt;()</code>. الأعضاء الثابتة (static) لا يمكنها استخدام معامل نوع الكلاس. ومعامل النوع الافتراضي والقيد يمكن جمعهما: <code>&lt;T extends object = {}&gt;</code>.</p>",
        "<p>A class can be generic: <code>class Stack&lt;T&gt; { private items: T[] = []; push(x: T) {...} pop(): T | undefined {...} }</code>. The parameter spreads to all members and is fixed at creation <code>new Stack&lt;number&gt;()</code>. Static members cannot use the class's type parameter. A default and a constraint can be combined: <code>&lt;T extends object = {}&gt;</code>.</p>"]],
    ],
    key: ["قيّد T بما تحتاجه فقط، وابقِ على النوع الأصلي في المخرج، واربط المفاتيح بالقيم بـ K extends keyof T.", "Constrain T to just what you need, keep the original type in the output, and tie keys to values with K extends keyof T."],
    code: `function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(longest("abc", "de"), longest([1, 2], [3]));
// @ts-expect-error numbers have no length
longest(10, 20);

function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { name: "Sara", age: 30 };
const nm = get(user, "name"); // string
const ag = get(user, "age");  // number
console.log(nm, ag + 1);
// @ts-expect-error "email" is not a key of user
get(user, "email");

class Stack<T> {
  private items: T[] = [];
  push(x: T): this { this.items.push(x); return this; }
  pop(): T | undefined { return this.items.pop(); }
  get size(): number { return this.items.length; }
}
const st = new Stack<number>().push(1).push(2);
console.log(st.pop(), st.size);

interface Repo<T extends { id: number }> {
  find(id: number): T | undefined;
  add(item: T): void;
}
class MemoryRepo<T extends { id: number }> implements Repo<T> {
  private data = new Map<number, T>();
  find(id: number) { return this.data.get(id); }
  add(item: T) { this.data.set(item.id, item); }
}
const repo = new MemoryRepo<{ id: number; title: string }>();
repo.add({ id: 1, title: "first" });
console.log(repo.find(1)?.title, repo.find(2));`,
    out: "abc [ 1, 2 ]\nSara 31\n2 1\nfirst undefined",
    exp: [
      "<p><code>longest</code> تقبل أي شيء له <code>length</code> وترجع نفس نوع المدخل. <code>get</code> تضمن أن المفتاح موجود، ونوع الناتج يتبع الخاصية. <code>Stack&lt;T&gt;</code> تُرجع <code>this</code> من <code>push</code> للسلسلة (chaining). و<code>MemoryRepo</code> مثال واقعي: قيد <code>T extends {id: number}</code> يتيح استخدام <code>item.id</code> داخل الكلاس.</p>",
      "<p><code>longest</code> accepts anything with a <code>length</code> and returns the same type as the input. <code>get</code> guarantees the key exists, and the result type follows the property. <code>Stack&lt;T&gt;</code> returns <code>this</code> from <code>push</code> for chaining. <code>MemoryRepo</code> is a realistic example: the constraint <code>T extends {id: number}</code> allows using <code>item.id</code> inside the class.</p>",
    ],
    prompt: ["اكتب دالة عامة <code>pluck</code> تأخذ مصفوفة كائنات ومفتاحًا <code>K extends keyof T</code> وتُرجع مصفوفة قيم ذلك المفتاح، ثم جرّبها على أسماء مستخدمين.", "Write a generic function <code>pluck</code> that takes an array of objects and a key <code>K extends keyof T</code> and returns an array of that key's values, then try it on user names."],
    starter: `function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((i) => i[key]);
}

const users = [{ name: "Sara", age: 30 }, { name: "Omar", age: 25 }];
console.log(pluck(users, "name"));`,
    q: [
      [["ماذا يفعل <code>T extends { id: number }</code>؟", "What does <code>T extends { id: number }</code> do?"], [["يشترط أن يملك T خاصية id رقمية", "Requires T to have a numeric id property"], ["يجعل T مساويًا للكائن بالضبط", "Makes T exactly equal that object"], ["يمنع الخصائص الأخرى", "Forbids other properties"], ["يحوّل T إلى كلاس", "Turns T into a class"]], 0],
      [["ماذا يعني <code>K extends keyof T</code>؟", "What does <code>K extends keyof T</code> mean?"], [["K اسم خاصية موجودة في T", "K is the name of a property existing in T"], ["K قيمة من T", "K is a value of T"], ["K يساوي T", "K equals T"], ["K مصفوفة", "K is an array"]], 0],
      [["هل يمكن لعضو static استخدام <code>T</code> من <code>class Stack&lt;T&gt;</code>؟", "Can a static member use <code>T</code> from <code>class Stack&lt;T&gt;</code>?"], [["لا، لأنه ينتمي للكلاس لا للنسخ", "No, because it belongs to the class not instances"], ["نعم دائمًا", "Yes always"], ["فقط للدوال", "Only for methods"], ["فقط مع any", "Only with any"]], 0],
    ],
  },
  {
    t: ["keyof وtypeof والوصول بالفهرس وas const وsatisfies", "keyof, typeof, indexed access, as const and satisfies"],
    d: ["اشتقاق الأنواع من القيم والأنواع الأخرى: مفاتيح، أنواع القيم، تثبيت الحرفيات، والتحقق دون توسيع بـ <code>satisfies</code>.", "Deriving types from values and other types: keys, value types, freezing literals, and checking without widening with <code>satisfies</code>."],
    s: [
      [["keyof وtypeof", "keyof and typeof"], [
        "<p><code>keyof T</code> يعطي اتحاد أسماء مفاتيح النوع: <code>keyof {a: 1, b: 2}</code> هو <code>\"a\" | \"b\"</code>. و<code>typeof value</code> <em>في موضع النوع</em> يأخذ نوع قيمة موجودة (غير <code>typeof</code> وقت التشغيل). جمعهما <code>keyof typeof obj</code> يعطي مفاتيح كائن قيمة. هكذا تبقى القيمة مصدر الحقيقة والنوع يتبعها بدل تكرار التعريف.</p>",
        "<p><code>keyof T</code> gives the union of a type's key names: <code>keyof {a: 1, b: 2}</code> is <code>\"a\" | \"b\"</code>. And <code>typeof value</code> <em>in a type position</em> takes the type of an existing value (different from the run-time <code>typeof</code>). Combining them <code>keyof typeof obj</code> gives the keys of a value object. This way the value stays the source of truth and the type follows it instead of duplicating the definition.</p>"]],
      [["الوصول بالفهرس T[K]", "Indexed access T[K]"], [
        "<p>تستخرج نوع خاصية: <code>User[\"name\"]</code>. ويمكن استخدام union من المفاتيح <code>User[\"name\" | \"age\"]</code> أو <code>number</code> لعناصر مصفوفة: <code>Items[number]</code> نوع عنصر واحد. واستخراج عناصر tuple بفهرس رقمي. وهو ما يمكّنك من تعريف نوع مرة واحدة والاشتقاق منه.</p>",
        "<p>You extract a property's type: <code>User[\"name\"]</code>. You can use a union of keys <code>User[\"name\" | \"age\"]</code> or <code>number</code> for array elements: <code>Items[number]</code> is the type of one element. Tuple elements are extracted with a numeric index. This lets you define a type once and derive from it.</p>"]],
      [["as const وsatisfies", "as const and satisfies"], [
        "<p><code>as const</code> يجمّد القيمة الحرفية: خصائص <code>readonly</code> وقيم حرفية ومصفوفات tuples للقراءة فقط. <code>satisfies</code> (من 4.9) يتحقق أن القيمة تطابق نوعًا <em>دون توسيعها</em> إليه: تحصل على فحص الأخطاء مع الاحتفاظ بأدق نوع مستنتج. الفرق عن الإسناد <code>const x: T = ...</code> أن الإسناد يوسّع إلى T ويفقد التفاصيل (مثلًا أي المفاتيح موجودة فعلًا).</p>",
        "<p><code>as const</code> freezes a literal value: <code>readonly</code> properties, literal values and read-only tuple arrays. <code>satisfies</code> (since 4.9) checks that a value matches a type <em>without widening it</em> to that type: you get error checking while keeping the most precise inferred type. The difference from the annotation <code>const x: T = ...</code> is that the annotation widens to T and loses details (for example which keys actually exist).</p>"]],
    ],
    key: ["اشتق الأنواع من القيم بـ typeof وas const، وتحقق منها بـ satisfies بدل التوسيع بالتصريح.", "Derive types from values with typeof and as const, and validate them with satisfies instead of widening by annotation."],
    code: `const routes = {
  home: "/",
  profile: "/me",
  settings: "/settings",
} as const;

type RouteName = keyof typeof routes;          // "home" | "profile" | "settings"
type RoutePath = (typeof routes)[RouteName];   // "/" | "/me" | "/settings"

function go(name: RouteName): RoutePath {
  return routes[name];
}
console.log(go("profile"));

const colors = ["red", "green", "blue"] as const;
type Color = (typeof colors)[number];          // "red" | "green" | "blue"
function isColor(v: string): v is Color {
  return (colors as readonly string[]).includes(v);
}
console.log(isColor("green"), isColor("pink"));

interface User { id: number; name: string; tags: string[] }
type UserName = User["name"];                  // string
type Tag = User["tags"][number];               // string
const who: UserName = "Sara";
const t: Tag = "admin";
console.log(who, t);

type Palette = Record<string, string | number[]>;
const theme = {
  primary: "#3178c6",
  rgb: [49, 120, 198],
} satisfies Palette;
console.log(theme.primary.toUpperCase(), theme.rgb.map((n) => n + 1));
// with ": Palette" both lines above would fail: the values would be widened
// @ts-expect-error unknown route name
go("admin");`,
    out: "/me\ntrue false\nSara admin\n#3178C6 [ 50, 121, 199 ]",
    exp: [
      "<p><code>routes</code> بـ <code>as const</code> تحفظ القيم الحرفية، ومنها نشتق <code>RouteName</code> و<code>RoutePath</code> فلا نكرر القائمة. <code>colors</code> مصفوفة للقراءة فقط و<code>(typeof colors)[number]</code> يعطي اتحاد عناصرها. وكتابة <code>theme</code> بـ <code>satisfies Palette</code> تتحقق من الشكل لكنها تُبقي <code>theme.primary</code> نصًا و<code>theme.rgb</code> مصفوفة أرقام؛ لو كتبنا <code>: Palette</code> لأصبح كل منهما <code>string | number[]</code> ولا يمكن استدعاء <code>toUpperCase</code> مباشرة.</p>",
      "<p><code>routes</code> with <code>as const</code> keeps the literal values, from which we derive <code>RouteName</code> and <code>RoutePath</code> without repeating the list. <code>colors</code> is a read-only array and <code>(typeof colors)[number]</code> gives the union of its elements. Writing <code>theme</code> with <code>satisfies Palette</code> checks the shape but keeps <code>theme.primary</code> a string and <code>theme.rgb</code> an array of numbers; with <code>: Palette</code> each would be <code>string | number[]</code> and <code>toUpperCase</code> could not be called directly.</p>",
    ],
    prompt: ["عرّف كائن <code>sizes</code> بـ <code>as const</code> بالمفاتيح sm وmd وlg، واشتق نوع <code>Size</code> من مفاتيحه، ثم اكتب دالة تُرجع قيمة الحجم.", "Define a <code>sizes</code> object with <code>as const</code> with keys sm, md and lg, derive a <code>Size</code> type from its keys, then write a function that returns the size value."],
    starter: `const sizes = { sm: 8, md: 16, lg: 24 } as const;
type Size = keyof typeof sizes;

function px(s: Size): number {
  return sizes[s];
}

console.log(px("md"));`,
    q: [
      [["ماذا يعطي <code>keyof { a: 1; b: 2 }</code>؟", "What does <code>keyof { a: 1; b: 2 }</code> give?"], [["<code>\"a\" | \"b\"</code>", "<code>\"a\" | \"b\"</code>"], ["<code>1 | 2</code>", "<code>1 | 2</code>"], ["<code>string</code>", "<code>string</code>"], ["<code>never</code>", "<code>never</code>"]], 0],
      [["ما فائدة <code>satisfies</code>؟", "What is <code>satisfies</code> for?"], [["التحقق من الشكل مع إبقاء النوع المستنتج الدقيق", "Checking the shape while keeping the precise inferred type"], ["تحويل النوع وقت التشغيل", "Converting the type at run time"], ["حذف الخصائص", "Removing properties"], ["جعل القيمة any", "Making the value any"]], 0],
      [["ما نوع <code>(typeof arr)[number]</code> لمصفوفة <code>as const</code>؟", "What is <code>(typeof arr)[number]</code> for an <code>as const</code> array?"], [["اتحاد عناصرها الحرفية", "The union of its literal elements"], ["<code>number</code>", "<code>number</code>"], ["<code>string[]</code>", "<code>string[]</code>"], ["<code>never</code>", "<code>never</code>"]], 0],
    ],
  },
  {
    t: ["الأنواع المُعيَّنة والشرطية وinfer", "Mapped types, conditional types and infer"],
    d: ["تحويل نوع إلى آخر بالحلقة على المفاتيح <code>{[K in keyof T]: ...}</code>، والاختيار بين نوعين بـ <code>T extends U ? X : Y</code>، واستخراج الأنواع الداخلية بـ <code>infer</code>.", "Transforming one type into another by looping over keys <code>{[K in keyof T]: ...}</code>, choosing between types with <code>T extends U ? X : Y</code>, and extracting inner types with <code>infer</code>."],
    s: [
      [["Mapped types", "Mapped types"], [
        "<p>تمر على مفاتيح نوع وتنشئ نوعًا جديدًا: <code>type Flags&lt;T&gt; = { [K in keyof T]: boolean }</code>. يمكنك إضافة أو إزالة المعدّلات بـ <code>+readonly</code>/<code>-readonly</code> و<code>+?</code>/<code>-?</code>، وإعادة تسمية المفاتيح بـ <code>as</code>: <code>[K in keyof T as `get${Capitalize&lt;K&amp;string&gt;}`]</code>. معظم الأنواع المساعدة المدمجة (Partial وRequired وReadonly وPick وRecord) مبنية هكذا.</p>",
        "<p>You loop over a type's keys and create a new type: <code>type Flags&lt;T&gt; = { [K in keyof T]: boolean }</code>. You can add or remove modifiers with <code>+readonly</code>/<code>-readonly</code> and <code>+?</code>/<code>-?</code>, and rename keys with <code>as</code>: <code>[K in keyof T as `get${Capitalize&lt;K&amp;string&gt;}`]</code>. Most built-in utility types (Partial, Required, Readonly, Pick, Record) are built this way.</p>"]],
      [["Conditional types", "Conditional types"], [
        "<p>الشكل <code>T extends U ? X : Y</code> هو «if» على مستوى الأنواع. مع union عارٍ (naked) تُوزَّع الحالة على كل عضو: <code>ToArray&lt;string | number&gt;</code> تعطي <code>string[] | number[]</code>. ولتعطيل التوزيع لفّ المعامل بمصفوفة <code>[T] extends [U]</code>. وتُستخدم لبناء أنواع تتغير حسب المدخل، كنوع إرجاع يعتمد على الوسيط.</p>",
        "<p>The form <code>T extends U ? X : Y</code> is an \"if\" at the type level. With a naked union the condition distributes over each member: <code>ToArray&lt;string | number&gt;</code> gives <code>string[] | number[]</code>. To disable distribution wrap the parameter in an array <code>[T] extends [U]</code>. They are used to build types that vary with the input, such as a return type depending on an argument.</p>"]],
      [["infer", "infer"], [
        "<p>داخل الفرع الشرطي تعلن متغير نوع بـ <code>infer</code> ليلتقط جزءًا من النوع المطابق: <code>type Elem&lt;T&gt; = T extends (infer E)[] ? E : never</code>. هكذا تعمل <code>ReturnType</code> و<code>Parameters</code> و<code>Awaited</code>. وتستطيع تكرار المنطق (recursion) لتفكيك أنواع متداخلة. الاستعمال المفرط يجعل الأنواع غير مقروءة وبطيئة الترجمة، فاستعمله حيث يوفّر فعلًا تكرارًا كبيرًا.</p>",
        "<p>Inside the conditional branch you declare a type variable with <code>infer</code> to capture a part of the matched type: <code>type Elem&lt;T&gt; = T extends (infer E)[] ? E : never</code>. This is how <code>ReturnType</code>, <code>Parameters</code> and <code>Awaited</code> work. You can recurse to unpack nested types. Overuse makes types unreadable and slow to compile, so use it where it genuinely saves substantial repetition.</p>"]],
    ],
    key: ["Mapped = حلقة على المفاتيح، Conditional = if على الأنواع، infer = التقاط جزء من نوع.", "Mapped = a loop over keys, Conditional = an if on types, infer = capture part of a type."],
    code: `type Flags<T> = { [K in keyof T]: boolean };
type Settings = { dark: string; lang: string };
const enabled: Flags<Settings> = { dark: true, lang: false };
console.log(enabled);

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Locked = { readonly id: number; readonly name: string };
const draft: Mutable<Locked> = { id: 1, name: "a" };
draft.name = "b";
console.log(draft);

type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<K & string>}\`]: () => T[K];
};
type UserGetters = Getters<{ name: string; age: number }>;
const g: UserGetters = { getName: () => "Sara", getAge: () => 30 };
console.log(g.getName(), g.getAge());

type ToArray<T> = T extends unknown ? T[] : never;
type A = ToArray<string | number>; // string[] | number[]
const a: A = ["x"];
console.log(a);

type Elem<T> = T extends (infer E)[] ? E : never;
const e: Elem<boolean[]> = true;
type Ret<T> = T extends (...args: any[]) => infer R ? R : never;
function make() { return { id: 1, ok: true }; }
const r: Ret<typeof make> = { id: 2, ok: false };
console.log(e, r);

type IsString<T> = [T] extends [string] ? "yes" : "no";
const y: IsString<"a"> = "yes";
const n: IsString<number> = "no";
// @ts-expect-error the type is "yes"
const bad: IsString<"a"> = "no";
console.log(y, n, bad);`,
    out: "{ dark: true, lang: false }\n{ id: 1, name: 'b' }\nSara 30\n[ 'x' ]\ntrue { id: 2, ok: false }\nyes no no",
    exp: [
      "<p><code>Flags</code> تحوّل كل قيمة إلى boolean، و<code>Mutable</code> تزيل <code>readonly</code> بـ <code>-readonly</code>، و<code>Getters</code> تعيد تسمية المفاتيح بقالب نصي فنحصل على <code>getName</code> و<code>getAge</code>. <code>ToArray</code> توزّع على الـ union. <code>Elem</code> و<code>Ret</code> تلتقطان نوع العنصر ونوع الإرجاع بـ <code>infer</code>. ولاحظ أن <code>bad</code> يُطبع <code>no</code> لأن الأنواع تُمحى رغم رفض المترجم له.</p>",
      "<p><code>Flags</code> turns every value into boolean, <code>Mutable</code> removes <code>readonly</code> with <code>-readonly</code>, and <code>Getters</code> renames keys with a template string giving <code>getName</code> and <code>getAge</code>. <code>ToArray</code> distributes over the union. <code>Elem</code> and <code>Ret</code> capture the element type and return type with <code>infer</code>. Note that <code>bad</code> prints <code>no</code> because types are erased even though the compiler rejects it.</p>",
    ],
    prompt: ["اكتب نوع <code>Nullable&lt;T&gt;</code> يجعل كل خصائص T من نوع <code>T[K] | null</code> ثم أنشئ كائنًا منه.", "Write a type <code>Nullable&lt;T&gt;</code> that makes every property of T of type <code>T[K] | null</code> then create an object of it."],
    starter: `type Nullable<T> = { [K in keyof T]: T[K] | null };

type User = { name: string; age: number };
const u: Nullable<User> = { name: "Sara", age: null };

console.log(u);`,
    q: [
      [["ماذا يفعل <code>-?</code> في mapped type؟", "What does <code>-?</code> do in a mapped type?"], [["يجعل كل الخصائص مطلوبة", "Makes every property required"], ["يجعلها اختيارية", "Makes them optional"], ["يحذفها", "Deletes them"], ["يحولها إلى never", "Turns them into never"]], 0],
      [["ماذا يعطي <code>ToArray&lt;string | number&gt;</code> مع <code>T extends unknown ? T[] : never</code>؟", "What does <code>ToArray&lt;string | number&gt;</code> give with <code>T extends unknown ? T[] : never</code>?"], [["<code>string[] | number[]</code>", "<code>string[] | number[]</code>"], ["<code>(string | number)[]</code>", "<code>(string | number)[]</code>"], ["<code>never</code>", "<code>never</code>"], ["<code>unknown[]</code>", "<code>unknown[]</code>"]], 0],
      [["ما وظيفة <code>infer R</code>؟", "What does <code>infer R</code> do?"], [["يلتقط جزءًا من النوع المطابق في فرع شرطي", "Captures part of the matched type in a conditional branch"], ["ينفذ كودًا وقت التشغيل", "Runs code at run time"], ["يعرّف دالة", "Defines a function"], ["يحذف النوع", "Deletes the type"]], 0],
    ],
  },
  {
    t: ["الأنواع المساعدة المدمجة (Utility Types)", "Built-in utility types"],
    d: ["Partial وRequired وReadonly وPick وOmit وRecord وExclude وExtract وNonNullable وReturnType وParameters وAwaited، ومتى تستخدم كلًا منها.", "Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract, NonNullable, ReturnType, Parameters and Awaited, and when to use each."],
    s: [
      [["تحويل شكل الكائن", "Transforming object shapes"], [
        "<p><code>Partial&lt;T&gt;</code> يجعل كل الخصائص اختيارية (مناسب للتحديثات الجزئية)، <code>Required&lt;T&gt;</code> العكس، <code>Readonly&lt;T&gt;</code> للقراءة فقط، <code>Pick&lt;T, K&gt;</code> يختار مفاتيح، <code>Omit&lt;T, K&gt;</code> يحذف مفاتيح، <code>Record&lt;K, V&gt;</code> يبني كائنًا بمفاتيح K وقيم V. تتركب معًا: <code>Partial&lt;Omit&lt;User, \"id\"&gt;&gt;</code> هو نوع تحديث مستخدم لا يغيّر المعرّف.</p>",
        "<p><code>Partial&lt;T&gt;</code> makes every property optional (good for partial updates), <code>Required&lt;T&gt;</code> the opposite, <code>Readonly&lt;T&gt;</code> read-only, <code>Pick&lt;T, K&gt;</code> chooses keys, <code>Omit&lt;T, K&gt;</code> removes keys, <code>Record&lt;K, V&gt;</code> builds an object with keys K and values V. They compose: <code>Partial&lt;Omit&lt;User, \"id\"&gt;&gt;</code> is a user-update type that cannot change the id.</p>"]],
      [["تحويل الاتحادات والدوال", "Transforming unions and functions"], [
        "<p><code>Exclude&lt;U, X&gt;</code> يحذف أعضاء من union و<code>Extract&lt;U, X&gt;</code> يبقي المطابقين و<code>NonNullable&lt;T&gt;</code> يزيل <code>null</code> و<code>undefined</code>. وللدوال: <code>ReturnType&lt;F&gt;</code> نوع الإرجاع، <code>Parameters&lt;F&gt;</code> tuple المعاملات، <code>Awaited&lt;P&gt;</code> يفك Promise. وهي مفيدة لاشتقاق الأنواع من دوال المكتبات بدل إعادة كتابتها.</p>",
        "<p><code>Exclude&lt;U, X&gt;</code> removes members from a union, <code>Extract&lt;U, X&gt;</code> keeps the matching ones, and <code>NonNullable&lt;T&gt;</code> removes <code>null</code> and <code>undefined</code>. For functions: <code>ReturnType&lt;F&gt;</code> is the return type, <code>Parameters&lt;F&gt;</code> the tuple of parameters, <code>Awaited&lt;P&gt;</code> unwraps a Promise. They are useful for deriving types from library functions instead of rewriting them.</p>"]],
      [["ملاحظات الاستخدام", "Usage notes"], [
        "<p>(1) <code>Omit</code> لا يتحقق أن المفتاح موجود (يقبل أي نص) بخلاف <code>Pick</code>؛ احذر الأخطاء الإملائية. (2) <code>Readonly</code> و<code>Partial</code> سطحيتان (shallow) لا تنزلان للكائنات المتداخلة. (3) <code>Record&lt;string, T&gt;</code> يقبل أي مفتاح؛ لمفاتيح محددة استعمل union: <code>Record&lt;\"a\" | \"b\", T&gt;</code> ليُجبر على وجود كل المفاتيح. (4) سمِّ الأنواع المركبة الطويلة بدل تكرارها.</p>",
        "<p>(1) <code>Omit</code> does not check that the key exists (it accepts any string) unlike <code>Pick</code>; beware of typos. (2) <code>Readonly</code> and <code>Partial</code> are shallow and do not descend into nested objects. (3) <code>Record&lt;string, T&gt;</code> accepts any key; for specific keys use a union: <code>Record&lt;\"a\" | \"b\", T&gt;</code> to force all keys to exist. (4) Name long composed types instead of repeating them.</p>"]],
    ],
    key: ["اشتق أنواعك من الأساس بـ Pick/Omit/Partial بدل نسخها، وتذكر أنها سطحية وأن Omit لا يتحقق من المفاتيح.", "Derive your types from the base with Pick/Omit/Partial instead of copying, and remember they are shallow and Omit does not validate keys."],
    code: `interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
}

type UserPreview = Pick<User, "id" | "name">;
type NewUser = Omit<User, "id">;
type UserPatch = Partial<Omit<User, "id">>;

const preview: UserPreview = { id: 1, name: "Sara" };
const created: NewUser = { name: "Omar", email: "o@x.com", role: "user" };

function update(u: User, patch: UserPatch): User {
  return { ...u, ...patch };
}
const full: User = { id: 1, name: "Sara", email: "s@x.com", role: "admin" };
console.log(update(full, { name: "Sarah" }).name, preview, created.role);
// @ts-expect-error id cannot be patched
update(full, { id: 9 });

const limits: Record<User["role"], number> = { admin: 100, user: 10 };
console.log(limits.admin + limits.user);

type Status = "idle" | "loading" | "done" | "failed";
type Finished = Extract<Status, "done" | "failed">;
type Active = Exclude<Status, "idle">;
const f: Finished = "done";
const a: Active = "loading";
console.log(f, a);

function makeUser(name: string, admin = false) {
  return { name, admin, created: 1 };
}
type Made = ReturnType<typeof makeUser>;
type Args = Parameters<typeof makeUser>;
const args: Args = ["Lina", true];
const made: Made = makeUser(...args);
console.log(made);

async function load() { return [1, 2, 3]; }
type Loaded = Awaited<ReturnType<typeof load>>;
const l: Loaded = [4];
const clean: NonNullable<string | null | undefined> = "ok";
console.log(l, clean);`,
    out: "Sarah { id: 1, name: 'Sara' } user\n110\ndone loading\n{ name: 'Lina', admin: true, created: 1 }\n[ 4 ] ok",
    exp: [
      "<p><code>Pick</code> و<code>Omit</code> و<code>Partial</code> تُنشئ من <code>User</code> ثلاثة أنواع مشتقة فإذا أضيف حقل إلى <code>User</code> ظهر تلقائيًا. نوع <code>UserPatch</code> يمنع تعديل <code>id</code>. <code>Record&lt;User[\"role\"], number&gt;</code> تُجبر على تعريف كل دور. <code>ReturnType</code> و<code>Parameters</code> و<code>Awaited</code> تشتق من دالة موجودة، فلا يوجد تعريف مكرر.</p>",
      "<p><code>Pick</code>, <code>Omit</code> and <code>Partial</code> create three derived types from <code>User</code> so if a field is added to <code>User</code> it appears automatically. The <code>UserPatch</code> type prevents changing <code>id</code>. <code>Record&lt;User[\"role\"], number&gt;</code> forces defining every role. <code>ReturnType</code>, <code>Parameters</code> and <code>Awaited</code> derive from an existing function so there is no duplicate definition.</p>",
    ],
    prompt: ["اكتب نوع <code>PublicUser</code> يحذف <code>email</code> من <code>User</code>، ودالة <code>toPublic</code> تحوّل المستخدم الكامل إليه، ثم اطبع نتيجتها.", "Write a type <code>PublicUser</code> that removes <code>email</code> from <code>User</code> and a function <code>toPublic</code> that converts the full user to it, then print its result."],
    starter: `interface User { id: number; name: string; email: string }
type PublicUser = Omit<User, "email">;

function toPublic(u: User): PublicUser {
  const { email, ...rest } = u;
  return rest;
}

console.log(toPublic({ id: 1, name: "Sara", email: "s@x.com" }));`,
    q: [
      [["أي نوع يناسب بيانات تحديث جزئي لكائن؟", "Which type fits partial-update data for an object?"], [["<code>Partial&lt;T&gt;</code>", "<code>Partial&lt;T&gt;</code>"], ["<code>Required&lt;T&gt;</code>", "<code>Required&lt;T&gt;</code>"], ["<code>Readonly&lt;T&gt;</code>", "<code>Readonly&lt;T&gt;</code>"], ["<code>NonNullable&lt;T&gt;</code>", "<code>NonNullable&lt;T&gt;</code>"]], 0],
      [["ما الفرق الأساسي بين <code>Pick</code> و<code>Omit</code>؟", "What is the key difference between <code>Pick</code> and <code>Omit</code>?"], [["Pick يختار مفاتيح وOmit يحذفها", "Pick selects keys and Omit removes them"], ["لا فرق", "No difference"], ["Omit يعمل مع الدوال", "Omit works with functions"], ["Pick يعطي any", "Pick gives any"]], 0],
      [["هل <code>Readonly&lt;T&gt;</code> عميق؟", "Is <code>Readonly&lt;T&gt;</code> deep?"], [["لا، سطحي فقط", "No, shallow only"], ["نعم", "Yes"], ["فقط للمصفوفات", "Only for arrays"], ["يعتمد على strict", "Depends on strict"]], 0],
    ],
  },
  {
    t: ["أنواع القوالب النصية (Template Literal Types)", "Template literal types"],
    d: ["بناء أنواع نصية بقالب <code>`on${string}`</code>، وCapitalize وUppercase، وتوليد أسماء أحداث ومسارات، وتحليل النصوص بـ infer.", "Building string types with a template <code>`on${string}`</code>, Capitalize and Uppercase, generating event names and routes, and parsing strings with infer."],
    s: [
      [["القوالب النصية كأنواع", "Template strings as types"], [
        "<p>مثل قالب JavaScript لكن على مستوى الأنواع: <code>type Greeting = `hello ${string}`</code> يقبل كل نص يبدأ بـ <code>hello </code>. وعند وضع union داخل القالب يُنتج حاصل الضرب: <code>`${\"a\"|\"b\"}-${1|2}`</code> يعطي أربع قيم <code>\"a-1\" | \"a-2\" | \"b-1\" | \"b-2\"</code>. وأنواع المعالجة <code>Uppercase</code> و<code>Lowercase</code> و<code>Capitalize</code> و<code>Uncapitalize</code> تحوّل الحرفيات.</p>",
        "<p>Like a JavaScript template but at the type level: <code>type Greeting = `hello ${string}`</code> accepts any string beginning with <code>hello </code>. Putting unions inside a template produces the cross product: <code>`${\"a\"|\"b\"}-${1|2}`</code> gives four values <code>\"a-1\" | \"a-2\" | \"b-1\" | \"b-2\"</code>. The intrinsic types <code>Uppercase</code>, <code>Lowercase</code>, <code>Capitalize</code> and <code>Uncapitalize</code> transform literals.</p>"]],
      [["توليد الأنواع: الأحداث والمسارات", "Generating types: events and routes"], [
        "<p>مع mapped types وإعادة التسمية بـ <code>as</code> تولّد واجهات كاملة: لكل خاصية <code>name</code> حدث <code>onNameChange</code>. وفي أنظمة الأحداث تضمن أن اسم الحدث مكتوب بشكل صحيح ويُعطى المستمع نوع الحمولة المناسب. وتُستخدم المسارات المنمّطة مثل <code>`/users/${number}`</code> لوصف عناوين API.</p>",
        "<p>With mapped types and renaming via <code>as</code> you generate whole interfaces: for each property <code>name</code> an event <code>onNameChange</code>. In event systems you make sure the event name is spelled correctly and the listener gets the right payload type. Patterned paths such as <code>`/users/${number}`</code> are used to describe API URLs.</p>"]],
      [["التحليل بـ infer", "Parsing with infer"], [
        "<p>تستطيع تفكيك نص حرفي: <code>type Id&lt;S&gt; = S extends `user_${infer N}` ? N : never</code>. وتكرارًا تقسّم نصًا على فاصل: <code>Split&lt;\"a.b.c\", \".\"&gt;</code>. هذه أقوى أداة لكنها تُستخدم بحذر؛ مكتبات التوجيه (routers) تستعملها لاستخراج أسماء معاملات المسار <code>:id</code> وتجعلها مفتاحًا في كائن النتيجة.</p>",
        "<p>You can take apart a literal string: <code>type Id&lt;S&gt; = S extends `user_${infer N}` ? N : never</code>. Recursively you split a string on a separator: <code>Split&lt;\"a.b.c\", \".\"&gt;</code>. It is the most powerful tool but to be used carefully; router libraries use it to extract path parameter names <code>:id</code> and make them keys of the result object.</p>"]],
    ],
    key: ["القوالب النصية تحوّل قواعد التسمية إلى أنواع يفحصها المترجم، وinfer يفككها.", "Template literal types turn naming conventions into types the compiler checks, and infer takes them apart."],
    code: `type Greeting = \`hello \${string}\`;
const g: Greeting = "hello world";
// @ts-expect-error does not start with "hello "
const bad: Greeting = "hi there";

type Side = "top" | "bottom";
type Axis = "left" | "right";
type Corner = \`\${Side}-\${Axis}\`;
const c: Corner = "top-left";
console.log(g, c);

type Events<T> = {
  [K in keyof T & string as \`on\${Capitalize<K>}Change\`]: (value: T[K]) => void;
};
type Form = { name: string; age: number };
const handlers: Events<Form> = {
  onNameChange: (v) => console.log("name ->", v.toUpperCase()),
  onAgeChange: (v) => console.log("age ->", v + 1),
};
handlers.onNameChange("sara");
handlers.onAgeChange(30);

type Params<S extends string> =
  S extends \`\${string}:\${infer P}/\${infer Rest}\` ? P | Params<\`/\${Rest}\`>
  : S extends \`\${string}:\${infer P}\` ? P
  : never;
type RouteParams = Params<"/users/:id/posts/:postId">; // "id" | "postId"
const p: RouteParams[] = ["id", "postId"];
console.log(p);

type Upper = Uppercase<"get"> | Lowercase<"POST">;
const methods: Upper[] = ["GET", "post"];
console.log(methods.join(","), bad);`,
    out: "hello world top-left\nname -> SARA\nage -> 31\n[ 'id', 'postId' ]\nGET,post hi there",
    exp: [
      "<p><code>Corner</code> يولّد أربع قيم من ضرب مجموعتين. <code>Events&lt;T&gt;</code> يحوّل كل خاصية إلى معالج اسمه <code>on…Change</code> ونوع وسيطه نوع الخاصية، فيعرف المترجم أن <code>v</code> نص في <code>onNameChange</code> ورقم في <code>onAgeChange</code>. <code>Params</code> يستخرج <code>id</code> و<code>postId</code> من المسار بالتكرار. وطبع <code>bad</code> يظهر لأن الأنواع تُمحى رغم رفض المترجم.</p>",
      "<p><code>Corner</code> generates four values from the product of two sets. <code>Events&lt;T&gt;</code> turns each property into a handler named <code>on…Change</code> with the property's type as its argument, so the compiler knows <code>v</code> is a string in <code>onNameChange</code> and a number in <code>onAgeChange</code>. <code>Params</code> extracts <code>id</code> and <code>postId</code> from the path recursively. Printing <code>bad</code> works because types are erased even though the compiler rejects it.</p>",
    ],
    prompt: ["عرّف نوع <code>Getter&lt;N extends string&gt;</code> يعطي <code>get${Capitalize&lt;N&gt;}</code> واستخدمه لنوع <code>\"get\" + \"Name\"</code> ثم اطبع قيمة من هذا النوع.", "Define a type <code>Getter&lt;N extends string&gt;</code> giving <code>get${Capitalize&lt;N&gt;}</code> and use it for the type <code>getName</code>, then print a value of that type."],
    starter: `type Getter<N extends string> = \`get\${Capitalize<N>}\`;

const name: Getter<"name"> = "getName";
console.log(name);`,
    q: [
      [["كم قيمة يعطي <code>`${\"a\"|\"b\"}${1|2}`</code>؟", "How many values does <code>`${\"a\"|\"b\"}${1|2}`</code> give?"], [["4", "4"], ["2", "2"], ["3", "3"], ["1", "1"]], 0],
      [["ما وظيفة <code>Capitalize&lt;\"abc\"&gt;</code>؟", "What does <code>Capitalize&lt;\"abc\"&gt;</code> do?"], [["يعطي النوع <code>\"Abc\"</code>", "Gives the type <code>\"Abc\"</code>"], ["يحوّل الكل لكبير", "Uppercases everything"], ["يحذف الحرف الأول", "Removes the first letter"], ["يعطي string", "Gives string"]], 0],
      [["أين تُستخدم هذه الأنواع عادةً؟", "Where are these types typically used?"], [["أسماء الأحداث والمسارات ومفاتيح مولَّدة", "Event names, routes and generated keys"], ["حسابات وقت التشغيل", "Run-time calculations"], ["ربط قاعدة البيانات", "Database connection"], ["الأنماط الشكلية CSS", "CSS styling"]], 0],
    ],
  },
];
