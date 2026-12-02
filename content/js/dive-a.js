// Deep-dive layer for the JavaScript track, lessons 01-13 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const M = "https://developer.mozilla.org/en-US/docs/Web/JavaScript/";
const J = "https://javascript.info/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const p = (x) => `<p>${x}</p>`;
const mdn = (path, ar, en) => ({ s: "MDN", u: M + path, t: D(ar, en) });
const jsi = (path, ar, en) => ({ s: "JSI", u: J + path, t: D(ar, en) });

const C01 = pre(`<script src="app.js" defer></script>
<script src="ads.js" async></script>
<script type="module" src="main.js"></script>`);
const C02 = pre(`const fns = [];
for (var i = 0; i < 3; i++) fns.push(() => i);
console.log(fns.map((f) => f())); // [3, 3, 3]

const gns = [];
for (let j = 0; j < 3; j++) gns.push(() => j);
console.log(gns.map((f) => f())); // [0, 1, 2]

{
  // console.log(x); // ReferenceError: x is in its temporal dead zone
  let x = 1;
}`);
const C03 = pre(`const a = { tags: ["x"], meta: { n: 1 } };
const shallow = { ...a };
const deep = structuredClone(a);
a.meta.n = 99;
console.log(shallow.meta.n); // 99, same inner object
console.log(deep.meta.n);    // 1

console.log(0.1 + 0.2 === 0.3);                    // false
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true
console.log(2n ** 64n);                            // 18446744073709551616n`);
const C04 = pre(`console.log(null == undefined, null == 0); // true false
console.log("" == 0, "0" == false, [] == "");  // true true true
console.log([1] == 1, [1, 2] == "1,2");       // true true

let a = null;
a ??= 5;   // assigns only if a is null/undefined
a ||= 7;   // assigns only if a is falsy (a stays 5)
a &&= a * 2; // assigns only if a is truthy
console.log(a); // 10`);
const C05 = pre(`function label(code) {
  switch (code) {
    case 200:
    case 201:
      return "ok";        // two cases share one branch
    case 404:
      return "missing";
    default:
      return "other";
  }
}
const handlers = { 200: () => "ok", 404: () => "missing" };
const run = (c) => (handlers[c] ?? (() => "other"))();
console.log(label(201), run(404), run(500)); // ok missing other`);
const C06 = pre(`const list = [10, 20, 30];
for (const i in list) console.log(typeof i);  // "string" x3
for (const v of list) console.log(v);        // 10 20 30

outer: for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    if (c === 2) continue outer; // jump to the next r
    if (r === 2) break outer;    // leave both loops
  }
}`);
const C07 = pre(`console.log(typeof hoisted, typeof notYet); // function undefined
function hoisted() {}
var notYet = function () {};

function counter() {
  let n = 0;
  return () => ++n;   // the returned function keeps n alive
}
const a = counter(), b = counter();
a(); a();
console.log(a(), b()); // 3 1`);
const C08 = pre(`let calls = 0;
const next = () => ++calls;
function f(id = next(), tag = "t" + id) { return [id, tag]; }
console.log(f(), f(), f(7)); // [1,"t1"] [2,"t2"] [7,"t7"]
console.log(calls);          // 2, the default ran only twice

function area({ w = 1, h = 1 } = {}) { return w * h; }
console.log(area(), area({ w: 4 })); // 1 4
console.log(((a, b = 1, c) => 0).length); // 1, counts params before the first default`);
const C09 = pre(`function bad() {
  return
  { ok: true };
}
console.log(bad()); // undefined, a semicolon is inserted after return

function good() {
  return { ok: true };
}

function parse(s) {
  const n = Number(s);
  if (Number.isNaN(n)) return { ok: false, error: "NaN" };
  return { ok: true, value: n };
}
const { ok, value } = parse("42");`);
const C10 = pre(`const timer = {
  secs: 0,
  startBad() { setInterval(function () { this.secs++; }, 1000); }, // this is not timer
  start() { setInterval(() => { this.secs++; }, 1000); },           // lexical this
};

const pt = () => ({ x: 1 });        // parentheses return an object literal
const wrong = () => { x: 1 };       // a block with a label, returns undefined
const user = { name: "A", hi: () => this.name }; // arrow as method: no own this
console.log(typeof pt, wrong());`);
const C11 = pre(`const a = [1, 2, 3];
const alias = a;
const copy = [...a];
alias.push(4);
console.log(a.length, copy.length); // 4 3

const holes = [1, , 3];
console.log(holes.length, 1 in holes); // 3 false
holes.forEach((v) => console.log(v));  // visits 1 and 3 only

const nums = [3, 1, 2];
console.log(nums.toSorted(), nums); // [1,2,3] [3,1,2], not mutated
nums.length = 1;
console.log(nums); // [3]`);
const C12 = pre(`const cart = [{ p: 5, q: 2 }, { p: 3, q: 1 }];
const total = cart.reduce((sum, it) => sum + it.p * it.q, 0);
console.log(total); // 13

const byId = [["a", 1], ["b", 2]].reduce((acc, [k, v]) => ({ ...acc, [k]: v }), {});
console.log(byId); // { a: 1, b: 2 }

console.log([[1, 2], [3]].flatMap((x) => x)); // [1, 2, 3]
console.log(["10", "10", "10"].map(Number));  // [10, 10, 10]
console.log([].reduce((a, b) => a + b, 0));   // 0
// [].reduce((a, b) => a + b);  // TypeError: no initial value`);
const C13 = pre(`const k = "role";
const u = { id: 1, [k]: "admin", "full-name": "Ann" };
console.log(u.role, u["full-name"]);

const o = { b: 1, 2: "x", a: 1, 1: "y" };
console.log(Object.keys(o)); // ["1","2","b","a"], integer keys first

const proto = { greet() { return "hi " + this.name; } };
const child = Object.create(proto);
child.name = "Sam";
console.log(child.greet(), "greet" in child, Object.hasOwn(child, "greet")); // hi Sam true false

const frozen = Object.freeze({ inner: { n: 1 } });
frozen.inner.n = 2;  // allowed, freeze is shallow
console.log(frozen.inner.n); // 2`);

export const DEEP = {
  "js-01": {
    deep: [
      { t: D("أين تعمل JavaScript ومتى تُحمَّل", "Where JavaScript runs and when it loads"),
        html: D(
          p("المحرّك (مثل V8) يفهم لغة ECMAScript فقط. أما <code>document</code> و<code>window</code> و<code>console</code> فهي واجهات يقدّمها المتصفح (البيئة المضيفة) وليست من اللغة نفسها، ولذلك تعمل نفس اللغة في Node.js بواجهات مختلفة.") +
          p("سكربت كلاسيكي بلا سمات يوقف تحليل HTML أثناء التحميل والتنفيذ. <code>defer</code> يحمّل بالتوازي وينفّذ بعد اكتمال التحليل وبترتيب الظهور. <code>async</code> ينفّذ فور وصول الملف بلا ضمان للترتيب. أما <code>type=&quot;module&quot;</code> فيتصرف كـ <code>defer</code> افتراضيًا وله نطاق مستقل.") + C01 +
          p("لهذا يفشل <code>document.querySelector(&quot;#app&quot;)</code> داخل سكربت في <code>head</code> بلا <code>defer</code>: العنصر لم يُبنَ بعد فتكون النتيجة <code>null</code>."),
          "<p>The engine (such as V8) only understands the ECMAScript language. <code>document</code>, <code>window</code> and <code>console</code> are APIs supplied by the browser (the host environment), not by the language itself, which is why the same language runs in Node.js with different APIs.</p>" +
          "<p>A classic script with no attributes blocks HTML parsing while it downloads and runs. <code>defer</code> downloads in parallel and runs after parsing finishes, in document order. <code>async</code> runs as soon as the file arrives, with no ordering guarantee. <code>type=&quot;module&quot;</code> behaves like <code>defer</code> by default and has its own scope.</p>" + C01 +
          "<p>That is why <code>document.querySelector(&quot;#app&quot;)</code> fails inside a <code>head</code> script without <code>defer</code>: the element is not built yet, so the result is <code>null</code>.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين JavaScript و ECMAScript؟", "What is the difference between JavaScript and ECMAScript?"),
        a: D(p("ECMAScript هو المواصفة التي تحدد اللغة (ECMA-262)، وJavaScript هي التنفيذ الأشهر لها مع واجهات المتصفح مثل DOM. تصدر المواصفة نسخة سنوية، ويحدد لجنة TC39 ما يدخل فيها عبر مراحل."), p("ECMAScript is the specification that defines the language (ECMA-262), and JavaScript is its best-known implementation together with browser APIs such as the DOM. The spec ships a yearly edition, and the TC39 committee decides what enters it through staged proposals.")) },
      { lv: "junior", q: D("ما الفرق بين <code>defer</code> و <code>async</code>؟", "What is the difference between <code>defer</code> and <code>async</code>?"),
        a: D(p("كلاهما لا يحجب التحليل أثناء التحميل. <code>defer</code> ينفّذ بعد انتهاء تحليل المستند وبترتيب السكربتات، فيناسب الكود المعتمد على DOM. <code>async</code> ينفّذ حال وصوله بترتيب غير مضمون، فيناسب سكربتات مستقلة كالتحليلات."), p("Neither blocks parsing while downloading. <code>defer</code> runs after the document is parsed and keeps script order, so it suits DOM-dependent code. <code>async</code> runs as soon as it arrives in no guaranteed order, so it suits independent scripts such as analytics.")) },
      { lv: "mid", q: D("هل JavaScript مفسَّرة أم مترجمة؟", "Is JavaScript interpreted or compiled?"),
        a: D(p("المحركات الحديثة تجمع الاثنين: تحلل الكود إلى شجرة، وتولّد bytecode وتنفذه بمفسّر، ثم تترجم الأجزاء الساخنة إلى كود آلة بمترجم JIT مع إمكانية التراجع عند فشل الافتراضات. فالسؤال عن اللغة لا عن طريقة التنفيذ."), p("Modern engines combine both: they parse code into a tree, generate bytecode and run it in an interpreter, then compile hot paths to machine code with a JIT and can deoptimize when assumptions fail. Interpreted versus compiled describes an implementation, not the language.")) },
      { lv: "mid", q: D("ماذا يغيّر <code>type=&quot;module&quot;</code> في سلوك السكربت؟", "What does <code>type=&quot;module&quot;</code> change about a script?"),
        a: D(p("يصبح للملف نطاق خاص فلا تتسرب المتغيرات إلى النطاق العام، ويعمل في الوضع الصارم تلقائيًا، ويدعم <code>import</code> و <code>export</code>، ويؤجَّل كـ <code>defer</code>، ويُنفَّذ مرة واحدة مهما تكرر استيراده."), p("The file gets its own scope so variables do not leak into the global scope, it runs in strict mode automatically, supports <code>import</code> and <code>export</code>, is deferred like <code>defer</code>, and is evaluated once however many times it is imported.")) },
      { lv: "senior", q: D("لماذا يُقال إن JavaScript أحادية الخيط وكيف يعمل المتصفح مع ذلك دون أن يتجمد؟", "Why is JavaScript called single-threaded, and how does the browser stay responsive anyway?"),
        a: D(p("كودك يعمل على خيط واحد مع مكدس استدعاءات واحد. المؤقتات والشبكة وغيرها تُنفَّذ خارج هذا الخيط في البيئة المضيفة، وتعود نتائجها كمهام في الطابور تعالجها حلقة الأحداث عندما يفرغ المكدس. أي حلقة طويلة متزامنة تجمّد الصفحة لأنها تمنع العرض."), p("Your code runs on one thread with one call stack. Timers, networking and the like run outside that thread in the host, and their results return as queued tasks that the event loop processes once the stack is empty. Any long synchronous loop freezes the page because it blocks rendering.")) },
    ],
    refs: [
      mdn("Guide/Introduction", "مقدمة دليل JavaScript على MDN", "MDN JavaScript Guide: Introduction"),
      jsi("script-async-defer", "javascript.info: السكربتات async و defer", "javascript.info: Scripts, async, defer"),
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script", t: D("عنصر script على MDN", "MDN: the script element") },
    ],
    quiz: [
      Q("سكربت في <code>head</code> بلا سمات يحتوي <code>document.querySelector(&quot;#app&quot;).textContent = &quot;x&quot;</code> والعنصر <code>#app</code> موجود في <code>body</code> أسفله. ما النتيجة وما أفضل علاج؟",
        "A script in the <code>head</code> with no attributes runs <code>document.querySelector(&quot;#app&quot;).textContent = &quot;x&quot;</code>, and <code>#app</code> is in the <code>body</code> below it. What happens and what is the best fix?",
        [["تُرمى TypeError لأن النتيجة null؛ العلاج إضافة defer", "A TypeError is thrown because the result is null; fix by adding defer"],
         ["يُنشأ العنصر تلقائيًا؛ لا يلزم علاج", "The element is created automatically; no fix needed"],
         ["تُرمى TypeError؛ العلاج إضافة async لأنه ينتظر الصفحة", "A TypeError is thrown; fix by adding async because it waits for the page"],
         ["يعيد undefined بصمت ولا يحدث خطأ", "It silently returns undefined and no error occurs"]], 0,
        "العنصر لم يُحلَّل بعد فيعيد البحث null وتفشل الإسناد إلى خاصية. <code>defer</code> يؤجل التنفيذ لما بعد التحليل، أما <code>async</code> فلا ينتظر الصفحة ويعتمد على سباق التوقيت.",
        "The element has not been parsed yet, so the lookup returns null and assigning to its property throws. <code>defer</code> postpones execution until parsing finishes, while <code>async</code> does not wait for the page and depends on timing."),
      Q("الملف <code>a.js</code> يحتوي <code>var x = 1;</code> وحُمّل بـ <code>type=&quot;module&quot;</code>، ثم سكربت كلاسيكي <code>b.js</code> يطبع <code>typeof x</code>. ما الناتج؟",
        "<code>a.js</code> contains <code>var x = 1;</code> and is loaded with <code>type=&quot;module&quot;</code>, then a classic script <code>b.js</code> prints <code>typeof x</code>. What is the output?",
        [["&quot;number&quot;", "\"number\""],
         ["&quot;undefined&quot;", "\"undefined\""],
         ["ReferenceError", "ReferenceError"],
         ["&quot;object&quot;", "\"object\""]], 1,
        "المتغير داخل الوحدة محصور في نطاقها ولا يصير خاصية على <code>window</code>. و<code>typeof</code> على اسم غير معرَّف لا يرمي خطأ بل يعيد النص undefined.",
        "A variable inside a module stays in the module scope and does not become a <code>window</code> property. And <code>typeof</code> on an undeclared name does not throw; it returns the string undefined."),
    ],
  },

  "js-02": {
    deep: [
      { t: D("نطاق الكتلة، المنطقة الميتة، ونسخة لكل دورة", "Block scope, the temporal dead zone, and a fresh binding per iteration"),
        html: D(
          p("<code>var</code> محصور بالدالة ويُرفَع مع قيمة <code>undefined</code>. أما <code>let</code> و<code>const</code> فمحصوران بالكتلة، ويُرفعان أيضًا لكن يبقيان غير قابلين للقراءة من بداية الكتلة حتى سطر التصريح، وتسمى هذه الفترة المنطقة الميتة الزمنية (TDZ) وقراءتها ترمي <code>ReferenceError</code>.") + C02 +
          p("في حلقة <code>for</code> مع <code>let</code> ينشئ المحرك ربطًا جديدًا في كل دورة ويمرّر إليه القيمة الحالية، لذلك تلتقط الدوال المنشأة داخل الحلقة قيمًا مختلفة. و<code>const</code> يمنع إعادة الإسناد فقط ولا يجمّد الكائن المشار إليه."),
          "<p><code>var</code> is function-scoped and hoisted with the value <code>undefined</code>. <code>let</code> and <code>const</code> are block-scoped and are also hoisted, but they stay unreadable from the start of the block until the declaration line. That window is the temporal dead zone (TDZ), and reading inside it throws <code>ReferenceError</code>.</p>" + C02 +
          "<p>In a <code>for</code> loop with <code>let</code>, the engine creates a new binding for every iteration and copies the current value into it, so functions created inside the loop capture different values. And <code>const</code> only forbids reassignment; it does not freeze the object it points to.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>var</code> و <code>let</code> و <code>const</code>؟", "What is the difference between <code>var</code>, <code>let</code> and <code>const</code>?"),
        a: D(p("<code>var</code> بنطاق الدالة ويسمح بإعادة التصريح. <code>let</code> بنطاق الكتلة ويمنع إعادة التصريح في نفس النطاق. <code>const</code> مثل <code>let</code> مع منع إعادة الإسناد. الممارسة الشائعة: <code>const</code> افتراضيًا و<code>let</code> عند الحاجة وتجنّب <code>var</code>."), p("<code>var</code> is function-scoped and allows redeclaration. <code>let</code> is block-scoped and forbids redeclaring in the same scope. <code>const</code> is like <code>let</code> but forbids reassignment. Common practice is <code>const</code> by default, <code>let</code> when needed, and avoiding <code>var</code>.")) },
      { lv: "junior", q: D("هل يمكن تعديل مصفوفة معرَّفة بـ <code>const</code>؟", "Can you modify an array declared with <code>const</code>?"),
        a: D(p("نعم، لأن <code>const</code> يثبّت الربط بين الاسم والمرجع لا محتوى الكائن. يمكنك <code>push</code> وتغيير العناصر، لكن <code>arr = []</code> يرمي خطأ. وللتجميد استخدم <code>Object.freeze</code> مع العلم أنه سطحي."), p("Yes, because <code>const</code> fixes the binding between the name and the reference, not the object contents. You can <code>push</code> and change items, but <code>arr = []</code> throws. To freeze, use <code>Object.freeze</code>, remembering it is shallow.")) },
      { lv: "mid", q: D("ما هي المنطقة الميتة الزمنية ولماذا وُجدت؟", "What is the temporal dead zone and why does it exist?"),
        a: D(p("هي الفترة بين دخول النطاق وتنفيذ تصريح <code>let</code> أو <code>const</code> يكون فيها الاسم محجوزًا لكن غير مهيأ. وُجدت لتحويل الاستخدام قبل التصريح من قيمة <code>undefined</code> صامتة إلى خطأ صريح، ولجعل <code>const</code> منطقيًا."), p("It is the span between entering a scope and executing the <code>let</code> or <code>const</code> declaration, where the name is reserved but uninitialized. It exists to turn use-before-declaration from a silent <code>undefined</code> into a loud error, and to make <code>const</code> meaningful.")) },
      { lv: "mid", q: D("هل المتغير المعرَّف بـ <code>var</code> في النطاق العام يطابق <code>let</code> من ناحية <code>window</code>؟", "Does a top-level <code>var</code> behave like <code>let</code> regarding <code>window</code>?"),
        a: D(p("لا. في سكربت كلاسيكي يصبح <code>var</code> العام خاصية على <code>window</code>، أما <code>let</code> و<code>const</code> فيعيشان في بيئة تصريحات عامة ولا يظهران على <code>window</code>. وفي الوحدات (modules) لا يتسرب أي منهما."), p("No. In a classic script a top-level <code>var</code> becomes a property of <code>window</code>, while <code>let</code> and <code>const</code> live in a global declarative environment and do not show up on <code>window</code>. In modules, neither leaks.")) },
      { lv: "senior", q: D("كيف تفسّر لماذا تطبع حلقة <code>var</code> مع <code>setTimeout</code> نفس القيمة وكيف تصلحها بطريقتين؟", "Explain why a <code>var</code> loop with <code>setTimeout</code> prints the same value, and give two fixes."),
        a: D(p("هناك ربط واحد للمتغير على مستوى الدالة تشاركه كل الدوال، وعندما تُنفَّذ المؤقتات تكون الحلقة قد انتهت فيحمل القيمة النهائية. الحلان: استخدام <code>let</code> للحصول على ربط لكل دورة، أو لف الجسم بدالة فورية تمرر القيمة كوسيط."), p("There is a single function-level binding shared by all the callbacks, and by the time the timers fire the loop has finished, so it holds the final value. Two fixes: use <code>let</code> to get a binding per iteration, or wrap the body in an immediately invoked function that receives the value as an argument.")) },
    ],
    refs: [
      mdn("Reference/Statements/let", "تعليمة let على MDN", "MDN: the let statement"),
      mdn("Reference/Statements/const", "تعليمة const على MDN", "MDN: the const statement"),
      jsi("variables", "javascript.info: المتغيرات", "javascript.info: Variables"),
    ],
    quiz: [
      Q("ما ناتج الكود التالي؟ <code>for (let i = 0; i &lt; 3; i++) { setTimeout(() =&gt; console.log(i)); i++; }</code>",
        "What does this code print? <code>for (let i = 0; i &lt; 3; i++) { setTimeout(() =&gt; console.log(i)); i++; }</code>",
        [["0 ثم 2", "0 then 2"], ["1 ثم 3", "1 then 3"], ["3 ثم 3", "3 then 3"], ["0 ثم 1 ثم 2", "0 then 1 then 2"]], 1,
        "لكل دورة ربط خاص بها، والدالة تقرأ ربط دورتها بعد أن عدّله <code>i++</code> داخل الجسم: الدورة الأولى 0 تصبح 1، ثم تُنسخ إلى ربط جديد وتزيد إلى 2، وفي الدورة الثانية تصبح 3.",
        "Each iteration has its own binding, and the callback reads its iteration's binding after the in-body <code>i++</code> changed it: the first iteration's 0 becomes 1, which is copied into a new binding and incremented to 2, and in the second iteration it becomes 3."),
      Q("ما نتيجة الكود؟ <code>let x = 1; { console.log(x); let x = 2; }</code>",
        "What is the result of this code? <code>let x = 1; { console.log(x); let x = 2; }</code>",
        [["يطبع 1", "Prints 1"], ["يطبع undefined", "Prints undefined"], ["يرمي ReferenceError", "Throws ReferenceError"], ["يرمي SyntaxError لإعادة التصريح", "Throws SyntaxError for redeclaration"]], 2,
        "تصريح <code>let x</code> داخل الكتلة يحجب الـ <code>x</code> الخارجية في كامل الكتلة، فتكون القراءة قبل سطر التصريح داخل المنطقة الميتة. ولا يُعدّ ذلك إعادة تصريح لأن النطاقين مختلفان.",
        "The inner <code>let x</code> shadows the outer <code>x</code> across the whole block, so the read before the declaration line falls in the dead zone. It is not a redeclaration because the scopes differ."),
    ],
  },

  "js-03": {
    deep: [
      { t: D("القيمة مقابل المرجع، ودقة الأرقام", "Value versus reference, and number precision"),
        html: D(
          p("القيم الأولية (نص، رقم، منطقي، <code>null</code>، <code>undefined</code>، <code>Symbol</code>، <code>BigInt</code>) غير قابلة للتعديل وتُقارن بقيمتها. الكائنات والمصفوفات والدوال تُقارن بالمرجع، فـ <code>{} === {}</code> خطأ. النسخ بالانتشار <code>...</code> سطحي: يعيد استخدام الكائنات الداخلية، بينما <code>structuredClone</code> ينسخ بعمق.") + C03 +
          p("الأرقام في JavaScript تخزَّن بصيغة الفاصلة العائمة ثنائية (64 بت)، لذلك لا تمثَّل كسور عشرية كثيرة بدقة، ولا تُحفظ الأعداد الصحيحة بأمان بعد <code>Number.MAX_SAFE_INTEGER</code>. للمبالغ المالية استخدم أعدادًا صحيحة بأصغر وحدة، وللأعداد الضخمة <code>BigInt</code> ولا يُخلط مع <code>Number</code> في العمليات."),
          "<p>Primitive values (string, number, boolean, <code>null</code>, <code>undefined</code>, <code>Symbol</code>, <code>BigInt</code>) are immutable and compared by value. Objects, arrays and functions are compared by reference, so <code>{} === {}</code> is false. Copying with spread <code>...</code> is shallow: it reuses inner objects, while <code>structuredClone</code> copies deeply.</p>" + C03 +
          "<p>JavaScript numbers are stored as 64-bit binary floating point, so many decimal fractions are not represented exactly, and integers are not safe beyond <code>Number.MAX_SAFE_INTEGER</code>. For money use integers in the smallest unit, and for huge integers use <code>BigInt</code>, which cannot be mixed with <code>Number</code> in arithmetic.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما هي الأنواع الأولية في JavaScript؟", "What are the primitive types in JavaScript?"),
        a: D(p("سبعة: <code>string</code> و<code>number</code> و<code>bigint</code> و<code>boolean</code> و<code>undefined</code> و<code>null</code> و<code>symbol</code>. وما سواها كائنات. الأولية غير قابلة للتعديل وتُمرَّر بالقيمة."), p("Seven: <code>string</code>, <code>number</code>, <code>bigint</code>, <code>boolean</code>, <code>undefined</code>, <code>null</code> and <code>symbol</code>. Everything else is an object. Primitives are immutable and passed by value.")) },
      { lv: "junior", q: D("كيف تتحقق أن قيمة ما مصفوفة؟", "How do you check that a value is an array?"),
        a: D(p("استخدم <code>Array.isArray(v)</code>. لا ينفع <code>typeof</code> لأنه يعيد <code>object</code> للمصفوفات والكائنات العادية و<code>null</code>، و<code>instanceof</code> قد يفشل مع مصفوفات قادمة من iframe آخر."), p("Use <code>Array.isArray(v)</code>. <code>typeof</code> does not help because it returns <code>object</code> for arrays, plain objects and <code>null</code>, and <code>instanceof</code> can fail for arrays coming from another iframe.")) },
      { lv: "mid", q: D("لماذا <code>0.1 + 0.2 !== 0.3</code> وكيف تقارن الكسور؟", "Why is <code>0.1 + 0.2 !== 0.3</code>, and how do you compare fractions?"),
        a: D(p("لأن 0.1 و0.2 لا تمثَّلان تمامًا في النظام الثنائي فيتراكم خطأ صغير. تقارن بفرق مقبول: <code>Math.abs(a - b) &lt; Number.EPSILON</code> للأرقام قرب الواحد، أو تعمل بأعداد صحيحة (قروش بدل جنيهات) ثم تقسم عند العرض."), p("Because 0.1 and 0.2 cannot be represented exactly in binary, a tiny error accumulates. Compare with a tolerance: <code>Math.abs(a - b) &lt; Number.EPSILON</code> for numbers near one, or work in integers (cents instead of dollars) and divide only for display.")) },
      { lv: "mid", q: D("ما الفرق بين <code>Object.is</code> و <code>===</code>؟", "How does <code>Object.is</code> differ from <code>===</code>?"),
        a: D(p("يختلفان في حالتين فقط: <code>NaN === NaN</code> خطأ بينما <code>Object.is(NaN, NaN)</code> صحيح، و<code>0 === -0</code> صحيح بينما <code>Object.is(0, -0)</code> خطأ. فيما عدا ذلك يتطابقان."), p("They differ in only two cases: <code>NaN === NaN</code> is false while <code>Object.is(NaN, NaN)</code> is true, and <code>0 === -0</code> is true while <code>Object.is(0, -0)</code> is false. Otherwise they agree.")) },
      { lv: "senior", q: D("متى تستخدم <code>structuredClone</code> بدل الانتشار أو <code>JSON.parse(JSON.stringify())</code>؟", "When would you use <code>structuredClone</code> instead of spread or <code>JSON.parse(JSON.stringify())</code>?"),
        a: D(p("عندما تحتاج نسخة عميقة. هو يحافظ على <code>Date</code> و<code>Map</code> و<code>Set</code> والمراجع الدائرية، بينما JSON يحوّل <code>Date</code> إلى نص ويحذف <code>undefined</code> والدوال ويفشل مع الدوائر. لكنه يرمي خطأ مع الدوال ولا ينقل الـ prototype."), p("When you need a deep copy. It preserves <code>Date</code>, <code>Map</code>, <code>Set</code> and circular references, while JSON turns <code>Date</code> into a string, drops <code>undefined</code> and functions, and fails on cycles. It throws on functions though and does not carry over prototypes.")) },
    ],
    refs: [
      mdn("Data_structures", "هياكل البيانات وأنواعها على MDN", "MDN: JavaScript data types and data structures"),
      jsi("types", "javascript.info: أنواع البيانات", "javascript.info: Data types"),
    ],
    quiz: [
      Q("ما ناتج الكود؟ <code>const a = { n: { v: 1 } }; const b = { ...a }; b.n.v = 2; console.log(a.n.v);</code>",
        "What does this code print? <code>const a = { n: { v: 1 } }; const b = { ...a }; b.n.v = 2; console.log(a.n.v);</code>",
        [["1 لأن الانتشار ينسخ كل شيء", "1 because spread copies everything"], ["2 لأن الانتشار سطحي ويشارك الكائن الداخلي", "2 because spread is shallow and shares the inner object"], ["undefined", "undefined"], ["يرمي TypeError", "Throws TypeError"]], 1,
        "الانتشار ينسخ مفاتيح المستوى الأول فقط، فتشير <code>b.n</code> و<code>a.n</code> إلى كائن واحد. للنسخ العميق استعمل <code>structuredClone</code>.",
        "Spread copies only the first-level keys, so <code>b.n</code> and <code>a.n</code> point to the same object. Use <code>structuredClone</code> for a deep copy."),
      Q("ما ناتج <code>console.log(0.1 * 3 === 0.3, 9007199254740993 === 9007199254740992)</code>؟",
        "What does <code>console.log(0.1 * 3 === 0.3, 9007199254740993 === 9007199254740992)</code> print?",
        [["true true", "true true"], ["false false", "false false"], ["false true", "false true"], ["true false", "true false"]], 2,
        "<code>0.1 * 3</code> تعطي 0.30000000000000004 فالمقارنة خطأ. والعدد 9007199254740993 يتجاوز أكبر عدد صحيح آمن فيُقرَّب عند التحليل إلى 9007199254740992 فتصبح المقارنة صحيحة.",
        "<code>0.1 * 3</code> gives 0.30000000000000004, so that comparison is false. The literal 9007199254740993 exceeds the largest safe integer and is rounded when parsed to 9007199254740992, so the second comparison is true."),
    ],
  },

  "js-04": {
    deep: [
      { t: D("كيف يقرر <code>==</code> وما الذي يضيفه الإسناد المنطقي", "How <code>==</code> decides, and what logical assignment adds"),
        html: D(
          p("<code>==</code> يطبق خوارزمية تحويل: <code>null</code> و<code>undefined</code> يتساويان فيما بينهما فقط ولا يساويان أي قيمة أخرى. إن كان أحد الطرفين رقمًا والآخر نصًا يتحول النص إلى رقم، والمنطقي يتحول إلى رقم، والكائن يتحول إلى قيمة أولية عبر <code>valueOf</code> ثم <code>toString</code>. ولهذا تظهر نتائج مثل <code>[] == &quot;&quot;</code> صحيحة.") + C04 +
          p("وبعد أن يتسلل <code>&gt;=</code> إلى الأرقام فإنه لا يستخدم خوارزمية <code>==</code>: <code>null &gt;= 0</code> صحيحة لأن <code>null</code> يتحول إلى 0 في المقارنة العلاقية، مع أن <code>null == 0</code> خطأ."),
          "<p><code>==</code> runs a coercion algorithm: <code>null</code> and <code>undefined</code> equal only each other and nothing else. If one side is a number and the other a string, the string becomes a number; a boolean becomes a number; an object becomes a primitive through <code>valueOf</code> then <code>toString</code>. That is why results like <code>[] == &quot;&quot;</code> come out true.</p>" + C04 +
          "<p>Relational operators do not use the <code>==</code> algorithm: <code>null &gt;= 0</code> is true because <code>null</code> becomes 0 in a relational comparison, even though <code>null == 0</code> is false.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>==</code> و <code>===</code>؟", "What is the difference between <code>==</code> and <code>===</code>?"),
        a: D(p("<code>===</code> يقارن النوع والقيمة دون تحويل. <code>==</code> يحوّل الأنواع قبل المقارنة فيعطي نتائج مفاجئة. الأفضل <code>===</code> دائمًا، والاستثناء المعروف <code>x == null</code> لفحص <code>null</code> و<code>undefined</code> معًا."), p("<code>===</code> compares type and value without conversion. <code>==</code> converts types before comparing and gives surprising results. Prefer <code>===</code> always, with the known exception <code>x == null</code> to test <code>null</code> and <code>undefined</code> together.")) },
      { lv: "junior", q: D("ما الفرق بين <code>i++</code> و <code>++i</code>؟", "What is the difference between <code>i++</code> and <code>++i</code>?"),
        a: D(p("كلاهما يزيد المتغير بواحد. <code>i++</code> يعيد القيمة القديمة ثم يزيد، أما <code>++i</code> فيزيد ثم يعيد القيمة الجديدة. يظهر الفرق فقط عندما تُستخدم النتيجة داخل تعبير."), p("Both add one to the variable. <code>i++</code> returns the old value and then increments, while <code>++i</code> increments and then returns the new value. The difference shows only when the result is used inside an expression.")) },
      { lv: "mid", q: D("ما الذي يفعله <code>?.</code> وكيف يختلف عن فحص صريح؟", "What does <code>?.</code> do and how does it differ from an explicit check?"),
        a: D(p("يوقف سلسلة الوصول ويعيد <code>undefined</code> إن كان ما قبله <code>null</code> أو <code>undefined</code>، ولا يتحقق من القيم falsy الأخرى مثل 0. وهو يقصّر باقي السلسلة كلها، فلا تُقيَّم الوسائط في <code>a?.f(g())</code> إذا كان <code>a</code> فارغًا."), p("It stops the access chain and returns <code>undefined</code> when what precedes it is <code>null</code> or <code>undefined</code>, and it does not react to other falsy values like 0. It short-circuits the rest of the chain, so the arguments in <code>a?.f(g())</code> are not evaluated when <code>a</code> is nullish.")) },
      { lv: "mid", q: D("متى يكون <code>||=</code> خطأ ويلزم <code>??=</code>؟", "When is <code>||=</code> wrong and <code>??=</code> needed?"),
        a: D(p("عندما تكون القيم الصحيحة مثل 0 أو النص الفارغ أو <code>false</code> مقبولة. <code>opts.retries ||= 3</code> يستبدل 0 المقصود بـ 3، بينما <code>opts.retries ??= 3</code> يملأ القيمة فقط إن كانت <code>null</code> أو <code>undefined</code>."), p("When legitimate values such as 0, an empty string or <code>false</code> must be kept. <code>opts.retries ||= 3</code> replaces an intentional 0 with 3, while <code>opts.retries ??= 3</code> fills it only when it is <code>null</code> or <code>undefined</code>.")) },
      { lv: "senior", q: D("لماذا يسمى <code>&amp;&amp;</code> و<code>||</code> عاملي تقصير وما فائدة ذلك عمليًا؟", "Why are <code>&amp;&amp;</code> and <code>||</code> called short-circuit operators, and why does it matter?"),
        a: D(p("لا يُقيَّم الطرف الأيمن إذا كان الأيسر كافيًا لتحديد النتيجة، وهما يعيدان أحد المعاملين نفسه لا قيمة منطقية. تستفيد منهما في الحماية <code>user &amp;&amp; user.name</code> وفي القيم الافتراضية، لكن آثارهما الجانبية في الطرف الأيمن قد لا تحدث أبدًا."), p("The right operand is not evaluated when the left one already decides the result, and they return one of the operands themselves rather than a boolean. You use them for guards like <code>user &amp;&amp; user.name</code> and for defaults, but side effects in the right operand may never happen.")) },
    ],
    refs: [
      mdn("Equality_comparisons_and_sameness", "مقارنات المساواة على MDN", "MDN: Equality comparisons and sameness"),
      mdn("Reference/Operators", "مرجع العوامل على MDN", "MDN: Operators reference"),
      jsi("operators", "javascript.info: العوامل الأساسية", "javascript.info: Basic operators"),
    ],
    quiz: [
      Q("ما ناتج <code>console.log(null == 0, null &gt;= 0)</code>؟",
        "What does <code>console.log(null == 0, null &gt;= 0)</code> print?",
        [["false true", "false true"], ["true true", "true true"], ["false false", "false false"], ["true false", "true false"]], 0,
        "<code>==</code> لا يحوّل <code>null</code> إلى رقم فهو يساوي <code>undefined</code> فقط. أما <code>&gt;=</code> فيحوّل <code>null</code> إلى 0 فتصبح <code>0 &gt;= 0</code> صحيحة.",
        "<code>==</code> does not turn <code>null</code> into a number; it equals only <code>undefined</code>. But <code>&gt;=</code> converts <code>null</code> to 0, so <code>0 &gt;= 0</code> is true."),
      Q("ما قيمة <code>a</code> و<code>b</code> بعد: <code>let a = 1; const b = a++ + ++a;</code>",
        "What are <code>a</code> and <code>b</code> after: <code>let a = 1; const b = a++ + ++a;</code>",
        [["a = 3, b = 4", "a = 3, b = 4"], ["a = 2, b = 3", "a = 2, b = 3"], ["a = 3, b = 3", "a = 3, b = 3"], ["a = 2, b = 4", "a = 2, b = 4"]], 0,
        "يُقيَّم التعبير من اليسار: <code>a++</code> يعيد 1 وتصبح <code>a</code> 2، ثم <code>++a</code> تجعلها 3 وتعيد 3. المجموع 1 + 3 = 4.",
        "The expression is evaluated left to right: <code>a++</code> yields 1 and <code>a</code> becomes 2, then <code>++a</code> makes it 3 and yields 3. The sum is 1 + 3 = 4."),
    ],
  },

  "js-05": {
    deep: [
      { t: D("<code>switch</code> بالتفصيل وبدائل الشروط المتشعبة", "<code>switch</code> in detail, and alternatives to deep branching"),
        html: D(
          p("<code>switch</code> يقارن بالمساواة الصارمة <code>===</code>، فالنص <code>&quot;1&quot;</code> لا يطابق <code>case 1</code>. وبعد أول تطابق يستمر التنفيذ في الحالات التالية (fallthrough) حتى يصادف <code>break</code> أو <code>return</code>. يمكن استغلال ذلك لدمج حالات، لكنه مصدر أخطاء إن نُسي <code>break</code>.") + C05 +
          p("ولتقليل التفرّع: استخدم الخروج المبكر (guard clauses) لتبقى الحالة الطبيعية غير متداخلة، أو جدول بحث (كائن أو <code>Map</code>) يربط المفتاح بالدالة. تذكّر أن <code>[]</code> و<code>&quot;0&quot;</code> قيمتان truthy، فالشرط <code>if (list)</code> لا يختبر الفراغ؛ استخدم <code>list.length</code>."),
          "<p><code>switch</code> compares with strict equality <code>===</code>, so the string <code>&quot;1&quot;</code> does not match <code>case 1</code>. After the first match, execution continues into the following cases (fallthrough) until a <code>break</code> or <code>return</code>. You can exploit this to merge cases, but a forgotten <code>break</code> is a classic bug.</p>" + C05 +
          "<p>To reduce branching, use early exits (guard clauses) so the normal path stays unnested, or a lookup table (an object or <code>Map</code>) that maps a key to a function. Remember that <code>[]</code> and <code>&quot;0&quot;</code> are truthy, so <code>if (list)</code> does not test emptiness; use <code>list.length</code>.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("لماذا ننسى <code>break</code> في <code>switch</code> ومشكلته؟", "What goes wrong when you forget <code>break</code> in a <code>switch</code>?"),
        a: D(p("يستمر التنفيذ إلى الحالة التالية وما بعدها دون فحص شرطها حتى نهاية الـ <code>switch</code> أو أول <code>break</code>. النتيجة تنفيذ شيفرة لا تخص القيمة. يُستعمل عن قصد فقط لدمج حالات متتالية ويُعلَّق عليه."), p("Execution falls through into the next case and beyond without testing its condition, until the end of the <code>switch</code> or the first <code>break</code>. The result is running code that does not belong to the value. It is used on purpose only to group consecutive cases, and should be commented.")) },
      { lv: "junior", q: D("ما القيم التي تُعدّ falsy؟", "Which values are falsy?"),
        a: D(p("ثماني قيم: <code>false</code> و<code>0</code> و<code>-0</code> و<code>0n</code> و<code>&quot;&quot;</code> و<code>null</code> و<code>undefined</code> و<code>NaN</code>. كل ما عداها truthy بما فيها <code>[]</code> و<code>{}</code> و<code>&quot;0&quot;</code> و<code>&quot;false&quot;</code>."), p("Eight values: <code>false</code>, <code>0</code>, <code>-0</code>, <code>0n</code>, <code>&quot;&quot;</code>, <code>null</code>, <code>undefined</code> and <code>NaN</code>. Everything else is truthy, including <code>[]</code>, <code>{}</code>, <code>&quot;0&quot;</code> and <code>&quot;false&quot;</code>.")) },
      { lv: "mid", q: D("ما هو نمط الخروج المبكر ولماذا يحسّن القراءة؟", "What is the guard-clause pattern and why does it improve readability?"),
        a: D(p("تفحص الحالات الشاذة في أول الدالة وتعيد أو ترمي فورًا، فيبقى المسار الطبيعي في المستوى الأول بلا <code>else</code> متداخل. يقلل عمق التداخل ويجعل الشروط المسبقة واضحة في مكان واحد."), p("You check the abnormal cases at the top of the function and return or throw right away, so the normal path stays at the top level with no nested <code>else</code>. It reduces nesting depth and keeps preconditions visible in one place.")) },
      { lv: "mid", q: D("متى تفضّل جدول بحث على <code>switch</code> أو سلسلة <code>if</code>؟", "When do you prefer a lookup table over <code>switch</code> or an <code>if</code> chain?"),
        a: D(p("عندما تكون الحالات مفاتيح بسيطة تُطابق قيمًا أو دوالًا، فالجدول بيانات يمكن إضافة عنصر إليه دون تعديل المنطق، ويسهل اختباره. ولاحظ استخدام <code>Object.hasOwn</code> أو <code>Map</code> لتجنب مفاتيح مثل <code>toString</code> الموروثة."), p("When the cases are simple keys mapping to values or functions: the table is data you can extend without changing the logic, and it is easy to test. Use <code>Object.hasOwn</code> or a <code>Map</code> to avoid inherited keys such as <code>toString</code>.")) },
      { lv: "senior", q: D("ما المقصود بـ <code>switch (true)</code> وما محاذيره؟", "What is <code>switch (true)</code> and what are its pitfalls?"),
        a: D(p("نمط يضع تعبيرات منطقية في <code>case</code> ليحاكي سلسلة <code>if</code> متتابعة. ينجح لأن المقارنة <code>===</code> مع <code>true</code>، لكن الشرط يجب أن يكون <code>true</code> بالضبط لا مجرد truthy، وأي حالة تسبق غيرها تحجبها."), p("A pattern that puts boolean expressions in <code>case</code> to emulate an <code>if</code> chain. It works because the comparison is <code>===</code> against <code>true</code>, but the condition must be exactly <code>true</code>, not merely truthy, and an earlier case shadows later ones.")) },
    ],
    refs: [
      mdn("Reference/Statements/switch", "تعليمة switch على MDN", "MDN: the switch statement"),
      jsi("ifelse", "javascript.info: الشروط if و ?", "javascript.info: Conditional branching: if, ?"),
    ],
    quiz: [
      Q("ما ناتج الكود؟ <code>const x = &quot;1&quot;; switch (x) { case 1: console.log(&quot;one&quot;); break; default: console.log(&quot;other&quot;); }</code>",
        "What does this code print? <code>const x = &quot;1&quot;; switch (x) { case 1: console.log(&quot;one&quot;); break; default: console.log(&quot;other&quot;); }</code>",
        [["one", "one"], ["other", "other"], ["one ثم other", "one then other"], ["لا شيء", "Nothing"]], 1,
        "<code>switch</code> يستخدم <code>===</code> فلا يطابق النص <code>&quot;1&quot;</code> الرقم 1، فينتقل التنفيذ إلى <code>default</code>.",
        "<code>switch</code> uses <code>===</code>, so the string <code>&quot;1&quot;</code> does not match the number 1 and execution goes to <code>default</code>."),
      Q("ما ناتج <code>console.log(Boolean([]), [] == false)</code>؟",
        "What does <code>console.log(Boolean([]), [] == false)</code> print?",
        [["false true", "false true"], ["true false", "true false"], ["true true", "true true"], ["false false", "false false"]], 2,
        "المصفوفة كائن فهي truthy في <code>Boolean</code>. أما في <code>==</code> فيتحول <code>false</code> إلى 0 والمصفوفة الفارغة إلى النص الفارغ ثم إلى 0 فتتساويان. هذا يبين أن truthy لا تعني <code>== true</code>.",
        "An array is an object, so it is truthy under <code>Boolean</code>. In <code>==</code>, <code>false</code> becomes 0 and the empty array becomes the empty string and then 0, so they are equal. This shows truthy does not mean <code>== true</code>."),
    ],
  },

  "js-06": {
    deep: [
      { t: D("اختيار الحلقة الصحيحة والخروج منها", "Choosing the right loop and leaving it"),
        html: D(
          p("<code>for...of</code> يمر على قيم أي كائن قابل للتكرار (مصفوفة، نص، <code>Map</code>، <code>Set</code>). <code>for...in</code> يمر على أسماء الخصائص القابلة للعد بما فيها الموروثة، وتأتي دائمًا نصوصًا حتى في المصفوفات، لذا لا يُنصح به للمصفوفات. أما <code>break</code> و<code>continue</code> فلا يعملان داخل دالة رد النداء الخاصة بـ <code>forEach</code>، ويلزم <code>for...of</code> أو <code>some</code>/<code>every</code>.") + C06 +
          p("انتبه إلى <code>await</code>: داخل <code>for...of</code> داخل دالة <code>async</code> تتنفذ الدورات بالتتابع، أما <code>forEach(async ...)</code> فيطلق كل الدورات معًا ولا ينتظرها أحد."),
          "<p><code>for...of</code> walks the values of any iterable (array, string, <code>Map</code>, <code>Set</code>). <code>for...in</code> walks enumerable property names, inherited ones included, and they always arrive as strings even for arrays, so it is not recommended for arrays. <code>break</code> and <code>continue</code> do not work inside a <code>forEach</code> callback; you need <code>for...of</code> or <code>some</code>/<code>every</code>.</p>" + C06 +
          "<p>Watch <code>await</code>: inside <code>for...of</code> in an <code>async</code> function the iterations run in sequence, while <code>forEach(async ...)</code> starts them all at once and nobody waits for them.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>for...in</code> و <code>for...of</code>؟", "What is the difference between <code>for...in</code> and <code>for...of</code>?"),
        a: D(p("<code>for...in</code> يعطي مفاتيح الخصائص (نصوصًا) بما فيها الموروثة القابلة للعد. <code>for...of</code> يعطي القيم من كائن قابل للتكرار. للمصفوفات والنصوص استخدم <code>for...of</code>، وللكائنات العادية استخدم <code>Object.keys</code> أو <code>Object.entries</code>."), p("<code>for...in</code> gives property keys (as strings), including inherited enumerable ones. <code>for...of</code> gives values from an iterable. Use <code>for...of</code> for arrays and strings, and <code>Object.keys</code> or <code>Object.entries</code> for plain objects.")) },
      { lv: "junior", q: D("متى يختلف <code>do...while</code> عن <code>while</code>؟", "When does <code>do...while</code> differ from <code>while</code>?"),
        a: D(p("<code>do...while</code> يفحص الشرط بعد تنفيذ الجسم، فيعمل مرة واحدة على الأقل حتى لو كان الشرط خطأ من البداية. <code>while</code> يفحص أولًا وقد لا ينفّذ الجسم أبدًا. مثال مناسب: طلب إدخال حتى يصح."), p("<code>do...while</code> tests the condition after the body, so it runs at least once even if the condition is false from the start. <code>while</code> tests first and may never run the body. A fitting example is prompting until the input is valid.")) },
      { lv: "mid", q: D("كيف تخرج من حلقة متداخلة دفعة واحدة؟", "How do you exit nested loops in one go?"),
        a: D(p("باستخدام تسمية على الحلقة الخارجية و<code>break label</code>، أو بنقل الحلقتين إلى دالة والعودة منها بـ <code>return</code>. الخيار الثاني أوضح عادة. التسمية مع <code>continue label</code> تنتقل لدورة الحلقة الخارجية التالية."), p("Put a label on the outer loop and use <code>break label</code>, or move both loops into a function and <code>return</code> from it. The second option is usually clearer. A label with <code>continue label</code> jumps to the next iteration of the outer loop.")) },
      { lv: "mid", q: D("لماذا لا يوقف <code>return</code> داخل <code>forEach</code> الحلقة؟", "Why does <code>return</code> inside <code>forEach</code> not stop the loop?"),
        a: D(p("لأن <code>return</code> ينهي استدعاء دالة رد النداء الحالية فقط، و<code>forEach</code> يستدعيها لكل عنصر بعد ذلك. لإيقاف مبكر استخدم <code>for...of</code> مع <code>break</code> أو <code>some</code> أو <code>find</code>."), p("Because <code>return</code> only ends the current callback call, and <code>forEach</code> then calls it for the next element. For an early stop use <code>for...of</code> with <code>break</code>, or <code>some</code> or <code>find</code>.")) },
      { lv: "senior", q: D("كيف تنفّذ طلبات غير متزامنة داخل حلقة بالتتابع وبالتوازي؟", "How do you run async calls in a loop sequentially versus in parallel?"),
        a: D(p("بالتتابع: <code>for...of</code> مع <code>await</code> داخل دالة <code>async</code>. بالتوازي: <code>Promise.all(items.map(fn))</code> الذي يطلق الجميع ثم ينتظرهم. تجنب <code>forEach(async ...)</code> لأنه لا يعيد وعدًا ينتظره المستدعي، وقيّد التوازي إن كان العدد كبيرًا."), p("Sequentially: <code>for...of</code> with <code>await</code> inside an <code>async</code> function. In parallel: <code>Promise.all(items.map(fn))</code>, which starts everything and then waits. Avoid <code>forEach(async ...)</code> because it returns no promise for the caller to await, and limit concurrency if the count is large.")) },
    ],
    refs: [
      mdn("Guide/Loops_and_iteration", "الحلقات والتكرار على MDN", "MDN: Loops and iteration"),
      jsi("while-for", "javascript.info: الحلقات while و for", "javascript.info: Loops: while and for"),
    ],
    quiz: [
      Q("ما ناتج <code>for (const k in [&quot;a&quot;, &quot;b&quot;]) console.log(typeof k)</code>؟",
        "What does <code>for (const k in [&quot;a&quot;, &quot;b&quot;]) console.log(typeof k)</code> print?",
        [["number مرتين", "number twice"], ["string مرتين", "string twice"], ["string ثم number", "string then number"], ["undefined مرتين", "undefined twice"]], 1,
        "<code>for...in</code> يعيد أسماء الخصائص، وهي نصوص دائمًا، فالفهارس تأتي <code>&quot;0&quot;</code> و<code>&quot;1&quot;</code>. لذا <code>k + 1</code> مثلًا يلصق نصًا.",
        "<code>for...in</code> returns property names, which are always strings, so the indices arrive as <code>&quot;0&quot;</code> and <code>&quot;1&quot;</code>. That is why <code>k + 1</code>, for example, concatenates."),
      Q("ما ترتيب الطباعة؟ <code>[1, 2].forEach(async (n) =&gt; { await null; console.log(n); }); console.log(&quot;done&quot;);</code>",
        "What is the print order? <code>[1, 2].forEach(async (n) =&gt; { await null; console.log(n); }); console.log(&quot;done&quot;);</code>",
        [["1 ثم 2 ثم done", "1, 2, then done"], ["done ثم 1 ثم 2", "done, then 1, then 2"], ["done ثم 2 ثم 1", "done, then 2, then 1"], ["1 ثم done ثم 2", "1, then done, then 2"]], 1,
        "كل دالة async تعلّق عند <code>await</code> وتعيد وعدًا، و<code>forEach</code> لا ينتظره، فيصل <code>done</code> أولًا ثم تُستأنف الدالتان بالترتيب كمهام صغيرة.",
        "Each async callback suspends at <code>await</code> and returns a promise that <code>forEach</code> ignores, so <code>done</code> prints first and then the two callbacks resume in order as microtasks."),
    ],
  },

  "js-07": {
    deep: [
      { t: D("رفع الدوال، التعبيرات، والإغلاق", "Function hoisting, expressions, and closures"),
        html: D(
          p("تصريح الدالة <code>function f() {}</code> يُرفع كاملًا بجسمه فيمكن استدعاؤه قبل سطره. أما تعبير الدالة <code>var f = function () {}</code> فيُرفع اسمه فقط بقيمة <code>undefined</code>، فيرمي استدعاؤه المبكر <code>TypeError</code>، ومع <code>let</code>/<code>const</code> يرمي <code>ReferenceError</code>.") + C07 +
          p("الإغلاق (closure) أن تحتفظ الدالة بإشارة إلى البيئة التي أُنشئت فيها، لا بنسخة من القيم. لذلك تعيش المتغيرات ما دامت الدالة حية، ولكل استدعاء لـ <code>counter</code> بيئة مستقلة. وهو أساس الحالة الخاصة والتطبيق الجزئي و<code>memoization</code>، وسبب شائع لتسرب الذاكرة إن أُمسكت بيانات كبيرة بلا حاجة."),
          "<p>A function declaration <code>function f() {}</code> is hoisted whole with its body, so it can be called before its line. A function expression <code>var f = function () {}</code> hoists only the name with the value <code>undefined</code>, so an early call throws <code>TypeError</code>, and with <code>let</code>/<code>const</code> it throws <code>ReferenceError</code>.</p>" + C07 +
          "<p>A closure means a function keeps a reference to the environment where it was created, not a copy of the values. So the variables live as long as the function does, and each call to <code>counter</code> has its own environment. This underlies private state, partial application and <code>memoization</code>, and is a common cause of memory leaks when large data is captured needlessly.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين تصريح الدالة وتعبير الدالة؟", "What is the difference between a function declaration and a function expression?"),
        a: D(p("التصريح له اسم ويُرفع بالكامل فيُستدعى قبل تعريفه. التعبير يُسند إلى متغير أو يُمرَّر كقيمة ولا يُستدعى قبل تنفيذ سطره. التعبيرات مناسبة لدوال رد النداء ولتقييد النطاق."), p("A declaration has a name and is hoisted entirely, so it can be called before it is defined. An expression is assigned to a variable or passed as a value and cannot be called before its line runs. Expressions suit callbacks and scoping.")) },
      { lv: "junior", q: D("ماذا تعيد دالة لا تحتوي <code>return</code>؟", "What does a function with no <code>return</code> give back?"),
        a: D(p("تعيد <code>undefined</code>. وكذلك <code>return;</code> بلا قيمة. لذلك يطبع <code>console.log(f())</code> القيمة <code>undefined</code> إن كانت <code>f</code> تطبع فقط دون أن تعيد شيئًا."), p("It returns <code>undefined</code>, and so does a bare <code>return;</code>. That is why <code>console.log(f())</code> prints <code>undefined</code> when <code>f</code> only logs and returns nothing.")) },
      { lv: "mid", q: D("اشرح الإغلاق (closure) بمثال عملي.", "Explain closures with a practical example."),
        a: D(p("دالة <code>counter</code> تعرّف <code>let n</code> وتعيد دالة تزيدها. بعد انتهاء <code>counter</code> تبقى <code>n</code> حية لأن الدالة المُعادة تشير إلى بيئتها، ولا يستطيع الكود الخارجي الوصول إليها إلا عبرها. يُستخدم لإخفاء الحالة وإنشاء مصانع دوال."), p("A <code>counter</code> function declares <code>let n</code> and returns a function that increments it. After <code>counter</code> finishes, <code>n</code> stays alive because the returned function references its environment, and outside code can reach it only through that function. It is used to hide state and build function factories.")) },
      { lv: "mid", q: D("ما هي IIFE ولماذا استُعملت قديمًا؟", "What is an IIFE and why was it used historically?"),
        a: D(p("تعبير دالة يُستدعى فور تعريفه <code>(function () { ... })()</code>. كان يُنشئ نطاقًا خاصًا يمنع تسرب متغيرات <code>var</code> إلى النطاق العام قبل وجود الوحدات والكتل بـ <code>let</code>. ما زال مفيدًا لتنفيذ <code>async</code> في أعلى الملف الكلاسيكي."), p("A function expression invoked immediately, <code>(function () { ... })()</code>. It created a private scope that stopped <code>var</code> variables leaking into the global scope before modules and block-scoped <code>let</code> existed. It is still useful for running <code>async</code> code at the top of a classic script.")) },
      { lv: "senior", q: D("كيف تتسبب الإغلاقات في تسرب الذاكرة وكيف تتجنبه؟", "How can closures cause memory leaks and how do you avoid them?"),
        a: D(p("إذا بقيت دالة حية (مستمع حدث أو مؤقت) فهي تُبقي كل المتغيرات التي في بيئتها قابلة للوصول، قد تشمل مصفوفات أو عقد DOM كبيرة. الحل: ألغِ المستمعين والمؤقتات عند الانتهاء، ولا تلتقط أكثر مما تحتاج، وصفّر المرجع الكبير."), p("If a function stays alive (an event listener or timer), it keeps every variable in its environment reachable, possibly large arrays or DOM nodes. The fix: remove listeners and timers when done, capture no more than needed, and null out the big reference.")) },
    ],
    refs: [
      mdn("Guide/Functions", "دليل الدوال على MDN", "MDN: Functions guide"),
      mdn("Closures", "الإغلاقات على MDN", "MDN: Closures"),
      jsi("closure", "javascript.info: النطاق والإغلاق", "javascript.info: Variable scope, closure"),
    ],
    quiz: [
      Q("ما نتيجة الكود؟ <code>console.log(f()); var f = function () { return 1; };</code>",
        "What is the result of this code? <code>console.log(f()); var f = function () { return 1; };</code>",
        [["يطبع 1", "Prints 1"], ["يطبع undefined", "Prints undefined"], ["يرمي ReferenceError", "Throws ReferenceError"], ["يرمي TypeError لأن f ليست دالة", "Throws TypeError because f is not a function"]], 3,
        "<code>var f</code> يُرفع بقيمة <code>undefined</code> ولا يُسند التعبير إلا عند وصول السطر، فاستدعاء <code>undefined()</code> يرمي TypeError. لو كانت <code>let</code> لكان الخطأ ReferenceError.",
        "<code>var f</code> is hoisted as <code>undefined</code> and the expression is assigned only when its line runs, so calling <code>undefined()</code> throws a TypeError. With <code>let</code> the error would be a ReferenceError."),
      Q("ما ناتج الكود؟ <code>function mk() { let c = 0; return () =&gt; ++c; } const a = mk(), b = mk(); a(); a(); console.log(b());</code>",
        "What does this code print? <code>function mk() { let c = 0; return () =&gt; ++c; } const a = mk(), b = mk(); a(); a(); console.log(b());</code>",
        [["3", "3"], ["1", "1"], ["2", "2"], ["0", "0"]], 1,
        "كل استدعاء لـ <code>mk</code> ينشئ بيئة ومتغير <code>c</code> مستقلين، فعدّاد <code>b</code> لم يتأثر باستدعاءات <code>a</code> ويعيد 1.",
        "Each call to <code>mk</code> creates its own environment and its own <code>c</code>, so <code>b</code>'s counter is unaffected by calls to <code>a</code> and returns 1."),
    ],
  },

  "js-08": {
    deep: [
      { t: D("القيم الافتراضية، rest، وتمرير الكائنات", "Default values, rest, and passing objects"),
        html: D(
          p("القيمة الافتراضية تُحسب عند كل استدعاء وبالترتيب من اليسار، ويمكن أن تعتمد على معامل سبقها. وتُفعَّل فقط عند <code>undefined</code>، فتمرير <code>null</code> أو <code>0</code> يحافظ على القيمة الممررة. ولاستقبال خيارات كثيرة فالأفضل معامل كائن مع تفكيك وقيمة افتراضية <code>= {}</code> حتى لا يفشل الاستدعاء بلا وسائط.") + C08 +
          p("عند تمرير كائن فالذي ينسخ هو المرجع (مشاركة): تعديل خصائصه داخل الدالة يظهر خارجها، أما إعادة إسناد المعامل فلا تؤثر على المتغير الأصلي. و<code>...rest</code> مصفوفة حقيقية بخلاف <code>arguments</code>، ولا تتوفر <code>arguments</code> في الدوال السهمية."),
          "<p>A default value is evaluated on every call, left to right, and may depend on an earlier parameter. It triggers only for <code>undefined</code>, so passing <code>null</code> or <code>0</code> keeps the passed value. To accept many options, prefer one object parameter with destructuring and a default of <code>= {}</code> so a call with no arguments does not fail.</p>" + C08 +
          "<p>When you pass an object, what is copied is the reference (sharing): changing its properties inside the function shows outside, but reassigning the parameter does not affect the original variable. <code>...rest</code> is a real array unlike <code>arguments</code>, and <code>arguments</code> is not available in arrow functions.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين parameter و argument؟", "What is the difference between a parameter and an argument?"),
        a: D(p("المعامل (parameter) هو الاسم في تعريف الدالة، والوسيط (argument) هو القيمة الفعلية عند الاستدعاء. إن مرّرت وسائط أقل فالمعاملات الباقية <code>undefined</code>، وإن مرّرت أكثر فالزائد يتجاهل ما لم يُلتقط بـ rest أو <code>arguments</code>."), p("A parameter is the name in the function definition, and an argument is the actual value at the call. With fewer arguments the remaining parameters are <code>undefined</code>, and with more the extras are ignored unless captured by rest or <code>arguments</code>.")) },
      { lv: "junior", q: D("متى تُستخدم القيمة الافتراضية للمعامل؟", "When does a default parameter value apply?"),
        a: D(p("فقط عندما يكون الوسيط <code>undefined</code> أو غير ممرَّر. لا تُستخدم مع <code>null</code> ولا <code>0</code> ولا النص الفارغ ولا <code>false</code>، وهذا يختلف عن النمط القديم <code>a = a || 5</code> الذي يستبدل كل القيم falsy."), p("Only when the argument is <code>undefined</code> or missing. It does not apply to <code>null</code>, <code>0</code>, an empty string or <code>false</code>, which differs from the old <code>a = a || 5</code> pattern that replaces every falsy value.")) },
      { lv: "mid", q: D("ما الفرق بين rest و spread؟", "What is the difference between rest and spread?"),
        a: D(p("نفس الرمز <code>...</code> بدورين: rest في تعريف المعاملات أو التفكيك يجمع الباقي في مصفوفة، وspread في الاستدعاء أو الحرفيات يفرد عناصر قابلة للتكرار إلى مواضع منفصلة. rest يجب أن يكون آخر معامل."), p("The same <code>...</code> symbol with two roles: rest in a parameter list or destructuring gathers the remainder into an array, and spread in a call or literal expands an iterable into separate positions. Rest must be the last parameter.")) },
      { lv: "mid", q: D("هل JavaScript تمرر بالقيمة أم بالمرجع؟", "Does JavaScript pass by value or by reference?"),
        a: D(p("دائمًا بالقيمة، لكن قيمة الكائن هي مرجع إليه (يسمى أحيانًا call by sharing). لذا تعديل خصائص الكائن داخل الدالة يُرى خارجها، أما إسناد كائن جديد للمعامل فلا يغير المتغير الأصلي."), p("Always by value, but an object's value is a reference to it (sometimes called call by sharing). So mutating an object's properties inside the function is visible outside, while assigning a new object to the parameter does not change the original variable.")) },
      { lv: "senior", q: D("لماذا يفضّل بعضهم معاملات كائن مسمّاة على قائمة معاملات طويلة؟", "Why do many prefer a named options object over a long parameter list?"),
        a: D(p("لأن الموضع في الاستدعاء <code>f(true, null, 5)</code> غير مقروء ويسهل تبديله، بينما <code>f({ retries: 5 })</code> يوثّق نفسه، ويسمح بتجاهل ما لا نحتاج وإضافة خيارات جديدة دون كسر المستدعين. الثمن إنشاء كائن صغير ولزوم القيم الافتراضية بالتفكيك."), p("Because positions in <code>f(true, null, 5)</code> are unreadable and easy to swap, while <code>f({ retries: 5 })</code> documents itself, lets you skip what you do not need, and allows adding options without breaking callers. The cost is a small object and needing destructuring defaults.")) },
    ],
    refs: [
      mdn("Reference/Functions/Default_parameters", "المعاملات الافتراضية على MDN", "MDN: Default parameters"),
      mdn("Reference/Functions/rest_parameters", "معاملات rest على MDN", "MDN: Rest parameters"),
      jsi("function-basics", "javascript.info: أساسيات الدوال", "javascript.info: Function basics"),
    ],
    quiz: [
      Q("ما ناتج <code>function f(a, b = a * 2) { return [a, b]; } console.log(f(3, null));</code>؟",
        "What does <code>function f(a, b = a * 2) { return [a, b]; } console.log(f(3, null));</code> print?",
        [["[3, 6]", "[3, 6]"], ["[3, null]", "[3, null]"], ["[3, 0]", "[3, 0]"], ["[3, undefined]", "[3, undefined]"]], 1,
        "القيمة الافتراضية تُستخدم فقط مع <code>undefined</code>. <code>null</code> قيمة صالحة تُمرَّر كما هي.",
        "The default is used only for <code>undefined</code>. <code>null</code> is a valid value and is passed through unchanged."),
      Q("ما ناتج <code>function g(o) { o.x = 1; o = { x: 2 }; } const p = {}; g(p); console.log(p.x);</code>؟",
        "What does <code>function g(o) { o.x = 1; o = { x: 2 }; } const p = {}; g(p); console.log(p.x);</code> print?",
        [["2", "2"], ["undefined", "undefined"], ["1", "1"], ["يرمي TypeError", "Throws TypeError"]], 2,
        "<code>o.x = 1</code> يعدّل الكائن المشترك مع <code>p</code>. بعد ذلك <code>o = {...}</code> يعيد ربط المعامل المحلي فقط ولا يلمس <code>p</code>.",
        "<code>o.x = 1</code> mutates the object shared with <code>p</code>. Then <code>o = {...}</code> only rebinds the local parameter and does not touch <code>p</code>."),
    ],
  },

  "js-09": {
    deep: [
      { t: D("فخ الفاصلة المنقوطة التلقائية و<code>finally</code>", "The automatic semicolon trap and <code>finally</code>"),
        html: D(
          p("عند وجود سطر جديد مباشرة بعد <code>return</code> يُدرج المحرك فاصلة منقوطة تلقائيًا (ASI)، فتُعاد <code>undefined</code> ويصبح ما بعدها كودًا لا يُنفَّذ. ابدأ التعبير على نفس سطر <code>return</code> أو افتح القوس هناك. ولإعادة أكثر من قيمة أعد كائنًا أو مصفوفة ثم فكّكها عند الاستلام.") + C09 +
          p("وفي <code>try ... finally</code> تُحسب قيمة <code>return</code> أولًا ثم يُنفَّذ <code>finally</code> قبل مغادرة الدالة فعلًا. وإن كان في <code>finally</code> نفسها <code>return</code> فإنها تتجاوز القيمة السابقة بل وتبتلع الاستثناءات، لذلك يُتجنب."),
          "<p>When a line break comes right after <code>return</code>, the engine inserts a semicolon automatically (ASI), so <code>undefined</code> is returned and what follows becomes unreachable code. Start the expression on the same line as <code>return</code> or open the bracket there. To return more than one value, return an object or array and destructure on receipt.</p>" + C09 +
          "<p>In <code>try ... finally</code>, the <code>return</code> value is computed first and then <code>finally</code> runs before the function really exits. If <code>finally</code> itself has a <code>return</code>, it overrides the earlier value and even swallows exceptions, so it should be avoided.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("لماذا قد تعيد دالة <code>undefined</code> رغم وجود <code>return</code> فيها؟", "Why might a function return <code>undefined</code> despite having a <code>return</code>?"),
        a: D(p("أسباب شائعة: وضع القيمة في سطر جديد بعد <code>return</code> فيُدرج المحرك فاصلة منقوطة، أو مسار شرطي لا يصل إلى <code>return</code>، أو <code>return</code> داخل دالة رد نداء بدل الدالة الخارجية."), p("Common causes: putting the value on a new line after <code>return</code>, so the engine inserts a semicolon; a conditional path that never reaches a <code>return</code>; or a <code>return</code> inside a callback instead of the outer function.")) },
      { lv: "junior", q: D("كيف تُعيد أكثر من قيمة من دالة؟", "How do you return more than one value from a function?"),
        a: D(p("أعد كائنًا <code>{ ok, value }</code> أو مصفوفة <code>[a, b]</code> ثم استخدم التفكيك. الكائن أفضل عند كثرة القيم لأن الأسماء توثق المعنى، والمصفوفة مناسبة لزوج قصير مثل <code>[state, setState]</code>."), p("Return an object <code>{ ok, value }</code> or an array <code>[a, b]</code> and use destructuring. An object is better with many values because names document the meaning, and an array suits a short pair like <code>[state, setState]</code>.")) },
      { lv: "mid", q: D("ماذا يحدث لو وضعت <code>return</code> داخل <code>try</code> و<code>finally</code>؟", "What happens with a <code>return</code> inside <code>try</code> and a <code>finally</code> block?"),
        a: D(p("تُحسب قيمة <code>return</code> ثم يُنفَّذ <code>finally</code> ثم تعود الدالة بالقيمة المحسوبة، إلا إذا غيّرتها <code>finally</code> بـ <code>return</code> خاص بها أو رمت استثناء. لذلك <code>finally</code> مكان مناسب لتنظيف الموارد لا لتغيير النتيجة."), p("The <code>return</code> value is computed, then <code>finally</code> runs, then the function returns that computed value, unless <code>finally</code> overrides it with its own <code>return</code> or throws. So <code>finally</code> is the place for cleanup, not for changing the result.")) },
      { lv: "mid", q: D("ماذا تعيد دالة منشئ (مع <code>new</code>) تحتوي <code>return</code>؟", "What does a constructor called with <code>new</code> return when it contains a <code>return</code>?"),
        a: D(p("إن أعادت كائنًا فهو الناتج بدل الكائن الجديد، أما إن أعادت قيمة أولية أو لم تعد شيئًا فتُتجاهل ويُعاد الكائن المنشأ. لذلك لا تُعاد قيم أولية من المنشئات."), p("If it returns an object, that object is the result instead of the new instance; if it returns a primitive or nothing, that is ignored and the created instance is returned. So constructors should not return primitives.")) },
      { lv: "senior", q: D("متى تفضل رمي استثناء على إعادة قيمة خطأ؟", "When do you prefer throwing over returning an error value?"),
        a: D(p("ترمي عندما يكون الفشل غير متوقع أو يخرق شرطًا مسبقًا ولا يستطيع المستدعي المباشر معالجته، فينتقل الخطأ للأعلى تلقائيًا. تعيد كائن نتيجة <code>{ ok: false }</code> عندما يكون الفشل جزءًا طبيعيًا من المجال مثل فشل التحقق من مدخل، فيُجبر المستدعي على التعامل معه."), p("Throw when the failure is unexpected or breaks a precondition and the direct caller cannot handle it, so the error propagates upward automatically. Return a result object <code>{ ok: false }</code> when failure is a normal part of the domain, such as input validation, which forces the caller to deal with it.")) },
    ],
    refs: [
      mdn("Reference/Statements/return", "تعليمة return على MDN", "MDN: the return statement"),
      mdn("Reference/Lexical_grammar", "القواعد المعجمية وإدراج الفاصلة المنقوطة على MDN", "MDN: Lexical grammar and automatic semicolon insertion"),
    ],
    quiz: [
      Q("ما ناتج <code>function f() { return\n { ok: true }; } console.log(f());</code>؟",
        "What does <code>function f() { return\n { ok: true }; } console.log(f());</code> print?",
        [["{ ok: true }", "{ ok: true }"], ["undefined", "undefined"], ["يرمي SyntaxError", "Throws SyntaxError"], ["null", "null"]], 1,
        "يُدرج المحرك فاصلة منقوطة بعد <code>return</code> مباشرة فتُعاد <code>undefined</code>، ويُقرأ ما بعدها ككتلة بتسمية لا تُنفَّذ.",
        "The engine inserts a semicolon right after <code>return</code>, so <code>undefined</code> is returned, and what follows is read as a labeled block that never runs."),
      Q("ما الذي يطبعه <code>function f() { try { return &quot;try&quot;; } finally { console.log(&quot;fin&quot;); } } console.log(f());</code>؟",
        "What does <code>function f() { try { return &quot;try&quot;; } finally { console.log(&quot;fin&quot;); } } console.log(f());</code> print?",
        [["try فقط", "try only"], ["fin ثم try", "fin, then try"], ["try ثم fin", "try, then fin"], ["fin فقط", "fin only"]], 1,
        "تُحسب قيمة <code>return</code> ثم يُنفَّذ <code>finally</code> فيطبع fin، وبعدها تعود الدالة بالقيمة فيطبع <code>console.log</code> الخارجي try.",
        "The <code>return</code> value is computed, then <code>finally</code> runs and prints fin, and only after that does the function return, so the outer <code>console.log</code> prints try."),
    ],
  },

  "js-10": {
    deep: [
      { t: D("ما الذي تغيّره الدوال السهمية فعلًا", "What arrow functions really change"),
        html: D(
          p("الدالة السهمية لا تنشئ <code>this</code> ولا <code>arguments</code> خاصين بها، بل تقرأهما من النطاق المحيط وقت التعريف. لذلك تناسب دوال رد النداء داخل الدوال التي تعتمد على <code>this</code>، ولا تتأثر بـ <code>call</code> و<code>apply</code> و<code>bind</code> في تغيير <code>this</code>. وليست منشئات، فاستخدام <code>new</code> معها يرمي خطأ، ولا تملك <code>prototype</code>.") + C10 +
          p("نقطتان تُخطئ فيهما الأيدي: لإعادة كائن حرفي مباشرة لفّه بقوسين، وإلا فالأقواس المعقوصة كتلة دالة. ولا تستخدم السهم كطريقة في كائن حرفي إن احتجت <code>this</code> الكائن، لأن <code>this</code> عندها هو نطاق التعريف الخارجي."),
          "<p>An arrow function does not create its own <code>this</code> or <code>arguments</code>; it reads them from the surrounding scope at definition time. That suits callbacks inside methods that rely on <code>this</code>, and <code>call</code>, <code>apply</code> and <code>bind</code> cannot change its <code>this</code>. It is not a constructor, so <code>new</code> throws, and it has no <code>prototype</code>.</p>" + C10 +
          "<p>Two spots trip people up: to return an object literal directly, wrap it in parentheses, otherwise the braces are a function block. And do not use an arrow as a method in an object literal if you need the object as <code>this</code>, because <code>this</code> is then the outer scope at the definition site.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق الأساسي بين الدالة العادية والسهمية؟", "What is the core difference between a regular and an arrow function?"),
        a: D(p("الصيغة أقصر، لكن الفرق الجوهري أن السهمية لا تملك <code>this</code> و<code>arguments</code> و<code>prototype</code> خاصة بها ولا يمكن استخدامها مع <code>new</code>. تأخذ <code>this</code> من النطاق الذي عُرّفت فيه."), p("The syntax is shorter, but the real difference is that an arrow has no <code>this</code>, <code>arguments</code> or <code>prototype</code> of its own and cannot be used with <code>new</code>. It takes <code>this</code> from the scope where it was defined.")) },
      { lv: "junior", q: D("كيف تعيد كائنًا مباشرة من دالة سهمية مختصرة؟", "How do you return an object directly from a concise arrow function?"),
        a: D(p("لفّ الكائن بقوسين: <code>() =&gt; ({ a: 1 })</code>. بدونهما يُفسَّر <code>{ a: 1 }</code> ككتلة تحتوي تسمية <code>a:</code> وتعبيرًا، فتعيد الدالة <code>undefined</code> دون خطأ."), p("Wrap the object in parentheses: <code>() =&gt; ({ a: 1 })</code>. Without them, <code>{ a: 1 }</code> is parsed as a block containing a label <code>a:</code> and an expression, so the function returns <code>undefined</code> with no error.")) },
      { lv: "mid", q: D("لماذا لا نستخدم الدالة السهمية كطريقة (method) في كائن؟", "Why avoid an arrow function as an object method?"),
        a: D(p("لأن <code>this</code> داخلها لا يشير إلى الكائن بل إلى <code>this</code> للنطاق الخارجي (غالبًا <code>undefined</code> في الوحدات أو <code>window</code> في السكربتات). استخدم صيغة الطريقة المختصرة <code>name() {}</code>، واحتفظ بالسهم لدوال رد النداء الداخلية."), p("Because <code>this</code> inside it does not point to the object but to the outer scope's <code>this</code> (often <code>undefined</code> in modules or <code>window</code> in scripts). Use method shorthand <code>name() {}</code> and keep arrows for inner callbacks.")) },
      { lv: "mid", q: D("كيف تصل إلى وسائط الدالة السهمية دون <code>arguments</code>؟", "How do you access an arrow function's arguments without <code>arguments</code>?"),
        a: D(p("استخدم معامل rest: <code>(...args) =&gt; args.length</code>، فهو مصفوفة حقيقية تدعم <code>map</code> و<code>slice</code>. أما <code>arguments</code> داخل سهمية فيشير إلى <code>arguments</code> للدالة العادية المحيطة إن وُجدت."), p("Use a rest parameter: <code>(...args) =&gt; args.length</code>, which is a real array supporting <code>map</code> and <code>slice</code>. <code>arguments</code> inside an arrow refers to the enclosing regular function's <code>arguments</code> if there is one.")) },
      { lv: "senior", q: D("ماذا يحدث عند <code>fn.bind(obj)</code> على دالة سهمية؟", "What happens when you call <code>fn.bind(obj)</code> on an arrow function?"),
        a: D(p("تعيد دالة جديدة لكن <code>this</code> يبقى لـ <code>this</code> المعجمي الأصلي ولا يتغير، لأن السهمية لا تحمل ربط <code>this</code> قابلًا للاستبدال. وتبقى الوسائط المربوطة مسبقًا تعمل. لذلك لا تُستعمل مع <code>bind</code> لتغيير السياق."), p("It returns a new function, but <code>this</code> stays the original lexical <code>this</code> and does not change, because an arrow has no replaceable <code>this</code> binding. Pre-bound arguments still work. So it is not used with <code>bind</code> to change context.")) },
    ],
    refs: [
      mdn("Reference/Functions/Arrow_functions", "الدوال السهمية على MDN", "MDN: Arrow function expressions"),
      jsi("arrow-functions-basics", "javascript.info: أساسيات الدوال السهمية", "javascript.info: Arrow functions, the basics"),
      jsi("arrow-functions", "javascript.info: الدوال السهمية وإعادة النظر في this", "javascript.info: Arrow functions revisited"),
    ],
    quiz: [
      Q("ما ناتج <code>const o = { n: 1, f() { const a = () =&gt; this.n; return a.call({ n: 2 }); } }; console.log(o.f());</code>؟",
        "What does <code>const o = { n: 1, f() { const a = () =&gt; this.n; return a.call({ n: 2 }); } }; console.log(o.f());</code> print?",
        [["2", "2"], ["1", "1"], ["undefined", "undefined"], ["يرمي TypeError", "Throws TypeError"]], 1,
        "السهمية تأخذ <code>this</code> من <code>f</code> وهو <code>o</code>، و<code>call</code> لا يستطيع استبداله، فتُقرأ <code>o.n</code> وهي 1.",
        "The arrow takes <code>this</code> from <code>f</code>, which is <code>o</code>, and <code>call</code> cannot replace it, so <code>o.n</code> is read, which is 1."),
      Q("ما ناتج <code>const mk = () =&gt; { a: 1 }; console.log(mk());</code>؟",
        "What does <code>const mk = () =&gt; { a: 1 }; console.log(mk());</code> print?",
        [["{ a: 1 }", "{ a: 1 }"], ["1", "1"], ["undefined", "undefined"], ["SyntaxError", "SyntaxError"]], 2,
        "الأقواس المعقوصة هنا جسم دالة، و<code>a: 1</code> تسمية متبوعة بتعبير، ولا يوجد <code>return</code> فتعيد الدالة <code>undefined</code> دون خطأ. الحل <code>() =&gt; ({ a: 1 })</code>.",
        "The braces here are a function body, and <code>a: 1</code> is a label followed by an expression with no <code>return</code>, so the function returns <code>undefined</code> without an error. The fix is <code>() =&gt; ({ a: 1 })</code>."),
    ],
  },

  "js-11": {
    deep: [
      { t: D("المصفوفة كائن: مراجع وفجوات وطول قابل للكتابة", "An array is an object: references, holes and a writable length"),
        html: D(
          p("المصفوفة كائن خاص، فالإسناد <code>const b = a</code> ينسخ المرجع لا العناصر، وللنسخ السطحي استخدم الانتشار أو <code>slice</code>. والخاصية <code>length</code> قابلة للكتابة: خفضها يحذف العناصر الزائدة، ورفعها يترك فجوات. والفجوات (sparse) ليست <code>undefined</code> بل غياب خاصية، لذا تتخطاها <code>forEach</code> و<code>map</code> بينما تمر عليها <code>for...of</code> كـ <code>undefined</code>.") + C11 +
          p("ميّز بين الدوال التي تعدّل المصفوفة نفسها (<code>push</code> و<code>pop</code> و<code>splice</code> و<code>sort</code> و<code>reverse</code>) والتي تعيد نسخة (<code>slice</code> و<code>map</code> و<code>filter</code> و<code>toSorted</code> و<code>with</code>). هذا مهم عندما تُشارَك المصفوفة بين أجزاء الكود أو تُمرَّر إلى مكوّنات تعتمد على تغيّر المرجع."),
          "<p>An array is a special object, so <code>const b = a</code> copies the reference, not the elements; for a shallow copy use spread or <code>slice</code>. The <code>length</code> property is writable: lowering it deletes extra elements and raising it leaves holes. Holes (sparse slots) are not <code>undefined</code> but missing properties, so <code>forEach</code> and <code>map</code> skip them while <code>for...of</code> visits them as <code>undefined</code>.</p>" + C11 +
          "<p>Distinguish methods that mutate the array itself (<code>push</code>, <code>pop</code>, <code>splice</code>, <code>sort</code>, <code>reverse</code>) from those that return a copy (<code>slice</code>, <code>map</code>, <code>filter</code>, <code>toSorted</code>, <code>with</code>). This matters when an array is shared between parts of the code or passed to components that rely on the reference changing.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("كيف تنسخ مصفوفة؟ وهل النسخة مستقلة تمامًا؟", "How do you copy an array, and is the copy fully independent?"),
        a: D(p("<code>[...a]</code> أو <code>a.slice()</code> أو <code>Array.from(a)</code>. النسخة سطحية: العناصر الأولية مستقلة، أما الكائنات داخلها فتبقى مشتركة. للنسخ العميق استخدم <code>structuredClone(a)</code>."), p("<code>[...a]</code>, <code>a.slice()</code> or <code>Array.from(a)</code>. The copy is shallow: primitive elements are independent, while objects inside stay shared. For a deep copy use <code>structuredClone(a)</code>.")) },
      { lv: "junior", q: D("ماذا يحدث عند <code>delete arr[1]</code>؟", "What happens with <code>delete arr[1]</code>?"),
        a: D(p("يحذف الخاصية فقط فيترك فجوة ويبقى <code>length</code> كما هو، ولا تُزاح العناصر. للحذف الحقيقي استخدم <code>splice(1, 1)</code> الذي يزيل العنصر ويقلل الطول، أو <code>filter</code> لإنشاء نسخة جديدة."), p("It deletes just the property, leaving a hole while <code>length</code> stays the same, and nothing shifts. For real removal use <code>splice(1, 1)</code>, which removes the element and shortens the array, or <code>filter</code> to build a new copy.")) },
      { lv: "mid", q: D("ما الفرق بين <code>includes</code> و <code>indexOf</code>؟", "What is the difference between <code>includes</code> and <code>indexOf</code>?"),
        a: D(p("<code>includes</code> يعيد قيمة منطقية ويتعرف على <code>NaN</code> لأنه يستخدم مقارنة SameValueZero. <code>indexOf</code> يعيد الموضع أو -1 ويستخدم <code>===</code> فلا يجد <code>NaN</code> أبدًا. استخدم <code>indexOf</code> فقط عند الحاجة للموضع."), p("<code>includes</code> returns a boolean and recognizes <code>NaN</code> because it uses SameValueZero comparison. <code>indexOf</code> returns the position or -1 and uses <code>===</code>, so it never finds <code>NaN</code>. Use <code>indexOf</code> only when you need the position.")) },
      { lv: "mid", q: D("ما الفرق بين المصفوفة وكائن شبيه بالمصفوفة؟", "What is the difference between an array and an array-like object?"),
        a: D(p("الشبيه بالمصفوفة (مثل <code>NodeList</code> أو <code>arguments</code>) له <code>length</code> وفهارس لكنه لا يملك دوال <code>Array.prototype</code> كـ <code>map</code>. حوّله بـ <code>Array.from</code> أو الانتشار إن كان قابلًا للتكرار."), p("An array-like (such as a <code>NodeList</code> or <code>arguments</code>) has <code>length</code> and indices but lacks <code>Array.prototype</code> methods like <code>map</code>. Convert it with <code>Array.from</code>, or spread if it is iterable.")) },
      { lv: "senior", q: D("لماذا قد يضر تعديل مصفوفة في مكانها بتطبيق يعتمد على مقارنة المراجع؟", "Why can mutating an array in place hurt an app that relies on reference comparison?"),
        a: D(p("أطر العرض وأنماط الذاكرة المؤقتة تقارن المرجع القديم بالجديد لتكتشف التغيير. <code>push</code> يعدّل المحتوى بنفس المرجع فيبدو أن شيئًا لم يتغير فلا يُحدَّث العرض. لذا تُنشأ نسخة جديدة <code>[...list, item]</code> أو تُستخدم دوال غير معدّلة."), p("View frameworks and memoization patterns compare the old reference to the new one to detect change. <code>push</code> mutates the contents under the same reference, so it looks unchanged and the view does not update. Hence you create a new array <code>[...list, item]</code> or use non-mutating methods.")) },
    ],
    refs: [
      mdn("Reference/Global_Objects/Array", "كائن Array على MDN", "MDN: the Array object"),
      mdn("Guide/Indexed_collections", "المجموعات المفهرسة على MDN", "MDN: Indexed collections"),
      jsi("array", "javascript.info: المصفوفات", "javascript.info: Arrays"),
    ],
    quiz: [
      Q("ما ناتج <code>const a = [1, 2, 3]; const b = a; b.push(4); const c = [...a]; c.pop(); console.log(a.length, c.length);</code>؟",
        "What does <code>const a = [1, 2, 3]; const b = a; b.push(4); const c = [...a]; c.pop(); console.log(a.length, c.length);</code> print?",
        [["3 3", "3 3"], ["4 3", "4 3"], ["4 4", "4 4"], ["3 4", "3 4"]], 1,
        "<code>b</code> مرجع للمصفوفة نفسها فتصبح <code>a</code> أربعة عناصر. و<code>c</code> نسخة سطحية مستقلة، فحذف عنصر منها يتركها بثلاثة ولا يمس <code>a</code>.",
        "<code>b</code> is a reference to the same array, so <code>a</code> has four elements. <code>c</code> is an independent shallow copy, so popping from it leaves it at three and does not touch <code>a</code>."),
      Q("ما ناتج <code>console.log([NaN].indexOf(NaN), [NaN].includes(NaN))</code>؟",
        "What does <code>console.log([NaN].indexOf(NaN), [NaN].includes(NaN))</code> print?",
        [["0 true", "0 true"], ["-1 true", "-1 true"], ["-1 false", "-1 false"], ["0 false", "0 false"]], 1,
        "<code>indexOf</code> يستخدم <code>===</code> و<code>NaN !== NaN</code> فيعيد -1. أما <code>includes</code> فيستخدم SameValueZero الذي يعدّ <code>NaN</code> مساويًا لنفسه.",
        "<code>indexOf</code> uses <code>===</code> and <code>NaN !== NaN</code>, so it returns -1. <code>includes</code> uses SameValueZero, which treats <code>NaN</code> as equal to itself."),
    ],
  },

  "js-12": {
    deep: [
      { t: D("<code>reduce</code> بإتقان وفخاخ دوال المصفوفات", "Mastering <code>reduce</code> and the pitfalls of array methods"),
        html: D(
          p("<code>reduce</code> يطوي المصفوفة إلى قيمة واحدة عبر دالة تستلم المجمّع والعنصر. أعطِ دائمًا قيمة ابتدائية: بدونها يبدأ المجمّع بأول عنصر، وعلى مصفوفة فارغة يرمي <code>TypeError</code>. المجمّع قد يكون رقمًا أو كائنًا أو مصفوفة، لكن نشر الكائن <code>...acc</code> داخل كل دورة يجعل التعقيد تربيعيًا في المصفوفات الكبيرة.") + C12 +
          p("فخ معروف: <code>map</code> تمرر ثلاث وسائط (العنصر والفهرس والمصفوفة) لذلك <code>[&quot;1&quot;,&quot;2&quot;,&quot;3&quot;].map(parseInt)</code> يمرر الفهرس كأساس العدّ فتكون النتيجة <code>[1, NaN, NaN]</code>. مرّر دالة سهمية صريحة أو <code>Number</code>. وتذكر أن <code>sort</code> تعدّل المصفوفة، وأن <code>every</code> على فارغة <code>true</code> و<code>some</code> <code>false</code>."),
          "<p><code>reduce</code> folds an array into a single value through a function that receives the accumulator and the element. Always give an initial value: without it the accumulator starts as the first element, and on an empty array it throws <code>TypeError</code>. The accumulator can be a number, an object or an array, but spreading <code>...acc</code> inside every iteration makes it quadratic on large arrays.</p>" + C12 +
          "<p>A known trap: <code>map</code> passes three arguments (element, index, array), so <code>[&quot;1&quot;,&quot;2&quot;,&quot;3&quot;].map(parseInt)</code> passes the index as the radix and the result is <code>[1, NaN, NaN]</code>. Pass an explicit arrow function or <code>Number</code>. And remember that <code>sort</code> mutates the array, and that <code>every</code> on an empty array is <code>true</code> while <code>some</code> is <code>false</code>.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("متى تستخدم <code>map</code> و<code>filter</code> و<code>find</code>؟", "When do you use <code>map</code>, <code>filter</code> and <code>find</code>?"),
        a: D(p("<code>map</code> يحوّل كل عنصر وينتج مصفوفة بنفس الطول. <code>filter</code> يحتفظ بالعناصر التي تحقق الشرط ويعيد مصفوفة. <code>find</code> يعيد أول عنصر مطابق أو <code>undefined</code> ويتوقف مبكرًا. وكلها لا تعدّل الأصل."), p("<code>map</code> transforms every element and yields an array of the same length. <code>filter</code> keeps the elements passing a test and returns an array. <code>find</code> returns the first match or <code>undefined</code> and stops early. None of them mutates the original.")) },
      { lv: "junior", q: D("لماذا يعطي <code>[10, 9, 1].sort()</code> ترتيبًا غريبًا وكيف تصلحه؟", "Why does <code>[10, 9, 1].sort()</code> give a strange order and how do you fix it?"),
        a: D(p("لأن الترتيب الافتراضي يقارن العناصر كنصوص فيأتي <code>10</code> قبل <code>9</code>. مرّر دالة مقارنة <code>(a, b) =&gt; a - b</code> للأرقام. وتذكر أن <code>sort</code> تعدّل المصفوفة الأصلية، و<code>toSorted</code> تعيد نسخة."), p("Because the default order compares elements as strings, so <code>10</code> comes before <code>9</code>. Pass a comparator <code>(a, b) =&gt; a - b</code> for numbers. Remember <code>sort</code> mutates the original, while <code>toSorted</code> returns a copy.")) },
      { lv: "mid", q: D("ماذا يحدث عند <code>reduce</code> على مصفوفة فارغة؟", "What happens when you <code>reduce</code> an empty array?"),
        a: D(p("بدون قيمة ابتدائية يرمي <code>TypeError</code> لأنه لا يوجد عنصر أول يبدأ به المجمّع. مع قيمة ابتدائية يعيدها مباشرة. لذلك أعطِ قيمة ابتدائية في الشيفرة الإنتاجية دائمًا."), p("Without an initial value it throws a <code>TypeError</code> because there is no first element to seed the accumulator. With an initial value it simply returns it. So always supply an initial value in production code.")) },
      { lv: "mid", q: D("ما الفرق بين <code>map</code> و <code>forEach</code>؟", "What is the difference between <code>map</code> and <code>forEach</code>?"),
        a: D(p("<code>map</code> تعيد مصفوفة جديدة من نتائج الدالة، وتُستخدم للتحويل. <code>forEach</code> تعيد <code>undefined</code> وتُستخدم للآثار الجانبية فقط. استخدام <code>map</code> وتجاهل نتيجتها مضلل، ولا يمكن السلسلة بعد <code>forEach</code>."), p("<code>map</code> returns a new array of the callback results and is for transformation. <code>forEach</code> returns <code>undefined</code> and is for side effects only. Using <code>map</code> and ignoring its result is misleading, and you cannot chain after <code>forEach</code>.")) },
      { lv: "senior", q: D("كيف تعالج سلسلة <code>filter().map()</code> على مصفوفة ضخمة بكفاءة؟", "How do you handle a <code>filter().map()</code> chain efficiently on a huge array?"),
        a: D(p("كل حلقة تمر على المصفوفة وتنشئ مصفوفة وسيطة. يمكن دمجها في <code>reduce</code> أو <code>flatMap</code> أو حلقة <code>for...of</code> واحدة إن ثبت بالقياس أن ذلك عنق زجاجة. وفي الغالب الوضوح أهم، فقِس قبل التحسين."), p("Each stage walks the array and creates an intermediate array. You can merge them into one <code>reduce</code>, <code>flatMap</code> or a single <code>for...of</code> loop if measurement shows it is a bottleneck. Usually clarity matters more, so measure before optimizing.")) },
    ],
    refs: [
      mdn("Reference/Global_Objects/Array/reduce", "Array.prototype.reduce على MDN", "MDN: Array.prototype.reduce"),
      mdn("Reference/Global_Objects/Array/map", "Array.prototype.map على MDN", "MDN: Array.prototype.map"),
      jsi("array-methods", "javascript.info: دوال المصفوفات", "javascript.info: Array methods"),
    ],
    quiz: [
      Q("ما ناتج <code>console.log([&quot;1&quot;, &quot;2&quot;, &quot;3&quot;].map(parseInt))</code>؟",
        "What does <code>console.log([&quot;1&quot;, &quot;2&quot;, &quot;3&quot;].map(parseInt))</code> print?",
        [["[1, 2, 3]", "[1, 2, 3]"], ["[1, NaN, NaN]", "[1, NaN, NaN]"], ["[1, 2, NaN]", "[1, 2, NaN]"], ["[NaN, NaN, NaN]", "[NaN, NaN, NaN]"]], 1,
        "<code>map</code> يمرر العنصر والفهرس، فتصبح الاستدعاءات <code>parseInt(&quot;1&quot;, 0)</code> و<code>parseInt(&quot;2&quot;, 1)</code> و<code>parseInt(&quot;3&quot;, 2)</code>. الأساس 0 يعامل كـ 10 فتنتج 1، والأساس 1 غير صالح، و3 ليست رقمًا ثنائيًا فتنتج NaN.",
        "<code>map</code> passes the element and the index, so the calls become <code>parseInt(&quot;1&quot;, 0)</code>, <code>parseInt(&quot;2&quot;, 1)</code> and <code>parseInt(&quot;3&quot;, 2)</code>. Radix 0 is treated as 10 and gives 1, radix 1 is invalid, and 3 is not a binary digit, so both give NaN."),
      Q("ما ناتج <code>console.log([].every((x) =&gt; false), [].some((x) =&gt; true))</code>؟",
        "What does <code>console.log([].every((x) =&gt; false), [].some((x) =&gt; true))</code> print?",
        [["false true", "false true"], ["true true", "true true"], ["false false", "false false"], ["true false", "true false"]], 3,
        "<code>every</code> على مصفوفة فارغة صحيحة بالفراغ لأنه لا يوجد عنصر يخرق الشرط، و<code>some</code> خطأ لأنه لا يوجد عنصر يحققه. ولا تُستدعى الدالة أصلًا.",
        "<code>every</code> on an empty array is vacuously true because no element breaks the test, and <code>some</code> is false because no element satisfies it. The callback is never even called."),
    ],
  },

  "js-13": {
    deep: [
      { t: D("ترتيب المفاتيح، المفاتيح المحسوبة، والتجميد السطحي", "Key order, computed keys, and shallow freezing"),
        html: D(
          p("مفاتيح الكائن نصوص أو رموز <code>Symbol</code>. وعند العد يأتي ترتيبها كالتالي: المفاتيح التي تشبه أعدادًا صحيحة غير سالبة تصاعديًا أولًا، ثم باقي النصوص بترتيب الإضافة. أي قيمة أخرى تُحوَّل إلى نص، فالكائن مفتاحًا يصبح <code>&quot;[object Object]&quot;</code>، ولهذا يلزم <code>Map</code> عندما تكون المفاتيح كائنات أو عندما يهم الترتيب والحجم.") + C13 +
          p("الاستدعاء <code>child.greet()</code> يبحث أولًا في الكائن ثم في سلسلة النماذج الأولية (prototype)، لذا <code>in</code> يجد الموروث بينما <code>Object.hasOwn</code> يفحص الخصائص الخاصة فقط. و<code>Object.freeze</code> يمنع التعديل على المستوى الأول فقط، أما الكائنات الداخلية فتبقى قابلة للتعديل."),
          "<p>Object keys are strings or <code>Symbol</code>s. When enumerated, the order is: keys that look like non-negative integers in ascending order first, then the remaining strings in insertion order. Any other value is converted to a string, so an object used as a key becomes <code>&quot;[object Object]&quot;</code>, which is why you need a <code>Map</code> when keys are objects or when order and size matter.</p>" + C13 +
          "<p>A call like <code>child.greet()</code> looks first in the object and then along the prototype chain, so <code>in</code> finds inherited members while <code>Object.hasOwn</code> checks own properties only. And <code>Object.freeze</code> blocks changes at the first level only; inner objects remain mutable.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("متى تستخدم الصيغة <code>obj[key]</code> بدل <code>obj.key</code>؟", "When do you use <code>obj[key]</code> instead of <code>obj.key</code>?"),
        a: D(p("عندما يكون اسم الخاصية في متغير أو محسوبًا أو يحتوي رموزًا غير صالحة كمعرّف مثل <code>&quot;full-name&quot;</code>. صيغة النقطة تفترض اسمًا ثابتًا كُتب حرفيًا في الشيفرة."), p("When the property name is held in a variable, computed, or contains characters that are not a valid identifier, such as <code>&quot;full-name&quot;</code>. Dot notation assumes a fixed name written literally in the code.")) },
      { lv: "junior", q: D("كيف تتحقق أن خاصية موجودة في كائن؟", "How do you check that a property exists on an object?"),
        a: D(p("<code>&quot;k&quot; in obj</code> تشمل الموروثة، و<code>Object.hasOwn(obj, &quot;k&quot;)</code> للخصائص الخاصة فقط. المقارنة <code>obj.k !== undefined</code> قد تخطئ لأن الخاصية قد تكون موجودة وقيمتها <code>undefined</code>."), p("<code>&quot;k&quot; in obj</code> includes inherited ones, and <code>Object.hasOwn(obj, &quot;k&quot;)</code> checks own properties only. The test <code>obj.k !== undefined</code> can be wrong because the property may exist with the value <code>undefined</code>.")) },
      { lv: "mid", q: D("ما الفرق بين <code>Object.freeze</code> و <code>const</code>؟", "What is the difference between <code>Object.freeze</code> and <code>const</code>?"),
        a: D(p("<code>const</code> يمنع إعادة إسناد المتغير فقط، و<code>Object.freeze</code> يمنع إضافة وحذف وتعديل خصائص الكائن نفسه. لكنه سطحي، وفي الوضع غير الصارم تفشل المحاولات بصمت بينما ترمي خطأ في الوضع الصارم."), p("<code>const</code> only prevents reassigning the variable, while <code>Object.freeze</code> prevents adding, deleting and changing the object's own properties. But it is shallow, and outside strict mode the attempts fail silently while in strict mode they throw.")) },
      { lv: "mid", q: D("متى تفضّل <code>Map</code> على كائن عادي؟", "When do you prefer a <code>Map</code> over a plain object?"),
        a: D(p("عندما تكون المفاتيح غير نصية، أو تُضاف وتُحذف كثيرًا، أو تريد <code>size</code> مباشرًا وتكرارًا مضمون الترتيب بالإدخال، أو تخزّن مفاتيح من مصدر خارجي حتى لا تتصادم مع أسماء موروثة مثل <code>__proto__</code>."), p("When keys are not strings, when entries are added and removed often, when you want a direct <code>size</code> and insertion-ordered iteration, or when storing keys from an external source so they cannot collide with inherited names like <code>__proto__</code>.")) },
      { lv: "senior", q: D("ما خطر دمج كائن قادم من مستخدم داخل كائن آخر بـ <code>Object.assign</code> أو دالة دمج عميق؟", "What is the risk of merging a user-supplied object into another with <code>Object.assign</code> or a deep merge?"),
        a: D(p("دمج عميق ساذج قد يتبع المفتاح <code>__proto__</code> أو <code>constructor</code> فيعدّل <code>Object.prototype</code> نفسه، وهو هجوم prototype pollution يؤثر على كل الكائنات. الحماية: تجاهل هذه المفاتيح، أو استخدام <code>Object.create(null)</code> أو <code>Map</code>، أو التحقق بمخطط."), p("A naive deep merge may follow the key <code>__proto__</code> or <code>constructor</code> and modify <code>Object.prototype</code> itself, a prototype pollution attack that affects every object. Defenses: skip those keys, use <code>Object.create(null)</code> or a <code>Map</code>, or validate with a schema.")) },
    ],
    refs: [
      mdn("Guide/Working_with_objects", "العمل مع الكائنات على MDN", "MDN: Working with objects"),
      mdn("Inheritance_and_the_prototype_chain", "الوراثة وسلسلة النماذج الأولية على MDN", "MDN: Inheritance and the prototype chain"),
      jsi("object", "javascript.info: الكائنات", "javascript.info: Objects"),
    ],
    quiz: [
      Q("ما ناتج <code>const o = { b: 1, 2: 1, a: 1, 1: 1 }; console.log(Object.keys(o).join());</code>؟",
        "What does <code>const o = { b: 1, 2: 1, a: 1, 1: 1 }; console.log(Object.keys(o).join());</code> print?",
        [["b,2,a,1", "b,2,a,1"], ["1,2,b,a", "1,2,b,a"], ["1,2,a,b", "1,2,a,b"], ["2,1,b,a", "2,1,b,a"]], 1,
        "المفاتيح التي تشبه أعدادًا صحيحة تأتي أولًا تصاعديًا، ثم باقي المفاتيح بترتيب الإضافة: b ثم a.",
        "Integer-like keys come first in ascending order, then the other keys in insertion order: b then a."),
      Q("ما ناتج <code>const o = { a: 1 }; const k = { x: 1 }; o[k] = 2; console.log(Object.keys(o));</code>؟",
        "What does <code>const o = { a: 1 }; const k = { x: 1 }; o[k] = 2; console.log(Object.keys(o));</code> print?",
        [["[&quot;a&quot;, &quot;x&quot;]", "[\"a\", \"x\"]"], ["[&quot;a&quot;]", "[\"a\"]"], ["[&quot;a&quot;, &quot;[object Object]&quot;]", "[\"a\", \"[object Object]\"]"], ["يرمي TypeError", "Throws TypeError"]], 2,
        "مفتاح الكائن يُحوَّل إلى نص بـ <code>toString</code> فيصبح <code>&quot;[object Object]&quot;</code>، وأي كائن آخر سيكتب فوق المفتاح نفسه. استخدم <code>Map</code> لمفاتيح كائنية.",
        "An object key is converted to a string via <code>toString</code> and becomes <code>&quot;[object Object]&quot;</code>, and any other object would overwrite that same key. Use a <code>Map</code> for object keys."),
    ],
  },
};
