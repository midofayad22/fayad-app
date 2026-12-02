// Deep-dive layer for the JavaScript track, lessons 14-25 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const M = "https://developer.mozilla.org/en-US/docs/Web/JavaScript/";
const MA = "https://developer.mozilla.org/en-US/docs/Web/API/";
const JI = "https://javascript.info/";
const pre = (c) => `<pre><code>${c}</code></pre>`;
const A = (ar, en) => D(`<p>${ar}</p>`, `<p>${en}</p>`);

const C14 = pre(`const user = {
  name: &quot;Sara&quot;,
  hi() { return &quot;Hi &quot; + this.name; },
};
const f = user.hi;          // detached: no object before the dot
// f();                     // this is undefined in strict code, so it throws
const g = user.hi.bind(user);
console.log(g());           // Hi Sara
setTimeout(() =&gt; user.hi(), 0); // arrow keeps the call site user.hi()`);

const C15 = pre(`&lt;script&gt;
  document.querySelector(&quot;#app&quot;);      // null: the parser has not reached it yet
&lt;/script&gt;
&lt;div id=&quot;app&quot;&gt;&lt;/div&gt;

&lt;script defer src=&quot;app.js&quot;&gt;&lt;/script&gt;   &lt;!-- runs after parsing, in order --&gt;
&lt;script&gt;
  document.addEventListener(&quot;DOMContentLoaded&quot;, () =&gt; { /* DOM is ready */ });
&lt;/script&gt;`);

const C16 = pre(`const live = document.getElementsByClassName(&quot;on&quot;);   // live HTMLCollection
const snap = document.querySelectorAll(&quot;.on&quot;);          // static NodeList
live[0].classList.remove(&quot;on&quot;);
console.log(live.length, snap.length);   // one less, unchanged

for (const el of [...live]) el.classList.remove(&quot;on&quot;); // copy first, then mutate safely

const card = document.querySelector(&quot;.card&quot;);
card.querySelector(&quot;.title&quot;);         // searches only inside card
card.closest(&quot;section&quot;);              // walks UP through ancestors`);

const C17 = pre(`const box = document.querySelector(&quot;#box&quot;);
box.textContent = userInput;                 // always inert text
// box.innerHTML = userInput;                // runs markup: XSS risk with untrusted input

const li = document.createElement(&quot;li&quot;);
li.textContent = &quot;New item&quot;;
list.append(li);                             // keeps existing nodes and their listeners
// list.innerHTML += &quot;&lt;li&gt;x&lt;/li&gt;&quot;;       // re-parses everything: old listeners are lost
list.insertAdjacentHTML(&quot;beforeend&quot;, &quot;&lt;li&gt;trusted&lt;/li&gt;&quot;); // adds only the new part`);

const C18 = pre(`list.addEventListener(&quot;click&quot;, (e) =&gt; {
  const item = e.target.closest(&quot;li&quot;);        // target may be a child like a span
  if (!item || !list.contains(item)) return;
  console.log(item.dataset.id, e.currentTarget === list);
});

parent.addEventListener(&quot;click&quot;, onCapture, true);   // capture phase: top-down
parent.addEventListener(&quot;click&quot;, onBubble);          // bubble phase: bottom-up
link.addEventListener(&quot;click&quot;, (e) =&gt; e.preventDefault(), { once: true });`);

const C19 = pre(`const { a = 1, b = 2 } = { a: null, b: undefined };
console.log(a, b);          // null 2   (default only for undefined)

const { id, meta: { tags: [firstTag] = [] } = {} } = { id: 7 };
console.log(id, firstTag);  // 7 undefined

function render({ title, size = 12 } = {}) { return title + size; }
// render(null);            // TypeError: null is not replaced by the default {}
let x = 1, y = 2;
[x, y] = [y, x];            // swap without a temp variable`);

const C20 = pre(`const base = { a: 1, b: 2 };
console.log({ ...base, b: 3 });   // { a: 1, b: 3 }  later key wins
console.log({ b: 3, ...base });   // { b: 2, a: 1 }  base overwrites b

const copy = { ...base, deep: { n: 1 } };
const copy2 = { ...copy };
copy2.deep.n = 9;                 // copy.deep.n is 9 too: shallow copy

function sum(first, ...others) { return others.reduce((s, n) =&gt; s + n, first); }
console.log(sum(1, 2, 3));        // 6
console.log(Math.max(...[]));     // -Infinity`);

const C21 = pre(`// counter.js
export let n = 0;
export function inc() { n++; }

// main.js
import { n, inc } from &quot;./counter.js&quot;;
inc();
console.log(n);      // 1   a live view of the exporter&#39;s variable
// n = 5;            // TypeError: imports are read-only bindings

// index.html
// &lt;script type=&quot;module&quot; src=&quot;main.js&quot;&gt;&lt;/script&gt;`);

const C22 = pre(`console.log(&quot;A&quot;);
setTimeout(() =&gt; console.log(&quot;B&quot;), 0);          // task queue
Promise.resolve().then(() =&gt; console.log(&quot;C&quot;));  // microtask queue
queueMicrotask(() =&gt; console.log(&quot;D&quot;));
console.log(&quot;E&quot;);
// A E C D B

const t0 = performance.now();
setTimeout(() =&gt; console.log(performance.now() - t0), 50);
while (performance.now() - t0 &lt; 300) {}      // blocks: the timer fires after ~300ms`);

const C23 = pre(`fetchUser()
  .then((u) =&gt; { if (!u.active) throw new Error(&quot;inactive&quot;); return u; })
  .catch((err) =&gt; { console.warn(err.message); return null; }) // recovers the chain
  .then((u) =&gt; console.log(u))                                 // runs with null
  .finally(() =&gt; console.log(&quot;done&quot;));                          // value passes through

const results = await Promise.allSettled([a(), b(), c()]);
const ok = results.filter((r) =&gt; r.status === &quot;fulfilled&quot;).map((r) =&gt; r.value);`);

const C24 = pre(`const ctrl = new AbortController();
const timer = setTimeout(() =&gt; ctrl.abort(), 5000);
try {
  const res = await fetch(&quot;/api/items&quot;, { signal: ctrl.signal });
  if (!res.ok) throw new Error(&quot;HTTP &quot; + res.status);  // 404 and 500 do NOT reject
  const data = await res.json();                        // body can be read once
} catch (err) {
  console.error(err.name === &quot;AbortError&quot; ? &quot;timeout&quot; : err.message);
} finally { clearTimeout(timer); }

await fetch(&quot;/api/items&quot;, { method: &quot;POST&quot;,
  headers: { &quot;Content-Type&quot;: &quot;application/json&quot; }, body: JSON.stringify({ n: 1 }) });`);

const C25 = pre(`function read() {
  try { return JSON.parse(&quot;{bad&quot;); }
  catch (e) { return e instanceof SyntaxError ? &quot;bad json&quot; : (() =&gt; { throw e; })(); }
  finally { console.log(&quot;cleanup&quot;); }       // runs before the value is returned
}
console.log(read());                         // cleanup, then: bad json

class HttpError extends Error {
  constructor(status) { super(&quot;HTTP &quot; + status); this.name = &quot;HttpError&quot;; this.status = status; }
}
try { setTimeout(() =&gt; { throw new HttpError(500); }, 0); }
catch (e) { /* never runs: the callback executes after try has finished */ }`);

export const DEEP = {
  "js-14": {
    deep: [
      { t: D("قيمة this تُحدَّد عند الاستدعاء لا عند الكتابة", "this is decided by the call site, not by where the function is written"),
        html: D(
          `<p>داخل الدالة العادية تساوي <code>this</code> الكائن الذي يقع قبل النقطة لحظة الاستدعاء. فإذا أخذت الدالة في متغير أو مرّرتها كـ callback فقد الكائن الذي قبل النقطة، وتصبح <code>this</code> هي <code>undefined</code> في الوضع الصارم، أو الكائن العام في الوضع العادي. العلاج: <code>bind</code> أو غلاف سهمي يبقي الاستدعاء بصيغة <code>obj.method()</code>.</p>${C14}<p>الدالة السهمية لا تملك <code>this</code> خاصة بها، بل ترث التي حولها. لذلك هي مناسبة لـ callback داخل method، وغير مناسبة لتكون method نفسها في كائن حرفي لأنها لن ترى الكائن.</p>`,
          `<p>Inside a regular function, <code>this</code> is the object before the dot at the moment of the call. If you copy the function into a variable or pass it as a callback, that object is gone, so <code>this</code> becomes <code>undefined</code> in strict code or the global object in sloppy code. The fixes are <code>bind</code> or an arrow wrapper that keeps the call in the form <code>obj.method()</code>.</p>${C14}<p>An arrow function has no <code>this</code> of its own; it inherits the one around it. That makes it a good callback inside a method, and a poor choice for the method itself in an object literal because it will not see the object.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين الخاصية والـ method في الكائن؟", "What is the difference between a property and a method in an object?"),
        a: A("الـ method خاصية قيمتها دالة. نستدعيها بأقواس مثل <code>user.hi()</code> بينما نقرأ الخاصية العادية دون أقواس. صيغة <code>hi() {}</code> المختصرة مكافئة تقريبًا لـ <code>hi: function() {}</code>.", "A method is simply a property whose value is a function. You call it with parentheses like <code>user.hi()</code>, while a normal property is read without them. The shorthand <code>hi() {}</code> is roughly equivalent to <code>hi: function() {}</code>.") },
      { lv: "junior", q: D("لماذا قد تعطي <code>this.name</code> قيمة <code>undefined</code> داخل callback؟", "Why can <code>this.name</code> be <code>undefined</code> inside a callback?"),
        a: A("لأن <code>this</code> تُحسب من طريقة الاستدعاء. حين يستدعي <code>setTimeout</code> أو مستمع حدث دالتك لا يكون هناك <code>user.</code> قبلها، فتتغير <code>this</code>. الحل باستعمال دالة سهمية أو <code>bind</code>.", "Because <code>this</code> is computed from how the function is called. When <code>setTimeout</code> or an event listener invokes your function there is no <code>user.</code> in front of it, so <code>this</code> changes. Use an arrow function or <code>bind</code> to fix it.") },
      { lv: "mid", q: D("ما الفرق بين <code>call</code> و <code>apply</code> و <code>bind</code>؟", "What is the difference between <code>call</code>, <code>apply</code> and <code>bind</code>?"),
        a: A("الأوليان تستدعيان الدالة فورًا مع <code>this</code> محددة: <code>call</code> تأخذ الوسائط واحدًا واحدًا و<code>apply</code> تأخذها في مصفوفة. أما <code>bind</code> فلا تستدعي، بل تعيد دالة جديدة مربوطة بـ <code>this</code> ثابتة، ولا يمكن تغييرها بعد ذلك بـ <code>call</code>.", "The first two invoke the function immediately with a chosen <code>this</code>: <code>call</code> takes arguments one by one and <code>apply</code> takes them as an array. <code>bind</code> does not invoke; it returns a new function permanently bound to that <code>this</code>, which a later <code>call</code> cannot override.") },
      { lv: "mid", q: D("لماذا لا نستعمل دالة سهمية كـ method في كائن حرفي؟", "Why avoid an arrow function as a method in an object literal?"),
        a: A("لأن الدالة السهمية لا تربط <code>this</code> بالكائن، بل تأخذها من النطاق المحيط (غالبًا الكائن العام أو <code>undefined</code> في الوحدات). فيفشل <code>this.name</code> رغم أن الاستدعاء <code>obj.fn()</code>. استعمل الصيغة المختصرة <code>fn() {}</code>.", "Because an arrow function does not bind <code>this</code> to the object; it takes it from the surrounding scope (often the global object, or <code>undefined</code> in modules). <code>this.name</code> then fails even though the call is <code>obj.fn()</code>. Use the shorthand <code>fn() {}</code> instead.") },
      { lv: "senior", q: D("كيف تحدد JavaScript قيمة <code>this</code>؟ رتّب القواعد.", "How does JavaScript determine <code>this</code>? Order the rules."),
        a: A("بالأولوية: استدعاء بـ <code>new</code> يعطي الكائن الجديد، ثم الربط الصريح (<code>bind</code> أو <code>call</code> أو <code>apply</code>)، ثم الكائن قبل النقطة، وأخيرًا الافتراضي (<code>undefined</code> في الصارم أو الكائن العام). الدالة السهمية تتجاوز كل ذلك وتأخذ <code>this</code> معجميًا من النطاق المحيط.", "In priority order: a <code>new</code> call gives the fresh object, then explicit binding (<code>bind</code>, <code>call</code>, <code>apply</code>), then the object before the dot, and finally the default (<code>undefined</code> in strict mode or the global object). Arrow functions bypass all of this and take <code>this</code> lexically from the enclosing scope.") },
    ],
    refs: [
      { s: "MDN", u: M + "Reference/Operators/this", t: D("this على MDN", "this on MDN") },
      { s: "JSI", u: JI + "object-methods", t: D("Object methods و this", "Object methods, \"this\"") },
      { s: "MDN", u: M + "Reference/Functions/Arrow_functions", t: D("الدوال السهمية", "Arrow function expressions") },
    ],
    quiz: [
      Q("كائن اسمه user له method باسم hi تطبع Hi مع this.name، قيمة name هي Sara. تسجّلها هكذا: btn.addEventListener(\"click\", user.hi) حيث btn زر بلا سمة name. ماذا يطبع النقر؟",
        "An object user has a method hi that prints Hi plus this.name, and name is Sara. You register it with btn.addEventListener(\"click\", user.hi), where btn is a button with no name attribute. What does a click print?",
        [["Hi Sara", "Hi Sara"], ["Hi undefined", "Hi undefined"], ["Hi ثم نص فارغ (name للزر)", "Hi followed by an empty string (the button's name)"], ["يرمي TypeError", "It throws a TypeError"]], 2,
        "يمرَّر user.hi كقيمة دالة فقط، وعند النقر يستدعيها المتصفح مع this تساوي العنصر الذي ركّبنا عليه المستمع، أي الزر. للزر خاصية name قيمتها نص فارغ، فلا يظهر undefined ولا خطأ. الحل: غلاف سهمي أو bind.",
        "Only the function value of user.hi is passed. On click the browser calls it with this set to the element the listener is attached to, the button. A button has a name property whose value is an empty string, so you get neither undefined nor an error. The fix is an arrow wrapper or bind."),
      Q("const o = { n: 5, run() { return [1, 2].map(x => x + this.n); } }; const { run } = o; ماذا يحدث عند run() داخل وحدة ES (strict)؟",
        "const o = { n: 5, run() { return [1, 2].map(x => x + this.n); } }; const { run } = o; What happens on run() inside an ES module (strict)?",
        [["[6, 7]", "[6, 7]"], ["[NaN, NaN]", "[NaN, NaN]"], ["يرمي TypeError لأن this غير معرّفة في run", "A TypeError, because this is undefined in run"], ["[1, 2]", "[1, 2]"]], 2,
        "الاستدعاء run() بلا كائن قبل النقطة، فتكون this هي undefined في الوضع الصارم. الدالة السهمية داخل map ترث this هذه، فيفشل قراءة this.n بـ TypeError. لو كان الاستدعاء o.run() لحصلنا على [6, 7].",
        "The call run() has no object before the dot, so this is undefined in strict mode. The arrow inside map inherits that this, so reading this.n throws a TypeError. Calling o.run() instead would give [6, 7]."),
    ],
  },

  "js-15": {
    deep: [
      { t: D("DOM شجرة حيّة، ومتى تكون جاهزة", "The DOM is a live tree, and when it is ready"),
        html: D(
          `<p>يحوّل المتصفح نص HTML إلى شجرة عُقد (Nodes) كائناتها قابلة للقراءة والتعديل، والعنصر ليس إلا نوعًا واحدًا من العُقد؛ فالنصوص والتعليقات والفراغات بين الوسوم عُقد أيضًا. لذلك تُرجع <code>childNodes</code> كل العُقد بينما تُرجع <code>children</code> العناصر فقط.</p><p>يبني المتصفح الشجرة أثناء قراءة الملف، فالسكربت الذي يسبق عنصرًا في الصفحة لا يراه بعد. الحلول: وضع السكربت في النهاية، أو السمة <code>defer</code>، أو الحدث <code>DOMContentLoaded</code>.</p>${C15}<p>التعديل على DOM يغيّر الشجرة في الذاكرة فقط وليس ملف HTML على الخادم.</p>`,
          `<p>The browser turns the HTML text into a tree of nodes, objects you can read and change. An element is only one kind of node: text, comments and the whitespace between tags are nodes too. That is why <code>childNodes</code> returns every node while <code>children</code> returns elements only.</p><p>The tree is built while the file is being parsed, so a script placed before an element cannot see it yet. The solutions are putting the script at the end, the <code>defer</code> attribute, or the <code>DOMContentLoaded</code> event.</p>${C15}<p>Changing the DOM alters the tree in memory only, never the HTML file on the server.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما هو DOM وما علاقته بـ JavaScript؟", "What is the DOM and how does it relate to JavaScript?"),
        a: A("هو تمثيل الصفحة ككائنات مترابطة على شكل شجرة يوفّره المتصفح. ليس جزءًا من لغة JavaScript نفسها بل واجهة برمجية (Web API) تتيح للغة قراءة الصفحة وتغييرها وإضافة تفاعل معها.", "It is the page represented as linked objects in a tree, provided by the browser. It is not part of the JavaScript language itself but a Web API that lets the language read the page, change it and react to it.") },
      { lv: "junior", q: D("لماذا يعيد <code>querySelector</code> القيمة <code>null</code> أحيانًا مع أن العنصر موجود في الملف؟", "Why does <code>querySelector</code> sometimes return <code>null</code> although the element exists in the file?"),
        a: A("غالبًا لأن السكربت يعمل قبل أن يحلل المتصفح ذلك العنصر، أو لأن المحدد مكتوب خطأ. ضع السكربت بـ <code>defer</code> أو بعد العنصر أو داخل <code>DOMContentLoaded</code> وتحقق من المحدد في أدوات المطوّر.", "Usually because the script runs before the browser has parsed that element, or the selector is misspelled. Load the script with <code>defer</code>, place it after the element, or wrap it in <code>DOMContentLoaded</code>, and check the selector in DevTools.") },
      { lv: "mid", q: D("ما الفرق بين <code>childNodes</code> و <code>children</code>؟", "What is the difference between <code>childNodes</code> and <code>children</code>?"),
        a: A("<code>childNodes</code> قائمة بكل العُقد الأبناء بما فيها النصوص والتعليقات وفراغات التنسيق، و<code>children</code> مجموعة العناصر فقط. في الغالب تريد <code>children</code> أو <code>firstElementChild</code> لتجنب عُقد الفراغ.", "<code>childNodes</code> lists every child node including text, comments and formatting whitespace, while <code>children</code> holds elements only. You usually want <code>children</code> or <code>firstElementChild</code> to avoid whitespace nodes.") },
      { lv: "mid", q: D("ما الفرق بين <code>DOMContentLoaded</code> و <code>load</code>؟", "What is the difference between <code>DOMContentLoaded</code> and <code>load</code>?"),
        a: A("<code>DOMContentLoaded</code> يقع حين يكتمل تحليل HTML وتُنفَّذ السكربتات المؤجلة، دون انتظار الصور والأنماط الفرعية. أما <code>load</code> على النافذة فيقع بعد تحميل كل الموارد المعتمدة كالصور. للتفاعل مع العناصر يكفي الأول غالبًا.", "<code>DOMContentLoaded</code> fires once the HTML is parsed and deferred scripts have run, without waiting for images and sub-resources. <code>load</code> on the window fires after dependent resources like images have finished. The first is usually enough for wiring up elements.") },
      { lv: "senior", q: D("كيف يؤثر الوصول المتكرر إلى DOM على الأداء وكيف تقلل الكلفة؟", "How does repeated DOM access hurt performance and how do you reduce the cost?"),
        a: A("قراءة بعض الخصائص مثل <code>offsetHeight</code> تُجبر المتصفح على إعادة حساب التخطيط، والتبديل بين القراءة والكتابة داخل حلقة يكرر ذلك. خزّن العناصر في متغيرات، وجمّع القراءات ثم الكتابات، وابنِ العناصر في <code>DocumentFragment</code> قبل إدراجها مرة واحدة.", "Reading some properties such as <code>offsetHeight</code> forces the browser to recompute layout, and alternating reads and writes inside a loop repeats that. Cache elements in variables, batch reads and then writes, and build nodes in a <code>DocumentFragment</code> before inserting them once.") },
    ],
    refs: [
      { s: "MDN", u: MA + "Document_Object_Model/Introduction", t: D("مقدمة إلى DOM", "Introduction to the DOM") },
      { s: "JSI", u: JI + "dom-nodes", t: D("شجرة DOM", "DOM tree") },
      { s: "JSI", u: JI + "dom-navigation", t: D("التنقل في DOM", "Walking the DOM") },
    ],
    quiz: [
      Q("سكربت في head بلا defer ينفّذ document.querySelector(\"#app\").textContent = \"Hi\" والعنصر app موجود لاحقًا في body. ماذا يحدث؟",
        "A script in the head without defer runs document.querySelector(\"#app\").textContent = \"Hi\" while the app element appears later in the body. What happens?",
        [["يُضبط النص بنجاح لأن المتصفح ينتظر body", "The text is set because the browser waits for the body"], ["يرمي TypeError لأن querySelector أعاد null", "A TypeError, because querySelector returned null"], ["يُنشئ المتصفح العنصر تلقائيًا", "The browser creates the element automatically"], ["يعيد undefined ويتجاهل السطر بصمت", "It yields undefined and silently skips the line"]], 1,
        "السكربت المتزامن يحجب المحلل، فلم يصل بعد إلى العنصر. querySelector تعيد null وليس undefined، وقراءة textContent على null ترمي TypeError. الحل defer أو نقل السكربت أو DOMContentLoaded.",
        "A synchronous script blocks the parser, which has not reached the element yet. querySelector returns null, not undefined, and assigning textContent on null throws a TypeError. Use defer, move the script, or DOMContentLoaded."),
      Q("ul فيها عنصران li كل واحد على سطر مستقل ولا شيء آخر داخلها غير فواصل الأسطر. ما قيمة ul.childNodes.length مقابل ul.children.length؟",
        "A ul contains two li elements, each on its own line, with nothing else inside except line breaks. What are ul.childNodes.length versus ul.children.length?",
        [["2 و 2", "2 and 2"], ["3 و 2", "3 and 2"], ["5 و 2", "5 and 2"], ["4 و 4", "4 and 4"]], 2,
        "فواصل الأسطر قبل أول li وبين العنصرين وبعد الثاني تتحول إلى ثلاث عُقد نصية، فيكون المجموع 3 نصوص + 2 عنصر = 5 في childNodes، بينما children تعدّ العناصر فقط أي 2.",
        "The line breaks before the first li, between the two, and after the second become three text nodes, so childNodes counts 3 text + 2 elements = 5, while children counts elements only, which is 2."),
    ],
  },

  "js-16": {
    deep: [
      { t: D("مجموعات حيّة ومجموعات ساكنة، والبحث داخل عنصر", "Live versus static collections, and searching inside an element"),
        html: D(
          `<p>الدوال القديمة مثل <code>getElementsByClassName</code> تعيد <code>HTMLCollection</code> <strong>حيّة</strong> تتحدث تلقائيًا مع تغير الصفحة، بينما <code>querySelectorAll</code> تعيد <code>NodeList</code> <strong>ساكنة</strong> لقطة وقت الاستدعاء. الخطر في الحلقات: إذا أزلت الصنف داخل حلقة على مجموعة حيّة تنكمش المجموعة أثناء العدّ فتُتخطى عناصر.</p>${C16}<p>تنبّه أيضًا أن <code>el.querySelector(sel)</code> يحسب المحدد على المستند كله ثم يقيّد النتيجة بأبناء <code>el</code>، فقد يطابق جزءًا من المحدد أسلافًا خارج <code>el</code>. أما <code>closest</code> فتصعد من العنصر نفسه نحو الأعلى وتعيد أول مطابق أو <code>null</code>.</p>`,
          `<p>Older functions such as <code>getElementsByClassName</code> return an <code>HTMLCollection</code> that is <strong>live</strong>, updating itself as the page changes, while <code>querySelectorAll</code> returns a <code>NodeList</code> that is <strong>static</strong>, a snapshot at call time. The danger is in loops: removing the class inside a loop over a live collection shrinks it while you count, so elements get skipped.</p>${C16}<p>Note also that <code>el.querySelector(sel)</code> evaluates the selector against the whole document and then restricts results to descendants of <code>el</code>, so part of the selector may match ancestors outside <code>el</code>. <code>closest</code> climbs from the element itself upward and returns the first match or <code>null</code>.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("متى أستعمل <code>getElementById</code> ومتى <code>querySelector</code>؟", "When should I use <code>getElementById</code> versus <code>querySelector</code>?"),
        a: A("<code>getElementById</code> تأخذ قيمة الـ id بلا <code>#</code> وهي سريعة وواضحة لعنصر واحد. <code>querySelector</code> تقبل أي محدد CSS وتعيد أول مطابق، فهي أكثر مرونة. في الأغلب يكفي <code>querySelector</code> للتناسق.", "<code>getElementById</code> takes the id value without <code>#</code> and is fast and clear for one element. <code>querySelector</code> accepts any CSS selector and returns the first match, so it is more flexible. Most code just uses <code>querySelector</code> for consistency.") },
      { lv: "junior", q: D("ما الفرق بين <code>querySelector</code> و <code>querySelectorAll</code>؟", "What is the difference between <code>querySelector</code> and <code>querySelectorAll</code>?"),
        a: A("الأولى تعيد أول عنصر مطابق أو <code>null</code> إن لم يوجد. الثانية تعيد <code>NodeList</code> بكل العناصر المطابقة، وهي فارغة إن لم يوجد شيء ولا تعيد <code>null</code> أبدًا، ويمكن المرور عليها بـ <code>forEach</code> أو <code>for...of</code>.", "The first returns the first matching element or <code>null</code> if none exists. The second returns a <code>NodeList</code> of all matches, which is empty when nothing matches and is never <code>null</code>, and you can loop it with <code>forEach</code> or <code>for...of</code>.") },
      { lv: "mid", q: D("لماذا لا يعمل <code>map</code> مباشرة على نتيجة <code>getElementsByClassName</code>؟", "Why does <code>map</code> not work directly on the result of <code>getElementsByClassName</code>?"),
        a: A("لأنها <code>HTMLCollection</code> شبيهة بالمصفوفة وليست مصفوفة، فلا تملك <code>map</code> ولا <code>filter</code>. حوّلها بـ <code>Array.from(c)</code> أو <code>[...c]</code>. وعلى <code>NodeList</code> يتوفر <code>forEach</code> فقط من دوال المصفوفة.", "Because it is an array-like <code>HTMLCollection</code>, not an array, so it has no <code>map</code> or <code>filter</code>. Convert it with <code>Array.from(c)</code> or <code>[...c]</code>. A <code>NodeList</code> only offers <code>forEach</code> among the array methods.") },
      { lv: "mid", q: D("ما فائدة <code>closest</code> و <code>matches</code>؟", "What are <code>closest</code> and <code>matches</code> useful for?"),
        a: A("<code>matches(sel)</code> تختبر إن كان العنصر نفسه يطابق المحدد وتعيد <code>true</code> أو <code>false</code>. <code>closest(sel)</code> تبحث عن أقرب سلف يطابقه بدءًا من العنصر نفسه. كلتاهما أساس تفويض الأحداث لأن <code>event.target</code> قد يكون ابنًا داخليًا.", "<code>matches(sel)</code> tests whether the element itself matches the selector and returns <code>true</code> or <code>false</code>. <code>closest(sel)</code> finds the nearest ancestor that matches, starting from the element itself. Both underpin event delegation because <code>event.target</code> may be an inner child.") },
      { lv: "senior", q: D("هل <code>querySelectorAll</code> أبطأ دائمًا من <code>getElementsByClassName</code>؟ وماذا تفضّل؟", "Is <code>querySelectorAll</code> always slower than <code>getElementsByClassName</code>, and which do you prefer?"),
        a: A("الفرق في الغالب ضئيل ولا يستحق التضحية بالوضوح؛ والحيّة قد تكون أسرع في الإنشاء لكن تكلفتها تظهر عند تكرار الوصول وتغير الصفحة. أفضّل <code>querySelectorAll</code> لسلوكها الساكن القابل للتوقع، وأقيس بأدوات الأداء قبل أي تحسين.", "The difference is usually small and not worth giving up clarity; live collections can be cheaper to create but cost shows up when you access them repeatedly while the page changes. I prefer <code>querySelectorAll</code> for its predictable static behaviour, and I measure with performance tools before optimising.") },
    ],
    refs: [
      { s: "MDN", u: MA + "Document/querySelectorAll", t: D("querySelectorAll", "Document.querySelectorAll()") },
      { s: "MDN", u: MA + "HTMLCollection", t: D("HTMLCollection الحية", "HTMLCollection (live)") },
      { s: "JSI", u: JI + "searching-elements-dom", t: D("البحث عن العناصر", "Searching: getElement*, querySelector*") },
    ],
    quiz: [
      Q("على الصفحة أربعة عناصر متجاورة بالصنف on. const els = document.getElementsByClassName(\"on\"); for (const e of els) e.classList.remove(\"on\"); كم عنصرًا يحمل الصنف on بعد الحلقة؟",
        "The page has four adjacent elements with the class on. const els = document.getElementsByClassName(\"on\"); for (const e of els) e.classList.remove(\"on\"); How many elements still have the class on afterwards?",
        [["0", "0"], ["2", "2"], ["4", "4"], ["3", "3"]], 1,
        "المجموعة حيّة: بعد إزالة الصنف من العنصر الأول يخرج من المجموعة فيتقدم الثاني إلى الفهرس 0 بينما تنتقل الحلقة إلى الفهرس 1. فيُعالج كل عنصر آخر ويبقى اثنان. الحل: [...els] أو querySelectorAll.",
        "The collection is live: once the first element loses the class it leaves the collection, the second slides to index 0 while the loop moves on to index 1. Every other element is processed and two remain. Fix it with [...els] or querySelectorAll."),
      Q("div يحيط بـ section ذات id هو s، وفيها p. ما ناتج s.querySelector(\"div p\")؟",
        "A div wraps a section whose id is s, and the section contains a p. What does s.querySelector(\"div p\") return?",
        [["null لأن div خارج s", "null, because the div is outside s"], ["عنصر p لأن المحدد يُحسب على المستند ثم تُقيَّد النتيجة بأبناء s", "The p element, because the selector is evaluated against the document and results are restricted to descendants of s"], ["يرمي SyntaxError", "It throws a SyntaxError"], ["div نفسه", "The div itself"]], 1,
        "querySelector على عنصر لا يجعل s جذر المحدد. الجزء div يطابق السلف الخارجي، والنتيجة p هي ابن لـ s فتُقبل. لو أردت حصر الأسلاف أيضًا استعمل :scope > ... أو افحص بـ contains.",
        "Calling querySelector on an element does not make s the root of the selector. The div part matches the outer ancestor, and the resulting p is a descendant of s, so it is accepted. To restrict ancestors too, use :scope or check with contains."),
    ],
  },

  "js-17": {
    deep: [
      { t: D("textContent و innerHTML و innerText: متى تستعمل أيها", "textContent, innerHTML and innerText: which one and when"),
        html: D(
          `<p><code>textContent</code> يقرأ ويكتب نصًا خامًا ولا يفسّر الوسوم، وهو الاختيار الآمن لأي بيانات قادمة من المستخدم. <code>innerHTML</code> يحلل النص كـ HTML فهو يفتح باب XSS إذا لم يكن النص موثوقًا. <code>innerText</code> يراعي التنسيق، فلا يعيد نص العناصر المخفية بـ CSS ويؤدي إلى إعادة حساب التخطيط عند القراءة.</p>${C17}<p>الإسناد إلى <code>innerHTML</code> يعيد بناء كل الأبناء، فتضيع المستمعات المرتبطة بالعناصر القديمة وحالة الحقول. للإضافة فقط استعمل <code>append</code> أو <code>insertAdjacentHTML</code>.</p>`,
          `<p><code>textContent</code> reads and writes raw text and never interprets tags, which makes it the safe choice for anything coming from users. <code>innerHTML</code> parses the string as HTML, which opens the door to XSS when the text is untrusted. <code>innerText</code> is style-aware: it skips text of elements hidden by CSS and triggers a layout calculation when read.</p>${C17}<p>Assigning to <code>innerHTML</code> rebuilds all children, so listeners attached to the old elements and the state of form fields are lost. To only add, use <code>append</code> or <code>insertAdjacentHTML</code>.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>textContent</code> و <code>innerHTML</code>؟", "What is the difference between <code>textContent</code> and <code>innerHTML</code>?"),
        a: A("<code>textContent</code> يتعامل مع النص حرفيًا فتظهر الوسوم كما كُتبت، أما <code>innerHTML</code> فيحوّل النص إلى عناصر حقيقية. نستعمل الأول للنصوص العادية والثاني فقط لمحتوى موثوق نكتبه نحن.", "<code>textContent</code> treats the value as literal text, so tags show up as typed, while <code>innerHTML</code> turns the string into real elements. Use the first for plain text and the second only for trusted content you wrote yourself.") },
      { lv: "junior", q: D("كيف تنشئ عنصرًا جديدًا وتضيفه للصفحة؟", "How do you create a new element and add it to the page?"),
        a: A("تستعمل <code>document.createElement(\"li\")</code> ثم تضبط <code>textContent</code> أو الخصائص، وبعدها تدرجه بـ <code>parent.append(el)</code> أو <code>prepend</code> أو <code>before</code> أو <code>after</code>. لا يظهر العنصر قبل إدراجه في الشجرة.", "You call <code>document.createElement(\"li\")</code>, set its <code>textContent</code> or properties, then insert it with <code>parent.append(el)</code>, <code>prepend</code>, <code>before</code> or <code>after</code>. The element is not visible until it is inserted into the tree.") },
      { lv: "mid", q: D("لماذا يُعدّ <code>innerHTML</code> خطرًا أمنيًا وكيف تتفادى ذلك؟", "Why is <code>innerHTML</code> a security risk and how do you avoid it?"),
        a: A("لأن النص القادم من مستخدم قد يحوي وسومًا تنفّذ أكواد مثل معالجات الأحداث في الصور، وهذا هو XSS. تفادَ ذلك باستعمال <code>textContent</code> أو إنشاء العناصر بـ <code>createElement</code>، وإن لزم HTML فعقّمه بمكتبة موثوقة، ويفيد أيضًا <code>Content-Security-Policy</code>.", "Because text from a user may contain markup that runs code, such as event-handler attributes on images, which is XSS. Avoid it by using <code>textContent</code> or building nodes with <code>createElement</code>; if you truly need HTML, sanitise it with a trusted library, and a <code>Content-Security-Policy</code> helps as well.") },
      { lv: "mid", q: D("ما الفرق بين <code>textContent</code> و <code>innerText</code>؟", "What is the difference between <code>textContent</code> and <code>innerText</code>?"),
        a: A("<code>textContent</code> يعيد نص كل العُقد النصية كما هي حتى لو كانت مخفية، وهو أسرع. <code>innerText</code> يطبق قواعد العرض فيستثني المخفي ويحترم فواصل الأسطر، لكن قراءته أبطأ لأنها تحتاج لحساب التخطيط.", "<code>textContent</code> returns the text of all text nodes as they are, even hidden ones, and is faster. <code>innerText</code> applies rendering rules, so it leaves out hidden text and respects line breaks, but reading it is slower because it needs layout.") },
      { lv: "senior", q: D("لماذا تضيّع <code>list.innerHTML += item</code> الأحداث، وما البديل الأفضل؟", "Why does <code>list.innerHTML += item</code> lose events, and what is the better alternative?"),
        a: A("لأنها تعني قراءة HTML الحالي كنص ثم إلحاقه وإعادة تحليل الكل ببناء عناصر جديدة، فتُرمى العناصر القديمة ومعها مستمعاتها وحالتها. البدائل: <code>append</code> أو <code>insertAdjacentHTML</code> أو تفويض الحدث على الأب فلا يهم تجديد الأبناء.", "It reads the current HTML as a string, appends to it and re-parses everything into brand-new elements, so the old ones are discarded along with their listeners and state. The alternatives are <code>append</code>, <code>insertAdjacentHTML</code>, or delegating the event on the parent so replacing children does not matter.") },
    ],
    refs: [
      { s: "MDN", u: MA + "Node/textContent", t: D("Node.textContent", "Node.textContent") },
      { s: "MDN", u: MA + "Element/innerHTML", t: D("Element.innerHTML ومخاطره", "Element.innerHTML and its security notes") },
      { s: "JSI", u: JI + "modifying-document", t: D("تعديل المستند", "Modifying the document") },
    ],
    quiz: [
      Q("القائمة ul فيها عشرة عناصر li وكل عنصر له مستمع click. ينفّذ الكود <code>list.innerHTML += &quot;&lt;li&gt;جديد&lt;/li&gt;&quot;</code>. ماذا يحدث للعناصر العشرة القديمة؟",
        "The list ul has ten li elements, each with a click listener. The code runs <code>list.innerHTML += &quot;&lt;li&gt;new item&lt;/li&gt;&quot;</code>. What happens to the ten old elements?",
        [["تبقى كما هي مع مستمعاتها", "They stay as they were with their listeners"], ["تُستبدل بنسخ جديدة تظهر مثلها لكن بلا مستمعاتها", "They are replaced by fresh copies that look the same but have no listeners"], ["تُحذف كلها ويبقى العنصر الجديد فقط", "They are all removed and only the new one remains"], ["يرمي المتصفح خطأ بسبب الإلحاق", "The browser throws an error because of the concatenation"]], 1,
        "الإسناد يسلسل HTML الحالي ويعيد تحليله فيُنشئ عناصر جديدة بنفس الشكل، وتُرمى القديمة مع مستمعاتها. لذلك نستعمل append أو insertAdjacentHTML أو تفويض الحدث.",
        "The assignment serialises the current HTML and re-parses it, creating new elements that look identical, while the old ones are thrown away with their listeners. Use append, insertAdjacentHTML or event delegation."),
      Q("p تحتوي النص Hi ثم span داخلية نصها secret ومخفية بـ display:none. أي مقارنة صحيحة؟",
        "A p contains the text Hi followed by an inner span with the text secret that is hidden with display:none. Which comparison is correct?",
        [["textContent يعيد Hi secret و innerText يعيد Hi", "textContent returns Hi secret and innerText returns Hi"], ["كلاهما يعيد Hi فقط", "Both return Hi only"], ["textContent يعيد Hi و innerText يعيد Hi secret", "textContent returns Hi and innerText returns Hi secret"], ["كلاهما يعيد Hi secret", "Both return Hi secret"]], 0,
        "textContent لا يهتم بالتنسيق فيجمع كل العُقد النصية بما فيها المخفية، بينما innerText يعكس ما يراه المستخدم فيستثني النص المخفي بـ CSS.",
        "textContent ignores styling and concatenates every text node, hidden ones included, while innerText reflects what the user sees and so leaves out text hidden by CSS."),
    ],
  },

  "js-18": {
    deep: [
      { t: D("مراحل انتشار الحدث وتفويض الأحداث", "Event propagation phases and event delegation"),
        html: D(
          `<p>الحدث يمر بثلاث مراحل: <strong>الالتقاط</strong> (Capture) نزولًا من الجذر إلى الهدف، ثم الهدف، ثم <strong>الفقاعة</strong> (Bubble) صعودًا. المستمعات العادية تعمل في الفقاعة، ويمكن طلب الالتقاط بوسيط ثالث <code>true</code>. و<code>event.target</code> هو العنصر الذي وقع عليه الحدث فعلًا، بينما <code>currentTarget</code> هو العنصر الذي يحمل المستمع.</p>${C18}<p>ميزة الفقاعة تسمح بـ <strong>التفويض</strong>: مستمع واحد على الأب يخدم أبناء حاليين ومستقبليين. المشكلة أن <code>target</code> قد يكون عنصرًا داخليًا كـ <code>span</code> داخل <code>li</code>، لذا استعمل <code>closest</code> بدل مقارنة الوسم مباشرة.</p>`,
          `<p>An event travels in three phases: <strong>capture</strong> from the root down to the target, then the target itself, then <strong>bubble</strong> upward. Normal listeners run in the bubble phase, and you can ask for capture with a third argument <code>true</code>. <code>event.target</code> is the element the event really happened on, while <code>currentTarget</code> is the element carrying the listener.</p>${C18}<p>Bubbling enables <strong>delegation</strong>: one listener on the parent serves current and future children. The catch is that <code>target</code> may be an inner element such as a <code>span</code> inside an <code>li</code>, so use <code>closest</code> instead of comparing the tag directly.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نفضّل <code>addEventListener</code> على <code>onclick</code>؟", "Why prefer <code>addEventListener</code> over <code>onclick</code>?"),
        a: A("لأنها تسمح بعدة مستمعات لنفس الحدث دون أن يستبدل أحدها الآخر، وتتيح خيارات مثل <code>once</code> و<code>capture</code> و<code>passive</code>، ويمكن إزالتها بـ <code>removeEventListener</code>. خاصية <code>onclick</code> تحمل مستمعًا واحدًا فقط.", "Because it allows several listeners for the same event without one replacing another, supports options such as <code>once</code>, <code>capture</code> and <code>passive</code>, and can be removed with <code>removeEventListener</code>. The <code>onclick</code> property holds only a single listener.") },
      { lv: "junior", q: D("ماذا تفعل <code>preventDefault</code> وهل توقف الانتشار؟", "What does <code>preventDefault</code> do, and does it stop propagation?"),
        a: A("<code>preventDefault</code> تلغي السلوك الافتراضي للمتصفح مثل متابعة رابط أو إرسال نموذج، لكنها لا توقف انتشار الحدث إلى الآباء. لإيقاف الانتشار تستعمل <code>stopPropagation</code>، وهما مستقلتان.", "<code>preventDefault</code> cancels the browser's default behaviour such as following a link or submitting a form, but it does not stop the event from reaching parents. Stopping propagation needs <code>stopPropagation</code>; the two are independent.") },
      { lv: "mid", q: D("ما الفرق بين <code>target</code> و <code>currentTarget</code>؟", "What is the difference between <code>target</code> and <code>currentTarget</code>?"),
        a: A("<code>target</code> هو أعمق عنصر وقع عليه الحدث ويبقى ثابتًا خلال الانتشار. <code>currentTarget</code> يتغير حسب العنصر الذي يعمل مستمعه الآن، وهو يساوي <code>this</code> في الدوال العادية. في التفويض نقرأ <code>target</code> لمعرفة المصدر.", "<code>target</code> is the deepest element the event happened on and stays fixed throughout propagation. <code>currentTarget</code> changes to whichever element's listener is running now, and equals <code>this</code> in regular functions. In delegation we read <code>target</code> to find the source.") },
      { lv: "mid", q: D("ما هو تفويض الأحداث ولماذا هو مفيد في القوائم الديناميكية؟", "What is event delegation and why does it help with dynamic lists?"),
        a: A("هو وضع مستمع واحد على عنصر أب والتعرف على الابن المقصود عبر <code>event.target.closest(...)</code>. يوفر الذاكرة لأنه لا يكرر المستمعات، ويعمل على العناصر التي تُضاف لاحقًا دون ربط جديد.", "It means putting a single listener on an ancestor and identifying the intended child through <code>event.target.closest(...)</code>. It saves memory because listeners are not duplicated, and it works for elements added later without any new wiring.") },
      { lv: "senior", q: D("متى لا ينفع التفويض؟ وما دور الخيار <code>passive</code>؟", "When does delegation not work, and what is the <code>passive</code> option for?"),
        a: A("لا ينفع مع أحداث لا تفقّع مثل <code>focus</code> و<code>blur</code> (يوجد بديلاها <code>focusin</code> و<code>focusout</code>) ولا مع من يوقف الانتشار في الأسفل. الخيار <code>passive: true</code> يعد المتصفح بألا تستدعي <code>preventDefault</code>، فيستطيع تمرير التمرير فورًا دون انتظار المستمع، وهو مهم لـ <code>touchstart</code> و<code>wheel</code>.", "It fails for events that do not bubble such as <code>focus</code> and <code>blur</code> (use <code>focusin</code> and <code>focusout</code> instead) and when something below stops propagation. The <code>passive: true</code> option promises the browser you will not call <code>preventDefault</code>, so it can scroll immediately without waiting for your listener, which matters for <code>touchstart</code> and <code>wheel</code>.") },
    ],
    refs: [
      { s: "MDN", u: MA + "EventTarget/addEventListener", t: D("addEventListener وخياراته", "addEventListener and its options") },
      { s: "JSI", u: JI + "bubbling-and-capturing", t: D("الفقاعة والالتقاط", "Bubbling and capturing") },
      { s: "JSI", u: JI + "event-delegation", t: D("تفويض الأحداث", "Event delegation") },
    ],
    quiz: [
      Q("في ul مستمع click على الـ ul نفسها يتحقق من e.target.tagName === \"LI\". كل li تحتوي span تحمل النص. ينقر المستخدم على النص نفسه. ماذا يحدث؟",
        "A click listener on the ul checks e.target.tagName === \"LI\". Each li contains a span holding the text, and the user clicks on the text itself. What happens?",
        [["يتحقق الشرط لأن الحدث يفقّع من li", "The condition passes because the event bubbles from the li"], ["لا يتحقق الشرط لأن target هو span، فيلزم e.target.closest(\"li\")", "The condition fails because target is the span, so e.target.closest(\"li\") is needed"], ["لا يصل الحدث إلى ul أصلًا", "The event never reaches the ul at all"], ["يرمي المتصفح خطأ لأن target ليس li", "The browser throws because target is not an li"]], 1,
        "target هو أعمق عنصر وقع عليه النقر وهو span. الحدث يصل فعلًا إلى ul بالفقاعة لكن الاختبار على الوسم يفشل. closest تصعد من span إلى li الأقرب.",
        "target is the deepest element that was clicked, the span. The event does reach the ul by bubbling, but the tag test fails. closest climbs from the span to the nearest li."),
      Q("على الأب مستمعان للنقر: A في مرحلة الفقاعة، و B بخيار capture:true. على الابن مستمع C. ينقر المستخدم على الابن. ما ترتيب التنفيذ؟",
        "The parent has two click listeners: A in the bubble phase, and B with capture:true. The child has listener C. The user clicks the child. In what order do they run?",
        [["A ثم C ثم B", "A, C, B"], ["C ثم A ثم B", "C, A, B"], ["B ثم C ثم A", "B, C, A"], ["B ثم A ثم C", "B, A, C"]], 2,
        "الالتقاط ينزل أولًا فيعمل B، ثم الهدف فيعمل C، ثم الفقاعة صعودًا فيعمل A. ترتيب تسجيل المستمعات لا يغيّر ترتيب المراحل.",
        "Capture goes down first so B runs, then the target so C runs, then the bubble phase goes up so A runs. The order in which listeners were registered does not change the phase order."),
    ],
  },

  "js-19": {
    deep: [
      { t: D("Destructuring: القيم الافتراضية وإعادة التسمية والتداخل", "Destructuring: defaults, renaming and nesting"),
        html: D(
          `<p>يفكّك Destructuring المصفوفات حسب <strong>الموضع</strong> والكائنات حسب <strong>اسم المفتاح</strong>. يمكنك إعادة التسمية بـ <code>{ a: x }</code>، وإعطاء قيمة افتراضية بـ <code>{ a = 1 }</code>، والتداخل داخل كائنات ومصفوفات. نقطة تُخطئ فيها الكثيرون: القيمة الافتراضية تُستعمل <strong>فقط عندما تكون القيمة <code>undefined</code></strong>، أما <code>null</code> و<code>0</code> و<code>""</code> فتُحفظ كما هي.</p>${C19}<p>وتفكيك <code>null</code> أو <code>undefined</code> يرمي <code>TypeError</code>، لذلك أعطِ الوسيط قيمة افتراضية <code>= {}</code> لكنها لا تحميك من تمرير <code>null</code> صراحة. التبديل <code>[x, y] = [y, x]</code> يعمل لأن الطرف الأيمن يُقيَّم أولًا.</p>`,
          `<p>Destructuring unpacks arrays by <strong>position</strong> and objects by <strong>key name</strong>. You can rename with <code>{ a: x }</code>, give a default with <code>{ a = 1 }</code>, and nest inside objects and arrays. A point many people get wrong: the default is used <strong>only when the value is <code>undefined</code></strong>; <code>null</code>, <code>0</code> and <code>""</code> are kept as they are.</p>${C19}<p>Destructuring <code>null</code> or <code>undefined</code> throws a <code>TypeError</code>, so give the parameter a default <code>= {}</code>, though that does not protect you from an explicit <code>null</code>. The swap <code>[x, y] = [y, x]</code> works because the right side is evaluated first.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين تفكيك المصفوفة وتفكيك الكائن؟", "What is the difference between array and object destructuring?"),
        a: A("المصفوفة تُفكَّك بحسب الترتيب فتكتب أسماء المتغيرات بين <code>[ ]</code> بالتسلسل، والكائن بحسب أسماء الخصائص بين <code>{ }</code> فلا يهم الترتيب. في الكائن يمكن إعادة التسمية بـ <code>{ name: n }</code>.", "Arrays are unpacked by order, with variable names listed in sequence inside <code>[ ]</code>, while objects are unpacked by property name inside <code>{ }</code>, so order does not matter. With objects you can rename using <code>{ name: n }</code>.") },
      { lv: "junior", q: D("كيف تتخطى عنصرًا أو تأخذ الباقي في تفكيك مصفوفة؟", "How do you skip an element or take the rest in array destructuring?"),
        a: A("تترك فراغًا بفاصلة مثل <code>const [a, , c] = arr</code> لتخطي الثاني. وتجمع الباقي بـ <code>const [first, ...rest] = arr</code> وعنصر Rest يجب أن يكون الأخير ويصبح مصفوفة جديدة.", "You leave a gap with a comma such as <code>const [a, , c] = arr</code> to skip the second. You collect the remainder with <code>const [first, ...rest] = arr</code>, and the rest element must be last and becomes a new array.") },
      { lv: "mid", q: D("متى تُستعمل القيمة الافتراضية في التفكيك؟", "When is a destructuring default value used?"),
        a: A("فقط عندما تكون القيمة المفكّكة <code>undefined</code>، سواء كانت الخاصية غائبة أو مساوية له صراحة. القيمة <code>null</code> أو <code>0</code> أو النص الفارغ لا تُستبدل، وإن أردت ذلك استعمل <code>??</code> أو <code>||</code> بعد التفكيك.", "Only when the unpacked value is <code>undefined</code>, whether the property is missing or explicitly equals it. <code>null</code>, <code>0</code> or an empty string are not replaced; if you want that, use <code>??</code> or <code>||</code> after destructuring.") },
      { lv: "mid", q: D("لماذا يفيد تفكيك وسائط الدالة، وما خطر ذلك؟", "Why is destructuring function parameters useful, and what is the risk?"),
        a: A("يعطي ما يشبه الوسائط المسماة: <code>function f({ a, b = 2 })</code> فلا يهم ترتيب الوسائط ويوثّق ما تحتاجه الدالة. الخطر أن استدعاءها بلا وسيط يرمي <code>TypeError</code>، فأضف <code>= {}</code>، ويظل تمرير <code>null</code> يفشل.", "It gives something like named parameters: <code>function f({ a, b = 2 })</code> makes argument order irrelevant and documents what the function needs. The risk is that calling it with no argument throws a <code>TypeError</code>, so add <code>= {}</code>, and passing <code>null</code> still fails.") },
      { lv: "senior", q: D("هل التفكيك ينسخ عميقًا؟ وما أثره على المراجع؟", "Does destructuring deep-copy, and what does it mean for references?"),
        a: A("لا. يقرأ القيم فقط، فإذا كانت القيمة كائنًا تحصل على مرجع للكائن نفسه لا نسخة. تعديل الكائن عبر المتغير الجديد يغيّر الأصل. الأنماط المتداخلة تنزل في المرجع لكنها لا تنسخ شيئًا، وللنسخ العميق يلزم <code>structuredClone</code>.", "No. It only reads values, so when a value is an object you receive a reference to the same object, not a copy. Mutating it through the new variable changes the original. Nested patterns walk down the reference but copy nothing; for a deep copy you need <code>structuredClone</code>.") },
    ],
    refs: [
      { s: "MDN", u: M + "Reference/Operators/Destructuring", t: D("Destructuring assignment", "Destructuring assignment") },
      { s: "JSI", u: JI + "destructuring-assignment", t: D("Destructuring assignment", "Destructuring assignment") },
    ],
    quiz: [
      Q("const { a = 1, b = 2, c = 3 } = { a: null, b: undefined, c: 0 }; ما قيم a و b و c؟",
        "const { a = 1, b = 2, c = 3 } = { a: null, b: undefined, c: 0 }; What are a, b and c?",
        [["1 و 2 و 3", "1, 2 and 3"], ["null و 2 و 0", "null, 2 and 0"], ["null و undefined و 0", "null, undefined and 0"], ["1 و 2 و 0", "1, 2 and 0"]], 1,
        "الافتراضي يُطبَّق على undefined فقط. a تحمل null فتبقى، و b هي undefined فتأخذ 2، و c تساوي 0 وهي قيمة موجودة فتبقى 0.",
        "A default applies to undefined only. a holds null so it stays, b is undefined so it becomes 2, and c is 0, a present value, so it stays 0."),
      Q("function f({ a, b } = {}) { return a + b; } ماذا يحدث عند f(null)؟",
        "function f({ a, b } = {}) { return a + b; } What happens on f(null)?",
        [["تُستعمل {} الافتراضية فيعيد NaN", "The default {} is used and it returns NaN"], ["يعيد null", "It returns null"], ["يرمي TypeError لأن null لا يستبدلها الافتراضي ولا يمكن تفكيكها", "It throws a TypeError, since null is not replaced by the default and cannot be destructured"], ["يعيد 0", "It returns 0"]], 2,
        "قيمة الوسيط الافتراضية تُستعمل عند undefined فقط. تمرير null صراحة يمرره كما هو إلى نمط التفكيك فيرمي TypeError. أما f() فتعيد NaN.",
        "A parameter default applies only for undefined. Passing null explicitly hands it to the destructuring pattern as is, which throws a TypeError. By contrast f() would return NaN."),
    ],
  },

  "js-20": {
    deep: [
      { t: D("Spread نسخة سطحية، وترتيب المفاتيح مهم", "Spread makes shallow copies, and key order matters"),
        html: D(
          `<p>الرمز <code>...</code> في موضع الاستدعاء أو الإنشاء هو <strong>Spread</strong> وينشر عناصر قابلة للتكرار (للمصفوفات والنصوص) أو خصائص الكائن، وفي موضع التعريف هو <strong>Rest</strong> يجمع الباقي ويجب أن يكون الأخير. في الكائنات يُنسخ ما هو خاص بالكائن فقط ويُطبَّق الأحدث فوق الأقدم، فالترتيب يحسم من يفوز.</p>${C20}<p>كل نسخ Spread <strong>سطحي</strong>: الكائنات الداخلية تبقى مشتركة. وانتبه أن نشر كائن عادي داخل مصفوفة <code>[...obj]</code> يرمي <code>TypeError</code> لأنه ليس قابلًا للتكرار، بينما <code>{...arr}</code> يعمل ويعطي مفاتيح الفهارس.</p>`,
          `<p>The <code>...</code> symbol at a call or creation site is <strong>spread</strong>: it expands iterables (arrays, strings) or an object's own properties; at a definition site it is <strong>rest</strong>, collecting the remainder, and it must be last. For objects only own properties are copied and later ones are applied over earlier ones, so order decides who wins.</p>${C20}<p>Every spread copy is <strong>shallow</strong>: inner objects stay shared. Also note that spreading a plain object into an array <code>[...obj]</code> throws a <code>TypeError</code> because it is not iterable, while <code>{...arr}</code> works and yields index keys.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين Spread و Rest؟", "What is the difference between spread and rest?"),
        a: A("الرمز نفسه <code>...</code> لكن الوظيفة تعتمد على المكان: Spread <strong>ينشر</strong> عناصر مصفوفة أو كائن في مكان آخر، بينما Rest <strong>يجمع</strong> عدة قيم في مصفوفة داخل وسائط الدالة أو التفكيك.", "The symbol is the same <code>...</code> but the job depends on position: spread <strong>expands</strong> the elements of an array or object elsewhere, while rest <strong>gathers</strong> several values into an array in function parameters or destructuring.") },
      { lv: "junior", q: D("كيف تنسخ مصفوفة أو تدمج مصفوفتين دون تعديل الأصل؟", "How do you copy an array or merge two arrays without changing the originals?"),
        a: A("للنسخ <code>const b = [...a]</code> وللدمج <code>const c = [...a, ...b]</code>. يُنشأ مصفوفة جديدة فلا تتأثر الأصول، بخلاف <code>push</code> الذي يعدل المصفوفة الأصلية.", "To copy use <code>const b = [...a]</code> and to merge <code>const c = [...a, ...b]</code>. A new array is created so the originals are untouched, unlike <code>push</code> which mutates the original.") },
      { lv: "mid", q: D("لماذا لا يكفي <code>{ ...obj }</code> لنسخ كائن فيه كائنات داخلية؟", "Why is <code>{ ...obj }</code> not enough to copy an object that has nested objects?"),
        a: A("لأنه ينسخ مستوى واحدًا: الخصائص البدائية تُنسخ بالقيمة، أما الخصائص التي هي كائنات فتُنسخ مراجعها، فيشترك الأصل والنسخة بنفس الكائن الداخلي. استعمل <code>structuredClone</code> للنسخ العميق، أو انسخ المستوى الداخلي يدويًا حين تحدّثه.", "Because it copies one level only: primitive properties are copied by value, but properties that are objects have their references copied, so the original and the copy share the same inner object. Use <code>structuredClone</code> for a deep copy, or copy the inner level yourself when you update it.") },
      { lv: "mid", q: D("ماذا يحدث عند تعارض المفاتيح في <code>{ ...a, ...b }</code>؟", "What happens when keys collide in <code>{ ...a, ...b }</code>?"),
        a: A("تُكتب خصائص <code>a</code> أولًا ثم <code>b</code>، فتفوز قيمة <code>b</code> للمفتاح المكرر، لكن موضع المفتاح يبقى حيث ظهر أول مرة. هذا هو أساس نمط التحديث غير القابل للتعديل: <code>{ ...state, count: 2 }</code>.", "Properties of <code>a</code> are written first and then <code>b</code>, so <code>b</code>'s value wins for a duplicate key, though the key keeps the position where it first appeared. This underlies the immutable-update pattern <code>{ ...state, count: 2 }</code>.") },
      { lv: "senior", q: D("ما الفرق بين Rest والكائن <code>arguments</code>؟", "What is the difference between rest parameters and the <code>arguments</code> object?"),
        a: A("Rest مصفوفة حقيقية تحمل الوسائط المتبقية فقط وتتوفر دوال <code>map</code> و<code>filter</code>، وتعمل في الدوال السهمية. أما <code>arguments</code> فشبيه بمصفوفة يضم كل الوسائط ولا يوجد في الدوال السهمية. لذلك يُفضَّل Rest في الكود الحديث.", "Rest is a real array holding only the remaining arguments, with <code>map</code> and <code>filter</code> available, and it works in arrow functions. <code>arguments</code> is array-like, holds all arguments, and does not exist in arrow functions. That is why rest is preferred in modern code.") },
    ],
    refs: [
      { s: "MDN", u: M + "Reference/Operators/Spread_syntax", t: D("Spread syntax", "Spread syntax (...)") },
      { s: "MDN", u: M + "Reference/Functions/rest_parameters", t: D("Rest parameters", "Rest parameters") },
      { s: "JSI", u: JI + "rest-parameters-spread", t: D("Rest و Spread", "Rest parameters and spread syntax") },
    ],
    quiz: [
      Q("const o = { b: 3, ...{ a: 1, b: 2 } }; ما ناتج JSON.stringify(o)؟",
        "const o = { b: 3, ...{ a: 1, b: 2 } }; What is JSON.stringify(o)?",
        [["{\"b\":3,\"a\":1}", "{\"b\":3,\"a\":1}"], ["{\"a\":1,\"b\":3}", "{\"a\":1,\"b\":3}"], ["{\"a\":1,\"b\":2}", "{\"a\":1,\"b\":2}"], ["{\"b\":2,\"a\":1}", "{\"b\":2,\"a\":1}"]], 3,
        "المفتاح b يُنشأ أولًا بالقيمة 3 فيأخذ الموضع الأول، ثم يضيف النشر a ويعيد كتابة b بالقيمة 2 دون تغيير موضعه. فتكون النتيجة b ثم a وقيمة b تساوي 2.",
        "The key b is created first with 3 and takes the first position, then the spread adds a and overwrites b with 2 without moving it. The result is b then a, with b equal to 2."),
      Q("const state = { user: { n: 1 }, items: [1] }; const next = { ...state, items: [...state.items, 2] }; next.user.n = 9; ما قيمة state.user.n وهل تغيّرت state.items؟",
        "const state = { user: { n: 1 }, items: [1] }; const next = { ...state, items: [...state.items, 2] }; next.user.n = 9; What is state.user.n, and did state.items change?",
        [["1 ولم تتغير items", "1, and items did not change"], ["9 وتغيّرت items إلى [1, 2]", "9, and items changed to [1, 2]"], ["9 ولم تتغير items", "9, and items did not change"], ["1 وتغيّرت items إلى [1, 2]", "1, and items changed to [1, 2]"]], 2,
        "items أُنشئت لها مصفوفة جديدة فلا تتأثر الأصلية. أما user فنُسخ مرجعها فقط فهي الكائن نفسه في الحالتين، فتصبح state.user.n تساوي 9. هذا خطأ شائع في التحديثات غير القابلة للتعديل.",
        "items got a brand-new array, so the original is unaffected. user only had its reference copied, so it is the same object in both, and state.user.n becomes 9. This is a common bug in immutable updates."),
    ],
  },

  "js-21": {
    deep: [
      { t: D("الوحدات: روابط حيّة وتقييم لمرة واحدة", "Modules: live bindings and single evaluation"),
        html: D(
          `<p>الاستيراد في ES Modules ليس نسخة من القيمة بل <strong>رابط حيّ</strong> للمتغير المُصدَّر: إذا غيّره الملف المصدِّر ترى الوحدة المستوردة القيمة الجديدة، لكنها لا تستطيع الإسناد إليه لأن الرابط للقراءة فقط. وتُقيَّم الوحدة <strong>مرة واحدة</strong> فقط حتى لو استوردها عدة ملفات، لذلك تتصرف كـ singleton يحفظ حالتها.</p>${C21}<p>الوحدات تعمل دائمًا في الوضع الصارم ومؤجلة مثل <code>defer</code>، ولها نطاق خاص فلا تتسرب متغيراتها للنطاق العام. وتحتاج خادمًا بسبب قواعد CORS، فلا تعمل غالبًا عند فتح الملف بـ <code>file://</code>.</p>`,
          `<p>An import in ES modules is not a copy of the value but a <strong>live binding</strong> to the exported variable: if the exporting file changes it, the importing module sees the new value, yet it cannot assign to it because the binding is read-only. A module is <strong>evaluated once</strong> even if many files import it, so it behaves like a singleton holding its state.</p>${C21}<p>Modules always run in strict mode and are deferred like <code>defer</code>, with their own scope so variables do not leak into the global scope. They need a server because of CORS rules, so they usually fail when the page is opened through <code>file://</code>.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>export default</code> والتصدير المسمّى؟", "What is the difference between <code>export default</code> and named exports?"),
        a: A("التصدير المسمّى <code>export const a</code> يُستورد بنفس الاسم بين أقواس <code>import { a }</code> ويمكن وجود كثير منها. الافتراضي واحد فقط في الملف ويُستورد بأي اسم بلا أقواس <code>import x from</code>. كثيرون يفضلون المسمّى لأنه يسهّل البحث والتحسين.", "A named export <code>export const a</code> is imported by that same name in braces <code>import { a }</code> and a file can have many. The default is limited to one per file and is imported under any name without braces <code>import x from</code>. Many prefer named exports because they are easier to search and refactor.") },
      { lv: "junior", q: D("لماذا نكتب <code>type=\"module\"</code> في وسم السكربت؟", "Why do we write <code>type=\"module\"</code> on the script tag?"),
        a: A("ليفهم المتصفح أن الملف وحدة ES فيسمح بـ <code>import</code> و<code>export</code> ويطبق الوضع الصارم والنطاق الخاص. وبدونه يرمي المتصفح خطأ صياغة عند أول <code>import</code>، وتُحمَّل الوحدات تلقائيًا بأسلوب مؤجل.", "So the browser treats the file as an ES module, enabling <code>import</code> and <code>export</code> with strict mode and a private scope. Without it the browser throws a syntax error at the first <code>import</code>, and modules are loaded in a deferred way automatically.") },
      { lv: "mid", q: D("ما الفرق بين ES Modules و CommonJS؟", "What is the difference between ES modules and CommonJS?"),
        a: A("ES Modules هي المعيار في اللغة: <code>import</code> و<code>export</code> ساكنة تُحلَّل قبل التنفيذ فتتيح tree-shaking، وتعمل في المتصفح وNode. CommonJS خاص بـ Node بالدالة <code>require</code> المتزامنة التي تُنفَّذ وقت التشغيل وتعيد نسخة من القيم المصدّرة.", "ES modules are the language standard: <code>import</code> and <code>export</code> are static and analysed before execution, enabling tree-shaking, and they work in browsers and Node. CommonJS is Node-specific, using the synchronous <code>require</code> function that runs at run time and returns the exported values.") },
      { lv: "mid", q: D("ما هو الاستيراد الديناميكي <code>import()</code> ومتى تستعمله؟", "What is dynamic <code>import()</code> and when do you use it?"),
        a: A("هو تعبير يعيد promise بكائن الوحدة، ويمكن استدعاؤه في أي مكان وبمسار محسوب. يُستعمل للتحميل الكسول للأجزاء الثقيلة كالمحرّرات أو عند الحاجة لشرط، فيقلل حجم الحزمة الأولى. يعمل أيضًا في السكربتات العادية غير الوحدات.", "It is an expression returning a promise of the module object, callable anywhere with a computed path. It is used for lazy-loading heavy parts such as editors or conditional features, shrinking the initial bundle. It also works in classic non-module scripts.") },
      { lv: "senior", q: D("كيف تتعامل الوحدات مع الاعتماد الدائري؟", "How do modules handle circular dependencies?"),
        a: A("تُحلَّل الروابط أولًا ثم تُنفَّذ الوحدات، فالوحدة التي تُستورد دائريًا قد لا تكون نفّذت بعد، وقراءة مُصدَّر <code>let</code> أو <code>const</code> منها قبل تقييمه ترمي <code>ReferenceError</code> لأنه في منطقة TDZ، بينما الدوال المصرَّحة تكون متاحة. الحل: كسر الدورة بنقل المشترك إلى وحدة ثالثة.", "Bindings are resolved first and then modules execute, so a module imported circularly may not have run yet, and reading its <code>let</code> or <code>const</code> export before evaluation throws a <code>ReferenceError</code> from the TDZ, while declared functions are available. The fix is breaking the cycle by moving shared code to a third module.") },
    ],
    refs: [
      { s: "MDN", u: M + "Guide/Modules", t: D("دليل JavaScript modules", "JavaScript modules guide") },
      { s: "MDN", u: M + "Reference/Statements/import", t: D("عبارة import", "import statement") },
      { s: "JSI", u: JI + "modules-intro", t: D("مقدمة إلى Modules", "Modules, introduction") },
    ],
    quiz: [
      Q("counter.js يحوي export let n = 0; و export function inc() { n++; }. في main.js: import { n, inc } from \"./counter.js\"; inc(); console.log(n); ثم n = 5;. ما النتيجة؟",
        "counter.js contains export let n = 0; and export function inc() { n++; }. In main.js: import { n, inc } from \"./counter.js\"; inc(); console.log(n); then n = 5;. What is the result?",
        [["يطبع 0 ثم تنجح n = 5", "It prints 0 and then n = 5 succeeds"], ["يطبع 1 ثم يرمي TypeError عند n = 5", "It prints 1 and then n = 5 throws a TypeError"], ["يطبع 1 ثم تنجح n = 5 وتتغير في counter.js", "It prints 1 and then n = 5 succeeds and changes counter.js too"], ["يطبع 0 ثم يرمي TypeError", "It prints 0 and then throws a TypeError"]], 1,
        "الاستيراد رابط حيّ للمتغير، فبعد inc() تُقرأ القيمة 1 لا نسخة قديمة. لكن الرابط للقراءة فقط من جهة المستورد، فالإسناد يرمي TypeError. التغيير يتم عبر دالة من الوحدة نفسها.",
        "An import is a live binding, so after inc() you read 1, not a stale copy. But the binding is read-only on the importer's side, so assignment throws a TypeError. Changes must go through a function in the exporting module."),
      Q("a.js و b.js يستوردان كلاهما log.js الذي يحوي console.log(\"loaded\") في أعلى مستواه. main.js يستورد a.js ثم b.js. كم مرة تُطبع loaded؟",
        "a.js and b.js both import log.js, which has console.log(\"loaded\") at its top level. main.js imports a.js and then b.js. How many times is loaded printed?",
        [["مرتان", "Twice"], ["مرة واحدة", "Once"], ["ثلاث مرات", "Three times"], ["لا تُطبع حتى يُستدعى شيء مصدَّر منها", "Never, until something exported from it is called"]], 1,
        "الوحدة تُقيَّم مرة واحدة لكل موقع ثم تُخزَّن في خريطة الوحدات، ويشترك كل المستوردين بنفس النسخة. الكود في أعلى مستواها يعمل عند أول تحميل فقط.",
        "A module is evaluated once per location and then cached in the module map, and all importers share that single instance. Its top-level code runs only on the first load."),
    ],
  },

  "js-22": {
    deep: [
      { t: D("حلقة الأحداث: المهام والمهام الدقيقة", "The event loop: tasks and microtasks"),
        html: D(
          `<p>JavaScript تنفّذ على خيط واحد: كومة استدعاءات واحدة، وما يقع من مؤقتات وأحداث وشبكة يوضع في <strong>طابور المهام</strong>. لا تأخذ الحلقة مهمة جديدة إلا حين تفرغ الكومة. وهناك <strong>طابور المهام الدقيقة</strong> (promises و<code>queueMicrotask</code>) يُفرَّغ بالكامل بعد كل مهمة وقبل الرسم والمهمة التالية، فيسبق أي <code>setTimeout</code> مهما كان تأخيره صفرًا.</p>${C22}<p>التأخير في <code>setTimeout</code> حدّ أدنى لا ضمان؛ فإذا كان الخيط مشغولًا بحلقة طويلة ينتظر المؤقت. ولذلك لا تستعمل حلقات الانتظار المشغولة، ووزّع العمل الثقيل أو انقله إلى Web Worker.</p>`,
          `<p>JavaScript runs on a single thread: one call stack, and whatever timers, events and network results occur are queued in the <strong>task queue</strong>. The loop takes a new task only when the stack is empty. There is also a <strong>microtask queue</strong> (promises and <code>queueMicrotask</code>) that is drained completely after each task and before rendering and the next task, so it beats any <code>setTimeout</code> even with a zero delay.</p>${C22}<p>The delay in <code>setTimeout</code> is a minimum, not a guarantee; if the thread is busy with a long loop the timer waits. So avoid busy-wait loops, split heavy work, or move it to a Web Worker.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا تُسمّى JavaScript أحادية الخيط وهل هذا يعني أنها لا تدعم العمل غير المتزامن؟", "Why is JavaScript called single-threaded, and does it mean no async work?"),
        a: A("لأن كودك يعمل على كومة استدعاءات واحدة في كل مرة. لكن المتصفح يوفر مؤقتات وشبكة وأحداثًا تعمل خارج الخيط، وتعيد نتائجها عبر طوابير إلى حلقة الأحداث، فيبدو العمل متزامنًا دون حجب الصفحة.", "Because your code runs on one call stack at a time. But the browser provides timers, networking and events that work outside the thread and hand results back through queues to the event loop, so work happens concurrently without blocking the page.") },
      { lv: "junior", q: D("لماذا يُطبع <code>setTimeout(fn, 0)</code> بعد باقي الكود؟", "Why does <code>setTimeout(fn, 0)</code> run after the rest of the code?"),
        a: A("لأن callback يوضع في طابور المهام ولا يُنفَّذ إلا بعد انتهاء الكود المتزامن الحالي وتفريغ المهام الدقيقة، حتى لو كان التأخير صفرًا. التأخير يحدد أبكر وقت للتنفيذ وليس وقتًا مضمونًا.", "Because the callback goes to the task queue and runs only after the current synchronous code finishes and microtasks are drained, even with a zero delay. The delay sets the earliest time to run, not a guaranteed time.") },
      { lv: "mid", q: D("ما الفرق بين المهام والمهام الدقيقة، وأيهما يسبق؟", "What is the difference between tasks and microtasks, and which comes first?"),
        a: A("المهام مثل <code>setTimeout</code> والأحداث وتُنفَّذ واحدة كل دورة. المهام الدقيقة مثل <code>then</code> و<code>queueMicrotask</code> وتُفرَّغ كلها بعد المهمة الحالية قبل التالية. لذلك تسبق المهام الدقيقة، ويمكن لسلسلة لا تنتهي منها أن تجوّع الرسم.", "Tasks are things like <code>setTimeout</code> and events, run one per loop turn. Microtasks such as <code>then</code> and <code>queueMicrotask</code> are drained fully after the current task and before the next. So microtasks go first, and an endless chain of them can starve rendering.") },
      { lv: "mid", q: D("ما الفرق بين <code>setInterval</code> و <code>setTimeout</code> المتكرر؟", "What is the difference between <code>setInterval</code> and a recursive <code>setTimeout</code>?"),
        a: A("<code>setInterval</code> يجدول التنفيذ بفواصل ثابتة بغض النظر عن زمن callback، وقد تتراكم الاستدعاءات إن كان العمل أبطأ من الفاصل. <code>setTimeout</code> الذي يعيد جدولة نفسه بعد الانتهاء يضمن فاصلًا بين نهاية التنفيذ والبداية التالية. وكلاهما يحتاج <code>clear</code> عند الانتهاء.", "<code>setInterval</code> schedules at fixed intervals regardless of how long the callback takes, so calls can bunch up if the work is slower than the interval. A <code>setTimeout</code> that reschedules itself after finishing guarantees a gap between the end of one run and the start of the next. Both need a <code>clear</code> call when done.") },
      { lv: "senior", q: D("كيف تتعامل مع مهمة حسابية طويلة دون تجميد الواجهة؟", "How do you handle a long computation without freezing the UI?"),
        a: A("المهمة الطويلة تحجب الأحداث والرسم لأن الخيط واحد. قسّمها إلى أجزاء صغيرة تجدولها بـ <code>setTimeout</code> أو <code>requestIdleCallback</code>، أو انقلها إلى <code>Web Worker</code> يعمل بخيط منفصل ويتواصل بالرسائل. استعمال promises وحده لا يكفي لأنه لا يخلق خيطًا جديدًا.", "A long task blocks events and painting since there is one thread. Split it into small chunks scheduled with <code>setTimeout</code> or <code>requestIdleCallback</code>, or move it to a <code>Web Worker</code> that runs on a separate thread and communicates by messages. Promises alone do not help because they do not create a new thread.") },
    ],
    refs: [
      { s: "MDN", u: M + "Event_loop", t: D("حلقة الأحداث", "The event loop") },
      { s: "MDN", u: MA + "Window/setTimeout", t: D("setTimeout", "setTimeout()") },
      { s: "JSI", u: JI + "event-loop", t: D("حلقة الأحداث والمهام الدقيقة", "Event loop: microtasks and macrotasks") },
    ],
    quiz: [
      Q("console.log(\"A\"); setTimeout(() => console.log(\"B\"), 0); Promise.resolve().then(() => console.log(\"C\")); console.log(\"D\"); ما ترتيب الطباعة؟",
        "console.log(\"A\"); setTimeout(() => console.log(\"B\"), 0); Promise.resolve().then(() => console.log(\"C\")); console.log(\"D\"); What is the print order?",
        [["A B C D", "A B C D"], ["A D B C", "A D B C"], ["A D C B", "A D C B"], ["A C D B", "A C D B"]], 2,
        "A وD متزامنتان فتعملان أولًا. بعد انتهاء الكومة تُفرَّغ المهام الدقيقة فيُطبع C، ثم تأتي مهمة المؤقت فيُطبع B.",
        "A and D are synchronous and run first. When the stack empties the microtasks are drained so C prints, and only then does the timer task run and print B."),
      Q("setTimeout(() => console.log(\"fired\"), 50); ثم حلقة while تشغل الخيط 300 ملّي ثانية. متى يُطبع fired تقريبًا؟",
        "setTimeout(() => console.log(\"fired\"), 50); is followed by a while loop that occupies the thread for 300 ms. Roughly when does fired print?",
        [["بعد نحو 50 ملّي ثانية في الخيط الموازي", "After about 50 ms on a parallel thread"], ["بعد نحو 350 ملّي ثانية", "After about 350 ms"], ["بعد نحو 300 ملّي ثانية، فور انتهاء الحلقة", "After about 300 ms, right when the loop ends"], ["لا يُطبع لأن الحلقة تُلغي المؤقت", "Never, because the loop cancels the timer"]], 2,
        "المؤقت ينتهي عدّه بعد 50ms لكن callback ينتظر في الطابور لأن الخيط مشغول، فلا يعمل إلا حين تنتهي الحلقة عند نحو 300ms. التأخير حدّ أدنى لا موعد مضمون.",
        "The timer's countdown ends at 50 ms but its callback waits in the queue because the thread is busy, so it runs only when the loop finishes at about 300 ms. The delay is a minimum, not a guaranteed time."),
    ],
  },

  "js-23": {
    deep: [
      { t: D("سلسلة then: كل خطوة promise جديد", "Chaining then: every step is a new promise"),
        html: D(
          `<p>كل <code>then</code> و<code>catch</code> و<code>finally</code> يعيد promise <strong>جديدًا</strong>. ما تعيده الدالة (أو promise تعيده) يصبح قيمة الحلقة التالية، وما ترميه يحوّلها إلى رفض. لذلك <code>catch</code> الذي يعيد قيمة <strong>يُصلح السلسلة</strong> فتكمل <code>then</code> التالية بنجاح، وإذا لم تُرجع شيئًا كانت القيمة <code>undefined</code>. أما <code>finally</code> فلا يغيّر القيمة، يمرّرها كما هي.</p>${C23}<p>للمهام المتوازية: <code>Promise.all</code> تفشل عند أول رفض وتتجاهل الباقي (لكنها لا تلغي ما بدأ)، و<code>allSettled</code> تنتظر الكل وتعطي حالة كل واحدة، و<code>race</code> تتبع أسرع واحدة، و<code>any</code> أول نجاح. وكل رفض بلا معالج يسبب خطأ <code>unhandledrejection</code>.</p>`,
          `<p>Every <code>then</code>, <code>catch</code> and <code>finally</code> returns a <strong>new</strong> promise. Whatever the callback returns (or a promise it returns) becomes the value of the next link, and whatever it throws turns it into a rejection. So a <code>catch</code> that returns a value <strong>repairs the chain</strong> and the next <code>then</code> runs with success, and if it returns nothing the value is <code>undefined</code>. <code>finally</code> does not change the value; it passes it through.</p>${C23}<p>For parallel work: <code>Promise.all</code> rejects at the first rejection and ignores the rest (without cancelling what already started), <code>allSettled</code> waits for all and reports each state, <code>race</code> follows the fastest, and <code>any</code> takes the first success. Any rejection without a handler raises an <code>unhandledrejection</code> error.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما حالات الـ Promise الثلاث؟", "What are the three states of a promise?"),
        a: A("<code>pending</code> قيد الانتظار، ثم إما <code>fulfilled</code> بقيمة أو <code>rejected</code> بسبب. وبعد أن تستقر الحالة لا تتغير أبدًا، ولا يمكن أن تُحسم مرتين، ويظل بإمكانك الاستماع إليها بعد استقرارها.", "<code>pending</code> while waiting, then either <code>fulfilled</code> with a value or <code>rejected</code> with a reason. Once settled the state never changes and cannot be settled twice, and you can still attach handlers to it after it settled.") },
      { lv: "junior", q: D("لماذا نفضّل سلسلة <code>then</code> على callbacks متداخلة؟", "Why prefer a <code>then</code> chain over nested callbacks?"),
        a: A("تتجنب «جحيم callbacks» لأن الخطوات تُكتب متسلسلة بدل التداخل المتزايد، ويكفي <code>catch</code> واحد في النهاية لالتقاط الخطأ من أي خطوة. كما تُركَّب النتائج بسهولة مع <code>Promise.all</code>.", "It avoids callback hell because steps read in sequence instead of growing nesting, and a single <code>catch</code> at the end handles an error from any step. Results also compose easily with <code>Promise.all</code>.") },
      { lv: "mid", q: D("ما الفرق بين <code>Promise.all</code> و <code>allSettled</code> و <code>race</code> و <code>any</code>؟", "What is the difference between <code>Promise.all</code>, <code>allSettled</code>, <code>race</code> and <code>any</code>?"),
        a: A("<code>all</code>: مصفوفة النتائج أو الفشل عند أول رفض. <code>allSettled</code>: تنتظر الجميع دائمًا وتعيد كائنات بالحالة والقيمة. <code>race</code>: أول من يستقر نجاحًا أو فشلًا. <code>any</code>: أول نجاح، وترفض بـ <code>AggregateError</code> إذا رُفضت كلها.", "<code>all</code>: the array of results, or failure at the first rejection. <code>allSettled</code>: always waits for everyone and returns objects with status and value. <code>race</code>: the first to settle, success or failure. <code>any</code>: the first success, rejecting with <code>AggregateError</code> if all are rejected.") },
      { lv: "mid", q: D("ماذا يحدث إذا رميت خطأ داخل <code>then</code>؟", "What happens if you throw inside a <code>then</code>?"),
        a: A("لا يخرج الخطأ إلى الخارج بل يحوّل الـ promise الذي يعيده <code>then</code> إلى مرفوض بذلك الخطأ، فتمر السلسلة عبر الخطوات التالية حتى تصل لأقرب <code>catch</code>. وإن لم يوجد حدث <code>unhandledrejection</code>.", "The error does not escape outward; instead the promise returned by <code>then</code> becomes rejected with that error, so the chain skips down through later steps until the nearest <code>catch</code>. If there is none, an <code>unhandledrejection</code> event fires.") },
      { lv: "senior", q: D("هل <code>new Promise(async (resolve) => ...)</code> فكرة جيدة؟", "Is <code>new Promise(async (resolve) => ...)</code> a good idea?"),
        a: A("لا، فالدالة <code>async</code> داخل المنفّذ تبتلع الأخطاء: إذا رميت فيها لا يُرفض الـ promise الخارجي بل يبقى معلقًا للأبد وينتج رفض غير معالج. الأفضل أن تكون الدالة نفسها <code>async</code> وتعيد القيمة، أو أن تُغلّف callbacks القديمة فقط بـ <code>new Promise</code>.", "No, an <code>async</code> function inside the executor swallows errors: if it throws, the outer promise is not rejected and stays pending forever while producing an unhandled rejection. Better to make the function itself <code>async</code> and return the value, and use <code>new Promise</code> only to wrap legacy callbacks.") },
    ],
    refs: [
      { s: "MDN", u: M + "Reference/Global_Objects/Promise", t: D("Promise على MDN", "Promise on MDN") },
      { s: "MDN", u: M + "Guide/Using_promises", t: D("استعمال Promises", "Using promises") },
      { s: "JSI", u: JI + "promise-chaining", t: D("سلسلة Promises", "Promises chaining") },
    ],
    quiz: [
      Q("Promise.reject(new Error(\"a\")).catch(() => console.log(1)).then((v) => console.log(2, v)).finally(() => console.log(3)); ماذا يُطبع؟",
        "Promise.reject(new Error(\"a\")).catch(() => console.log(1)).then((v) => console.log(2, v)).finally(() => console.log(3)); What is printed?",
        [["1 ثم 3 فقط", "1 then 3 only"], ["1 ثم \"2 undefined\" ثم 3", "1, then \"2 undefined\", then 3"], ["1 ثم \"2 Error\" ثم 3", "1, then \"2 Error\", then 3"], ["1 فقط", "1 only"]], 1,
        "catch عالج الرفض وأعاد undefined لأن الدالة لا ترجع شيئًا، فصار الـ promise التالي ناجحًا بقيمة undefined فيعمل then، ثم يعمل finally دائمًا.",
        "catch handled the rejection and returned undefined since the callback returns nothing, so the next promise is fulfilled with undefined and then runs, and finally always runs after."),
      Q("const [x] = await Promise.all([slow(), fail(), other()]) حيث fail يُرفض بعد 10ms وslow يحتاج 2 ثانية. ماذا يحدث؟",
        "const [x] = await Promise.all([slow(), fail(), other()]) where fail rejects after 10 ms and slow needs 2 seconds. What happens?",
        [["ينتظر الكل ثم يرمي بعد ثانيتين", "It waits for all and throws after two seconds"], ["يرمي سبب الرفض بعد نحو 10ms، بينما يستمر slow بالعمل في الخلفية دون إلغاء", "It throws the rejection reason after about 10 ms, while slow keeps running in the background, not cancelled"], ["يرمي بعد 10ms ويُلغى slow تلقائيًا", "It throws after 10 ms and slow is automatically cancelled"], ["يعيد x بقيمة slow ويتجاهل الخطأ", "It gives x the value of slow and ignores the error"]], 1,
        "Promise.all تفشل سريعًا عند أول رفض فتُرفض فورًا، لكن لا توجد آلية إلغاء في promises، فتكمل العمليات الأخرى. استعمل allSettled لنتائج كاملة أو AbortController لإلغاء الطلبات.",
        "Promise.all fails fast at the first rejection so it rejects immediately, but promises have no cancellation, so the other operations carry on. Use allSettled for full results or AbortController to cancel requests."),
    ],
  },

  "js-24": {
    deep: [
      { t: D("fetch لا يرفض عند أخطاء HTTP، والجسم يُقرأ مرة واحدة", "fetch does not reject on HTTP errors, and the body reads once"),
        html: D(
          `<p>الـ promise الذي تعيده <code>fetch</code> يُرفض فقط عند فشل الشبكة أو الإلغاء أو منع CORS. الاستجابة بحالة <code>404</code> أو <code>500</code> تُعدّ نجاحًا من وجهة نظره، لذلك افحص <code>response.ok</code> بنفسك. وجسم الاستجابة <strong>مجرى</strong> يُستهلك مرة واحدة، فاستدعاء <code>json()</code> ثم <code>text()</code> يرمي <code>TypeError</code> إلا إذا استعملت <code>response.clone()</code> قبل القراءة.</p>${C24}<p>لا توجد مهلة افتراضية، فاستعمل <code>AbortController</code> (أو <code>AbortSignal.timeout</code> حيث يتوفر). وعند إرسال JSON اضبط <code>Content-Type</code> وحوّل الجسم بـ <code>JSON.stringify</code>. والطلب لنطاق آخر يخضع لـ CORS، وعدم السماح من الخادم يمنع قراءة الاستجابة.</p>`,
          `<p>The promise returned by <code>fetch</code> rejects only on network failure, abort or a CORS block. A response with status <code>404</code> or <code>500</code> counts as success from its point of view, so check <code>response.ok</code> yourself. The response body is a <strong>stream</strong> consumed once, so calling <code>json()</code> and then <code>text()</code> throws a <code>TypeError</code> unless you call <code>response.clone()</code> before reading.</p>${C24}<p>There is no default timeout, so use an <code>AbortController</code> (or <code>AbortSignal.timeout</code> where available). When sending JSON set <code>Content-Type</code> and convert the body with <code>JSON.stringify</code>. A request to another origin is subject to CORS, and if the server does not allow it the response cannot be read.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نحتاج <code>await response.json()</code> بعد <code>fetch</code>؟", "Why do we need <code>await response.json()</code> after <code>fetch</code>?"),
        a: A("لأن <code>fetch</code> تنتهي عند وصول الترويسات فقط، والجسم يصل كمجرى. الدالة <code>json()</code> تقرأ الجسم كله وتحلله وتعيد promise بالقيمة، ولذلك تحتاج انتظارًا ثانيًا. وترفض هذه الدالة إن كان النص ليس JSON صالحًا.", "Because <code>fetch</code> resolves as soon as the headers arrive, and the body comes as a stream. <code>json()</code> reads the entire body, parses it and returns a promise of the value, hence the second await. It rejects if the text is not valid JSON.") },
      { lv: "junior", q: D("كيف ترسل بيانات JSON بطريقة POST؟", "How do you send JSON data with POST?"),
        a: A("تمرر كائن الخيارات: <code>method: \"POST\"</code> و<code>headers: { \"Content-Type\": \"application/json\" }</code> و<code>body: JSON.stringify(data)</code>. بدون الترويسة قد يفسّر الخادم الجسم كنص عادي، وتمرير كائن JavaScript مباشرة إلى <code>body</code> يعطي <code>[object Object]</code>.", "Pass an options object: <code>method: \"POST\"</code>, <code>headers: { \"Content-Type\": \"application/json\" }</code> and <code>body: JSON.stringify(data)</code>. Without the header the server may treat the body as plain text, and passing a JavaScript object straight into <code>body</code> sends <code>[object Object]</code>.") },
      { lv: "mid", q: D("لماذا لا يدخل الخطأ 404 إلى <code>catch</code>؟ وكيف تعالجه؟", "Why does a 404 not reach <code>catch</code>, and how do you handle it?"),
        a: A("لأن 404 استجابة HTTP صحيحة وصلت من الخادم، و<code>fetch</code> ترفض فقط عند تعذّر الاتصال. افحص <code>if (!response.ok)</code> وارمِ خطأً بنفسك ليصل إلى <code>catch</code>، ويمكنك قراءة جسم الخطأ لعرض رسالة الخادم.", "Because 404 is a valid HTTP response that arrived from the server, and <code>fetch</code> rejects only when the connection could not be made. Check <code>if (!response.ok)</code> and throw an error yourself so it reaches <code>catch</code>; you can also read the error body to show the server's message.") },
      { lv: "mid", q: D("كيف تضع مهلة أو تلغي طلب <code>fetch</code>؟", "How do you add a timeout to or cancel a <code>fetch</code> request?"),
        a: A("تنشئ <code>AbortController</code> وتمرر <code>signal</code> في الخيارات ثم تستدعي <code>abort()</code> عند الحاجة، فيُرفض الطلب بـ <code>AbortError</code>. للمهلة تستعمل <code>setTimeout</code> لاستدعاء <code>abort</code> أو <code>AbortSignal.timeout(ms)</code> حيث يتوفر. وتفيد في إلغاء طلبات قديمة عند بحث متتابع.", "Create an <code>AbortController</code>, pass its <code>signal</code> in the options and call <code>abort()</code> when needed, and the request rejects with an <code>AbortError</code>. For a timeout use <code>setTimeout</code> to call <code>abort</code>, or <code>AbortSignal.timeout(ms)</code> where available. It also helps cancel stale requests during type-ahead search.") },
      { lv: "senior", q: D("ما هو CORS وهل يحمي الخادم؟", "What is CORS, and does it protect the server?"),
        a: A("هو آلية يطبقها المتصفح: الصفحة من أصل ما لا تقرأ استجابة أصل آخر إلا إذا سمح الخادم بترويسة مثل <code>Access-Control-Allow-Origin</code>. لا يحمي الخادم، فأي عميل غير المتصفح يتجاوزه، والطلبات البسيطة قد تصل للخادم فعلًا وإنما تُحجب القراءة. الحماية الحقيقية بالمصادقة على الخادم.", "It is a browser-enforced mechanism: a page from one origin cannot read another origin's response unless the server permits it with a header such as <code>Access-Control-Allow-Origin</code>. It does not protect the server; any non-browser client bypasses it, and simple requests may well reach the server with only the read blocked. Real protection is authentication on the server.") },
    ],
    refs: [
      { s: "MDN", u: MA + "Fetch_API/Using_Fetch", t: D("استعمال Fetch", "Using the Fetch API") },
      { s: "MDN", u: MA + "Response/ok", t: D("Response.ok", "Response.ok") },
      { s: "JSI", u: JI + "fetch", t: D("Fetch", "Fetch") },
    ],
    quiz: [
      Q("الخادم يعيد 404 مع جسم JSON فيه رسالة. الكود: try { const r = await fetch(u); const d = await r.json(); show(d.title); } catch { showError(); } ماذا يحدث؟",
        "The server answers 404 with a JSON body containing a message. The code: try { const r = await fetch(u); const d = await r.json(); show(d.title); } catch { showError(); } What happens?",
        [["يعمل catch لأن 404 فشل", "catch runs because 404 is a failure"], ["لا يعمل catch، ويُنفَّذ show(d.title) على جسم الخطأ فيظهر undefined غالبًا", "catch does not run, and show(d.title) runs on the error body, probably showing undefined"], ["يرمي json() خطأً دائمًا مع أي 404", "json() always throws on a 404"], ["تُعيد fetch القيمة null", "fetch returns null"]], 1,
        "fetch نجحت لأن الخادم ردّ. json() تقرأ جسم الخطأ بنجاح لأنه JSON صالح، فلا يصل التنفيذ إلى catch. يلزم فحص r.ok قبل استعمال البيانات.",
        "fetch succeeded because the server replied. json() reads the error body fine since it is valid JSON, so execution never reaches catch. You must check r.ok before using the data."),
      Q("const r = await fetch(u); const a = await r.json(); const b = await r.text(); ماذا يحدث عند السطر الأخير؟",
        "const r = await fetch(u); const a = await r.json(); const b = await r.text(); What happens on the last line?",
        [["يعيد b النص الخام للجسم نفسه", "b holds the raw text of the same body"], ["يعيد b سلسلة فارغة", "b is an empty string"], ["يُرفض الـ promise بـ TypeError لأن الجسم استُهلك بالفعل", "The promise rejects with a TypeError because the body was already consumed"], ["تُعيد الطلب إلى الخادم تلقائيًا", "It automatically re-requests from the server"]], 2,
        "جسم Response مجرى يُقرأ مرة واحدة. بعد json() يصبح bodyUsed مساويًا true فترفض text() بـ TypeError. استدعِ r.clone() قبل القراءة الأولى إذا احتجت الاثنتين.",
        "A Response body is a stream read once. After json() bodyUsed is true so text() rejects with a TypeError. Call r.clone() before the first read if you need both."),
    ],
  },

  "js-25": {
    deep: [
      { t: D("try وcatch وfinally: ما يلتقطه وما لا يلتقطه", "try, catch and finally: what they catch and what they miss"),
        html: D(
          `<p>الكتلة <code>finally</code> تعمل دائمًا حتى لو سبقها <code>return</code> أو <code>throw</code>، وتُنفَّذ <strong>قبل</strong> خروج القيمة من الدالة؛ وإذا أعادت هي قيمة فإنها تتجاوز غيرها. ويُلتقط داخل <code>catch</code> الخطأ المتزامن فقط: خطأ داخل <code>setTimeout</code> يقع بعد انتهاء <code>try</code> فلا يراه. في الكود غير المتزامن استعمل <code>await</code> داخل <code>try</code> أو <code>.catch</code>.</p>${C25}<p>ارمِ كائنات <code>Error</code> لا نصوصًا حتى تحصل على <code>stack</code>، وميّز الأنواع بـ <code>instanceof</code> أو <code>name</code>، وأعد رمي ما لا تعرف معالجته. و<code>JSON.parse</code> يرمي <code>SyntaxError</code> مع نص غير صالح، فغلّفه دائمًا حين يأتي النص من خارج برنامجك.</p>`,
          `<p>The <code>finally</code> block always runs, even after a <code>return</code> or <code>throw</code>, and it executes <strong>before</strong> the value leaves the function; if it returns a value itself, that overrides the others. Inside <code>catch</code> you catch only synchronous errors: an error inside <code>setTimeout</code> happens after <code>try</code> has finished and never reaches it. In asynchronous code use <code>await</code> inside <code>try</code> or <code>.catch</code>.</p>${C25}<p>Throw <code>Error</code> objects, not strings, so you get a <code>stack</code>, tell types apart with <code>instanceof</code> or <code>name</code>, and rethrow what you cannot handle. <code>JSON.parse</code> throws a <code>SyntaxError</code> for invalid text, so always wrap it when the text comes from outside your program.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما وظيفة <code>finally</code> ومتى نستعملها؟", "What is <code>finally</code> for and when do we use it?"),
        a: A("هي كتلة تعمل في كل الحالات، سواء نجح <code>try</code> أو دخل <code>catch</code>. تناسب التنظيف مثل إخفاء مؤشر التحميل أو إغلاق اتصال أو إلغاء مؤقت، حتى لا تكرر الكود في الفرعين.", "It is a block that runs in every case, whether <code>try</code> succeeded or <code>catch</code> ran. It suits cleanup such as hiding a loading spinner, closing a connection or clearing a timer, so you do not duplicate code in both branches.") },
      { lv: "junior", q: D("لماذا نرمي <code>new Error(\"msg\")</code> بدل نص عادي؟", "Why throw <code>new Error(\"msg\")</code> instead of a plain string?"),
        a: A("كائن <code>Error</code> يحمل <code>message</code> و<code>name</code> و<code>stack</code> الذي يبين مكان الخطأ، وأدوات التتبع تعتمد عليه. رمي نص لا يعطي سجل استدعاءات، ويصعّب التفرقة بين الأنواع داخل <code>catch</code>.", "An <code>Error</code> object carries <code>message</code>, <code>name</code> and a <code>stack</code> showing where it happened, and tooling relies on it. Throwing a string gives no call stack and makes telling types apart inside <code>catch</code> hard.") },
      { lv: "mid", q: D("لماذا لا يلتقط <code>try/catch</code> خطأ داخل <code>setTimeout</code> أو promise بلا await؟", "Why does <code>try/catch</code> not catch an error inside <code>setTimeout</code> or an un-awaited promise?"),
        a: A("لأن callback يُنفَّذ لاحقًا في مهمة جديدة بعد أن غادر التنفيذ كتلة <code>try</code> وانتهت كومتها. الحل وضع <code>try/catch</code> داخل callback نفسه، أو استعمال <code>await</code> داخل <code>try</code> في دالة <code>async</code>، أو <code>.catch()</code> على الـ promise.", "Because the callback runs later in a new task, after execution has left the <code>try</code> block and its stack is gone. The fix is placing <code>try/catch</code> inside the callback itself, using <code>await</code> inside <code>try</code> in an <code>async</code> function, or <code>.catch()</code> on the promise.") },
      { lv: "mid", q: D("كيف تنشئ نوع خطأ مخصصًا وما فائدته؟", "How do you create a custom error type and what is it good for?"),
        a: A("ترث من <code>Error</code> بـ <code>class HttpError extends Error</code> وتستدعي <code>super(message)</code> وتضبط <code>this.name</code> وحقولًا إضافية مثل <code>status</code>. فائدته أن تميّز الأخطاء المتوقعة في <code>catch</code> بـ <code>instanceof</code> وتعالجها بطريقة مختلفة عن الأخطاء البرمجية.", "You extend <code>Error</code> with <code>class HttpError extends Error</code>, call <code>super(message)</code> and set <code>this.name</code> plus extra fields such as <code>status</code>. It lets you distinguish expected errors in <code>catch</code> with <code>instanceof</code> and handle them differently from programming bugs.") },
      { lv: "senior", q: D("كيف تتعامل مع الأخطاء غير الملتقطة على مستوى التطبيق؟", "How do you deal with uncaught errors at application level?"),
        a: A("تُسجَّل مستمعات عامة: <code>window.onerror</code> للأخطاء المتزامنة و<code>unhandledrejection</code> للـ promises المرفوضة بلا معالج، وتُرسل التفاصيل إلى خدمة تتبع. لكنها شبكة أمان للتسجيل لا بديل عن المعالجة الموضعية، ويجب أن يظهر للمستخدم أمر مفهوم لا شاشة معطلة.", "You register global listeners: <code>window.onerror</code> for synchronous errors and <code>unhandledrejection</code> for rejected promises without a handler, and send details to a tracking service. They are a logging safety net, not a replacement for local handling, and the user should see something understandable rather than a broken screen.") },
    ],
    refs: [
      { s: "MDN", u: M + "Reference/Statements/try...catch", t: D("try...catch", "try...catch") },
      { s: "MDN", u: M + "Reference/Global_Objects/JSON/parse", t: D("JSON.parse", "JSON.parse()") },
      { s: "JSI", u: JI + "try-catch", t: D("معالجة الأخطاء try...catch", "Error handling, try...catch") },
      { s: "JSI", u: JI + "custom-errors", t: D("أخطاء مخصصة", "Custom errors, extending Error") },
    ],
    quiz: [
      Q("function f() { try { return \"try\"; } finally { console.log(\"fin\"); } } console.log(f()); ما الذي يُطبع وبأي ترتيب؟",
        "function f() { try { return \"try\"; } finally { console.log(\"fin\"); } } console.log(f()); What is printed and in which order?",
        [["try ثم fin", "try then fin"], ["fin فقط", "fin only"], ["try فقط لأن return يتجاوز finally", "try only, because return skips finally"], ["fin ثم try", "fin then try"]], 3,
        "قيمة return تُحسب وتُحفظ، ثم تعمل finally فتطبع fin قبل أن تغادر الدالة، وبعد ذلك يطبع الاستدعاء الخارجي try.",
        "The return value is computed and held, then finally runs and prints fin before the function actually exits, and only afterwards does the outer call print try."),
      Q("try { setTimeout(() => { throw new Error(\"x\"); }, 0); } catch (e) { console.log(\"caught\"); } ماذا يحدث؟",
        "try { setTimeout(() => { throw new Error(\"x\"); }, 0); } catch (e) { console.log(\"caught\"); } What happens?",
        [["يُطبع caught", "caught is printed"], ["يُطبع caught مرتين", "caught is printed twice"], ["لا يُطبع caught، ويظهر الخطأ كخطأ غير ملتقط لاحقًا", "caught is not printed, and the error surfaces later as uncaught"], ["يرمي المتصفح خطأ فوريًا عند السطر نفسه", "The browser throws immediately on that very line"]], 2,
        "setTimeout تكتفي بجدولة callback ثم ينتهي try بسلام. حين يعمل callback لاحقًا لم تعد كتلة try في الكومة فيصبح الخطأ غير ملتقط. ضع try/catch داخل callback.",
        "setTimeout merely schedules the callback and try finishes normally. When the callback runs later the try block is no longer on the stack, so the error is uncaught. Put try/catch inside the callback."),
    ],
  },
};
