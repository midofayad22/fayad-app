// Deep-dive layer for the Advanced JavaScript track, lessons 01-11 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const M = "https://developer.mozilla.org/en-US/docs/Web/JavaScript/";
const J = "https://javascript.info/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const mdn = (path, ar, en) => ({ s: "MDN", u: M + path, t: D(ar, en) });
const mdw = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const jsi = (path, ar, en) => ({ s: "JSI", u: J + path, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

const C01 = pre(`console.log(typeof a);  // "undefined" (var is hoisted and initialized)
var a = 1;
console.log(f());        // "f" (declaration hoisted with its body)
function f() { return "f"; }
try { console.log(b); } catch (e) { console.log(e.name); } // ReferenceError (TDZ)
let b = 2;

let x = "outer";
{
  // console.log(x); // ReferenceError: inner x shadows and is in its TDZ
  let x = "inner";
}`);
const C02 = pre(`function makeCounter() {
  let n = 0;                       // lives in the environment of this call
  return { inc: () => ++n, get: () => n };
}
const a = makeCounter(), b = makeCounter();
a.inc(); a.inc(); b.inc();
console.log(a.get(), b.get());     // 2 1, separate environments

let v = 1;
const read = () => v;              // captures the binding, not the value
v = 2;
console.log(read());               // 2`);
const C03 = pre(`const o = { n: "o", f() { return this.n; } };
console.log(o.f());                // "o" (receiver = o)
const g = o.f;
// g() -> this is undefined in strict mode, so this.n throws a TypeError

function who() { return this.id; }
const b1 = who.bind({ id: 1 });
console.log(b1.call({ id: 2 }), b1.bind({ id: 3 })()); // 1 1, bind is permanent

class T { id = 7; run = () => this.id; }
const { run } = new T();
console.log(run());                // 7, arrow keeps the lexical this`);
const C04 = pre(`const curry = (fn) => function c(...a) {
  return a.length >= fn.length ? fn.apply(this, a) : (...b) => c.apply(this, [...a, ...b]);
};
const add3 = (x, y, z) => x + y + z;
console.log(curry(add3)(1)(2)(3), curry(add3)(1, 2)(3)); // 6 6

const pipe = (...fs) => (x) => fs.reduce((v, f) => f(v), x);
const compose = (...fs) => (x) => fs.reduceRight((v, f) => f(v), x);
const inc = (x) => x + 1, dbl = (x) => x * 2;
console.log(pipe(inc, dbl)(5), compose(inc, dbl)(5)); // 12 11`);
const C05 = pre(`const memo = (fn) => {
  const cache = new Map();
  return (x) => (cache.has(x) ? cache.get(x) : (cache.set(x, fn(x)), cache.get(x)));
};

function debounce(fn, ms) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), ms);   // trailing edge
  };
}
function throttle(fn, ms) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= ms) { last = now; fn.apply(this, args); } // leading edge
  };
}`);
const C06 = pre(`function A() {}
A.prototype.x = 1;
const a = new A();
console.log(a.x, a.hasOwnProperty("x"));   // 1 false (found on the prototype)
a.x++;                                     // reads 1, then creates an OWN property
console.log(a.x, A.prototype.x, a.hasOwnProperty("x")); // 2 1 true

console.log(Object.getPrototypeOf(a) === A.prototype);  // true
console.log(a instanceof A, A.prototype.constructor === A); // true true
const bare = Object.create(null);
console.log("toString" in bare);           // false, no chain at all`);
const C07 = pre(`class Account {
  #balance = 0;                       // truly private
  static count = 0;
  static { Account.count = 0; }       // static initialization block
  constructor() { Account.count++; }
  get balance() { return this.#balance; }
  deposit(n) { this.#balance += n; return this; }
  static isAccount(o) { return #balance in o; }   // brand check
  toggle = () => this;                // own arrow property, one per instance
}
const x = new Account().deposit(5);
console.log(x.balance, Account.isAccount(x), Account.isAccount({})); // 5 true false
console.log(x.deposit === new Account().deposit, x.toggle === new Account().toggle); // true false`);
const C08 = pre(`class A {
  constructor() { this.init(); }
  init() { this.v = "A"; }
}
class B extends A {
  x = "field";                  // initialized AFTER super() returns
  init() { this.v = this.x; }
}
console.log(new B().v);         // undefined, x does not exist yet

const Serializable = (Base) => class extends Base { toJSON() { return { ...this }; } };
const Eq = (Base) => class extends Base { equals(o) { return JSON.stringify(this) === JSON.stringify(o); } };
class Point { constructor(x) { this.x = x; } }
class P2 extends Eq(Serializable(Point)) {}
console.log(new P2(1).equals(new P2(1))); // true`);
const C09 = pre(`const o = {};
Object.defineProperty(o, "id", { value: 1 });  // writable, enumerable, configurable: all false
console.log(Object.keys(o), o.id, JSON.stringify(o)); // [] 1 "{}"
o.id = 2;                                      // silent in sloppy mode, TypeError in strict
console.log(Object.getOwnPropertyDescriptor(o, "id"));

const cfg = Object.freeze({ a: 1, inner: { b: 2 } });
cfg.inner.b = 99;                              // allowed: freeze is shallow
console.log(cfg.inner.b, Object.isFrozen(cfg), Object.isFrozen(cfg.inner)); // 99 true false

const deepFreeze = (v) => { Object.values(v).forEach((x) => typeof x === "object" && x && deepFreeze(x)); return Object.freeze(v); };
const copy = structuredClone({ d: new Date(0), s: new Set([1]) }); // keeps Date and Set`);
const C10 = pre(`const target = { name: "x", age: 1 };
const p = new Proxy(target, {
  get(t, k, receiver) { return k in t ? Reflect.get(t, k, receiver) : "default"; },
  set(t, k, v, receiver) {
    if (k === "age" && !Number.isInteger(v)) throw new TypeError("age must be an integer");
    return Reflect.set(t, k, v, receiver);        // must return true in strict mode
  },
  has(t, k) { return !k.startsWith("_") && k in t; },
  deleteProperty(t, k) { console.log("delete", k); return Reflect.deleteProperty(t, k); },
});
console.log(p.missing, "name" in p);               // "default" true
p.age = 5;

class Box { #v = 1; get v() { return this.#v; } }
const pb = new Proxy(new Box(), {});
// pb.v -> TypeError: the getter runs with this = proxy, which has no #v`);
const C11 = pre(`function range(a, b) {
  return {
    [Symbol.iterator]() {
      let i = a;
      return {
        next: () => (i < b ? { value: i++, done: false } : { value: undefined, done: true }),
        return() { console.log("cleanup"); return { done: true }; },  // called on early exit
      };
    },
  };
}
console.log([...range(0, 3)]);          // [0, 1, 2]
for (const n of range(0, 10)) { if (n === 1) break; }  // logs "cleanup"
const [first] = range(5, 9);            // also logs "cleanup" after taking one
console.log(first);                     // 5
// for (const x of { a: 1 }) {}         // TypeError: not iterable`);

export const DEEP = {
  "ajs-01": E(
    [dp("ماذا يفعل المحرك قبل تنفيذ أول سطر", "What the engine does before the first line runs",
      [`قبل التنفيذ يمسح المحرك النطاق ويُنشئ الارتباطات (bindings) في سجل البيئة. المتغير <code>var</code> يُنشأ ويُهيَّأ بالقيمة <code>undefined</code>، والدالة المُعرَّفة بـ <code>function</code> تُنشأ مع جسمها كاملًا، أما <code>let</code> و <code>const</code> و <code>class</code> فتُنشأ دون تهيئة وتبقى في المنطقة الميتة الزمنية (TDZ) حتى يُنفَّذ سطر التصريح نفسه.`,
        `لذلك الرفع ليس نقلًا للكود إلى الأعلى، بل تسجيل للأسماء مسبقًا. والـ TDZ يعتمد على الزمن لا على موضع الكود: دالة تقرأ <code>let</code> معرّفًا لاحقًا تعمل بسلام إن استُدعيت بعد تهيئته. حتى <code>typeof</code> يرمي <code>ReferenceError</code> داخل الـ TDZ.`, C01,
        `البحث عن المعرّف يمشي على سلسلة النطاقات (scope chain) من الأعمق إلى الأعم، ويتوقف عند أول ارتباط يجده. التصريح الداخلي يحجب الخارجي حتى قبل تهيئته، ولهذا يفشل المثال الداخلي أعلاه.`],
      [`Before running, the engine scans the scope and creates bindings in an environment record. A <code>var</code> is created and initialized to <code>undefined</code>, a <code>function</code> declaration is created with its whole body, while <code>let</code>, <code>const</code> and <code>class</code> are created uninitialized and stay in the temporal dead zone (TDZ) until the declaration line itself runs.`,
        `So hoisting is not moving code upward; it is registering names ahead of time. The TDZ is about time, not position: a function that reads a later <code>let</code> works fine if it is called after that variable is initialized. Even <code>typeof</code> throws a <code>ReferenceError</code> inside the TDZ.`, C01,
        `Identifier lookup walks the scope chain from the innermost scope outward and stops at the first binding it finds. An inner declaration shadows the outer one even before it is initialized, which is why the inner example above fails.`])],
    [iq("junior", "ما الفرق بين <code>var</code> و <code>let</code> و <code>const</code>؟", "What is the difference between <code>var</code>, <code>let</code> and <code>const</code>?",
        "<code>var</code> نطاقه الدالة ويُرفع مع قيمة <code>undefined</code> ويسمح بإعادة التصريح. <code>let</code> و <code>const</code> نطاقهما الكتلة ويدخلان TDZ. <code>const</code> يمنع إعادة الإسناد فقط ولا يجعل الكائن ثابتًا، فيمكنك تعديل خصائص كائن معرّف بـ <code>const</code>.",
        "<code>var</code> is function-scoped, hoisted with the value <code>undefined</code> and allows redeclaration. <code>let</code> and <code>const</code> are block-scoped and enter the TDZ. <code>const</code> only prevents reassignment, it does not make the object immutable, so you can still mutate properties of a <code>const</code> object."),
      iq("junior", "ما هو الرفع (Hoisting)؟", "What is hoisting?",
        "هو تسجيل المحرك لتصريحات المتغيرات والدوال في نطاقها قبل تنفيذ الكود. تُرفع الدوال المُصرَّحة بجسمها فتُستدعى قبل تعريفها، ويُرفع <code>var</code> بقيمة <code>undefined</code>، أما تعبيرات الدوال المسندة إلى <code>var</code> فتبقى <code>undefined</code> حتى سطر الإسناد.",
        "It is the engine registering variable and function declarations in their scope before the code runs. Function declarations are hoisted with their body so they can be called before the definition, <code>var</code> is hoisted as <code>undefined</code>, and function expressions assigned to a <code>var</code> stay <code>undefined</code> until the assignment line."),
      iq("mid", "هل <code>let</code> يُرفع؟ ولماذا يوجد TDZ؟", "Is <code>let</code> hoisted? Why does the TDZ exist?",
        "نعم يُرفع الارتباط، والدليل أن التصريح الداخلي يحجب متغيرًا خارجيًا قبل سطره. لكن بلا تهيئة، فالوصول إليه يرمي <code>ReferenceError</code>. وُجد TDZ ليكشف أخطاء استخدام المتغير قبل تعريفه بدل أن يعيد <code>undefined</code> بصمت، ولجعل <code>const</code> ذا معنى لأنه لا يملك قيمة سابقة.",
        "Yes, the binding is hoisted; the proof is that an inner declaration shadows an outer variable even before its line. But it is uninitialized, so reading it throws a <code>ReferenceError</code>. The TDZ exists to expose use-before-define bugs instead of silently yielding <code>undefined</code>, and to make <code>const</code> meaningful since it has no earlier value."),
      iq("mid", "لماذا يطبع <code>var</code> داخل حلقة مع <code>setTimeout</code> القيمة النهائية؟ وكيف يحلّها <code>let</code>؟", "Why does <code>var</code> in a loop with <code>setTimeout</code> print the final value, and how does <code>let</code> fix it?",
        "لأن <code>var</code> ارتباط واحد للدالة كلها تشاركه كل الدوال المؤجلة، فتقرأ قيمته بعد انتهاء الحلقة. مع <code>let</code> في رأس <code>for</code> تُنشئ المواصفة نسخة جديدة من الارتباط لكل دورة وتنسخ القيمة إليها، فتلتقط كل دالة نسختها.",
        "Because <code>var</code> is one binding for the whole function, shared by every deferred callback, which read it after the loop ended. With <code>let</code> in a <code>for</code> head the spec creates a fresh binding per iteration and copies the value in, so each callback captures its own copy."),
      iq("senior", "كيف يبحث المحرك عن المعرّفات وما أثر ذلك على الأداء وعلى الـ <code>eval</code> و <code>with</code>؟", "How does the engine resolve identifiers, and what does that mean for performance, <code>eval</code> and <code>with</code>?",
        "كل نطاق له سجل بيئة يشير إلى الأب. المترجمات تحلّل النطاقات ساكنًا فتحوّل أغلب المراجع إلى فهارس في فتحات معروفة بدل بحث بالاسم. <code>with</code> وستريكت-غير-الصارم <code>eval</code> يكسران هذا التحليل لأنهما قد يضيفان ارتباطات وقت التشغيل، فيعود البحث الديناميكي الأبطأ، والوضع الصارم والوحدات تمنع ذلك.",
        "Each scope has an environment record pointing to its parent. Compilers analyze scopes statically so most references become indexes into known slots rather than name lookups. <code>with</code> and sloppy-mode <code>eval</code> break that analysis because they can add bindings at run time, forcing slower dynamic lookup; strict mode and modules forbid that.")],
    [mdw("Glossary/Hoisting", "مصطلح الرفع على MDN", "MDN glossary: Hoisting"),
      mdn("Reference/Statements/let", "تعليمة let وTDZ على MDN", "MDN: the let statement and the TDZ"),
      jsi("var", "javascript.info: الدالة القديمة var", "javascript.info: The old var")],
    [Q("ما ناتج <code>var x = 1; function f() { console.log(x); var x = 2; } f();</code>؟", "What does <code>var x = 1; function f() { console.log(x); var x = 2; } f();</code> print?",
      [["1", "1"], ["undefined", "undefined"], ["2", "2"], ["ReferenceError", "ReferenceError"]], 1,
      "التصريح <code>var x</code> داخل الدالة يُرفع إلى أعلاها ويحجب <code>x</code> الخارجي، فيُقرأ المحلي قبل الإسناد وقيمته <code>undefined</code>.",
      "The <code>var x</code> inside the function is hoisted to its top and shadows the outer <code>x</code>, so the local one is read before assignment and is <code>undefined</code>."),
     Q("ما نتيجة <code>typeof y; let y = 1;</code> في نفس النطاق؟", "What is the result of <code>typeof y; let y = 1;</code> in the same scope?",
      [["&quot;undefined&quot;", "\"undefined\""], ["&quot;object&quot;", "\"object\""], ["ReferenceError بسبب TDZ", "A ReferenceError because of the TDZ"], ["قيمة null", "The value null"]], 2,
      "<code>typeof</code> يحمي فقط من المعرّفات غير المصرَّحة أصلًا. أما المعرّف المصرَّح بـ <code>let</code> وهو في TDZ فيرمي خطأ.",
      "<code>typeof</code> only protects against identifiers that were never declared. An identifier declared with <code>let</code> that is still in the TDZ throws.")]),

  "ajs-02": E(
    [dp("الإغلاق يلتقط الارتباط لا القيمة", "A closure captures the binding, not the value",
      [`عند إنشاء دالة تحتفظ بمرجع إلى سجل البيئة الذي وُلدت فيه. هذا السجل هو ما يسمّى الإغلاق. كل استدعاء للدالة الخارجية ينشئ سجلًا جديدًا، ولذلك لكل عدّاد في المثال حالته المستقلة.`, C02,
        `الدالة تلتقط الارتباط نفسه وليس نسخة من القيمة، فإذا تغيّر المتغير بعد إنشاء الدالة رأت القيمة الجديدة. وهذا أيضًا سبب ظاهرة الإغلاق القديم (stale closure) في الواجهات: دالة التقطت متغيرًا ثم تغيّر الواقع حولها.`,
        `من جهة الذاكرة، يبقى السجل حيًّا ما دامت أي دالة تشير إليه. المحركات تُبقي في السجل المتغيرات التي تشير إليها دالة داخلية فقط، لكن أي إغلاق طويل العمر (مستمع حدث، مؤقت) قد يُبقي كائنات كبيرة حيّة دون قصد.`],
      [`When a function is created it keeps a reference to the environment record it was born in. That record is the closure. Every call of the outer function creates a new record, which is why each counter in the example has independent state.`, C02,
        `The function captures the binding itself, not a copy of the value, so if the variable changes after the function is created it sees the new value. This is also the root of stale closures in UI code: a function captured a variable and reality moved on around it.`,
        `For memory, the record stays alive while any function references it. Engines keep in the record only variables referenced by inner functions, but any long-lived closure (an event listener, a timer) can unintentionally keep large objects alive.`])],
    [iq("junior", "ما هو الـ closure؟", "What is a closure?",
        "هو دالة مع البيئة الخارجية التي أُنشئت فيها، فتبقى قادرة على قراءة وتعديل متغيراتها حتى بعد انتهاء الدالة الخارجية. بهذا نبني حالة خاصة مخبأة كالعدّادات ودوال المصنع.",
        "It is a function bundled with the outer environment it was created in, so it can still read and modify those variables after the outer function has finished. It is how we build private hidden state such as counters and factory functions."),
      iq("junior", "اذكر استخدامات عملية للإغلاق.", "Name practical uses of closures.",
        "إخفاء الحالة (module pattern)، ودوال المصنع، وCurrying، وMemoization، ومعالجات الأحداث التي تحتاج بيانات من نطاقها، وتهيئة الدوال الجزئية. كل هذا يعتمد على بقاء المتغيرات حيّة داخل البيئة الملتقطة.",
        "Hiding state (the module pattern), factory functions, currying, memoization, event handlers that need data from their scope, and partial application. All of it relies on variables staying alive in the captured environment."),
      iq("mid", "ما هو الإغلاق القديم (stale closure) وكيف تتجنبه؟", "What is a stale closure and how do you avoid it?",
        "هو دالة التقطت قيمة قديمة لأن الارتباط الذي التقطته يخص استدعاءً سابقًا، كما في مستمع أُنشئ في render سابق في React. يُعالج بقراءة القيمة عبر مرجع قابل للتحديث، أو بإعادة إنشاء الدالة عند تغيّر الاعتماديات، أو بتمرير القيمة كوسيط وقت الاستدعاء.",
        "It is a function that captured an outdated value because the binding it closed over belongs to an earlier invocation, as with a listener created in a previous render in React. Fix it by reading through a mutable ref, recreating the function when dependencies change, or passing the value as an argument at call time."),
      iq("mid", "هل الإغلاق يسبّب تسرب الذاكرة؟", "Do closures cause memory leaks?",
        "ليس بذاته، لكنه يبقي كل ما تشير إليه البيئة الملتقطة حيًّا ما دام الإغلاق قابلًا للوصول. التسرب يحدث عندما يُخزَّن الإغلاق في مكان طويل العمر (مستمع لم يُزل، مؤقت، كاش عام) وهو يشير لبنية كبيرة لم يعد التطبيق يحتاجها.",
        "Not by itself, but it keeps everything the captured environment references alive as long as the closure is reachable. A leak happens when the closure is stored somewhere long-lived (a listener never removed, a timer, a global cache) and points at a large structure the app no longer needs."),
      iq("senior", "كيف يُنفَّذ الإغلاق داخل المحرك؟ وما الفرق بينه وبين الخاصية الخاصة <code>#</code>؟", "How does the engine implement closures, and how do they differ from <code>#</code> private fields?",
        "المحركات تحلّل النطاقات وتضع المتغيرات الملتقطة في سياق (context) على الكومة بدل المكدس، وتشير الدالة إلى هذا السياق. الإغلاق يخفي الحالة لأن لا أحد يمتلك مرجعًا للسياق، لكنه ينشئ دالة جديدة لكل نسخة. أما <code>#</code> فخاصية على الكائن تفحصها اللغة، تُشارك الأساليب عبر النموذج الأولي، وتتيح فحص العلامة <code>#x in o</code>.",
        "Engines analyze scopes and place captured variables in a heap-allocated context rather than on the stack, and the function points to that context. A closure hides state because nobody holds a reference to the context, but it creates new functions per instance. A <code>#</code> field is a language-checked slot on the object, lets methods be shared via the prototype, and supports the brand check <code>#x in o</code>.")],
    [mdn("Closures", "الإغلاقات على MDN", "MDN: Closures"), jsi("closure", "javascript.info: النطاق والإغلاق", "javascript.info: Variable scope, closure")],
    [Q("ما ناتج <code>for (var i = 0; i &lt; 3; i++) setTimeout(() =&gt; console.log(i), 0);</code>؟", "What does <code>for (var i = 0; i &lt; 3; i++) setTimeout(() =&gt; console.log(i), 0);</code> print?",
      [["0 1 2", "0 1 2"], ["3 3 3", "3 3 3"], ["2 2 2", "2 2 2"], ["undefined ثلاث مرات", "undefined three times"]], 1,
      "المتغير <code>i</code> واحد مشترك، وعند تنفيذ المؤقتات تكون الحلقة انتهت وقيمته 3.",
      "There is a single shared <code>i</code>, and by the time the timers run the loop has finished with the value at 3."),
     Q("إذا استدعينا <code>makeCounter()</code> مرتين وزدنا الأول مرتين والثاني مرة، فما قيمة كل منهما؟", "If we call <code>makeCounter()</code> twice and increment the first twice and the second once, what are their values?",
      [["2 و 1", "2 and 1"], ["3 و 3", "3 and 3"], ["2 و 3", "2 and 3"], ["1 و 1", "1 and 1"]], 0,
      "كل استدعاء ينشئ سجل بيئة مستقلًا يحمل <code>n</code> خاصًا به.",
      "Each call creates its own environment record holding its own <code>n</code>.")]),

  "ajs-03": E(
    [dp("قواعد this الخمس بترتيب الأولوية", "The five rules of this, by precedence",
      [`قيمة <code>this</code> لا تتحدد حيث كُتبت الدالة بل حيث تُستدعى (إلا في الأسهم). الأولوية من الأعلى: أولًا <code>new</code> فتكون <code>this</code> الكائن الجديد، ثم الربط الصريح بـ <code>call</code> و <code>apply</code> و <code>bind</code>، ثم الاستدعاء كأسلوب <code>obj.f()</code> فتكون <code>this</code> هي <code>obj</code>، وأخيرًا الاستدعاء المجرد فتكون <code>undefined</code> في الوضع الصارم و <code>globalThis</code> في غيره.`,
        `الدوال السهمية استثناء: لا تملك <code>this</code> خاصة بها وتقرأها من النطاق المحيط وقت تعريفها، ولا يغيّرها <code>call</code> ولا <code>bind</code>. والدالة المربوطة بـ <code>bind</code> ربطها نهائي، فتجاهل الربط الثاني، لكن <code>new</code> يتغلب عليها.`, C03,
        `فصل الأسلوب عن كائنه (<code>const g = o.f</code>) يفقد المستلِم لأن الاستدعاء صار مجردًا. هذا سبب خطأ تمرير <code>obj.method</code> كاستدعاء رجعي. الحل: <code>bind</code> أو سهم يلفّ الاستدعاء أو حقل سهمي في الكلاس.`],
      [`The value of <code>this</code> is decided where a function is called, not where it is written (except for arrows). Precedence from highest: first <code>new</code>, where <code>this</code> is the new object; then explicit binding with <code>call</code>, <code>apply</code> and <code>bind</code>; then a method call <code>obj.f()</code>, where <code>this</code> is <code>obj</code>; and finally a bare call, where it is <code>undefined</code> in strict mode and <code>globalThis</code> otherwise.`,
        `Arrow functions are the exception: they have no own <code>this</code> and read it from the enclosing scope at definition time, and neither <code>call</code> nor <code>bind</code> changes it. A function made with <code>bind</code> is permanently bound, so a second bind is ignored, though <code>new</code> still overrides it.`, C03,
        `Detaching a method from its object (<code>const g = o.f</code>) loses the receiver because the call becomes bare. That is the cause of the bug when passing <code>obj.method</code> as a callback. Fix it with <code>bind</code>, a wrapping arrow, or an arrow class field.`])],
    [iq("junior", "ما هي قيمة <code>this</code> داخل أسلوب كائن؟", "What is <code>this</code> inside an object method?",
        "هي الكائن الذي وقع قبل النقطة عند الاستدعاء، أي <code>obj</code> في <code>obj.method()</code>. لو خُزِّن الأسلوب في متغير واستُدعي مجردًا فقد المستلِم.",
        "It is the object before the dot at call time, so <code>obj</code> in <code>obj.method()</code>. If the method is stored in a variable and called bare, the receiver is lost."),
      iq("junior", "ما الفرق بين <code>call</code> و <code>apply</code> و <code>bind</code>؟", "What is the difference between <code>call</code>, <code>apply</code> and <code>bind</code>?",
        "<code>call</code> يستدعي الدالة فورًا بـ <code>this</code> محددة ووسائط مفصولة بفواصل، و <code>apply</code> كذلك لكن الوسائط مصفوفة، أما <code>bind</code> فلا يستدعي بل يعيد دالة جديدة مربوطة بـ <code>this</code> (ووسائط اختيارية مسبقة).",
        "<code>call</code> invokes the function immediately with a given <code>this</code> and comma-separated arguments, <code>apply</code> does the same with an array of arguments, and <code>bind</code> does not invoke but returns a new function bound to <code>this</code> (and optional preset arguments)."),
      iq("mid", "لماذا لا يصلح السهم أسلوبًا في كائن حرفي؟", "Why is an arrow a poor object method?",
        "لأن السهم يأخذ <code>this</code> من النطاق الذي عُرّف فيه (غالبًا النطاق العام أو الوحدة) لا من الكائن، فلن يرى <code>this.name</code>. والسهم مناسب للاستدعاءات الرجعية داخل الأساليب حيث نريد وراثة <code>this</code> للأسلوب.",
        "Because an arrow takes <code>this</code> from the scope where it was defined (often the module or global scope) and not from the object, so it will not see <code>this.name</code>. Arrows are right for callbacks inside methods where you want to inherit the method's <code>this</code>."),
      iq("mid", "ماذا يحدث لو طبّقت <code>bind</code> مرتين؟ وما علاقة <code>new</code> بذلك؟", "What happens if you <code>bind</code> twice, and how does <code>new</code> relate?",
        "الربط الأول هو الذي يبقى، فالدالة المربوطة تتجاهل أي <code>this</code> جديدة من <code>call</code> أو <code>bind</code> لاحقة. أما استدعاؤها بـ <code>new</code> فيتجاهل <code>this</code> المربوطة وينشئ كائنًا جديدًا، مع بقاء الوسائط المسبقة.",
        "The first binding wins; a bound function ignores any new <code>this</code> from later <code>call</code> or <code>bind</code>. Calling it with <code>new</code> ignores the bound <code>this</code> and creates a fresh object, while preset arguments still apply."),
      iq("senior", "كيف تُحدَّد <code>this</code> فعليًا في المواصفة، ولماذا تضيع في <code>obj.method</code> المنفصل؟", "How does the spec actually determine <code>this</code>, and why is it lost for a detached <code>obj.method</code>?",
        "تعبير الوصول <code>obj.f</code> لا ينتج القيمة فحسب بل مرجعًا (Reference Record) يحمل القاعدة <code>obj</code> والاسم. عند الاستدعاء المباشر للمرجع تُستخرج القاعدة كـ <code>this</code>. بمجرد إسناده إلى متغير أو تمريره يُحوَّل المرجع إلى قيمة وتضيع القاعدة، ولهذا <code>(obj.f)()</code> يحافظ عليها بينما <code>(0, obj.f)()</code> لا.",
        "The member expression <code>obj.f</code> does not just yield a value but a Reference Record holding the base <code>obj</code> and the name. When that reference is called directly, the base becomes <code>this</code>. Once it is assigned to a variable or passed along, the reference is resolved to a plain value and the base is gone, which is why <code>(obj.f)()</code> keeps it while <code>(0, obj.f)()</code> does not.")],
    [mdn("Reference/Operators/this", "المعامل this على MDN", "MDN: the this keyword"), mdn("Reference/Global_Objects/Function/bind", "Function.prototype.bind على MDN", "MDN: Function.prototype.bind"), jsi("object-methods", "javascript.info: أساليب الكائن و this", "javascript.info: Object methods, this")],
    [Q("<code>class A { n = 1; m() { return this.n; } } const m = new A().m; m();</code> ماذا يحدث؟", "<code>class A { n = 1; m() { return this.n; } } const m = new A().m; m();</code> What happens?",
      [["يعيد 1", "It returns 1"], ["يعيد undefined", "It returns undefined"], ["يرمي TypeError لأن this غير معرّفة", "It throws a TypeError because this is undefined"], ["يرمي ReferenceError", "It throws a ReferenceError"]], 2,
      "جسم الكلاس صارم دائمًا، والاستدعاء المجرد يجعل <code>this</code> قيمة <code>undefined</code>، فقراءة <code>.n</code> منها ترمي <code>TypeError</code>.",
      "Class bodies are always strict, and a bare call makes <code>this</code> <code>undefined</code>, so reading <code>.n</code> from it throws a <code>TypeError</code>."),
     Q("ما ناتج <code>const f = function () { return this.x; }.bind({ x: 1 }).bind({ x: 2 }); f();</code>؟", "What does <code>const f = function () { return this.x; }.bind({ x: 1 }).bind({ x: 2 }); f();</code> return?",
      [["1", "1"], ["2", "2"], ["undefined", "undefined"], ["TypeError", "TypeError"]], 0,
      "الربط الأول نهائي، والـ <code>bind</code> الثاني لا يغيّر <code>this</code> التي ثبتت.",
      "The first binding is final, and the second <code>bind</code> cannot change the <code>this</code> that was fixed.")]),

  "ajs-04": E(
    [dp("Currying والتركيب من الداخل", "Currying and composition under the hood",
      [`الدالة في JavaScript قيمة من الدرجة الأولى: تُخزَّن وتُمرَّر وتُعاد. الدالة عالية المرتبة هي التي تأخذ دالة أو تعيد دالة. الـ Currying يحوّل <code>f(a, b, c)</code> إلى <code>f(a)(b)(c)</code>، والتطبيق الجزئي يثبّت بعض الوسائط ويترك الباقي.`,
        `التنفيذ العام يعتمد على <code>fn.length</code> أي عدد المعاملات المعلنة: نجمع الوسائط حتى نبلغه ثم نستدعي. ويتعطل هذا مع المعاملات الافتراضية والباقية لأنها لا تُحسب في <code>length</code>.`, C04,
        `الفرق بين <code>pipe</code> و <code>compose</code> هو الاتجاه فقط: <code>pipe</code> ينفّذ من اليسار إلى اليمين و <code>compose</code> من اليمين إلى اليسار، وكلاهما اختزال (reduce) لقائمة دوال. لتعمل السلسلة يجب أن تأخذ كل دالة وسيطًا واحدًا، وهذا ما يحققه الـ Currying.`],
      [`A function in JavaScript is a first-class value: it can be stored, passed and returned. A higher-order function takes or returns a function. Currying turns <code>f(a, b, c)</code> into <code>f(a)(b)(c)</code>, and partial application fixes some arguments and leaves the rest.`,
        `The generic implementation relies on <code>fn.length</code>, the number of declared parameters: collect arguments until that count is reached, then call. It breaks with default and rest parameters because they are not counted in <code>length</code>.`, C04,
        `The difference between <code>pipe</code> and <code>compose</code> is only direction: <code>pipe</code> runs left to right and <code>compose</code> right to left, and both are a reduce over a list of functions. For a chain to work each function must take a single argument, which is exactly what currying provides.`])],
    [iq("junior", "ما هي الدالة عالية المرتبة؟ أعطِ أمثلة مدمجة.", "What is a higher-order function? Give built-in examples.",
        "هي دالة تستقبل دالة أو تُرجع دالة. أمثلتها <code>map</code> و <code>filter</code> و <code>reduce</code> و <code>sort</code> و <code>setTimeout</code> و <code>addEventListener</code>.",
        "A function that accepts a function or returns one. Built-in examples are <code>map</code>, <code>filter</code>, <code>reduce</code>, <code>sort</code>, <code>setTimeout</code> and <code>addEventListener</code>."),
      iq("junior", "ما الفرق بين Currying والتطبيق الجزئي؟", "What is the difference between currying and partial application?",
        "الـ Currying يحوّل الدالة إلى سلسلة دوال كل منها تأخذ وسيطًا واحدًا. التطبيق الجزئي يثبّت عددًا من الوسائط ويعيد دالة تأخذ الباقي دفعة واحدة. الأول تحويل لشكل الدالة، والثاني تثبيت لقيم.",
        "Currying turns a function into a chain of single-argument functions. Partial application fixes some arguments and returns a function that takes the rest at once. The first reshapes the function, the second presets values."),
      iq("mid", "لماذا يعطي <code>[&quot;1&quot;,&quot;2&quot;,&quot;3&quot;].map(parseInt)</code> نتيجة غريبة؟", "Why does <code>[&quot;1&quot;,&quot;2&quot;,&quot;3&quot;].map(parseInt)</code> give a surprising result?",
        "لأن <code>map</code> يمرّر (العنصر، الفهرس، المصفوفة) و <code>parseInt</code> يعامل الوسيط الثاني كأساس العدّ. فتُحسب <code>parseInt(&quot;2&quot;, 1)</code> بأساس غير صالح فتعطي <code>NaN</code>، والنتيجة <code>[1, NaN, NaN]</code>. الحل: <code>map(Number)</code> أو سهم يمرر وسيطًا واحدًا.",
        "Because <code>map</code> passes (element, index, array) and <code>parseInt</code> treats the second argument as the radix. So <code>parseInt(&quot;2&quot;, 1)</code> uses an invalid radix and gives <code>NaN</code>, and the result is <code>[1, NaN, NaN]</code>. Fix with <code>map(Number)</code> or an arrow that passes one argument."),
      iq("mid", "اشرح <code>compose</code> و <code>pipe</code> ومتى تفضّل أحدهما.", "Explain <code>compose</code> and <code>pipe</code> and when you would prefer one.",
        "<code>pipe(f, g)(x)</code> يساوي <code>g(f(x))</code> أي ترتيب القراءة هو ترتيب التنفيذ، و <code>compose(f, g)(x)</code> يساوي <code>f(g(x))</code> مثل الرياضيات. أفضّل <code>pipe</code> في معالجة البيانات لأنه أسهل قراءة كخط أنابيب.",
        "<code>pipe(f, g)(x)</code> equals <code>g(f(x))</code>, so reading order is execution order, while <code>compose(f, g)(x)</code> equals <code>f(g(x))</code> as in mathematics. I prefer <code>pipe</code> for data processing because it reads like a pipeline."),
      iq("senior", "ما حدود تنفيذ curry المعتمد على <code>fn.length</code> وكيف تعالجها؟", "What are the limits of a <code>fn.length</code>-based curry and how do you handle them?",
        "<code>length</code> لا يحسب المعاملات بعد أول افتراضي ولا الباقية، ويعطي 0 لدوال <code>...args</code>، كما أن الدوال المربوطة قد تغيّره. الحل: قبول عدد الوسائط صراحة <code>curry(fn, arity)</code>، وحفظ <code>this</code> بـ <code>apply</code>، وتجنب curry للدوال المتغيرة الوسائط. كما يتحمل كل مستوى تكلفة إنشاء إغلاق جديد، فلا يناسب المسارات الساخنة.",
        "<code>length</code> ignores parameters from the first default onward and rest parameters, is 0 for <code>...args</code> functions, and bound functions may alter it. Fix by accepting the arity explicitly, <code>curry(fn, arity)</code>, preserving <code>this</code> via <code>apply</code>, and avoiding curry for variadic functions. Each level also costs a new closure, so it is a poor fit for hot paths.")],
    [mdw("Glossary/First-class_Function", "الدالة من الدرجة الأولى على MDN", "MDN glossary: First-class function"), jsi("currying-partials", "javascript.info: Currying", "javascript.info: Currying"), mdn("Reference/Global_Objects/Array/reduce", "Array.prototype.reduce على MDN", "MDN: Array.prototype.reduce")],
    [Q("ما ناتج <code>[&quot;1&quot;, &quot;2&quot;, &quot;3&quot;].map(parseInt)</code>؟", "What does <code>[&quot;1&quot;, &quot;2&quot;, &quot;3&quot;].map(parseInt)</code> return?",
      [["[1, 2, 3]", "[1, 2, 3]"], ["[1, NaN, NaN]", "[1, NaN, NaN]"], ["[1, 2, NaN]", "[1, 2, NaN]"], ["[NaN, NaN, NaN]", "[NaN, NaN, NaN]"]], 1,
      "الفهرس يُمرَّر أساسًا للعدّ: الأساس 0 يُعامل كـ 10 فتنجح الأولى، والأساس 1 غير صالح، والأساس 2 لا يقبل الرقم 3.",
      "The index is passed as the radix: radix 0 is treated as 10 so the first works, radix 1 is invalid, and radix 2 does not accept the digit 3."),
     Q("مع <code>inc = x =&gt; x + 1</code> و <code>dbl = x =&gt; x * 2</code>، ما قيمة <code>compose(inc, dbl)(5)</code>؟", "With <code>inc = x =&gt; x + 1</code> and <code>dbl = x =&gt; x * 2</code>, what is <code>compose(inc, dbl)(5)</code>?",
      [["12", "12"], ["11", "11"], ["10", "10"], ["6", "6"]], 1,
      "<code>compose</code> يطبّق من اليمين: <code>dbl(5) = 10</code> ثم <code>inc(10) = 11</code>. أما <code>pipe</code> فيعطي 12.",
      "<code>compose</code> applies right to left: <code>dbl(5) = 10</code> then <code>inc(10) = 11</code>. <code>pipe</code> would give 12.")]),

  "ajs-05": E(
    [dp("الذاكرة المؤقتة والمؤقتات: متى تُستدعى الدالة", "Caching and timers: when the function actually runs",
      [`الـ Memoization يخزّن نتيجة دالة نقية مفتاحها الوسائط. شرطه أن تكون الدالة نقية (نفس المدخل نفس المخرج بلا آثار جانبية). أخطاء المفاتيح شائعة: <code>args.join()</code> يخلط <code>f(1, &quot;2&quot;)</code> مع <code>f(&quot;1,2&quot;)</code>، و <code>JSON.stringify</code> يسقط الدوال و <code>undefined</code>. للوسائط الكائنية استخدم <code>WeakMap</code> كي لا يبقى الكاش مانعًا للتنظيف، وضع حدًّا للحجم (LRU) وإلا نما بلا نهاية.`,
        `الـ Debounce يؤجّل التنفيذ حتى يمر زمن محدد دون استدعاء جديد، فكل استدعاء يلغي المؤقت السابق: مناسب لمربع البحث. الـ Throttle يسمح بتنفيذ واحد على الأكثر في كل نافذة زمنية: مناسب لـ <code>scroll</code> و <code>resize</code>.`, C05,
        `لاحظ استخدام <code>function</code> العادية لحفظ <code>this</code> وتمريره بـ <code>apply</code>. وللرسوم المتحركة فضّل <code>requestAnimationFrame</code> على throttle بالزمن لأنه يتزامن مع تحديث الشاشة. نسخة الإنتاج تضيف أيضًا الحافة الأولى والأخيرة وطريقة <code>cancel</code>.`],
      [`Memoization caches the result of a pure function keyed by its arguments. It requires purity (same input, same output, no side effects). Key mistakes are common: <code>args.join()</code> conflates <code>f(1, &quot;2&quot;)</code> with <code>f(&quot;1,2&quot;)</code>, and <code>JSON.stringify</code> drops functions and <code>undefined</code>. For object arguments use a <code>WeakMap</code> so the cache does not block cleanup, and bound the size (LRU) or it grows forever.`,
        `Debounce delays execution until a given time passes with no new call, so each call cancels the previous timer: good for a search box. Throttle allows at most one execution per time window: good for <code>scroll</code> and <code>resize</code>.`, C05,
        `Note the plain <code>function</code> to preserve <code>this</code>, forwarded with <code>apply</code>. For animation prefer <code>requestAnimationFrame</code> over time-based throttling since it syncs with screen refresh. A production version also supports leading and trailing edges and a <code>cancel</code> method.`])],
    [iq("junior", "ما الفرق بين debounce و throttle؟", "What is the difference between debounce and throttle?",
        "الـ debounce ينتظر هدوءًا لفترة ثم ينفّذ مرة واحدة (بعد توقف الكتابة). الـ throttle ينفّذ بمعدل أقصى ثابت أثناء استمرار الأحداث (مرة كل 200ms مثلًا أثناء التمرير).",
        "Debounce waits for a quiet period and then runs once (after typing stops). Throttle runs at a fixed maximum rate while events keep coming (once every 200ms during scrolling, for instance)."),
      iq("junior", "ما هو الـ memoization؟", "What is memoization?",
        "هو تخزين نتيجة استدعاء دالة لوسائط معينة لإعادتها فورًا عند تكرار نفس الوسائط بدل إعادة الحساب. يفيد مع الحسابات الثقيلة المتكررة كفيبوناتشي، بشرط أن تكون الدالة نقية.",
        "It is caching a function's result for given arguments so the same call returns instantly instead of recomputing. It helps with expensive repeated work such as Fibonacci, provided the function is pure."),
      iq("mid", "ما مخاطر الـ memoization؟", "What are the risks of memoization?",
        "نمو الذاكرة بلا حد، ومفاتيح تصادم (<code>join</code>)، وتخزين نتائج دوال غير نقية فتصير قديمة، وتكلفة بناء المفتاح قد تفوق تكلفة الحساب. الحلول: حد أقصى للحجم، <code>Map</code> بمفتاح واحد أو متداخل، <code>WeakMap</code> للكائنات.",
        "Unbounded memory growth, colliding keys (<code>join</code>), caching impure functions so results go stale, and key-building that can cost more than the computation. Solutions: a size cap, a <code>Map</code> with a single or nested key, and a <code>WeakMap</code> for objects."),
      iq("mid", "اكتب فكرة debounce مع الحافة الأولى (leading).", "Sketch a debounce with a leading edge.",
        "نستدعي الدالة فورًا إن لم يكن هناك مؤقت جارٍ، ثم نضبط مؤقتًا يفرّغ المتغير بعد المهلة. أي استدعاء خلال المهلة يعيد ضبط المؤقت دون تنفيذ. هذا مناسب لزر إرسال نريد أن يستجيب فورًا ويمنع النقر المزدوج.",
        "Call the function immediately if no timer is running, then set a timer that clears the variable after the delay. Any call within the delay resets the timer without running. This suits a submit button that should respond at once and block double clicks."),
      iq("senior", "كيف تصمّم throttle صحيحًا يضمن آخر قيمة؟", "How do you design a throttle that guarantees the last value?",
        "نسخة الحافة الأولى فقط تفقد آخر حدث. نضيف حافة أخيرة: نحفظ آخر وسائط ونضبط مؤقتًا للمدة المتبقية من النافذة ينفّذ بها. نحتاج أيضًا <code>cancel</code> لتنظيف المؤقت عند فك المكوّن، وحفظ <code>this</code>، والاعتماد على <code>performance.now()</code> لأن <code>Date.now()</code> قد يقفز مع تغيير ساعة النظام.",
        "A leading-only version loses the last event. Add a trailing edge: store the latest arguments and set a timer for the remaining part of the window to run with them. You also need <code>cancel</code> to clear the timer on teardown, preserved <code>this</code>, and <code>performance.now()</code> rather than <code>Date.now()</code>, which can jump when the system clock changes.")],
    [jsi("call-apply-decorators", "javascript.info: المزيّنات والتمرير (تخزين مؤقت، debounce)", "javascript.info: Decorators and forwarding (caching, debounce)"), mdw("Web/API/Window/setTimeout", "setTimeout على MDN", "MDN: setTimeout"), mdw("Web/API/Window/requestAnimationFrame", "requestAnimationFrame على MDN", "MDN: requestAnimationFrame")],
    [Q("حدث <code>scroll</code> يتدفق باستمرار لمدة ثانيتين ثم يتوقف. كم مرة تقريبًا تُنفَّذ الدالة مع throttle بنافذة 500ms مقابل debounce بمهلة 500ms؟", "A <code>scroll</code> event streams continuously for two seconds and then stops. Roughly how many times does the handler run with a 500ms throttle versus a 500ms debounce?",
      [["throttle نحو 4 مرات و debounce مرة واحدة بعد التوقف", "Throttle about 4 times and debounce once after it stops"], ["كلاهما مرة واحدة", "Both once"], ["throttle مرة و debounce 4 مرات", "Throttle once and debounce 4 times"], ["كلاهما عند كل حدث", "Both on every event"]], 0,
      "الـ throttle يسمح بتنفيذ كل نافذة أثناء الحركة، والـ debounce يستمر في إعادة ضبط المؤقت فلا ينفّذ إلا بعد هدوء 500ms.",
      "Throttle allows one run per window during motion, while debounce keeps resetting its timer and only runs after 500ms of quiet."),
     Q("ما مشكلة المفتاح <code>args.join()</code> في memoize؟", "What is the problem with the key <code>args.join()</code> in a memoize helper?",
      [["بطيء جدًا دائمًا", "It is always far too slow"], ["<code>f(1, 2)</code> و <code>f(&quot;1,2&quot;)</code> يعطيان المفتاح نفسه فيتصادمان", "<code>f(1, 2)</code> and <code>f(&quot;1,2&quot;)</code> give the same key and collide"], ["لا يعمل مع الأرقام", "It does not work with numbers"], ["يمنع جمع القمامة", "It blocks garbage collection"]], 1,
      "تحويل الوسائط إلى نص يفقد أنواعها وحدودها، فتنتج مفاتيح متطابقة لاستدعاءات مختلفة.",
      "Stringifying the arguments loses their types and boundaries, producing identical keys for different calls.")]),

  "ajs-06": E(
    [dp("سلسلة النماذج الأولية خطوة بخطوة", "The prototype chain, step by step",
      [`لكل كائن رابط داخلي <code>[[Prototype]]</code> يشير إلى كائن آخر أو <code>null</code>. عند قراءة خاصية يبحث المحرك في الكائن نفسه ثم يتبع الرابط صعودًا حتى يجدها أو يصل إلى <code>null</code> فتكون <code>undefined</code>. الوصول للرابط يتم عبر <code>Object.getPrototypeOf</code>، أما <code>__proto__</code> فمُجمّل قديم لنفس الغرض.`,
        `الخلط الشائع: <code>prototype</code> خاصية عادية على الدوال تُستخدم كنموذج لكائنات <code>new</code> الناتجة، بينما <code>[[Prototype]]</code> رابط كل كائن. الكتابة تختلف عن القراءة: الإسناد ينشئ خاصية <i>خاصة</i> على الكائن نفسه ويحجب الموروثة (إلا إن وُجد setter أو كانت للقراءة فقط)، ولهذا لا يغيّر <code>a.x++</code> النموذج.`, C06,
        `<code>instanceof</code> يفحص هل <code>F.prototype</code> موجود في سلسلة الكائن. و <code>for...in</code> يعدّ الخصائص الموروثة القابلة للعدّ أيضًا، فاستخدم <code>Object.keys</code> أو <code>hasOwn</code>. والكائن <code>Object.create(null)</code> قاموس نظيف بلا سلسلة.`],
      [`Every object has an internal link <code>[[Prototype]]</code> pointing to another object or <code>null</code>. When reading a property the engine looks at the object itself, then follows the link upward until it finds it or reaches <code>null</code>, yielding <code>undefined</code>. The link is accessed through <code>Object.getPrototypeOf</code>; <code>__proto__</code> is a legacy accessor for the same thing.`,
        `A common mix-up: <code>prototype</code> is an ordinary property on functions used as the template for objects produced by <code>new</code>, while <code>[[Prototype]]</code> is the link every object has. Writing differs from reading: assignment creates an <i>own</i> property on the object and shadows the inherited one (unless a setter exists or it is read-only), which is why <code>a.x++</code> does not change the prototype.`, C06,
        `<code>instanceof</code> checks whether <code>F.prototype</code> appears in the object's chain. <code>for...in</code> also enumerates inherited enumerable properties, so use <code>Object.keys</code> or <code>hasOwn</code>. An <code>Object.create(null)</code> object is a clean dictionary with no chain at all.`])],
    [iq("junior", "ما الفرق بين <code>prototype</code> و <code>__proto__</code>؟", "What is the difference between <code>prototype</code> and <code>__proto__</code>?",
        "<code>prototype</code> خاصية على الدوال المنشئة تحدد النموذج لكائناتها المستقبلية. <code>__proto__</code> (والأفضل <code>Object.getPrototypeOf</code>) هو الرابط الفعلي من كائن إلى نموذجه. كائن ينشئه <code>new F()</code> يكون رابطه مساويًا لـ <code>F.prototype</code>.",
        "<code>prototype</code> is a property on constructor functions that defines the template for their future objects. <code>__proto__</code> (better, <code>Object.getPrototypeOf</code>) is the actual link from an object to its prototype. An object made by <code>new F()</code> has a link equal to <code>F.prototype</code>."),
      iq("junior", "ماذا تعني الوراثة النموذجية؟", "What does prototypal inheritance mean?",
        "تعني أن الكائنات ترث مباشرة من كائنات أخرى عبر رابط النموذج، فإذا لم تجد خاصية في الكائن بحث المحرك في نموذجه ثم نموذج نموذجه. لا توجد نسخ، بل بحث مشترك وقت القراءة.",
        "It means objects inherit directly from other objects through the prototype link; if a property is not on the object the engine searches its prototype, then that object's prototype. Nothing is copied; the lookup is shared at read time."),
      iq("mid", "لماذا نضع الأساليب على <code>prototype</code> بدل الكائن؟", "Why put methods on the <code>prototype</code> rather than the object?",
        "لتوفير الذاكرة: نسخة واحدة من الدالة يشاركها كل الكائنات، بدل دالة جديدة لكل نسخة. صيغة <code>class</code> تفعل ذلك تلقائيًا للأساليب العادية، بينما حقول الأسهم تُنشأ لكل نسخة.",
        "To save memory: one function shared by all instances instead of a new one per instance. The <code>class</code> syntax does this automatically for regular methods, while arrow fields are created per instance."),
      iq("mid", "ما نتيجة <code>a.x++</code> إذا كانت <code>x</code> موروثة؟", "What happens on <code>a.x++</code> if <code>x</code> is inherited?",
        "يقرأ القيمة من النموذج، ثم يكتب نتيجة الزيادة كخاصية خاصة على <code>a</code> فيحجب الموروثة، ويبقى النموذج بلا تغيير. لهذا لا تضع كائنات قابلة للتعديل (مصفوفات) على النموذج لأن <code>push</code> يعدّل الكائن المشترك فعلًا.",
        "It reads the value from the prototype, then writes the incremented result as an own property on <code>a</code>, shadowing the inherited one while the prototype stays unchanged. That is why you should not put mutable objects (arrays) on a prototype, since <code>push</code> really mutates the shared object."),
      iq("senior", "ما الفرق بين <code>Object.create</code> و <code>Object.setPrototypeOf</code> وأيهما أفضل أداءً؟", "How do <code>Object.create</code> and <code>Object.setPrototypeOf</code> differ, and which performs better?",
        "<code>Object.create(proto)</code> ينشئ كائنًا برابط صحيح من البداية. <code>setPrototypeOf</code> يغيّر الرابط بعد الإنشاء، وهذا يبطل افتراضات المحرك عن شكل الكائن (hidden classes) ويُنزل الأمثلة المُحسَّنة، لذلك يُنصح بتجنبه في المسارات الساخنة وتفضيل <code>create</code> أو الكلاسات.",
        "<code>Object.create(proto)</code> makes an object with the right link from the start. <code>setPrototypeOf</code> changes the link afterwards, which invalidates the engine's assumptions about object shape (hidden classes) and can deoptimize code, so avoid it in hot paths and prefer <code>create</code> or classes.")],
    [mdw("Web/JavaScript/Inheritance_and_the_prototype_chain", "الوراثة وسلسلة النماذج على MDN", "MDN: Inheritance and the prototype chain"), jsi("prototype-inheritance", "javascript.info: الوراثة النموذجية", "javascript.info: Prototypal inheritance")],
    [Q("ما ناتج <code>function A() {} A.prototype.x = 1; const a = new A(); a.x++; console.log(a.x, A.prototype.x);</code>؟", "What does <code>function A() {} A.prototype.x = 1; const a = new A(); a.x++; console.log(a.x, A.prototype.x);</code> print?",
      [["2 2", "2 2"], ["2 1", "2 1"], ["1 2", "1 2"], ["1 1", "1 1"]], 1,
      "الزيادة تقرأ 1 من النموذج وتكتب 2 كخاصية خاصة على الكائن، فيبقى النموذج على 1.",
      "The increment reads 1 from the prototype and writes 2 as an own property of the object, leaving the prototype at 1."),
     Q("ما نتيجة <code>&quot;toString&quot; in Object.create(null)</code>؟", "What is the result of <code>&quot;toString&quot; in Object.create(null)</code>?",
      [["true", "true"], ["false", "false"], ["TypeError", "TypeError"], ["undefined", "undefined"]], 1,
      "الكائن بلا نموذج لا يرث <code>toString</code> من <code>Object.prototype</code>، فيعيد <code>in</code> القيمة <code>false</code>.",
      "An object with no prototype does not inherit <code>toString</code> from <code>Object.prototype</code>, so <code>in</code> returns <code>false</code>.")]),

  "ajs-07": E(
    [dp("ما الذي تفعله class فعلًا", "What a class really does",
      [`الـ <code>class</code> سكر نحوي فوق النماذج الأولية لكنه ليس مجرد تجميل. الأساليب العادية تُوضع على <code>prototype</code> وتكون غير قابلة للعدّ، والجسم صارم دائمًا، والكلاس لا يُستدعى بدون <code>new</code>، وهو مرفوع بحالة TDZ مثل <code>let</code>.`,
        `الحقول (<code>x = 1</code>) تُنشأ كخصائص خاصة على كل نسخة وقت البناء، فحقل سهمي ينشئ دالة لكل نسخة ويحفظ <code>this</code>. أما الحقول الخاصة <code>#x</code> فخصوصيتها يفرضها المحرك فلا يمكن الوصول إليها من الخارج ولا عبر <code>Reflect</code> أو Proxy، ويختبر <code>#x in obj</code> وجودها.`, C07,
        `الأعضاء <code>static</code> تعيش على الكلاس نفسه لا على النسخ، وتُورَّث بين الكلاسات المشتقة، وكتلة <code>static { }</code> تنفّذ تهيئة معقدة مرة واحدة. الـ getters والـ setters تُعرَّف على النموذج وتسمح بالتحقق عند القراءة والكتابة مع إبقاء الواجهة كخاصية عادية.`],
      [`<code>class</code> is syntactic sugar over prototypes, but not mere decoration. Regular methods go on <code>prototype</code> and are non-enumerable, the body is always strict, a class cannot be called without <code>new</code>, and it is hoisted in a TDZ like <code>let</code>.`,
        `Fields (<code>x = 1</code>) are created as own properties on each instance at construction time, so an arrow field creates one function per instance and keeps <code>this</code>. Private <code>#x</code> fields are enforced by the engine: they cannot be reached from outside, nor via <code>Reflect</code> or a Proxy, and <code>#x in obj</code> tests for them.`, C07,
        `<code>static</code> members live on the class itself, not on instances, and are inherited by subclasses; a <code>static { }</code> block runs complex initialization once. Getters and setters are defined on the prototype and allow validation on read and write while keeping a plain-property interface.`])],
    [iq("junior", "ما الفرق بين الخاصية الخاصة <code>#x</code> والاصطلاح <code>_x</code>؟", "What is the difference between a <code>#x</code> private field and the <code>_x</code> convention?",
        "<code>_x</code> مجرد اتفاق تسمية ويمكن لأي كود قراءتها وتعديلها. <code>#x</code> خصوصية حقيقية يفرضها المحرك، والوصول إليها خارج الكلاس خطأ نحوي، ولا تظهر في <code>Object.keys</code> أو <code>JSON.stringify</code>.",
        "<code>_x</code> is only a naming convention that any code can read and change. <code>#x</code> is true privacy enforced by the engine: accessing it outside the class is a syntax error, and it does not appear in <code>Object.keys</code> or <code>JSON.stringify</code>."),
      iq("junior", "متى نستخدم <code>static</code>؟", "When do you use <code>static</code>?",
        "للأعضاء التي تخص الكلاس لا النسخة: دوال مساعدة، مصانع بديلة (<code>Date.now</code> مثال)، وعدّادات مشتركة، وثوابت. لا يُستدعى من النسخة بل من الكلاس.",
        "For members that belong to the class rather than an instance: helper functions, alternative factories (<code>Date.now</code> is an example), shared counters and constants. It is called on the class, not on an instance."),
      iq("mid", "ما الفرق بين الأسلوب والحقل السهمي في الكلاس؟", "What is the difference between a method and an arrow field in a class?",
        "الأسلوب نسخة واحدة على النموذج، ويفقد <code>this</code> إن فُصل. الحقل السهمي دالة جديدة لكل نسخة تحفظ <code>this</code> دائمًا، فيناسب الاستدعاءات الرجعية لكنه يستهلك ذاكرة أكثر ولا يمكن استدعاؤه عبر <code>super.method</code> في المشتقة.",
        "A method is one function on the prototype and loses <code>this</code> when detached. An arrow field is a new function per instance that always keeps <code>this</code>, which suits callbacks but uses more memory and cannot be reached through <code>super.method</code> in a subclass."),
      iq("mid", "كيف تعمل getters وsetters ولماذا تفيد؟", "How do getters and setters work and why are they useful?",
        "<code>get</code> و <code>set</code> تعرّفان خاصية وصول على النموذج: تُنفَّذ دالة عند القراءة أو الكتابة. تفيد في التحقق، والقيم المشتقة المحسوبة، وإبقاء الواجهة ثابتة عند تغيير التخزين الداخلي. getter بلا setter يجعل الخاصية للقراءة فقط.",
        "<code>get</code> and <code>set</code> define an accessor property on the prototype: a function runs on read or write. They help with validation, computed derived values, and keeping the interface stable when internal storage changes. A getter without a setter makes the property read-only."),
      iq("senior", "هل <code>#private</code> مع Proxy أو الوراثة آمن؟ وما محاذيره؟", "Is <code>#private</code> safe with Proxy and inheritance, and what are the pitfalls?",
        "الحقل الخاص مرتبط بالكائن الفعلي الذي أُنشئ بالكلاس لا بالوكيل، فاستدعاء أسلوب يصل <code>#x</code> مع <code>this</code> = وكيل يرمي <code>TypeError</code>. كل كلاس مشتق له حقوله الخاصة المستقلة ولا يرى المشتق حقول الأب. ولأن الحقل يُضاف بعد <code>super()</code> فلا يُرى من الأب أثناء بنائه.",
        "A private field belongs to the real object created by the class, not to a proxy, so calling a method that touches <code>#x</code> with <code>this</code> as a proxy throws a <code>TypeError</code>. Each class has its own separate private names and a subclass cannot see the parent's fields. Since fields are added after <code>super()</code> returns, the parent cannot see them during its own construction.")],
    [mdn("Reference/Classes", "الكلاسات على MDN", "MDN: Classes"), mdn("Reference/Classes/Private_elements", "العناصر الخاصة في الكلاسات على MDN", "MDN: Private elements in classes"), jsi("class", "javascript.info: صيغة الكلاس", "javascript.info: Class basic syntax")],
    [Q("ما ناتج <code>class A { #p = 1; static has(o) { return #p in o; } } console.log(A.has(new A()), A.has({}));</code>؟", "What does <code>class A { #p = 1; static has(o) { return #p in o; } } console.log(A.has(new A()), A.has({}));</code> print?",
      [["true true", "true true"], ["true false", "true false"], ["false false", "false false"], ["TypeError", "TypeError"]], 1,
      "<code>#p in o</code> فحص علامة (brand check) آمن لا يرمي خطأ، ويعيد <code>true</code> فقط للكائنات المنشأة بالكلاس.",
      "<code>#p in o</code> is a safe brand check that does not throw, returning <code>true</code> only for objects built by the class."),
     Q("إذا كان لـ <code>class B</code> أسلوب <code>m() {}</code> وحقل <code>f = () =&gt; {}</code>، ما قيمة <code>new B().m === new B().m</code> و <code>new B().f === new B().f</code>؟", "If <code>class B</code> has a method <code>m() {}</code> and a field <code>f = () =&gt; {}</code>, what are <code>new B().m === new B().m</code> and <code>new B().f === new B().f</code>?",
      [["true و true", "true and true"], ["true و false", "true and false"], ["false و true", "false and true"], ["false و false", "false and false"]], 1,
      "الأسلوب مشترك على النموذج، والحقل السهمي يُنشأ من جديد لكل نسخة.",
      "The method is shared on the prototype, while the arrow field is created anew for each instance.")]),

  "ajs-08": E(
    [dp("extends وsuper وترتيب البناء", "extends, super and construction order",
      [`<code>extends</code> يضبط رابطين: النموذج <code>Child.prototype</code> يرث من <code>Parent.prototype</code>، والكلاس نفسه <code>Child</code> يرث من <code>Parent</code> فتُورَّث الأعضاء <code>static</code>. في المشتق لا توجد <code>this</code> حتى يُستدعى <code>super()</code>، وهو من ينشئ الكائن فعليًا، فالوصول إلى <code>this</code> قبله يرمي <code>ReferenceError</code>.`,
        `ترتيب البناء مهم: يعمل بناء الأب أولًا، ثم تُهيّأ حقول المشتق، ثم يكمل جسم بناء المشتق. لذلك إذا استدعى بناء الأب أسلوبًا مُعاد تعريفه في المشتق، فقد يرى حقول المشتق غير مهيأة بعد.`, C08,
        `الـ Mixin طريقة لإضافة سلوك من مصادر متعددة دون وراثة متعددة: دالة تأخذ كلاسًا وتعيد كلاسًا يمتد منه، فتُركَّب كالطبقات. وتقول القاعدة الشهيرة فضّل التركيب على الوراثة: الوراثة علاقة &quot;هو&quot; ثابتة تُقيّد التصميم، والتركيب علاقة &quot;يملك&quot; مرنة.`],
      [`<code>extends</code> sets up two links: <code>Child.prototype</code> inherits from <code>Parent.prototype</code>, and the class <code>Child</code> itself inherits from <code>Parent</code>, so <code>static</code> members are inherited. In a derived class there is no <code>this</code> until <code>super()</code> is called, as it is what actually creates the object, so touching <code>this</code> earlier throws a <code>ReferenceError</code>.`,
        `Construction order matters: the parent constructor runs first, then the subclass fields are initialized, then the rest of the subclass constructor body runs. So if the parent constructor calls a method overridden in the subclass, it may see the subclass fields not yet initialized.`, C08,
        `A mixin adds behavior from several sources without multiple inheritance: a function takes a class and returns a class extending it, so they stack like layers. The well-known rule is to prefer composition over inheritance: inheritance is a rigid &quot;is-a&quot; relationship that constrains design, composition is a flexible &quot;has-a&quot;.`])],
    [iq("junior", "ما وظيفة <code>super</code>؟", "What does <code>super</code> do?",
        "<code>super(...)</code> داخل البناء يستدعي بناء الأب، و <code>super.method()</code> يستدعي أسلوب الأب من الأسلوب المُعاد تعريفه في الابن. يجب استدعاء <code>super()</code> قبل أي استخدام لـ <code>this</code> في المشتق.",
        "<code>super(...)</code> inside the constructor calls the parent constructor, and <code>super.method()</code> calls the parent's method from the overriding method in the child. <code>super()</code> must be called before any use of <code>this</code> in a derived class."),
      iq("junior", "ماذا يحدث لو لم أستدعِ <code>super()</code> في بناء مشتق؟", "What happens if I do not call <code>super()</code> in a derived constructor?",
        "عند الوصول إلى <code>this</code> أو عند انتهاء البناء دون إعادة كائن يُرمى <code>ReferenceError</code>. الاستثناء الوحيد أن تعيد كائنًا آخر صراحة من البناء، وهو نادر. إن لم تعرّف بناءً أصلًا فسيُنشأ بناء افتراضي يمرر الوسائط للأب.",
        "When <code>this</code> is accessed, or when the constructor finishes without returning an object, a <code>ReferenceError</code> is thrown. The only exception is returning another object explicitly, which is rare. If you define no constructor at all, a default one forwards the arguments to the parent."),
      iq("mid", "لماذا يطبع <code>new B().v</code> القيمة <code>undefined</code> في مثال حقول المشتق؟", "Why does <code>new B().v</code> print <code>undefined</code> in the subclass-field example?",
        "لأن بناء <code>A</code> يستدعي <code>this.init()</code> المعاد تعريفه في <code>B</code>، وهذا يحدث داخل <code>super()</code> قبل تهيئة الحقل <code>x</code> في <code>B</code>، فتُقرأ <code>this.x</code> كـ <code>undefined</code>. القاعدة: لا تستدعِ أساليب قابلة للإعادة التعريف من البناء.",
        "Because the <code>A</code> constructor calls the <code>this.init()</code> overridden in <code>B</code>, and that happens inside <code>super()</code> before the field <code>x</code> of <code>B</code> is initialized, so <code>this.x</code> reads as <code>undefined</code>. Rule: do not call overridable methods from a constructor."),
      iq("mid", "متى تفضّل التركيب على الوراثة؟", "When do you prefer composition over inheritance?",
        "عندما لا تكون العلاقة &quot;هو&quot; حقيقية، أو عندما نحتاج سلوكيات من عدة مصادر، أو عندما قد تتغير الأجزاء. الوراثة تربط الابن بتفاصيل الأب (fragile base class). التركيب يمرر الاعتماديات ويسهل الاختبار والاستبدال.",
        "When the relationship is not a true &quot;is-a&quot;, when you need behaviors from several sources, or when parts may change. Inheritance couples the child to the parent's details (the fragile base class problem). Composition injects dependencies and is easier to test and swap."),
      iq("senior", "كيف تنفَّذ الـ mixins وما عيوبها؟", "How are mixins implemented and what are their drawbacks?",
        "إما مصنع كلاسات <code>Base =&gt; class extends Base</code> فيدخل في سلسلة النماذج ويعمل <code>super</code> داخله، أو <code>Object.assign(Class.prototype, mixin)</code> الذي ينسخ فلا يشارك السلسلة ولا يحافظ على getters المعرّفة بوصف. العيوب: تضارب الأسماء بين الـ mixins، وغموض مصدر الأسلوب، وصعوبة الأنواع، و<code>instanceof</code> لا يعرف الـ mixin المنسوخ.",
        "Either a class factory <code>Base =&gt; class extends Base</code>, which enters the prototype chain and supports <code>super</code>, or <code>Object.assign(Class.prototype, mixin)</code>, which copies, so it does not share the chain and does not preserve accessors defined by descriptor. Drawbacks: name clashes between mixins, unclear origin of a method, typing difficulty, and <code>instanceof</code> not knowing a copied mixin.")],
    [mdn("Reference/Classes/extends", "extends على MDN", "MDN: extends"), mdn("Reference/Operators/super", "المعامل super على MDN", "MDN: the super keyword"), jsi("mixins", "javascript.info: Mixins", "javascript.info: Mixins")],
    [Q("<code>class A { constructor() { this.init(); } init() { this.v = &quot;A&quot;; } } class B extends A { x = &quot;field&quot;; init() { this.v = this.x; } }</code> ما قيمة <code>new B().v</code>؟", "<code>class A { constructor() { this.init(); } init() { this.v = &quot;A&quot;; } } class B extends A { x = &quot;field&quot;; init() { this.v = this.x; } }</code> What is <code>new B().v</code>?",
      [["&quot;A&quot;", "\"A\""], ["&quot;field&quot;", "\"field\""], ["undefined", "undefined"], ["TypeError", "TypeError"]], 2,
      "حقول <code>B</code> تُهيّأ بعد عودة <code>super()</code>، فحين يستدعي بناء <code>A</code> الأسلوب المعاد تعريفه تكون <code>this.x</code> غير موجودة.",
      "<code>B</code>'s fields are initialized after <code>super()</code> returns, so when <code>A</code>'s constructor calls the overridden method <code>this.x</code> does not exist yet."),
     Q("في بناء كلاس مشتق، ما نتيجة قراءة <code>this</code> قبل استدعاء <code>super()</code>؟", "In a derived class constructor, what happens when you read <code>this</code> before calling <code>super()</code>?",
      [["تكون undefined", "It is undefined"], ["تكون الكائن الأب", "It is the parent object"], ["تُرمى ReferenceError", "A ReferenceError is thrown"], ["تعمل عادي", "It works normally"]], 2,
      "<code>this</code> في المشتق غير مهيأة حتى يُنشئها <code>super()</code>.",
      "<code>this</code> in a derived class is uninitialized until <code>super()</code> creates it.")]),

  "ajs-09": E(
    [dp("الوصف الداخلي للخاصية وحدود التجميد", "A property's inner descriptor and the limits of freezing",
      [`كل خاصية بيانات لها وصف بأربعة حقول: <code>value</code> و <code>writable</code> و <code>enumerable</code> و <code>configurable</code>. الخصائص التي تُنشأ بالإسناد أو بالكائن الحرفي تكون كلها <code>true</code>، أما <code>Object.defineProperty</code> فالقيم الافتراضية للحقول غير المذكورة <code>false</code>. خاصية الوصول لها <code>get</code> و <code>set</code> بدل القيمة.`, C09,
        `<code>configurable: false</code> يمنع الحذف وتغيير الوصف (مع استثناء خفض <code>writable</code> من <code>true</code> إلى <code>false</code>). و <code>Object.preventExtensions</code> يمنع إضافة خصائص، و <code>seal</code> يزيد منع الحذف وإعادة الضبط، و <code>freeze</code> يزيد جعل القيم للقراءة فقط. كلها <i>سطحية</i>: الكائنات المتداخلة تبقى قابلة للتعديل.`,
        `الكتابة على خاصية مجمّدة تفشل بصمت في الوضع غير الصارم وترمي <code>TypeError</code> في الصارم والوحدات. للتجميد العميق نُجمّد تكراريًا، وللنسخ العميق نستخدم <code>structuredClone</code> الذي يحافظ على <code>Date</code> و <code>Map</code> و <code>Set</code> لكنه يرفض الدوال ولا ينسخ النماذج الأولية.`],
      [`Every data property has a descriptor with four fields: <code>value</code>, <code>writable</code>, <code>enumerable</code> and <code>configurable</code>. Properties created by assignment or an object literal have all of them <code>true</code>, but with <code>Object.defineProperty</code> omitted fields default to <code>false</code>. An accessor property has <code>get</code> and <code>set</code> instead of a value.`, C09,
        `<code>configurable: false</code> prevents deletion and changing the descriptor (except lowering <code>writable</code> from <code>true</code> to <code>false</code>). <code>Object.preventExtensions</code> blocks adding properties, <code>seal</code> also blocks deleting and reconfiguring, and <code>freeze</code> additionally makes values read-only. All are <i>shallow</i>: nested objects stay mutable.`,
        `Writing to a frozen property fails silently in sloppy mode and throws a <code>TypeError</code> in strict mode and modules. For deep freezing, freeze recursively, and for deep copying use <code>structuredClone</code>, which preserves <code>Date</code>, <code>Map</code> and <code>Set</code> but rejects functions and does not copy prototypes.`])],
    [iq("junior", "ما الفرق بين <code>freeze</code> و <code>const</code>؟", "What is the difference between <code>freeze</code> and <code>const</code>?",
        "<code>const</code> يمنع إعادة إسناد المتغير نفسه، أما <code>Object.freeze</code> فيمنع تعديل خصائص الكائن (إضافة وحذف وتغيير). يمكن الجمع بينهما للحصول على ثابت فعلي، لكن التجميد سطحي.",
        "<code>const</code> prevents reassigning the variable itself, while <code>Object.freeze</code> prevents changing the object's properties (adding, deleting, changing). Combine them for a real constant, though freezing is shallow."),
      iq("junior", "ما الفرق بين <code>freeze</code> و <code>seal</code>؟", "What is the difference between <code>freeze</code> and <code>seal</code>?",
        "<code>seal</code> يمنع إضافة الخصائص وحذفها لكنه يسمح بتعديل قيم الموجود منها. <code>freeze</code> يفعل ذلك ويجعل القيم نفسها للقراءة فقط.",
        "<code>seal</code> blocks adding and deleting properties but still allows changing the values of existing ones. <code>freeze</code> does that and also makes the values themselves read-only."),
      iq("mid", "ما الفرق بين النسخ السطحي والعميق، وكيف تنسخ بعمق؟", "What is the difference between shallow and deep copy, and how do you deep copy?",
        "السطحي (<code>{...o}</code> و <code>Object.assign</code>) ينسخ المستوى الأول فتبقى الكائنات الداخلية مشتركة. العميق ينسخ كل المستويات. الأفضل <code>structuredClone</code> الذي يتعامل مع <code>Date</code> و <code>Map</code> والمراجع الدائرية، بينما <code>JSON.parse(JSON.stringify())</code> يفقد <code>Date</code> والدوال و <code>undefined</code> و <code>Map</code>.",
        "Shallow (<code>{...o}</code> and <code>Object.assign</code>) copies the first level so inner objects remain shared. Deep copies every level. Best is <code>structuredClone</code>, which handles <code>Date</code>, <code>Map</code> and circular references, while <code>JSON.parse(JSON.stringify())</code> loses <code>Date</code>, functions, <code>undefined</code> and <code>Map</code>."),
      iq("mid", "لماذا لا تظهر خاصية <code>enumerable: false</code> في <code>Object.keys</code>؟ وأين تظهر؟", "Why does an <code>enumerable: false</code> property not show up in <code>Object.keys</code>, and where does it show?",
        "هذا هو معنى القابلية للعدّ: <code>Object.keys</code> و <code>for...in</code> و <code>JSON.stringify</code> وتوسيع الكائن <code>{...o}</code> تتجاهلها. لكنها تظهر في <code>Object.getOwnPropertyNames</code> و <code>Reflect.ownKeys</code> وفي الوصول المباشر. أساليب الكلاس غير قابلة للعدّ لهذا السبب.",
        "That is what enumerability means: <code>Object.keys</code>, <code>for...in</code>, <code>JSON.stringify</code> and object spread <code>{...o}</code> skip it. It still appears in <code>Object.getOwnPropertyNames</code>, <code>Reflect.ownKeys</code> and direct access. Class methods are non-enumerable for this reason."),
      iq("senior", "كيف تبني كائنًا غير قابل للتغيير بالكامل وما تكلفته؟", "How do you build a fully immutable object and what does it cost?",
        "نجمّد تكراريًا كل القيم الكائنية مع معالجة المراجع الدائرية بمجموعة زيارة، ونتذكر أن الصفوف المميّزة مثل <code>Map</code> و <code>Set</code> تبقى قابلة للتعديل بأساليبها رغم <code>freeze</code>. التكلفة: نسخة جديدة لكل تغيير. لذا في الحالات الكبيرة يُفضَّل المشاركة البنيوية (مكتبات Immer وImmutable) أو تجميد الحدود فقط وقت التطوير.",
        "Freeze every object value recursively, handling cycles with a visited set, and remember that <code>Map</code> and <code>Set</code> remain mutable through their methods even after <code>freeze</code>. The cost is a new copy per change. For large data prefer structural sharing (libraries like Immer) or freeze at boundaries and only in development.")],
    [mdn("Reference/Global_Objects/Object/defineProperty", "Object.defineProperty على MDN", "MDN: Object.defineProperty"), mdn("Reference/Global_Objects/Object/freeze", "Object.freeze على MDN", "MDN: Object.freeze"), jsi("property-descriptors", "javascript.info: أعلام الخصائص ووصفاتها", "javascript.info: Property flags and descriptors")],
    [Q("<code>const o = Object.freeze({ a: { b: 1 } }); o.a.b = 2; console.log(o.a.b);</code> ماذا يطبع؟", "<code>const o = Object.freeze({ a: { b: 1 } }); o.a.b = 2; console.log(o.a.b);</code> What does it print?",
      [["1", "1"], ["2", "2"], ["undefined", "undefined"], ["يرمي TypeError", "It throws a TypeError"]], 1,
      "التجميد سطحي: الكائن <code>o.a</code> نفسه لم يُجمَّد فيُعدَّل.",
      "Freezing is shallow: the object <code>o.a</code> itself was not frozen so it can be modified."),
     Q("ما ناتج <code>const o = {}; Object.defineProperty(o, &quot;x&quot;, { value: 1 }); console.log(Object.keys(o), o.x);</code>؟", "What does <code>const o = {}; Object.defineProperty(o, &quot;x&quot;, { value: 1 }); console.log(Object.keys(o), o.x);</code> print?",
      [["[&quot;x&quot;] 1", "[\"x\"] 1"], ["[] 1", "[] 1"], ["[] undefined", "[] undefined"], ["TypeError", "TypeError"]], 1,
      "الحقول غير المذكورة افتراضها <code>false</code>، فالخاصية غير قابلة للعدّ لكنها قابلة للقراءة.",
      "Omitted fields default to <code>false</code>, so the property is non-enumerable but still readable.")]),

  "ajs-10": E(
    [dp("Proxy وReflect: اعتراض العمليات الأساسية", "Proxy and Reflect: intercepting fundamental operations",
      [`الـ <code>Proxy</code> يلفّ كائنًا هدفًا ويعرّف مصائد (traps) على العمليات الداخلية: <code>get</code> و <code>set</code> و <code>has</code> و <code>deleteProperty</code> و <code>ownKeys</code> و <code>apply</code> و <code>construct</code> وغيرها. ما لا يُعرَّف له مصيدة يُمرَّر تلقائيًا إلى الهدف. و <code>Reflect</code> يوفّر نفس العمليات كدوال، فهو الطريقة الصحيحة لتمرير السلوك الافتراضي.`, C10,
        `لماذا <code>Reflect.get(t, k, receiver)</code> وليس <code>t[k]</code>؟ لأن المعامل <code>receiver</code> يجعل <code>this</code> داخل أي getter موروث هي الوكيل لا الهدف، فتمرّ العمليات الداخلية بالمصائد أيضًا. وللمصيدة <code>set</code> وجب إعادة <code>true</code> وإلا رُمي <code>TypeError</code> في الوضع الصارم.`,
        `للمصائد <i>ثوابت</i> (invariants) يفرضها المحرك: مثلًا لا يمكن للمصيدة <code>get</code> أن تُرجع قيمة مختلفة لخاصية الهدف غير القابلة للإعداد والكتابة. وتتعارض الوكلاء مع الحقول الخاصة <code>#</code> لأنها مربوطة بالكائن الحقيقي. تعتمد عليه أنظمة التفاعل كـ Vue 3، وأدوات الاعتراض والتسجيل والتحقق.`],
      [`A <code>Proxy</code> wraps a target object and defines traps on its internal operations: <code>get</code>, <code>set</code>, <code>has</code>, <code>deleteProperty</code>, <code>ownKeys</code>, <code>apply</code>, <code>construct</code> and more. Any operation without a trap is forwarded to the target automatically. <code>Reflect</code> offers the same operations as functions, making it the right way to forward default behavior.`, C10,
        `Why <code>Reflect.get(t, k, receiver)</code> rather than <code>t[k]</code>? The <code>receiver</code> argument makes <code>this</code> inside any inherited getter the proxy rather than the target, so internal operations also pass through the traps. The <code>set</code> trap must return <code>true</code> or a <code>TypeError</code> is thrown in strict mode.`,
        `Traps have <i>invariants</i> enforced by the engine: for instance a <code>get</code> trap cannot report a different value for a non-configurable, non-writable target property. Proxies conflict with <code>#</code> private fields because those are tied to the real object. It underpins reactivity systems like Vue 3 and tools for interception, logging and validation.`])],
    [iq("junior", "ما هو الـ Proxy ومتى تستخدمه؟", "What is a Proxy and when would you use it?",
        "كائن وسيط يعترض العمليات على كائن آخر (قراءة، كتابة، حذف...) فيتيح التحقق من القيم، والتسجيل، وقيمًا افتراضية، وتتبّع التغيير للتفاعل. أستخدمه عند الحاجة إلى سلوك مركزي دون تعديل الكائن الأصلي.",
        "An intermediary object that intercepts operations on another object (read, write, delete...), enabling validation, logging, default values and change tracking for reactivity. I use it when I need centralized behavior without modifying the original object."),
      iq("junior", "ما دور <code>Reflect</code> مع الـ Proxy؟", "What role does <code>Reflect</code> play with Proxy?",
        "<code>Reflect</code> يقدّم السلوك الافتراضي لكل مصيدة بنفس اسمها (<code>Reflect.get</code> و <code>Reflect.set</code>...) فنمرّر العملية للهدف بشكل صحيح بدل إعادة كتابتها، ويعيد قيمًا منطقية بدل رمي أخطاء في بعضها.",
        "<code>Reflect</code> provides each trap's default behavior under the same name (<code>Reflect.get</code>, <code>Reflect.set</code>...) so we forward the operation to the target correctly instead of re-implementing it, and it returns booleans instead of throwing in some cases."),
      iq("mid", "ماذا يحدث لو أرجعت مصيدة <code>set</code> القيمة <code>false</code>؟", "What happens if a <code>set</code> trap returns <code>false</code>?",
        "في الوضع الصارم (الوحدات والكلاسات) يُرمى <code>TypeError</code> لأن الكتابة فشلت، وفي غير الصارم تفشل بصمت. ولهذا نعيد دائمًا نتيجة <code>Reflect.set</code> أو <code>true</code> عند النجاح.",
        "In strict mode (modules and classes) a <code>TypeError</code> is thrown because the write failed, and in sloppy mode it fails silently. That is why we always return the result of <code>Reflect.set</code> or <code>true</code> on success."),
      iq("mid", "كيف تبني كائنًا يُسجّل كل قراءة، أو يُرجع قيمة افتراضية للمفاتيح الناقصة؟", "How do you build an object that logs every read or returns defaults for missing keys?",
        "نُنشئ <code>Proxy</code> بمصيدة <code>get</code> تسجّل المفتاح ثم تعيد <code>Reflect.get</code> أو القيمة الافتراضية إن لم يكن المفتاح موجودًا (<code>k in t</code>). نتجاهل مفاتيح الرموز مثل <code>Symbol.toPrimitive</code> كي لا نكسر التحويلات الداخلية.",
        "Create a <code>Proxy</code> with a <code>get</code> trap that logs the key and returns <code>Reflect.get</code> or the default when the key is missing (<code>k in t</code>). Skip symbol keys such as <code>Symbol.toPrimitive</code> so internal conversions are not broken."),
      iq("senior", "ما حدود الـ Proxy: الأداء والهوية والحقول الخاصة والمصفوفات؟", "What are Proxy's limits: performance, identity, private fields, arrays?",
        "كل وصول يمر بدالة، فهو أبطأ ويعطّل تحسينات المحرك. هوية الوكيل تختلف عن الهدف (<code>proxy !== target</code>) فتفشل المقارنات والـ <code>WeakMap</code> بالمفتاح الأصلي. الحقول الخاصة والكائنات المضمّنة ذات الفتحات الداخلية (<code>Map</code> و <code>Date</code>) ترمي <code>TypeError</code> إن استُدعي أسلوبها بـ <code>this</code> = وكيل إلا إن ربطناها بالهدف. ومصفوفة داخل وكيل تولّد مصائد كثيرة (<code>length</code> وفهارس).",
        "Every access goes through a function, so it is slower and defeats engine optimizations. A proxy's identity differs from its target (<code>proxy !== target</code>) so comparisons and a <code>WeakMap</code> keyed by the original fail. Private fields and built-ins with internal slots (<code>Map</code>, <code>Date</code>) throw a <code>TypeError</code> if their methods are called with <code>this</code> as a proxy unless we bind them to the target. An array behind a proxy fires many traps (<code>length</code> and indexes).")],
    [mdn("Reference/Global_Objects/Proxy", "Proxy على MDN", "MDN: Proxy"), mdn("Reference/Global_Objects/Reflect", "Reflect على MDN", "MDN: Reflect"), jsi("proxy", "javascript.info: Proxy وReflect", "javascript.info: Proxy and Reflect")],
    [Q("<code>class Box { #v = 1; get v() { return this.#v; } } const p = new Proxy(new Box(), {}); p.v;</code> ماذا يحدث؟", "<code>class Box { #v = 1; get v() { return this.#v; } } const p = new Proxy(new Box(), {}); p.v;</code> What happens?",
      [["يعيد 1", "It returns 1"], ["يعيد undefined", "It returns undefined"], ["يرمي TypeError", "It throws a TypeError"], ["يرمي SyntaxError", "It throws a SyntaxError"]], 2,
      "الـ getter يعمل بـ <code>this</code> = الوكيل وليس للوكيل الحقل الخاص <code>#v</code> فيُرمى <code>TypeError</code>.",
      "The getter runs with <code>this</code> as the proxy, and the proxy does not have the private field <code>#v</code>, so a <code>TypeError</code> is thrown."),
     Q("في الوضع الصارم، ماذا يحدث إذا أعادت مصيدة <code>set</code> القيمة <code>false</code>؟", "In strict mode, what happens if a <code>set</code> trap returns <code>false</code>?",
      [["تنجح الكتابة بصمت", "The write succeeds silently"], ["يُرمى TypeError", "A TypeError is thrown"], ["تُتجاهل المصيدة", "The trap is ignored"], ["تُكتب القيمة على الوكيل", "The value is written on the proxy"]], 1,
      "القيمة <code>false</code> تعني فشل العملية، والكتابة الصارمة الفاشلة ترمي <code>TypeError</code>.",
      "<code>false</code> signals failure, and a failed strict-mode write throws a <code>TypeError</code>.")]),

  "ajs-11": E(
    [dp("بروتوكولا المكرِّر والقابل للتكرار", "The iterator and iterable protocols",
      [`بروتوكول القابل للتكرار: كائن له أسلوب <code>[Symbol.iterator]()</code> يعيد مكرِّرًا. بروتوكول المكرِّر: كائن له <code>next()</code> يعيد <code>{ value, done }</code>. المصفوفات والنصوص و <code>Map</code> و <code>Set</code> و <code>arguments</code> قابلة للتكرار، والكائنات العادية لا.`, C11,
        `<code>for...of</code> والـ spread <code>[...x]</code> والتفكيك <code>const [a] = x</code> و <code>Array.from</code> و <code>Promise.all</code> و <code>new Map(x)</code> كلها تستهلك هذا البروتوكول نفسه. وإذا خرجت الحلقة مبكرًا (<code>break</code> أو <code>return</code> أو خطأ) أو توقف التفكيك قبل النهاية، استدعت اللغة <code>return()</code> على المكرِّر إن وُجد، وهو مكان التنظيف كإغلاق ملف.`,
        `ميزة التصميم الكبرى هي الكسل: المكرِّر ينتج القيمة التالية عند الطلب، فيمكن تمثيل تسلسلات ضخمة أو لا نهائية بذاكرة ثابتة. والمكرِّرات المبنية في اللغة قابلة للتكرار أيضًا (<code>[Symbol.iterator]() { return this; }</code>)، لذلك تُستهلك مرة واحدة فقط.`],
      [`The iterable protocol: an object with a <code>[Symbol.iterator]()</code> method that returns an iterator. The iterator protocol: an object with a <code>next()</code> that returns <code>{ value, done }</code>. Arrays, strings, <code>Map</code>, <code>Set</code> and <code>arguments</code> are iterable; plain objects are not.`, C11,
        `<code>for...of</code>, spread <code>[...x]</code>, destructuring <code>const [a] = x</code>, <code>Array.from</code>, <code>Promise.all</code> and <code>new Map(x)</code> all consume this same protocol. If a loop exits early (<code>break</code>, <code>return</code> or an error) or destructuring stops before the end, the language calls <code>return()</code> on the iterator if it exists, which is the place for cleanup such as closing a file.`,
        `The great design advantage is laziness: an iterator produces the next value on demand, so huge or infinite sequences can be represented with constant memory. Built-in iterators are themselves iterable (<code>[Symbol.iterator]() { return this; }</code>), which is why they can be consumed only once.`])],
    [iq("junior", "ما الفرق بين iterable و iterator؟", "What is the difference between an iterable and an iterator?",
        "الـ iterable كائن يمكن المرور عليه لأنه يملك <code>[Symbol.iterator]()</code>. والـ iterator هو الكائن الذي يعيده ذلك الأسلوب ويملك <code>next()</code>. الأول &quot;مصدر&quot; والثاني &quot;مؤشر&quot; يتقدم فوقه.",
        "An iterable is an object that can be looped over because it has <code>[Symbol.iterator]()</code>. An iterator is the object that method returns, having <code>next()</code>. The first is the &quot;source&quot;, the second is the &quot;cursor&quot; advancing over it."),
      iq("junior", "لماذا يفشل <code>for...of</code> مع كائن عادي؟", "Why does <code>for...of</code> fail on a plain object?",
        "لأن الكائن العادي لا يملك <code>[Symbol.iterator]</code> فيُرمى <code>TypeError: not iterable</code>. نستخدم <code>Object.entries(obj)</code> الذي يعيد مصفوفة قابلة للتكرار، أو نعرّف المكرِّر بأنفسنا.",
        "Because a plain object has no <code>[Symbol.iterator]</code>, so a <code>TypeError: not iterable</code> is thrown. Use <code>Object.entries(obj)</code>, which returns an iterable array, or define the iterator yourself."),
      iq("mid", "ما الفرق بين <code>for...in</code> و <code>for...of</code>؟", "What is the difference between <code>for...in</code> and <code>for...of</code>?",
        "<code>for...in</code> يعدّ مفاتيح الكائن النصية القابلة للعدّ بما فيها الموروثة (ومفاتيح المصفوفة نصوص). <code>for...of</code> يمر على قيم كائن قابل للتكرار عبر البروتوكول. لذلك استخدم <code>for...of</code> مع المصفوفات.",
        "<code>for...in</code> enumerates an object's enumerable string keys including inherited ones (and array indexes come out as strings). <code>for...of</code> walks the values of an iterable through the protocol. So use <code>for...of</code> with arrays."),
      iq("mid", "متى تُستدعى <code>return()</code> على المكرِّر؟", "When is <code>return()</code> called on an iterator?",
        "عند إنهاء الاستهلاك قبل <code>done: true</code>: <code>break</code> أو <code>return</code> أو رمي استثناء داخل <code>for...of</code>، أو تفكيك يأخذ عددًا أقل من العناصر. لا تُستدعى إن انتهى المكرِّر طبيعيًا. تُستخدم لتحرير الموارد.",
        "When consumption ends before <code>done: true</code>: <code>break</code>, <code>return</code> or a throw inside <code>for...of</code>, or destructuring that takes fewer elements. It is not called if the iterator finishes naturally. It is used to release resources."),
      iq("senior", "كيف تصمّم مكرِّرًا كسولًا قابلًا لإعادة الاستهلاك؟", "How do you design a lazy iterator that can be consumed again?",
        "نفصل القابل للتكرار عن المكرِّر: <code>[Symbol.iterator]()</code> ينشئ مكرِّرًا جديدًا بحالته الخاصة في كل مرة (كما في <code>range</code> أعلاه)، فيمكن لعدة حلقات التكرار بالتوازي. أما إعادة <code>this</code> فتجعله أحادي الاستهلاك. ونضيف <code>return()</code> للتنظيف، ونتجنب الحالة المشتركة في الكلاس.",
        "Separate the iterable from the iterator: <code>[Symbol.iterator]()</code> creates a fresh iterator with its own state each time (as in the <code>range</code> above), so multiple loops can iterate concurrently. Returning <code>this</code> makes it single-use. Add <code>return()</code> for cleanup and avoid shared state in the class.")],
    [mdn("Reference/Iteration_protocols", "بروتوكولات التكرار على MDN", "MDN: Iteration protocols"), jsi("iterable", "javascript.info: الكائنات القابلة للتكرار", "javascript.info: Iterables")],
    [Q("ما ناتج <code>for (const x of { a: 1 }) {}</code>؟", "What happens with <code>for (const x of { a: 1 }) {}</code>?",
      [["يمر على المفتاح a", "It visits the key a"], ["لا يفعل شيئًا", "It does nothing"], ["يرمي TypeError: غير قابل للتكرار", "It throws a TypeError: not iterable"], ["يمر على القيمة 1", "It visits the value 1"]], 2,
      "الكائن الحرفي لا يملك <code>Symbol.iterator</code> فلا يصلح لـ <code>for...of</code>.",
      "An object literal has no <code>Symbol.iterator</code>, so it is not valid for <code>for...of</code>."),
     Q("ما قيمة <code>a</code> في <code>const [a] = new Set([5, 6]);</code>؟", "What is <code>a</code> in <code>const [a] = new Set([5, 6]);</code>?",
      [["5", "5"], ["6", "6"], ["[5, 6]", "[5, 6]"], ["TypeError لأن Set ليس مصفوفة", "A TypeError because Set is not an array"]], 0,
      "التفكيك المصفوفي يعمل مع أي قابل للتكرار، و <code>Set</code> يحافظ على ترتيب الإدراج.",
      "Array destructuring works with any iterable, and <code>Set</code> preserves insertion order.")]),
};
