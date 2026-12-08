// Deep-dive layer for the Programming Fundamentals track, lessons 17-31 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const wiki = (path, ar, en) => ({ s: "Wikipedia", u: "https://en.wikipedia.org/wiki/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const jsi = (path, ar, en) => ({ s: "JSI", u: "https://javascript.info/" + path, t: D(ar, en) });

const C17a = pre(`function parse(json) {
  try { return JSON.parse(json); }
  catch (e) { console.log(e.name); return null; }
  finally { console.log("done"); }
}
parse("{bad"); // prints: SyntaxError, then done`);
const C17b = pre(`const arr = [1, 2];
let sum = 0;
for (let i = 0; i <= arr.length; i++) sum += arr[i]; // off by one
console.log(sum); // NaN: 0 + 1 + 2 + undefined`);
const C18a = pre(`function secondLargest(a) {
  let first = -Infinity, second = -Infinity;
  for (const x of a) {
    if (x > first) { second = first; first = x; }
    else if (x < first && x > second) second = x;
  }
  return second;
}
console.log(secondLargest([4, 9, 9, 2])); // 4
console.log(secondLargest([5, 5]));       // -Infinity: no second value`);
const C19a = pre(`git init
git add app.js
git commit -m "Add app"
git switch -c feature/login
git switch main
git merge feature/login`);
const C19b = pre(`<<<<<<< HEAD
const tax = 0.15;
=======
const tax = 0.14;
>>>>>>> feature/tax`);
const C20a = pre(`function topWord(text) {
  const counts = {};
  for (const w of text.toLowerCase().split(/\\s+/)) {
    if (!w) continue;
    counts[w] = (counts[w] ?? 0) + 1;
  }
  let best = null;
  for (const w in counts) if (best === null || counts[w] > counts[best]) best = w;
  return best;
}
console.log(topWord("to be or not to be to")); // "to"`);
const C21a = pre(`function sum(a, i = 0) {
  if (i === a.length) return 0;      // base case
  return a[i] + sum(a, i + 1);       // smaller problem
}
console.log(sum([3, 4, 5])); // 12`);
const C21b = pre(`const memo = new Map();
function fib(n) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const v = fib(n - 1) + fib(n - 2);
  memo.set(n, v);
  return v;
}
console.log(fib(50)); // 12586269025
const flat = (x) => (Array.isArray(x) ? x.flatMap(flat) : [x]);
console.log(flat([1, [2, [3]]])); // [1, 2, 3]`);
const Q17a = pre(`function f() {
  try { return "a"; }
  finally { console.log("b"); }
}
console.log(f());`);
const Q18a = pre(`console.log(Math.max(...[]), Math.min(...[]));`);
const Q20a = pre(`topWord("a b a b")`);
const Q21a = pre(`function g(n) {
  if (n === 0) return;
  console.log(n);
  g(n - 1);
  console.log(n);
}
g(2);`);

const C22a = pre(`function balanced(s) {
  const pairs = { ")": "(", "]": "[" };
  const stack = [];
  for (const ch of s) {
    if (ch === "(" || ch === "[") stack.push(ch);
    else if (ch in pairs) { if (stack.pop() !== pairs[ch]) return false; }
  }
  return stack.length === 0;
}
console.log(balanced("([])"), balanced("([)]"), balanced("((")); // true false false`);
const C22b = pre(`class Queue {
  constructor() { this.items = []; this.head = 0; }
  enqueue(x) { this.items.push(x); }
  dequeue() { return this.items[this.head++]; } // no element is moved
  get size() { return this.items.length - this.head; }
}
const m = new Map([[1, "number"], ["1", "string"]]);
console.log(m.size, new Set([NaN, NaN, [1], [1]]).size); // 2 3`);
const Q22a = pre(`const s = new Set([1, "1", 1.0, NaN, NaN]);
console.log(s.size);`);

const C23a = pre(`function binarySearch(a, target) {
  let lo = 0, hi = a.length - 1, steps = 0;
  while (lo <= hi) {
    steps++;
    const mid = Math.floor((lo + hi) / 2);
    if (a[mid] === target) return { index: mid, steps };
    if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  return { index: -1, steps };
}
console.log(binarySearch([1, 3, 5, 7, 9, 11, 13], 13)); // { index: 6, steps: 3 }`);
const C23b = pre(`const ids = [1, 2, 3, 4];
const slow = [2, 3, 9].filter((x) => ids.includes(x)); // includes scans the array: O(n * m)
const set = new Set(ids);
const fast = [2, 3, 9].filter((x) => set.has(x));      // set lookup is O(1) on average: O(n + m)
console.log(slow, fast); // [2, 3] [2, 3]`);
const Q23a = pre(`let c = 0;
for (let i = 1; i <= 16; i *= 2) c++;
console.log(c);`);
const Q23b = pre(`for (const o of orders) {
  const u = users.find((x) => x.id === o.userId);
  total[u.name] = (total[u.name] ?? 0) + o.amount;
}`);

const C24a = pre(`const data = [1, 2, 3, 4];
const evens = data.filter((x) => x % 2 === 0);  // [2, 4]
const squares = evens.map((x) => x * x);        // [4, 16]
const total = squares.reduce((acc, x) => acc + x, 0); // 0+4=4, then 4+16=20
console.log(total, data); // 20 [1, 2, 3, 4]  (data was not changed)`);
const C24b = pre(`const nums = [3, 1, 2];
const sorted = nums.sort();            // sort changes nums itself
console.log(nums === sorted);          // true: same array
const safe = [...nums].sort((a, b) => a - b); // copy first, then sort
class Counter { #n = 0; inc() { return ++this.#n; } }
const c = new Counter();
const f = c.inc;
try { f(); } catch (e) { console.log(e.name); } // TypeError: this was lost`);
const Q24a = pre(`const a = [1, 2, 3];
const b = a.reverse();
console.log(a === b, a[0]);`);
const Q24b = pre(`const f1 = (a) => a.push(1);
const f2 = (x) => x * Math.random();
const f3 = (a) => [...a, 1];
const f4 = (x) => { log.push(x); return x; };`);

const C25a = pre(`function run(code) {
  const stack = [];
  for (const [op, arg] of code) {
    if (op === "push") stack.push(arg);
    else {
      const b = stack.pop(), a = stack.pop();
      stack.push(op === "add" ? a + b : a * b);
    }
  }
  return stack.pop();
}
// 2 + 3 * 4 as bytecode
console.log(run([["push", 2], ["push", 3], ["push", 4], ["mul"], ["add"]])); // 14`);
const C25b = pre(`// file A: a syntax error, so NOTHING runs
console.log("start");
let x = ;

// file B: a runtime error, so "start" is printed first
console.log("start");
missingFunction();`);
const Q25a = pre(`console.log("a");
const x = 1;
x = 2;
console.log("b");`);

export const DEEP = {
  "prg-17": {
    deep: [
      {
        t: D("اقرأ الخطأ كما يقرأ الطبيب التحليل", "Read an error like a doctor reads a test"),
        html: D(
          `<p>رسالة الخطأ ليست عدوًا، بل <strong>تقرير جاهز</strong>: اسم الخطأ (مثل <code>TypeError</code>)، ثم الوصف، ثم <strong>stack trace</strong> وهو قائمة الدوال التي كانت قيد التنفيذ، والسطر الأعلى فيها هو مكان الانفجار. ابدأ دائمًا من السطر الأول للرسالة ثم أول سطر في الـ trace يخص كودك أنت.</p><p>لمعالجة الأخطاء المتوقعة نستخدم <code>try</code> للمحاولة و<code>catch</code> لاستقبال الخطأ و<code>finally</code> الذي يعمل دائمًا حتى لو وُجد <code>return</code>:</p>${C17a}<p>تشبيه بسيط: <code>try</code> هي المحاولة، و<code>catch</code> شبكة الأمان تحت لاعب الأكروبات، و<code>finally</code> هو تنظيف المسرح في كل الأحوال. لا تستخدم <code>catch</code> فارغة، لأنها تُخفي المشكلة بدل أن تحلها.</p>`,
          `<p>An error message is not an enemy; it is a <strong>ready-made report</strong>: the error name (such as <code>TypeError</code>), the description, then the <strong>stack trace</strong>, the list of functions that were running, whose top line is where it blew up. Always start with the first line of the message, then the first trace line that belongs to your own code.</p><p>For expected failures we use <code>try</code> to attempt, <code>catch</code> to receive the error and <code>finally</code>, which always runs even when a <code>return</code> exists:</p>${C17a}<p>A simple analogy: <code>try</code> is the attempt, <code>catch</code> is the safety net under the acrobat, and <code>finally</code> is clearing the stage in every case. Never write an empty <code>catch</code>, because it hides the problem instead of solving it.</p>`
        ),
      },
      {
        t: D("منهج لتصحيح خطأ المنطق", "A method for hunting logic bugs"),
        html: D(
          `<p>أخطاء المنطق صعبة لأن البرنامج لا يشتكي. الطريقة: <strong>1)</strong> أعد إنتاج الخطأ بأصغر مثال ممكن، <strong>2)</strong> خمّن أين تتوقف الحقيقة عن مطابقة توقعك، <strong>3)</strong> اطبع القيم بـ <code>console.log</code> أو أوقف التنفيذ بـ <code>debugger</code>، <strong>4)</strong> غيّر شيئًا واحدًا في كل مرة. من أشهر الأخطاء خطأ الإزاحة بواحد (off-by-one):</p>${C17b}<p>الحلقة تعمل حتى <code>i === 2</code> فتقرأ عنصرًا غير موجود <code>undefined</code>، وجمع الرقم مع <code>undefined</code> يعطي <code>NaN</code>. الحل: <code>i &lt; arr.length</code>. وتقنية "البطة المطاطية" تفيد: اشرح الكود بصوت عالٍ سطرًا سطرًا وغالبًا ستكتشف الخطأ بنفسك.</p>`,
          `<p>Logic bugs are hard because the program does not complain. The method: <strong>1)</strong> reproduce with the smallest possible example, <strong>2)</strong> guess where reality stops matching your expectation, <strong>3)</strong> print values with <code>console.log</code> or pause with <code>debugger</code>, <strong>4)</strong> change one thing at a time. A classic is the off-by-one error:</p>${C17b}<p>The loop runs until <code>i === 2</code>, reading a missing element, <code>undefined</code>, and adding a number to <code>undefined</code> gives <code>NaN</code>. The fix is <code>i &lt; arr.length</code>. The "rubber duck" technique helps: explain the code aloud line by line and you will often find the bug yourself.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين Syntax Error وRuntime Error وLogic Error؟", "What is the difference between a syntax, runtime and logic error?"), a: D("الخطأ النحوي يخالف قواعد اللغة فيمنع تشغيل الملف أصلًا. خطأ وقت التشغيل يحدث أثناء التنفيذ مثل قراءة خاصية من <code>undefined</code>. خطأ المنطق لا يوقف البرنامج لكن نتيجته خاطئة، وهو الأصعب لأنه لا يعطيك رسالة.", "A syntax error breaks the language rules so the file will not run at all. A runtime error happens during execution, such as reading a property of <code>undefined</code>. A logic error does not stop the program but gives a wrong result, and it is the hardest because there is no message.") },
      { lv: "junior", q: D("ما فائدة <code>finally</code>؟", "What is <code>finally</code> for?"), a: D("كتلة <code>finally</code> تُنفَّذ دائمًا سواء نجحت المحاولة أو فشلت، وحتى لو وُجدت <code>return</code> داخل <code>try</code>. نضع فيها التنظيف مثل إغلاق ملف أو إخفاء مؤشر التحميل.", "A <code>finally</code> block always runs whether the attempt succeeded or failed, even when a <code>return</code> sits inside <code>try</code>. We put cleanup there, such as closing a file or hiding a loading spinner.") },
      { lv: "mid", q: D("كيف تتعامل مع خطأ لا تستطيع إعادة إنتاجه دائمًا؟", "How do you handle a bug you cannot always reproduce?"), a: D("أجمع أكبر قدر من السياق: المدخلات والإصدار والتوقيت، وأضيف تسجيلًا (logging) في المواضع المشبوهة. ثم أبحث عن عوامل غير حتمية مثل الوقت والعشوائية والتزامن وترتيب الاستجابات، وأحاول إجبارها على التكرار بقيم ثابتة.", "I collect as much context as possible: inputs, version and timing, and add logging at suspicious places. Then I look for non-deterministic factors such as time, randomness, concurrency and response order, and try to force repetition with fixed values.") },
      { lv: "mid", q: D("لماذا لا يجب أن نستخدم <code>catch</code> فارغة؟", "Why should you never leave a <code>catch</code> block empty?"), a: D("لأنها تبتلع الخطأ فيستمر البرنامج بحالة فاسدة ويظهر العطل لاحقًا في مكان بعيد يصعب تتبعه. على الأقل سجّل الخطأ، أو أعد رميه إذا لم تعرف كيف تعالجه في هذا المستوى.", "Because it swallows the error, so the program continues in a corrupt state and the failure shows up later somewhere far away and hard to trace. At least log it, or rethrow it if you cannot handle it at that level.") },
      { lv: "senior", q: D("ما الفرق بين التقاط الخطأ والتحقق المسبق من المدخلات؟", "What is the difference between catching errors and validating inputs first?"), a: D("التحقق المسبق يمنع الأخطاء المتوقعة بتكلفة منخفضة ويعطي رسائل واضحة للمستخدم، بينما <code>try/catch</code> للأحداث الاستثنائية التي لا نتحكم بها كفشل الشبكة أو ملف JSON تالف. استخدام الاستثناءات للتحكم بالتدفق العادي بطيء ويصعّب القراءة.", "Up-front validation prevents expected errors cheaply and gives clear user messages, while <code>try/catch</code> is for exceptional events we do not control, such as network failure or corrupt JSON. Using exceptions for ordinary control flow is slow and hard to read.") },
    ],
    refs: [
      mdn("Web/JavaScript/Guide/Control_flow_and_error_handling", "التحكم بالتدفق ومعالجة الأخطاء في MDN", "Control flow and error handling on MDN"),
      jsi("try-catch", "معالجة الأخطاء try...catch", "Error handling with try...catch"),
      jsi("debugging-chrome", "التنقيح في المتصفح", "Debugging in the browser"),
    ],
    quiz: [
      Q(`ما الذي تطبعه الشيفرة التالية بالترتيب؟${Q17a}`, `What does this code print, in order?${Q17a}`, [["<code>b</code> ثم <code>a</code>", "<code>b</code> then <code>a</code>"], ["<code>a</code> ثم <code>b</code>", "<code>a</code> then <code>b</code>"], ["<code>a</code> فقط", "<code>a</code> only"], ["خطأ لأن <code>finally</code> بعد <code>return</code>", "an error because <code>finally</code> follows <code>return</code>"]], 0, "تُقيَّم قيمة <code>return</code> لكن <code>finally</code> تعمل قبل الخروج الفعلي من الدالة، فتُطبع <code>b</code> داخل الدالة ثم تُطبع <code>a</code> بواسطة <code>console.log</code> الخارجي.", "The <code>return</code> value is computed, but <code>finally</code> runs before the function actually exits, so <code>b</code> is printed inside the function and then <code>a</code> is printed by the outer <code>console.log</code>."),
      Q("قيمة <code>sum</code> في الشيفرة: <code>const arr=[1,2]; let sum=0; for(let i=0;i&lt;=arr.length;i++) sum+=arr[i];</code> هي:", "The value of <code>sum</code> in <code>const arr=[1,2]; let sum=0; for(let i=0;i&lt;=arr.length;i++) sum+=arr[i];</code> is:", [["<code>3</code>", "<code>3</code>"], ["<code>NaN</code>", "<code>NaN</code>"], ["<code>undefined</code>", "<code>undefined</code>"], ["<code>ReferenceError</code>", "<code>ReferenceError</code>"]], 1, "عند <code>i === 2</code> تُقرأ <code>arr[2]</code> وهي <code>undefined</code>، و<code>3 + undefined</code> تساوي <code>NaN</code> ولا يُرمى أي خطأ. هذا خطأ إزاحة بواحد.", "At <code>i === 2</code> the code reads <code>arr[2]</code>, which is <code>undefined</code>, and <code>3 + undefined</code> is <code>NaN</code> with no error thrown. It is an off-by-one bug."),
    ],
  },
  "prg-18": {
    deep: [
      {
        t: D("مثال محلول: ثاني أكبر رقم", "Worked example: the second largest number"),
        html: D(
          `<p>لنطبّق الخطوات الست على مسألة: "أعطني ثاني أكبر رقم في قائمة". <strong>الفهم:</strong> هل التكرار يُحسب؟ (نقرر: القيمة الثانية <em>المختلفة</em>). <strong>الأمثلة:</strong> <code>[4,9,9,2]</code> يعطي <code>4</code>. <strong>الحالات الحدّية:</strong> قائمة فارغة أو عنصر واحد أو كلها متساوية. <strong>الخوارزمية:</strong> نمرّ مرة واحدة ونحتفظ بأكبر قيمتين.</p>${C18a}<p>تتبّع <code>[4,9,9,2]</code>: عند <code>4</code> يصبح <code>first=4</code>، عند <code>9</code> ينتقل <code>4</code> إلى <code>second</code>، عند <code>9</code> الثانية لا يحدث شيء لأنها ليست أكبر ولا أصغر، وعند <code>2</code> لا يتغير شيء. لاحظ أن الحالة الحدّية <code>[5,5]</code> أعادت <code>-Infinity</code> وهذا قرار يجب أن تتخذه: هل نُرجع <code>null</code> بدلًا منه؟</p>`,
          `<p>Let us apply the six steps to: "give me the second largest number in a list". <strong>Understand:</strong> do duplicates count? (we decide: the second <em>distinct</em> value). <strong>Examples:</strong> <code>[4,9,9,2]</code> gives <code>4</code>. <strong>Edge cases:</strong> empty list, one element, all equal. <strong>Algorithm:</strong> one pass keeping the two largest values.</p>${C18a}<p>Trace <code>[4,9,9,2]</code>: at <code>4</code> we get <code>first=4</code>, at <code>9</code> the <code>4</code> moves to <code>second</code>, the second <code>9</code> changes nothing since it is neither larger nor smaller, and <code>2</code> changes nothing. Note that the edge case <code>[5,5]</code> returned <code>-Infinity</code>, a decision you must make: should we return <code>null</code> instead?</p>`
        ),
      },
      {
        t: D("حيل لتفكيك المسائل الصعبة", "Tricks for breaking down hard problems"),
        html: D(
          `<ul><li><strong>بسّط:</strong> احذف القيد الصعب أولًا، حل النسخة السهلة ثم أضفه.</li><li><strong>ابدأ صغيرًا:</strong> حل المسألة لـ <code>n = 1</code> ثم <code>n = 2</code> وابحث عن النمط.</li><li><strong>اعمل بالعكس:</strong> انطلق من النتيجة المطلوبة وارجع نحو المدخلات.</li><li><strong>شبه كود:</strong> اكتب الخطوات بجمل عربية قبل أي صيغة لغة.</li><li><strong>جرّب بيدك:</strong> نفّذ الخوارزمية على ورقة قبل كتابتها.</li></ul><p>تشبيه: لا يبني المهندس عمارة بوضع الطوب عشوائيًا، بل يرسم مخططًا ويختبر كل طابق. والأفضل أن تسأل دائمًا: ماذا لو كان الإدخال فارغًا؟ ماذا لو كان ضخمًا؟ ماذا لو تكررت القيم؟</p>`,
          `<ul><li><strong>Simplify:</strong> drop the hard constraint first, solve the easy version, then add it back.</li><li><strong>Start small:</strong> solve for <code>n = 1</code>, then <code>n = 2</code>, and look for the pattern.</li><li><strong>Work backwards:</strong> start from the wanted result and move back toward the inputs.</li><li><strong>Pseudocode:</strong> write the steps in plain sentences before any language syntax.</li><li><strong>Run it by hand:</strong> execute the algorithm on paper before coding it.</li></ul><p>Analogy: an engineer does not build a tower by stacking bricks randomly; they draw a plan and test each floor. Always ask: what if the input is empty? What if it is huge? What if values repeat?</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ماذا تفعل أول ما تتلقى مسألة برمجية؟", "What do you do first when you get a programming problem?"), a: D("أعيد صياغة المسألة بكلماتي، وأحدد المدخلات والمخرجات، وأكتب مثالين أو ثلاثة بما فيها حالة حدّية. بعدها أسأل عن أي غموض قبل كتابة أي سطر كود.", "I restate the problem in my own words, identify inputs and outputs, and write two or three examples including an edge case. Then I ask about any ambiguity before writing a single line of code.") },
      { lv: "junior", q: D("ما هو شبه الكود Pseudocode ولماذا نستخدمه؟", "What is pseudocode and why use it?"), a: D("هو وصف الخوارزمية بجمل قريبة من الكود لكنها غير مرتبطة بلغة. يساعدك على التفكير في المنطق دون الانشغال بالصيغة، ويسهّل شرح الحل للآخرين.", "It describes an algorithm in code-like sentences that are not tied to a language. It lets you think about logic without worrying about syntax and makes the solution easy to explain to others.") },
      { lv: "mid", q: D("كيف تختبر حلًّا قبل أن تعتبره صحيحًا؟", "How do you test a solution before calling it correct?"), a: D("أجرّب الأمثلة العادية ثم الحدّية: فارغ وعنصر واحد وقيم مكررة وأرقام سالبة وأحجام كبيرة. أتتبع الخوارزمية بيدي على مثال صغير، وأحوّل الحالات إلى اختبارات آلية حتى لا يتكرر الخطأ لاحقًا.", "I try normal examples then edge ones: empty, one element, duplicates, negatives and big sizes. I trace the algorithm by hand on a small example and turn the cases into automated tests so the bug cannot return.") },
      { lv: "mid", q: D("علقت في مسألة لمدة طويلة، ما خطتك؟", "You are stuck on a problem for a long time. What is your plan?"), a: D("أحدد بدقة أين توقف فهمي، وأحل نسخة أبسط من المسألة، وأجرّب مثالًا صغيرًا بالورقة. إن لم أتقدم أشرح المشكلة لشخص آخر أو أستريح قليلًا، وأبحث عن الأنماط المعروفة مثل نافذة منزلقة أو Map للعدّ.", "I pinpoint where my understanding stopped, solve a simpler version, and try a small example on paper. If that fails I explain the problem to someone else or take a break, and look for known patterns such as a sliding window or a Map for counting.") },
      { lv: "senior", q: D("كيف توازن بين حل بسيط وحل أسرع؟", "How do you balance a simple solution against a faster one?"), a: D("أبدأ بالحل الأبسط الصحيح، ثم أقيس: هل الحجم الحقيقي للبيانات يجعله بطيئًا؟ التحسين المبكر يزيد التعقيد دون فائدة. وإن ثبت أنه عنق الزجاجة أحسّنه ويبقى الحل البسيط مرجعًا للاختبار.", "I start with the simplest correct solution, then measure: does the real data size make it slow? Premature optimisation adds complexity for no gain. If it proves to be the bottleneck I optimise it, keeping the simple version as a reference for tests.") },
    ],
    refs: [
      wiki("Algorithm", "الخوارزمية في ويكيبيديا", "Algorithm on Wikipedia"),
      wiki("Pseudocode", "شبه الكود في ويكيبيديا", "Pseudocode on Wikipedia"),
      jsi("array-methods", "دوال المصفوفات", "Array methods"),
    ],
    quiz: [
      Q("ما ناتج <code>secondLargest([5, 5])</code> للدالة المعروضة في البطاقة أعلاه (تحتفظ بـ <code>first</code> و<code>second</code> وتبدأ كلتاهما بـ <code>-Infinity</code>)؟", "What does <code>secondLargest([5, 5])</code> return for the function shown in the card above (it keeps <code>first</code> and <code>second</code>, both starting at <code>-Infinity</code>)?", [["<code>5</code>", "<code>5</code>"], ["<code>-Infinity</code>", "<code>-Infinity</code>"], ["<code>null</code>", "<code>null</code>"], ["<code>0</code>", "<code>0</code>"]], 1, "الأولى ترفع <code>first</code> إلى 5، والثانية ليست أكبر من <code>first</code> ولا أصغر منه فلا تلمس <code>second</code>. هذه حالة حدّية يجب أن نقرر معالجتها.", "The first 5 raises <code>first</code> to 5; the second is neither greater nor smaller than <code>first</code>, so <code>second</code> is never touched. It is an edge case we must decide how to handle."),
      Q(`ماذا يطبع السطر التالي؟${Q18a}`, `What does this line print?${Q18a}`, [["<code>0 0</code>", "<code>0 0</code>"], ["<code>undefined undefined</code>", "<code>undefined undefined</code>"], ["<code>-Infinity Infinity</code>", "<code>-Infinity Infinity</code>"], ["<code>Infinity -Infinity</code>", "<code>Infinity -Infinity</code>"]], 2, "القيمة المحايدة لـ <code>Math.max</code> هي <code>-Infinity</code> ولـ <code>Math.min</code> هي <code>Infinity</code>. هذا درس في الحالات الحدّية: القائمة الفارغة لا تُعطي خطأ بل قيمة مضللة.", "The neutral value of <code>Math.max</code> is <code>-Infinity</code> and of <code>Math.min</code> is <code>Infinity</code>. A lesson in edge cases: an empty list gives no error, just a misleading value."),
    ],
  },
  "prg-19": {
    deep: [
      {
        t: D("المناطق الثلاث ولقطات الـ commit", "The three areas and commit snapshots"),
        html: D(
          `<p>يعمل Git بثلاث مناطق: <strong>working directory</strong> (ملفاتك الحالية)، و<strong>staging area</strong> (ما اخترته ليدخل اللقطة التالية)، و<strong>repository</strong> (التاريخ المحفوظ). الأمر <code>git add</code> ينقل إلى staging، و<code>git commit</code> يحفظ <em>لقطة كاملة</em> مع معرّف فريد (hash) ورسالة ومؤلف. الـ <strong>branch</strong> مجرد مؤشر خفيف يشير إلى commit، ولذلك إنشاؤه شبه لحظي.</p>${C19a}<p>تشبيه: staging هو سلة التسوق، والـ commit هو الدفع. وبعد الدمج يلتقي المسارين: إذا لم يعدّل أحد نفس الأسطر يدمجهما Git تلقائيًا.</p>`,
          `<p>Git works with three areas: the <strong>working directory</strong> (your current files), the <strong>staging area</strong> (what you chose for the next snapshot) and the <strong>repository</strong> (saved history). <code>git add</code> moves to staging and <code>git commit</code> stores a <em>full snapshot</em> with a unique hash, a message and an author. A <strong>branch</strong> is just a light pointer to a commit, which is why creating one is nearly instant.</p>${C19a}<p>Analogy: staging is the shopping cart and the commit is the checkout. After merging the two lines meet: if nobody edited the same lines, Git combines them automatically.</p>`
        ),
      },
      {
        t: D("التعارضات والتراجع الآمن", "Conflicts and safe undoing"),
        html: D(
          `<p>إذا عدّل فرعان نفس السطر يتوقف الدمج ويضع Git علامات في الملف. مهمتك اختيار النسخة الصحيحة (أو دمجهما يدويًا)، وحذف العلامات، ثم <code>git add</code> و<code>git commit</code>:</p>${C19b}<p>للتراجع: <code>git restore file</code> يلغي تعديلاتك غير المحفوظة، و<code>git revert hash</code> ينشئ commit جديدًا يعكس القديم (آمن للتاريخ المشترك)، بينما <code>git reset</code> يعيد كتابة التاريخ فلا تستخدمه على commits رفعتها للآخرين. اجعل الـ commit صغيرًا ورسالته واضحة بصيغة الأمر مثل "Fix login bug".</p>`,
          `<p>If two branches edit the same line, the merge stops and Git puts markers in the file. Your job is to pick the right version (or combine them by hand), delete the markers, then <code>git add</code> and <code>git commit</code>:</p>${C19b}<p>To undo: <code>git restore file</code> discards your unsaved edits, <code>git revert hash</code> creates a new commit that reverses an old one (safe for shared history), while <code>git reset</code> rewrites history so never use it on commits others already have. Keep commits small with clear imperative messages such as "Fix login bug".</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين Git وGitHub؟", "What is the difference between Git and GitHub?"), a: D("Git أداة تتبّع الإصدارات تعمل على جهازك وتحفظ التاريخ محليًا. GitHub خدمة سحابية تستضيف المستودعات وتضيف التعاون مثل pull requests وإدارة المشاكل. تستطيع استخدام Git دون GitHub.", "Git is a version-control tool that runs on your machine and keeps history locally. GitHub is a cloud service that hosts repositories and adds collaboration such as pull requests and issues. You can use Git without GitHub.") },
      { lv: "junior", q: D("لماذا يوجد <code>git add</code> قبل <code>git commit</code>؟", "Why is there <code>git add</code> before <code>git commit</code>?"), a: D("لأنه يتيح لك اختيار ما يدخل اللقطة. قد تعدّل خمسة ملفات لكن تريد commit منطقيًا واحدًا لملفين فقط، فتضيفهما وحدهما إلى staging وتؤجل الباقي.", "Because it lets you choose what enters the snapshot. You may edit five files but want one logical commit for only two of them, so you stage just those two and leave the rest for later.") },
      { lv: "mid", q: D("ما الفرق بين <code>merge</code> و<code>rebase</code>؟", "What is the difference between <code>merge</code> and <code>rebase</code>?"), a: D("الدمج يضيف commit دمج ويحفظ التاريخ كما حدث فعليًا. إعادة التأسيس تنقل commits فرعك فوق آخر الأساس فتصبح خطًا مستقيمًا لكنها تعيد كتابة التاريخ. القاعدة: لا تعيد تأسيس فروع مشتركة مع غيرك.", "Merge adds a merge commit and keeps history as it really happened. Rebase replays your branch commits on top of the latest base, giving a straight line but rewriting history. Rule of thumb: never rebase branches shared with others.") },
      { lv: "mid", q: D("كيف تحلّ تعارض دمج؟", "How do you resolve a merge conflict?"), a: D("أفتح الملفات المعلّمة بـ <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>، وأفهم تغيير كل طرف، وأكتب النسخة النهائية الصحيحة وأزيل العلامات. ثم أشغّل الاختبارات وأضيف الملف وأكمل بـ commit. التواصل مع كاتب التغيير الآخر أفضل من التخمين.", "I open the files marked with <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code>, understand each side's change, write the correct final version and remove the markers. Then I run the tests, add the file and finish with a commit. Talking to the other author beats guessing.") },
      { lv: "senior", q: D("متى تستخدم <code>revert</code> بدل <code>reset</code>؟", "When do you use <code>revert</code> instead of <code>reset</code>?"), a: D("عندما تكون الـ commits قد رُفعت وشاركها غيرك، لأن <code>revert</code> يضيف commit جديدًا ولا يكسر تاريخ الآخرين. <code>reset</code> مناسب فقط للتاريخ المحلي غير المنشور لأنه يحرّك المؤشر ويعيد كتابة التاريخ.", "When the commits were pushed and others have them, because <code>revert</code> adds a new commit and does not break anyone else's history. <code>reset</code> is only suitable for local unpublished history since it moves the pointer and rewrites history.") },
    ],
    refs: [
      { s: "Git", u: "https://git-scm.com/book/en/v2", t: D("كتاب Pro Git الرسمي", "The official Pro Git book") },
      { s: "Git", u: "https://git-scm.com/docs/gittutorial", t: D("درس Git الأساسي", "Basic Git tutorial") },
      wiki("Version_control", "التحكم بالإصدارات في ويكيبيديا", "Version control on Wikipedia"),
    ],
    quiz: [
      Q("نفّذت <code>git add a.txt</code> ثم عدّلت <code>a.txt</code> مرة أخرى ثم <code>git commit -m \"x\"</code>. ما الذي دخل الـ commit؟", "You ran <code>git add a.txt</code>, then edited <code>a.txt</code> again, then <code>git commit -m \"x\"</code>. What went into the commit?", [["النسخة الحالية الكاملة من الملف", "the full current version of the file"], ["النسخة التي كانت وقت <code>git add</code> فقط", "only the version from the moment of <code>git add</code>"], ["لا شيء لأن الملف تغيّر", "nothing, because the file changed"], ["الفرق الأخير فقط", "only the latest difference"]], 1, "الـ commit يأخذ محتوى staging لا محتوى working directory. التعديل الثاني يبقى غير مُجهَّز ويحتاج <code>git add</code> جديدًا.", "A commit takes the staging content, not the working directory. The second edit stays unstaged and needs a new <code>git add</code>."),
      Q("دفعت commit به خطأ إلى فرع مشترك وسحبه زملاؤك. ما الإجراء الأسلم؟", "You pushed a buggy commit to a shared branch and teammates have pulled it. What is the safest action?", [["<code>git reset --hard</code> ثم دفع قسري", "<code>git reset --hard</code> then a force push"], ["حذف المستودع وإعادة إنشائه", "delete the repository and recreate it"], ["<code>git revert</code> لإنشاء commit يعكسه", "<code>git revert</code> to create a commit that reverses it"], ["تعديل رسالة الـ commit فقط", "only edit the commit message"]], 2, "الدفع القسري يعيد كتابة تاريخ يعتمد عليه الآخرون فيكسر نسخهم. <code>revert</code> يضيف تغييرًا جديدًا ويحفظ التاريخ.", "A force push rewrites history others depend on and breaks their copies. <code>revert</code> adds a new change and preserves history."),
    ],
  },
  "prg-20": {
    deep: [
      {
        t: D("اربط النقاط: برنامج واحد يجمع الدورة كلها", "Connect the dots: one program that uses the whole track"),
        html: D(
          `<p>هذه الدالة الصغيرة تستعمل تقريبًا كل ما تعلمته: متغيرات وأنواع بيانات وكائن للعدّ ومصفوفة (من <code>split</code>) وحلقتان وشرطان ودالة تُرجع قيمة. اقرأها كأنك المفسّر:</p>${C20a}<p>تتبّع: بعد <code>split</code> نحصل على الكلمات، فيصبح <code>counts = { to: 3, be: 2, or: 1, not: 1 }</code>. الحلقة الثانية تبحث عن أكبر عدّاد، ولأن المقارنة <code>&gt;</code> صارمة فإن أول كلمة تصل إلى أعلى عدد هي الفائزة عند التعادل. لاحظ أن <code>if (!w) continue</code> تتعامل مع النص الفارغ، وهذه حالة حدّية. هنا تلتقي دروس <em>التفكير الحاسوبي</em> و<em>الحلقات</em> و<em>الكائنات</em> و<em>تصحيح الأخطاء</em>.</p>`,
          `<p>This small function uses almost everything you learned: variables, data types, an object for counting, an array (from <code>split</code>), two loops, two conditions and a function that returns a value. Read it as if you were the interpreter:</p>${C20a}<p>Trace: after <code>split</code> we have the words, so <code>counts = { to: 3, be: 2, or: 1, not: 1 }</code>. The second loop looks for the largest counter, and because the comparison <code>&gt;</code> is strict, the first word to reach the top count wins ties. Note that <code>if (!w) continue</code> handles empty text, an edge case. This is where <em>computational thinking</em>, <em>loops</em>, <em>objects</em> and <em>debugging</em> meet.</p>`
        ),
      },
      {
        t: D("قائمة أسئلة تسألها لأي مسألة جديدة", "A checklist of questions for any new problem"),
        html: D(
          `<ul><li><strong>البيانات:</strong> ما نوع كل مدخل؟ هل أحتاج مصفوفة أم كائنًا؟</li><li><strong>التدفق:</strong> أين التكرار؟ أين القرار؟ ما شرط التوقف؟</li><li><strong>التقسيم:</strong> هل يمكن إخراج جزء إلى دالة باسم واضح؟</li><li><strong>الحالات الحدّية:</strong> فارغ، واحد، تكرار، قيمة غير متوقعة؟</li><li><strong>الأخطاء:</strong> ماذا يحدث إن فشل شيء؟ كيف أعرف؟</li><li><strong>التاريخ:</strong> هل حفظت عملي بـ commits صغيرة؟</li></ul><p>إذا شعرت أنك نسيت شيئًا، فارجع إلى الدرس المعني فهذه المراجعة مجرد خريطة. وخطوتك التالية في المسار: التكرار الذاتي ثم هياكل البيانات ثم بناء لغة صغيرة، وهي تدمج كل ما سبق.</p>`,
          `<ul><li><strong>Data:</strong> what type is each input? Do I need an array or an object?</li><li><strong>Flow:</strong> where is the repetition? Where is the decision? What is the stop condition?</li><li><strong>Splitting:</strong> can a part move into a function with a clear name?</li><li><strong>Edge cases:</strong> empty, one, repeats, an unexpected value?</li><li><strong>Errors:</strong> what happens if something fails? How would I know?</li><li><strong>History:</strong> did I save my work in small commits?</li></ul><p>If you feel you forgot something, go back to that lesson; this review is only a map. Your next steps in the track: recursion, data structures, then building a tiny language, which combines everything before.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين المتغير والثابت <code>const</code>؟", "What is the difference between a variable and <code>const</code>?"), a: D("<code>let</code> يسمح بإعادة إسناد قيمة جديدة، أما <code>const</code> فيمنع إعادة الإسناد للاسم. لكن <code>const</code> لا يجعل المحتوى ثابتًا: يمكنك تعديل عناصر مصفوفة أو خصائص كائن معرّف بـ <code>const</code>.", "<code>let</code> allows reassigning a new value, while <code>const</code> forbids reassigning the name. But <code>const</code> does not make the content constant: you can still change elements of an array or properties of an object declared with <code>const</code>.") },
      { lv: "junior", q: D("متى تستخدم مصفوفة ومتى تستخدم كائنًا؟", "When do you use an array and when an object?"), a: D("المصفوفة لقائمة مرتبة من عناصر متشابهة نصل إليها برقم الموضع. الكائن لبيانات مسماة تصف شيئًا واحدًا مثل اسم وعمر، أو لقاموس نصل فيه إلى القيمة بمفتاح.", "An array is for an ordered list of similar items accessed by position. An object is for named data describing one thing, such as name and age, or a dictionary where you reach a value by key.") },
      { lv: "mid", q: D("كيف تقسم برنامجًا كبيرًا إلى أجزاء؟", "How do you split a big program into parts?"), a: D("أكتب المهمة بجمل ثم أحوّل كل جملة إلى دالة بمدخلات ومخرجات واضحة وباسم فعل. الدالة الجيدة تفعل شيئًا واحدًا وتُختبر منفردة، وتُنادى من دالة رئيسية تروي القصة بوضوح.", "I write the task in sentences, then turn each sentence into a function with clear inputs and outputs and a verb name. A good function does one thing, can be tested alone, and is called from a main function that tells the story clearly.") },
      { lv: "mid", q: D("ما أسباب أن تعمل شيفرة ثم تتعطل على مدخل آخر؟", "Why might code work, then break on another input?"), a: D("غالبًا الحالات الحدّية: فارغ أو <code>null</code> أو أرقام سالبة أو نصوص بدل أرقام أو تكرار. أيضًا الاعتماد على حالة مشتركة تغيرت. الحل أن تختبر بمجموعة مدخلات متنوعة لا بمثال واحد.", "Usually edge cases: empty, <code>null</code>, negatives, strings instead of numbers, or repeats. Also reliance on shared state that changed. The fix is testing with a variety of inputs, not a single example.") },
      { lv: "senior", q: D("كيف تقيّم جودة شيفرة كتبتها قبل أسبوع؟", "How do you judge the quality of code you wrote a week ago?"), a: D("أقرؤها كغريب: هل الأسماء واضحة؟ هل الدوال قصيرة؟ هل توجد اختبارات للحالات الحدّية؟ هل يمكن حذف التكرار؟ الشيفرة الجيدة تُفهم دون شرح شفهي وتُعدَّل بخوف أقل.", "I read it as a stranger: are the names clear? Are functions short? Are edge cases tested? Can duplication be removed? Good code is understood without verbal explanation and can be changed with less fear.") },
    ],
    refs: [
      mdn("Learn_web_development", "مسار تعلم الويب في MDN", "Learn web development on MDN"),
      jsi("first-steps", "أساسيات JavaScript", "JavaScript fundamentals"),
      { s: "CS50", u: "https://cs50.harvard.edu/x/", t: D("مقرر CS50 من هارفارد", "Harvard CS50 course") },
    ],
    quiz: [
      Q(`باستخدام الدالة <code>topWord</code> في البطاقة، ما ناتج ${Q20a}؟`, `Using <code>topWord</code> from the card, what is the result of ${Q20a}?`, [["<code>\"b\"</code>", "<code>\"b\"</code>"], ["<code>\"a\"</code>", "<code>\"a\"</code>"], ["<code>null</code>", "<code>null</code>"], ["<code>2</code>", "<code>2</code>"]], 1, "العدّادان متساويان (2 و2). الشرط <code>&gt;</code> صارم فلا يستبدل <code>best</code> عند التعادل، فتبقى أول كلمة بلغت الحد: <code>\"a\"</code>.", "The counters tie (2 and 2). The strict <code>&gt;</code> does not replace <code>best</code> on a tie, so the first word to reach the maximum stays: <code>\"a\"</code>."),
      Q("ما ناتج <code>topWord(\"\")</code>؟", "What does <code>topWord(\"\")</code> return?", [["<code>\"\"</code>", "<code>\"\"</code>"], ["<code>undefined</code>", "<code>undefined</code>"], ["<code>null</code>", "<code>null</code>"], ["خطأ <code>TypeError</code>", "a <code>TypeError</code>"]], 2, "<code>\"\".split(/\\s+/)</code> تعطي <code>[\"\"]</code>، وتُتجاوز السلسلة الفارغة بـ <code>continue</code>، فيبقى <code>counts</code> فارغًا و<code>best</code> تظل <code>null</code>.", "<code>\"\".split(/\\s+/)</code> gives <code>[\"\"]</code>, and the empty string is skipped by <code>continue</code>, so <code>counts</code> stays empty and <code>best</code> remains <code>null</code>."),
    ],
  },
  "prg-21": {
    deep: [
      {
        t: D("تتبّع الاستدعاءات خطوة بخطوة", "Tracing the calls step by step"),
        html: D(
          `<p>أفضل طريقة لفهم التكرار الذاتي أن ترسم <strong>مكدّس الاستدعاءات</strong> بيدك. خذ <code>sum([3, 4, 5])</code> من الدالة التالية: كل استدعاء يحجز إطارًا جديدًا فيه قيمة <code>i</code> الخاصة به:</p>${C21a}<p>التنفيذ: الاستدعاء الأول <code>i = 0</code> ينتظر <code>3 + sum(...)</code>، والثاني <code>i = 1</code> ينتظر <code>4 + sum(...)</code>، والثالث <code>i = 2</code> ينتظر <code>5 + sum(...)</code>، والرابع <code>i = 3</code> يصل إلى الحالة الأساسية فيعيد <code>0</code>. ثم تنفك الإطارات بالعكس: <code>5 + 0 = 5</code> ثم <code>4 + 5 = 9</code> ثم <code>3 + 9 = 12</code>.</p><p>تشبيه: دمى الماتريوشكا، تفتح كل دمية لتجد أصغر منها حتى تصل إلى الدمية الصغيرة المصمتة (الحالة الأساسية)، ثم تغلقها واحدة واحدة. أخطاء شائعة: نسيان الحالة الأساسية، أو أن الاستدعاء لا يقترب منها (مثل <code>sum(a, i)</code> بدل <code>i + 1</code>) فتمتلئ المكدّس ويظهر <code>RangeError</code>. كذلك الشيفرة الواقعة بعد الاستدعاء الذاتي تعمل أثناء الانفكاك، لا أثناء النزول.</p>`,
          `<p>The best way to understand recursion is to draw the <strong>call stack</strong> by hand. Take <code>sum([3, 4, 5])</code> from the function below: every call reserves a new frame holding its own <code>i</code>:</p>${C21a}<p>Execution: the first call with <code>i = 0</code> waits for <code>3 + sum(...)</code>, the second with <code>i = 1</code> waits for <code>4 + sum(...)</code>, the third with <code>i = 2</code> waits for <code>5 + sum(...)</code>, and the fourth with <code>i = 3</code> reaches the base case and returns <code>0</code>. Then the frames unwind in reverse: <code>5 + 0 = 5</code>, then <code>4 + 5 = 9</code>, then <code>3 + 9 = 12</code>.</p><p>Analogy: matryoshka dolls. You open each doll to find a smaller one until you reach the small solid doll (the base case), then close them one by one. Common bugs: forgetting the base case, or a call that does not move toward it (such as <code>sum(a, i)</code> instead of <code>i + 1</code>), so the stack fills and a <code>RangeError</code> appears. Also, code placed after the recursive call runs during unwinding, not while descending.</p>`
        ),
      },
      {
        t: D("الذاكرة المؤقتة والبنى المتداخلة", "Memoization and nested structures"),
        html: D(
          `<p><code>fib(n - 1) + fib(n - 2)</code> بلا تخزين تعيد حساب القيم نفسها آلاف المرات، فيتضاعف الزمن تقريبًا مع كل زيادة في <code>n</code> (نمو أسّي). الحل <strong>memoization</strong>: نحفظ كل نتيجة في <code>Map</code> ونرجع إليها فيصبح الزمن خطيًا. والتكرار الذاتي هو الأنسب للبنى المتداخلة مثل المصفوفات داخل المصفوفات لأن شكل الحل يطابق شكل البيانات:</p>${C21b}<p>حدّ المكدّس نحو عشرة آلاف إطار تقريبًا، لذلك لا تستخدمه لقائمة من مليون عنصر: الحلقة أنسب هناك. القاعدة: إن كانت البنية شجرية أو المسألة تتفرع فاستعمل التكرار الذاتي، وإن كانت خطية بسيطة فاستعمل حلقة.</p>`,
          `<p><code>fib(n - 1) + fib(n - 2)</code> without caching recomputes the same values thousands of times, so the time roughly doubles with every increase in <code>n</code> (exponential growth). The fix is <strong>memoization</strong>: save every result in a <code>Map</code> and return it later, so the time becomes linear. Recursion also suits nested structures such as arrays inside arrays, because the shape of the solution matches the shape of the data:</p>${C21b}<p>The stack limit is roughly ten thousand frames, so do not use it for a list of a million items: a loop fits there. The rule: if the structure is a tree or the problem branches, use recursion; if it is simple and linear, use a loop.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الحالة الأساسية ولماذا لا غنى عنها؟", "What is a base case and why is it essential?"), a: D("هي الحالة البسيطة التي تُجاب مباشرة دون استدعاء ذاتي. بدونها تستمر الدالة في استدعاء نفسها حتى يمتلئ مكدّس الاستدعاءات ويحدث <code>RangeError</code>. يجب أن يقترب كل استدعاء من الحالة الأساسية خطوة.", "It is the simple case answered directly without a self-call. Without it the function keeps calling itself until the call stack is full and a <code>RangeError</code> occurs. Every call must move one step closer to the base case.") },
      { lv: "junior", q: D("ماذا يحدث في الذاكرة عند استدعاء دالة تنادي نفسها؟", "What happens in memory when a function calls itself?"), a: D("كل استدعاء يضيف إطارًا إلى مكدّس الاستدعاءات يحمل متغيراته المحلية ونقطة العودة. عند الوصول للحالة الأساسية تبدأ الإطارات بالانفكاك من الأعلى إلى الأسفل وتعيد كل واحدة نتيجتها لمن استدعاها.", "Each call pushes a frame onto the call stack holding its local variables and a return point. When the base case is reached the frames unwind from top to bottom, each returning its result to its caller.") },
      { lv: "mid", q: D("متى تفضّل الحلقة على التكرار الذاتي؟", "When do you prefer a loop over recursion?"), a: D("عندما تكون المسألة خطية والعمق كبيرًا، لأن الحلقة لا تستهلك إطارات مكدّس ولا تتعرض لحدّه، وهي أسرع قليلًا. أفضّل التكرار الذاتي حين تكون البيانات شجرية أو المسألة تتفرع لأن الشيفرة تصبح أقصر وأوضح.", "When the problem is linear and the depth is large, because a loop uses no stack frames and cannot hit the limit, and it is slightly faster. I prefer recursion when the data is tree-shaped or the problem branches, since the code becomes shorter and clearer.") },
      { lv: "mid", q: D("لماذا فيبوناتشي الساذجة بطيئة وكيف تصلحها؟", "Why is naive Fibonacci slow and how do you fix it?"), a: D("لأن كل استدعاء يتفرع إلى اثنين ويعيد حساب القيم الفرعية نفسها، فيصبح عدد الاستدعاءات أسّيًا. نصلحها بالـ memoization أي تخزين النتائج في <code>Map</code>، أو بحلقة تحتفظ بآخر قيمتين، فيصير الزمن خطيًا.", "Because each call branches into two and recomputes the same sub-values, so the number of calls grows exponentially. We fix it with memoization, storing results in a <code>Map</code>, or with a loop that keeps the last two values, which makes the time linear.") },
      { lv: "senior", q: D("كيف تحوّل تكرارًا ذاتيًا عميقًا إلى حلقة آمنة؟", "How do you convert deep recursion into a safe loop?"), a: D("أستخدم مكدّسًا صريحًا من نوع مصفوفة أدفع فيها المهام المعلّقة بدل الاعتماد على مكدّس اللغة، وأكرر حتى يفرغ. هكذا يحدّد حجم الذاكرة العامة لا حدّ الاستدعاءات. وبعض اللغات تحسّن الاستدعاء الذيلي، لكن JavaScript لا تعتمد عليه عمليًا.", "I use an explicit stack, an array holding pending work, instead of relying on the language call stack, and loop until it is empty. Then heap memory sets the limit, not the call limit. Some languages optimise tail calls, but JavaScript cannot be relied on for that in practice.") },
    ],
    refs: [
      mdn("Glossary/Recursion", "مفهوم التكرار الذاتي في MDN", "Recursion in the MDN glossary"),
      jsi("recursion", "التكرار الذاتي وبنية المكدّس", "Recursion and the stack"),
    ],
    quiz: [
      Q(`ما الذي تطبعه الشيفرة بالترتيب؟${Q21a}`, `What does this code print, in order?${Q21a}`, [["<code>2 1 1 2</code>", "<code>2 1 1 2</code>"], ["<code>2 1 2 1</code>", "<code>2 1 2 1</code>"], ["<code>2 2 1 1</code>", "<code>2 2 1 1</code>"], ["<code>1 2</code>", "<code>1 2</code>"]], 0, "الطباعة الأولى قبل الاستدعاء الذاتي تعمل أثناء النزول (2 ثم 1)، والثانية بعده تعمل أثناء الانفكاك بالعكس (1 ثم 2).", "The first print, before the self-call, runs while descending (2 then 1); the second, after it, runs while unwinding in reverse (1 then 2)."),
      Q("ماذا يحدث عند استدعاء <code>h(-1)</code> للدالة <code>function h(n) { return n === 0 ? 0 : n + h(n - 1); }</code>؟", "What happens when calling <code>h(-1)</code> for <code>function h(n) { return n === 0 ? 0 : n + h(n - 1); }</code>?", [["<code>0</code>", "<code>0</code>"], ["<code>-1</code>", "<code>-1</code>"], ["<code>RangeError</code>", "<code>RangeError</code>"], ["<code>NaN</code>", "<code>NaN</code>"]], 2, "القيم تذهب -1 ثم -2 ثم -3 مبتعدة عن الصفر فلا تبلغ الحالة الأساسية أبدًا، فيمتلئ المكدّس ويحدث <code>RangeError</code>.", "The values go -1, -2, -3 moving away from zero and never reach the base case, so the stack fills and a <code>RangeError</code> occurs."),
    ],
  },
  "prg-22": {
    deep: [
      {
        t: D("تتبّع: فحص الأقواس بمكدّس", "Trace: checking brackets with a stack"),
        html: D(
          `<p>أفضل مثال يُظهر قوة <strong>المكدّس</strong> هو التحقق من توازن الأقواس. الفكرة: كل قوس فاتح ندفعه إلى المكدّس، وكل قوس مغلق يجب أن يطابق <em>آخر</em> فاتح لم يُغلق، أي أعلى المكدّس تمامًا:</p>${C22a}<p>تتبّع <code>"([)]"</code> بالخطوات: نقرأ <code>(</code> فندفعه، ثم <code>[</code> فندفعه (المكدّس: <code>( [</code>)، ثم <code>)</code> فنسحب <code>[</code> ونقارنه بـ <code>(</code> فلا يتطابقان، فنعيد <code>false</code> فورًا. وفي <code>"(("</code> تنتهي الحلقة والمكدّس غير فارغ، لذلك الجواب <code>false</code> أيضًا. هذا هو السبب نفسه الذي يجعل مكدّس الاستدعاءات يعمل: آخر دالة بدأت هي أول دالة تنتهي.</p>`,
          `<p>The best example of the power of a <strong>stack</strong> is checking that brackets are balanced. The idea: push every opening bracket onto the stack, and every closing bracket must match the <em>latest</em> opening bracket not yet closed, which is exactly the top of the stack:</p>${C22a}<p>Trace <code>"([)]"</code> step by step: read <code>(</code> and push it, then <code>[</code> and push it (stack: <code>( [</code>), then <code>)</code> arrives, so we pop <code>[</code> and compare it with <code>(</code>; they differ, so we return <code>false</code> at once. In <code>"(("</code> the loop ends with a non-empty stack, so the answer is <code>false</code> too. This is the same reason the call stack works: the last function that started is the first one to finish.</p>`
        ),
      },
      {
        t: D("الكلفة الحقيقية وفخاخ Map وSet", "Real costs and the traps of Map and Set"),
        html: D(
          `<p>الطابور المبني على <code>shift()</code> يبدو بسيطًا لكنه قد يحرّك كل العناصر في كل سحب، أي كلفة <strong>O(n)</strong> للعملية. لذلك نحتفظ بمؤشر <code>head</code> ونتقدّم به بدل إزالة العناصر، فتصبح كل عملية <strong>O(1)</strong> (والثمن: ذاكرة لا تُحرَّر حتى نعيد بناء المصفوفة من وقت لآخر). أما <code>Map</code> و<code>Set</code> فيعتمدان على جدول تجزئة، لذلك البحث والإضافة متوسطهما O(1):</p>${C22b}<p>لاحظ: <code>1</code> و<code>"1"</code> مفتاحان مختلفان في <code>Map</code> (بينما الكائن العادي يحوّل المفاتيح إلى نصوص)، و<code>Set</code> يعتبر <code>NaN</code> مساويًا لنفسه فيخزنه مرة واحدة، لكنه يقارن المصفوفات <em>بالمرجع</em> فتبقى <code>[1]</code> و<code>[1]</code> عنصرين مختلفين.</p>`,
          `<p>A queue built on <code>shift()</code> looks simple but may move every element on each removal, an <strong>O(n)</strong> operation. So we keep a <code>head</code> index and advance it instead of removing items, which makes each operation <strong>O(1)</strong> (the price: memory is not released until we rebuild the array now and then). <code>Map</code> and <code>Set</code> rely on a hash table, so lookup and insertion are O(1) on average:</p>${C22b}<p>Notice: <code>1</code> and <code>"1"</code> are different keys in a <code>Map</code> (a plain object would turn keys into strings), and a <code>Set</code> treats <code>NaN</code> as equal to itself and stores it once, but it compares arrays <em>by reference</em>, so <code>[1]</code> and <code>[1]</code> stay two different items.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين المكدّس والطابور؟", "What is the difference between a stack and a queue?"), a: D("المكدّس يعمل بمبدأ آخر داخل أول خارج (LIFO) فتضيف وتزيل من الطرف نفسه، ويناسب التراجع وفحص الأقواس. الطابور أول داخل أول خارج (FIFO) فتضيف من النهاية وتسحب من البداية، ويناسب الطلبات والمهام بالترتيب.", "A stack is last in, first out (LIFO), so you add and remove at the same end, which suits undo and bracket checking. A queue is first in, first out (FIFO), so you add at the end and take from the front, which suits requests and tasks processed in order.") },
      { lv: "junior", q: D("متى تستخدم <code>Set</code> بدل المصفوفة؟", "When do you use a <code>Set</code> instead of an array?"), a: D("عندما تريد قيمًا فريدة أو تحتاج فحص الوجود بسرعة. <code>set.has(x)</code> متوسطه O(1) بينما <code>array.includes(x)</code> يمرّ على العناصر فهو O(n). وإزالة التكرار تصبح سطرًا واحدًا: <code>[...new Set(arr)]</code>.", "When you want unique values or need fast membership checks. <code>set.has(x)</code> is O(1) on average while <code>array.includes(x)</code> scans the items, so it is O(n). Removing duplicates becomes one line: <code>[...new Set(arr)]</code>.") },
      { lv: "mid", q: D("لماذا قد يكون <code>shift()</code> مشكلة في طابور كبير؟", "Why can <code>shift()</code> be a problem in a large queue?"), a: D("لأن إزالة أول عنصر من مصفوفة تتطلب نظريًا إزاحة كل العناصر بعده، فتصبح العملية O(n) وتصبح معالجة n عنصرًا O(n²). الحل أن نحتفظ بمؤشر للرأس أو نستخدم قائمة مترابطة أو مكتبة طابور مخصصة.", "Because removing the first element of an array in theory requires shifting all the following elements, so the operation is O(n) and processing n items becomes O(n²). The fix is to keep a head index, use a linked list, or use a dedicated queue library.") },
      { lv: "mid", q: D("ما الفرق بين <code>Map</code> والكائن العادي كقاموس؟", "What is the difference between a <code>Map</code> and a plain object used as a dictionary?"), a: D("<code>Map</code> يقبل أي نوع مفتاح (أرقام وكائنات) ويحافظ على ترتيب الإدخال ويوفر <code>size</code> مباشرة ولا يتعارض مع خصائص موروثة مثل <code>toString</code>. الكائن يحوّل مفاتيحه إلى نصوص وقد يرث مفاتيح غير مقصودة، لذلك الـ <code>Map</code> أنسب للبيانات الديناميكية.", "A <code>Map</code> accepts any key type (numbers, objects), keeps insertion order, gives <code>size</code> directly and does not clash with inherited properties like <code>toString</code>. An object converts keys to strings and may inherit unwanted keys, so a <code>Map</code> suits dynamic data better.") },
      { lv: "senior", q: D("كيف تنفّذ ذاكرة مؤقتة LRU باستخدام هياكل بيانات؟", "How would you implement an LRU cache with data structures?"), a: D("نحتاج بحثًا وتحديث ترتيب الاستخدام بكلفة O(1). الحل الكلاسيكي: <code>Map</code> للوصول بالمفتاح مع قائمة مترابطة ثنائية لترتيب الحداثة. وفي JavaScript يكفي <code>Map</code> نفسه لأنه يحفظ ترتيب الإدخال: عند القراءة نحذف المفتاح ونعيد إدخاله، وعند الامتلاء نحذف أول مفتاح.", "We need lookup and recency updates in O(1). The classic solution: a <code>Map</code> for key access plus a doubly linked list for recency order. In JavaScript the <code>Map</code> alone is enough because it keeps insertion order: on a read we delete and re-insert the key, and when full we delete the first key.") },
    ],
    refs: [
      mdn("Web/JavaScript/Reference/Global_Objects/Map", "توثيق Map في MDN", "Map reference on MDN"),
      mdn("Web/JavaScript/Reference/Global_Objects/Set", "توثيق Set في MDN", "Set reference on MDN"),
      jsi("map-set", "Map وSet في javascript.info", "Map and Set on javascript.info"),
    ],
    quiz: [
      Q(`ما قيمة الناتج؟${Q22a}`, `What value is printed?${Q22a}`, [["<code>2</code>", "<code>2</code>"], ["<code>3</code>", "<code>3</code>"], ["<code>4</code>", "<code>4</code>"], ["<code>5</code>", "<code>5</code>"]], 1, "العناصر الفريدة: <code>1</code> و<code>\"1\"</code> (نوعان مختلفان) و<code>NaN</code> مرة واحدة لأن <code>Set</code> يعتبره مساويًا لنفسه، و<code>1.0</code> هو نفسه <code>1</code>. المجموع 3.", "The unique items are <code>1</code>, <code>\"1\"</code> (different types) and <code>NaN</code> once, because a <code>Set</code> treats it as equal to itself; <code>1.0</code> is the same value as <code>1</code>. Total: 3."),
      Q("ماذا تُرجع <code>balanced(\"([)]\")</code> للدالة في البطاقة أعلاه ولماذا؟", "What does <code>balanced(\"([)]\")</code> return for the function in the card above, and why?", [["<code>true</code> لأن عدد الفاتح يساوي عدد المغلق", "<code>true</code> because opening and closing counts are equal"], ["<code>false</code> لأن القوس المغلق لا يطابق أعلى المكدّس", "<code>false</code> because the closing bracket does not match the top of the stack"], ["<code>undefined</code> لأن المكدّس يفرغ مبكرًا", "<code>undefined</code> because the stack empties early"], ["<code>TypeError</code> بسبب <code>in</code>", "<code>TypeError</code> because of <code>in</code>"]], 1, "عند قراءة <code>)</code> يكون أعلى المكدّس <code>[</code> وليس <code>(</code>، فالسحب لا يطابق ونعيد <code>false</code>؛ العدّ وحده لا يكفي، الترتيب مهم.", "When <code>)</code> is read the top of the stack is <code>[</code>, not <code>(</code>, so the pop does not match and we return <code>false</code>; counting alone is not enough, order matters."),
    ],
  },
  "prg-23": {
    deep: [
      {
        t: D("البحث الثنائي: كيف يصبح O(log n) حقيقة لا شعارًا", "Binary search: how O(log n) becomes real, not a slogan"),
        html: D(
          `<p>الدرس يذكر <code>O(log n)</code> دون أن يريك كيف تنشأ. القصة: في مصفوفة <strong>مرتبة</strong> ننظر إلى العنصر الأوسط، فإن كان أصغر من الهدف ألقينا النصف الأيسر كله، وإلا ألقينا الأيمن. في كل خطوة يتبقى نصف المرشحين فقط:</p>${C23a}<p>تتبّع البحث عن <code>13</code> في سبعة عناصر: الخطوة 1 الوسط عند 3 (القيمة 7 أصغر) فنحتفظ بالمواضع 4-6؛ الخطوة 2 الوسط عند 5 (القيمة 11 أصغر) فيبقى الموضع 6؛ الخطوة 3 نجده. سبعة عناصر احتاجت 3 خطوات، ومليون عنصر يحتاج نحو 20 خطوة فقط لأن 2 مرفوعة للقوة 20 تقارب المليون. أي أن <code>log n</code> هو عدد مرات قسمة n على 2 حتى نصل إلى 1.</p><p>تشبيه: لعبة "أفكر برقم من 1 إلى 100": أول سؤال "هل هو أكبر من 50؟" يحذف نصف الاحتمالات. الخطأ الشائع أن تطبّق البحث الثنائي على مصفوفة غير مرتبة فيعطي نتائج خاطئة بصمت، وخطأ آخر هو كتابة <code>lo &lt; hi</code> بدل <code>lo &lt;= hi</code> فيفوت العنصر الأخير.</p>`,
          `<p>The lesson mentions <code>O(log n)</code> without showing where it comes from. The story: in a <strong>sorted</strong> array we look at the middle element; if it is smaller than the target we throw away the whole left half, otherwise the right half. Each step leaves only half of the candidates:</p>${C23a}<p>Trace the search for <code>13</code> among seven items: step 1 the middle is at 3 (value 7, smaller) so we keep positions 4-6; step 2 the middle is at 5 (value 11, smaller) so only position 6 remains; step 3 we find it. Seven items took 3 steps, and a million items take only about 20 steps because 2 to the power 20 is close to a million. So <code>log n</code> is the number of times you can halve n until you reach 1.</p><p>Analogy: the game "I am thinking of a number from 1 to 100": the first question "is it above 50?" removes half the possibilities. A common mistake is applying binary search to an unsorted array, which silently gives wrong answers, and another is writing <code>lo &lt; hi</code> instead of <code>lo &lt;= hi</code>, which misses the last element.</p>`
        ),
      },
      {
        t: D("التكاليف الخفية داخل الحلقات", "Hidden costs inside loops"),
        html: D(
          `<p>أكثر مصادر البطء شيوعًا ليست حلقتين متداخلتين ظاهرتين، بل <strong>حلقة تستدعي دالة تخفي حلقة</strong>. فالدوال <code>includes</code> و<code>indexOf</code> و<code>find</code> تمسح المصفوفة عنصرًا عنصرًا، فاستدعاؤها داخل حلقة يجعل الكلفة n مضروبة في m:</p>${C23b}<p>الحل المعتاد هو دفع الكلفة مرة واحدة: نبني <code>Set</code> أو <code>Map</code> قبل الحلقة (O(n))، ثم كل بحث O(1) في المتوسط. تذكّر أيضًا أن الترتيب <code>sort</code> كلفته O(n log n)، فاستدعاؤه داخل حلقة يضاعف الكلفة، وأن إضافة عنصر إلى نهاية المصفوفة بـ <code>push</code> تكلّف O(1) بالمتوسط (amortized) بينما <code>unshift</code> تحرّك كل العناصر فتكلّف O(n).</p><p>قاعدة عملية: قبل أن "تحسّن" شيئًا، قِس باستخدام <code>console.time</code> على بيانات بحجم حقيقي، فالتعقيد يخبرك بالاتجاه والقياس يخبرك إن كان الأمر يستحق.</p>`,
          `<p>The most common source of slowness is not two visible nested loops but <strong>a loop that calls a function hiding a loop</strong>. The functions <code>includes</code>, <code>indexOf</code> and <code>find</code> scan the array element by element, so calling them inside a loop makes the cost n times m:</p>${C23b}<p>The usual fix is to pay the cost once: build a <code>Set</code> or <code>Map</code> before the loop (O(n)), then each lookup is O(1) on average. Remember too that <code>sort</code> costs O(n log n), so calling it inside a loop multiplies the cost, and that adding to the end of an array with <code>push</code> is O(1) amortized while <code>unshift</code> moves every element and costs O(n).</p><p>A practical rule: before you "optimise" something, measure with <code>console.time</code> on realistically sized data; complexity tells you the direction and measurement tells you whether it is worth it.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما معنى Big-O ولماذا لا نقيس بالثواني؟", "What does Big-O mean and why don't we measure in seconds?"), a: D("هو وصف لكيفية نمو عدد الخطوات مع نمو حجم المدخل n، ويتجاهل الثوابت والحدود الصغيرة. لا نقيس بالثواني لأن الزمن يتغير مع الجهاز واللغة والحمل، بينما نمط النمو صفة في الخوارزمية نفسها.", "It describes how the number of steps grows as the input size n grows, ignoring constants and small terms. We do not use seconds because time changes with the machine, language and load, while the growth pattern is a property of the algorithm itself.") },
      { lv: "junior", q: D("ما تعقيد حلقتين متتاليتين وحلقتين متداخلتين على n عنصر؟", "What is the complexity of two consecutive loops versus two nested loops over n items?"), a: D("المتتاليتان تعطيان n + n = 2n أي O(n) لأن الثابت 2 يُهمل. المتداخلتان تعطيان n × n أي O(n²). لذلك الشكل البنيوي للحلقات هو أول ما أنظر إليه عند تقدير الكلفة.", "Consecutive loops give n + n = 2n, which is O(n) because the constant 2 is dropped. Nested loops give n times n, which is O(n²). That is why the structural shape of the loops is the first thing I check when estimating cost.") },
      { lv: "mid", q: D("لماذا يُعد <code>includes</code> داخل حلقة فخًا، وما البديل؟", "Why is <code>includes</code> inside a loop a trap, and what is the alternative?"), a: D("لأن <code>includes</code> نفسه O(n)، فوضعه داخل حلقة من n عنصر يعطي O(n²) دون أن يبدو ذلك في الشيفرة. البديل بناء <code>Set</code> مرة واحدة قبل الحلقة ثم استخدام <code>has</code> الذي متوسطه O(1)، مقابل ذاكرة إضافية.", "Because <code>includes</code> itself is O(n), so putting it inside a loop of n items gives O(n²) without it being obvious in the code. The alternative is to build a <code>Set</code> once before the loop and use <code>has</code>, which is O(1) on average, at the price of extra memory.") },
      { lv: "mid", q: D("ما الفرق بين الحالة الأسوأ والمتوسطة؟ أعطِ مثالًا.", "What is the difference between worst case and average case? Give an example."), a: D("الحالة الأسوأ هي أكبر كلفة ممكنة لمدخل معين، والمتوسطة هي المتوقعة على مدخلات عادية. بحث جدول التجزئة متوسطه O(1) لكن أسوأ حالاته O(n) عند كثرة التصادمات، والترتيب السريع متوسطه O(n log n) وأسوأه O(n²) مع اختيار محور سيئ.", "The worst case is the largest possible cost for some input, the average case is the expected cost on typical inputs. Hash-table lookup is O(1) on average but O(n) in the worst case with many collisions, and quicksort is O(n log n) on average but O(n²) in the worst case with bad pivots.") },
      { lv: "senior", q: D("ما المقصود بالكلفة المطفأة amortized مع <code>push</code>؟", "What does amortized cost mean for <code>push</code>?"), a: D("المصفوفة الديناميكية تضاعف سعتها عند الامتلاء، فبعض عمليات الإضافة نادرًا ما تكلّف O(n) لنسخ العناصر، لكن مجموع كلفة n إضافة يبقى O(n)، فمتوسط الإضافة الواحدة O(1). نقول إنها مطفأة لأن الكلفة النادرة تُوزَّع على كثير من العمليات الرخيصة.", "A dynamic array doubles its capacity when full, so a rare push costs O(n) to copy the elements, but the total cost of n pushes stays O(n), so one push averages O(1). We call it amortized because the rare expensive step is spread across many cheap operations.") },
      { lv: "senior", q: D("متى تفضّل خوارزمية O(n²) على O(n log n) عمليًا؟", "When would you practically prefer an O(n²) algorithm over O(n log n)?"), a: D("عندما يكون n صغيرًا أو ثابتًا، لأن الثوابت المخفية وبساطة الشيفرة وتعامل الذاكرة المؤقتة تغلب النمو النظري. لهذا تستخدم مكتبات كثيرة الترتيب بالإدراج للمصفوفات الصغيرة داخل خوارزميات أسرع، وأقيس أولًا بدل الاعتماد على الرمز وحده.", "When n is small or bounded, because hidden constants, code simplicity and cache behaviour beat theoretical growth. That is why many libraries use insertion sort for small arrays inside faster algorithms, and I measure first instead of trusting the symbol alone.") },
    ],
    refs: [
      wiki("Time_complexity", "التعقيد الزمني في ويكيبيديا", "Time complexity on Wikipedia"),
      wiki("Binary_search_algorithm", "خوارزمية البحث الثنائي", "The binary search algorithm"),
      mdn("Web/JavaScript/Reference/Global_Objects/Set", "توثيق Set في MDN", "Set reference on MDN"),
    ],
    quiz: [
      Q(`كم مرة تُنفَّذ <code>c++</code> وما التعقيد؟${Q23a}`, `How many times does <code>c++</code> run, and what is the complexity?${Q23a}`, [["<code>4</code> مرات، O(1)", "<code>4</code> times, O(1)"], ["<code>5</code> مرات، O(log n)", "<code>5</code> times, O(log n)"], ["<code>16</code> مرة، O(n)", "<code>16</code> times, O(n)"], ["<code>17</code> مرة، O(n²)", "<code>17</code> times, O(n²)"]], 1, "قيم i هي 1 و2 و4 و8 و16 أي 5 مرات؛ المتغير يتضاعف كل دورة فعدد الدورات هو لوغاريتم n.", "The values of i are 1, 2, 4, 8 and 16, so 5 runs; the variable doubles each turn, so the number of turns is the logarithm of n."),
      Q(`مع 100 ألف طلب و100 ألف مستخدم، ما تعقيد هذه الحلقة؟${Q23b}`, `With 100 thousand orders and 100 thousand users, what is the complexity of this loop?${Q23b}`, [["O(n)", "O(n)"], ["O(n log n)", "O(n log n)"], ["O(n²)", "O(n²)"], ["O(1)", "O(1)"]], 2, "<code>find</code> يمسح المستخدمين لكل طلب، أي نحو 10 مليارات مقارنة في الأسوأ. الإصلاح: بناء <code>Map</code> من المعرّف إلى المستخدم أولًا فتصبح الحلقة O(n).", "<code>find</code> scans the users for every order, about 10 billion comparisons in the worst case. The fix: build a <code>Map</code> from id to user first, making the loop O(n)."),
    ],
  },
  "prg-24": {
    deep: [
      {
        t: D("تتبّع خط الأنابيب الوظيفي ومعنى عدم التعديل", "Tracing the functional pipeline and what \"no mutation\" means"),
        html: D(
          `<p>الدرس يقارن الأساليب الثلاثة بالنتيجة فقط. لنفتح الأسلوب الوظيفي ونرى ما يحدث فعلًا في كل مرحلة، وكيف تنتقل البيانات من مصفوفة إلى أخرى دون لمس الأصل:</p>${C24a}<p>الخطوات: <code>filter</code> تُنشئ مصفوفة جديدة فيها الزوجيات فقط؛ <code>map</code> تُنشئ ثانية بالمربعات؛ <code>reduce</code> تبدأ من القيمة الابتدائية 0 ثم تطوي العناصر: 0+4 ثم 4+16 فتخرج 20. لاحظ أن <code>data</code> بقيت كما هي، وهذه هي الفائدة: يمكنك اختبار كل مرحلة بمفردها وطباعة ناتجها، ولا يتأثر جزء آخر من البرنامج.</p><p>الأسلوب الإجرائي يحقق الناتج نفسه بمتغير <code>total</code> يتغير في كل دورة، وهذا "حالة" يجب أن تتتبعها بذهنك. في الأسلوب الوظيفي تقلّ الحالة المتغيرة فيسهل الاستدلال على الشيفرة، لكن سلسلة طويلة جدًا قد تُنشئ مصفوفات وسيطة كثيرة فتكلّف ذاكرة. وتذكّر أن نسيان القيمة الابتدائية في <code>reduce</code> على مصفوفة فارغة يرمي <code>TypeError</code>.</p>`,
          `<p>The lesson compares the three styles by result only. Let us open the functional style and see what really happens at each stage, and how data moves from one array to another without touching the original:</p>${C24a}<p>The steps: <code>filter</code> creates a new array holding only the even numbers; <code>map</code> creates another with the squares; <code>reduce</code> starts from the initial value 0 and folds the items: 0+4, then 4+16, giving 20. Notice that <code>data</code> stayed as it was, which is the benefit: you can test each stage alone and print its output, and no other part of the program is affected.</p><p>The procedural style reaches the same result with a <code>total</code> variable that changes every turn, which is "state" you must track in your head. The functional style reduces changing state, so the code is easier to reason about, but a very long chain may create many intermediate arrays that cost memory. Remember also that forgetting the initial value of <code>reduce</code> on an empty array throws a <code>TypeError</code>.</p>`
        ),
      },
      {
        t: D("فخاخ المزج بين الأساليب", "Traps when mixing paradigms"),
        html: D(
          `<p>لأن JavaScript تمزج الأساليب، قد تكتب شيفرة تبدو وظيفية وهي تعدّل بياناتها. <code>sort</code> و<code>reverse</code> و<code>push</code> و<code>splice</code> تغيّر المصفوفة نفسها، بينما <code>map</code> و<code>filter</code> و<code>slice</code> تُرجع نسخة. وفي الأسلوب الكائني فخّ مختلف: فصل الدالة عن كائنها يُضيع <code>this</code>:</p>${C24b}<p>الحقل الخاص <code>#n</code> يجسّد مبدأ الكبسلة: لا أحد من الخارج يغيّر العداد إلا عبر <code>inc</code>. لكن <code>f</code> نُزعت من <code>c</code> فصار <code>this</code> غير معرّف داخلها فرُمي <code>TypeError</code>. الحل: <code>c.inc()</code> مباشرة أو <code>c.inc.bind(c)</code> أو دالة سهمية تلتقطه.</p><p>الدالة النقية (pure) هي التي ترجع الناتج نفسه للمدخل نفسه ولا تغيّر شيئًا خارجها؛ ما عدا ذلك له "أثر جانبي". لا تجعل هدفك نقاء مطلقًا، بل اعزل الآثار الجانبية (الطباعة والشبكة) في حواف البرنامج واجعل قلبه نقيًا.</p>`,
          `<p>Because JavaScript mixes paradigms, you can write code that looks functional while mutating its data. <code>sort</code>, <code>reverse</code>, <code>push</code> and <code>splice</code> change the array itself, while <code>map</code>, <code>filter</code> and <code>slice</code> return a copy. The object-oriented style has a different trap: detaching a method from its object loses <code>this</code>:</p>${C24b}<p>The private field <code>#n</code> shows the principle of encapsulation: nobody outside changes the counter except through <code>inc</code>. But <code>f</code> was pulled off <code>c</code>, so <code>this</code> is undefined inside it and a <code>TypeError</code> is thrown. The fix: call <code>c.inc()</code> directly, use <code>c.inc.bind(c)</code>, or an arrow function that captures it.</p><p>A pure function returns the same output for the same input and changes nothing outside itself; anything else has a "side effect". Do not aim for absolute purity; isolate side effects (printing, network) at the edges of the program and keep its core pure.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين الأسلوب الإجرائي والوظيفي؟", "What is the difference between the procedural and functional styles?"), a: D("الإجرائي سلسلة أوامر تغيّر متغيرات مشتركة خطوة بخطوة، أما الوظيفي فيركّب دوالَّ صغيرة تأخذ مدخلًا وتُرجع ناتجًا جديدًا دون تعديل الأصل. الأول يشبه وصفة بخطوات، والثاني يشبه أنبوبًا تمر فيه البيانات.", "Procedural is a series of commands that change shared variables step by step, while functional composes small functions that take input and return new output without modifying the original. The first resembles a recipe of steps, the second a pipe the data flows through.") },
      { lv: "junior", q: D("ما هي الكبسلة encapsulation ولماذا تفيد؟", "What is encapsulation and why does it help?"), a: D("هي تجميع البيانات والسلوك في كائن واحد وإخفاء التفاصيل الداخلية خلف واجهة صغيرة. تفيد لأنك تغيّر التنفيذ الداخلي دون كسر بقية الشيفرة، وتمنع أي جزء من إفساد حالة الكائن بتعديلها مباشرة.", "It is bundling data and behaviour into one object and hiding the internal details behind a small interface. It helps because you can change the internals without breaking the rest of the code, and it stops any part from corrupting the object's state by editing it directly.") },
      { lv: "mid", q: D("ما الدالة النقية وما فائدتها في الاختبار؟", "What is a pure function and how does it help testing?"), a: D("هي دالة تُرجع الناتج نفسه للمدخل نفسه ولا تقرأ حالة خارجية متغيرة ولا تعدّل شيئًا خارجها. اختبارها سهل لأنك تمرر مدخلًا وتقارن المخرج دون تجهيز قاعدة بيانات أو ساعة أو متغيرات عامة، ويمكن تخزين نتائجها مؤقتًا بأمان.", "It is a function that returns the same output for the same input, reads no changing outside state and modifies nothing outside itself. It is easy to test because you pass input and compare output with no database, clock or global setup, and its results can be cached safely.") },
      { lv: "mid", q: D("لماذا يُعد <code>arr.sort()</code> مثالًا على فخ التعديل؟", "Why is <code>arr.sort()</code> an example of a mutation trap?"), a: D("لأنه يرتّب المصفوفة الأصلية في مكانها ويُرجع المرجع نفسه، فمن يظن أنه حصل على نسخة يفسد بيانات يعتمد عليها غيره. الأسلم نسخها أولًا بـ <code>[...arr]</code> أو استخدام <code>toSorted</code> في البيئات الحديثة.", "Because it sorts the original array in place and returns the same reference, so someone who thinks they got a copy corrupts data that others depend on. It is safer to copy first with <code>[...arr]</code> or use <code>toSorted</code> in modern environments.") },
      { lv: "senior", q: D("كيف تختار الأسلوب المناسب لمسألة كبيرة؟", "How do you choose the right paradigm for a large problem?"), a: D("أنظر إلى طبيعة المسألة: تحويل بيانات وتدفقها يناسبه الوظيفي، وكيانات لها حالة وسلوك طويل العمر كالواجهات والألعاب يناسبها الكائني، وسكربتات قصيرة يكفيها الإجرائي. عمليًا أمزج: نواة نقية قابلة للاختبار وطبقة كائنية رقيقة تدير الحالة والآثار الجانبية.", "I look at the nature of the problem: data transformation and flow suits functional, entities with long-lived state and behaviour such as interfaces and games suit object-oriented, and short scripts are fine procedural. In practice I mix: a pure, testable core and a thin object layer that manages state and side effects.") },
      { lv: "senior", q: D("ما كلفة النمط الوظيفي غير القابل للتعديل على الأداء؟", "What is the performance cost of immutable functional style?"), a: D("كل تحويل قد ينشئ نسخًا جديدة فتزيد الذاكرة وضغط جامع المهملات، وتتحول عملية O(1) كتعديل عنصر إلى O(n) بنسخ المصفوفة. الحل: لا أحسّن قبل القياس، وأستخدم هياكل مشتركة البنية عند الحاجة، أو أسمح بتعديل محلي محصور داخل دالة لا يراه أحد.", "Each transformation may create new copies, raising memory and garbage-collection pressure, and an O(1) operation like changing one item becomes O(n) by copying the array. The remedy: do not optimise before measuring, use structurally shared data structures when needed, or allow local mutation confined inside a function nobody else sees.") },
    ],
    refs: [
      wiki("Programming_paradigm", "نماذج البرمجة في ويكيبيديا", "Programming paradigms on Wikipedia"),
      mdn("Web/JavaScript/Reference/Global_Objects/Array/reduce", "توثيق reduce في MDN", "reduce reference on MDN"),
      jsi("classes", "الأصناف في javascript.info", "Classes on javascript.info"),
    ],
    quiz: [
      Q(`ما ناتج الطباعة؟${Q24a}`, `What is printed?${Q24a}`, [["<code>false 1</code>", "<code>false 1</code>"], ["<code>true 3</code>", "<code>true 3</code>"], ["<code>true 1</code>", "<code>true 1</code>"], ["<code>false 3</code>", "<code>false 3</code>"]], 1, "<code>reverse</code> تعكس المصفوفة نفسها وتُرجع المرجع ذاته، فـ <code>a === b</code> صحيحة، وصار أول عنصر في <code>a</code> هو 3.", "<code>reverse</code> reverses the array itself and returns the same reference, so <code>a === b</code> is true and the first item of <code>a</code> is now 3."),
      Q(`أي دالة هنا نقية؟${Q24b}`, `Which function here is pure?${Q24b}`, [["<code>f1</code>", "<code>f1</code>"], ["<code>f2</code>", "<code>f2</code>"], ["<code>f3</code>", "<code>f3</code>"], ["<code>f4</code>", "<code>f4</code>"]], 2, "<code>f1</code> تعدّل مصفوفة المدخل، و<code>f2</code> ناتجها عشوائي، و<code>f4</code> تكتب في مصفوفة خارجية. فقط <code>f3</code> تبني نسخة جديدة وتُرجع الناتج نفسه للمدخل نفسه.", "<code>f1</code> mutates its input array, <code>f2</code> has a random result, and <code>f4</code> writes to an outside array. Only <code>f3</code> builds a new copy and returns the same output for the same input."),
    ],
  },
  "prg-25": {
    deep: [
      {
        t: D("آلة المكدّس: كيف ينفَّذ البايت كود فعلًا", "The stack machine: how bytecode really executes"),
        html: D(
          `<p>الدرس ذكر البايت كود والآلة الافتراضية. هذه آلة افتراضية حقيقية في عشرة أسطر: تعليمات بسيطة تعمل على <strong>مكدّس</strong>. العبارة <code>2 + 3 * 4</code> تُترجم إلى تعليمات بترتيب "بعدي" (الأعداد أولًا ثم العملية):</p>${C25a}<p>التتبّع، والمكدّس بعد كل تعليمة: <code>push 2</code> يعطي [2]؛ <code>push 3</code> يعطي [2, 3]؛ <code>push 4</code> يعطي [2, 3, 4]؛ <code>mul</code> تسحب 4 ثم 3 وتدفع 12 فيصير [2, 12]؛ <code>add</code> تسحب 12 ثم 2 وتدفع 14. لا توجد أقواس ولا أولويات هنا: المترجم حلّها مسبقًا حين رتّب التعليمات، لذلك الآلة نفسها غبية وسريعة.</p><p>هذا ما تفعله بايثون (ملفات <code>.pyc</code>) ومحرك V8 (Ignition) مع فارق الحجم. والـ JIT يراقب الدوال "الساخنة" التي تتكرر كثيرًا فيترجمها إلى كود آلة حقيقي أثناء التشغيل، ويتراجع عن ذلك إن تغيّرت أنواع القيم. تشبيه: المفسّر مترجم فوري يتكلم جملة بجملة، والمترجم كاتب كتاب مترجم كامل، والـ JIT مترجم فوري يكتب لنفسه ملاحظات مختصرة للعبارات التي يكررها المتحدث.</p>`,
          `<p>The lesson mentioned bytecode and the virtual machine. Here is a real virtual machine in ten lines: simple instructions that work on a <strong>stack</strong>. The expression <code>2 + 3 * 4</code> is translated into instructions in "postfix" order (numbers first, then the operation):</p>${C25a}<p>The trace, with the stack after each instruction: <code>push 2</code> gives [2]; <code>push 3</code> gives [2, 3]; <code>push 4</code> gives [2, 3, 4]; <code>mul</code> pops 4 then 3 and pushes 12, giving [2, 12]; <code>add</code> pops 12 then 2 and pushes 14. There are no brackets or precedence here: the compiler resolved them earlier when it ordered the instructions, so the machine itself is dumb and fast.</p><p>This is what Python does (<code>.pyc</code> files) and what the V8 engine does (Ignition), only bigger. The JIT watches "hot" functions that repeat often and translates them to real machine code while running, backing off if the value types change. Analogy: an interpreter is a live translator speaking sentence by sentence, a compiler is the author of a fully translated book, and a JIT is a live translator who writes shorthand notes for the phrases the speaker keeps repeating.</p>`
        ),
      },
      {
        t: D("متى يظهر الخطأ: قبل التشغيل أم أثناءه؟", "When does the error appear: before or during the run?"),
        html: D(
          `<p>الفرق بين "مترجم" و"مفسّر" يظهر عمليًا في <strong>توقيت</strong> اكتشاف الأخطاء. الخطأ النحوي يُكتشف حين يُحلَّل الملف كله، قبل تنفيذ أي سطر، أما الخطأ التنفيذي فيُكتشف عند الوصول إلى سطره:</p>${C25b}<p>في الملف الأول لن تُطبع <code>start</code> أبدًا لأن المحلل رفض الملف كاملًا. في الثاني تُطبع ثم يُرمى <code>ReferenceError</code>. وهذا يصحّ حتى في لغات "مفسَّرة" مثل بايثون وJavaScript لأنها تحلل الملف كله أولًا ثم تنفّذه، لذلك الحدّ بين النوعين ضبابي كما قال الدرس.</p><p>أخطاء الأنواع تتبع المنطق نفسه: في C وRust يرفض المترجم البرنامج قبل أن يولد، وفي JavaScript يظهر خلل النوع وقت التشغيل فقط عند تنفيذ السطر. لذلك يُنصح بالمدقّقات (linters) وTypeScript لنقل الاكتشاف إلى مرحلة أبكر.</p>`,
          `<p>The difference between "compiler" and "interpreter" shows in practice in <strong>when</strong> errors are discovered. A syntax error is found when the whole file is analysed, before any line runs, while a runtime error is found when its line is reached:</p>${C25b}<p>In the first file <code>start</code> is never printed because the parser rejected the entire file. In the second it prints and then a <code>ReferenceError</code> is thrown. This holds even for "interpreted" languages such as Python and JavaScript because they parse the whole file first and execute it afterwards, so the border between the two kinds is blurry, as the lesson said.</p><p>Type errors follow the same logic: in C and Rust the compiler rejects the program before it exists, while in JavaScript a type problem shows up only at run time when the line executes. That is why linters and TypeScript are recommended: they move discovery to an earlier stage.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق الأساسي بين المترجم والمفسّر؟", "What is the main difference between a compiler and an interpreter?"), a: D("المترجم يحوّل البرنامج كله إلى ملف تنفيذي أو بايت كود قبل التشغيل، فتظهر كثير من الأخطاء مبكرًا ويكون التنفيذ أسرع عادةً. المفسّر يقرأ الشيفرة وينفذها خطوة بخطوة فيبدأ فورًا لكنه أبطأ غالبًا. والواقع أن لغات كثيرة تمزج الاثنين.", "A compiler converts the whole program into an executable or bytecode before running, so many errors appear early and execution is usually faster. An interpreter reads and executes the code step by step, so it starts instantly but is often slower. In reality many languages combine both.") },
      { lv: "junior", q: D("ما المراحل التي يمر بها النص حتى ينفَّذ؟", "What stages does text go through until it executes?"), a: D("المحلل المعجمي يقسّم النص إلى رموز، ثم المحلل النحوي يبني شجرة AST، ثم التحليل الدلالي يفحص الأسماء والأنواع، ثم توليد الكود أو التنفيذ المباشر. كل مرحلة تستقبل ناتج التي قبلها فقط، مما يسهل تتبع مكان الخلل.", "The lexer splits the text into tokens, then the parser builds an AST, then semantic analysis checks names and types, then code generation or direct execution. Each stage receives only the previous stage's output, which makes it easy to locate where a problem is.") },
      { lv: "mid", q: D("ما البايت كود ولماذا تستخدمه لغات كثيرة؟", "What is bytecode and why do many languages use it?"), a: D("هو تمثيل وسيط مضغوط لتعليمات بسيطة لا يرتبط بمعالج محدد، تنفذه آلة افتراضية. يفيد في قابلية النقل بين الأنظمة، وفي أن التحليل المعقد يتم مرة واحدة ثم يتكرر التنفيذ بسرعة، ويمنح فرصة لتحسين الكود الساخن بالـ JIT.", "It is a compact intermediate representation of simple instructions, not tied to a specific processor, executed by a virtual machine. It helps portability across systems, lets the expensive analysis happen once while execution repeats quickly, and gives a chance to optimise hot code with a JIT.") },
      { lv: "mid", q: D("لماذا يُعد وصف JavaScript بأنها \"مفسَّرة فقط\" غير دقيق؟", "Why is calling JavaScript \"only interpreted\" inaccurate?"), a: D("لأن المحركات الحديثة مثل V8 تحلل الكود وتولّد بايت كود ثم تنفذه، وترصد الدوال المتكررة وتترجمها إلى كود آلة محسّن أثناء التشغيل. فهي تجمع التفسير والترجمة معًا، والأوصاف خاصية للتنفيذ لا للغة نفسها.", "Because modern engines such as V8 parse the code, generate bytecode and run it, then spot repeated functions and compile them to optimised machine code while running. They combine interpreting and compiling, and these labels describe an implementation, not the language itself.") },
      { lv: "senior", q: D("ما معنى إلغاء التحسين deoptimization في الـ JIT؟", "What is deoptimization in a JIT?"), a: D("يولّد الـ JIT كودًا سريعًا مبنيًا على افتراضات مرصودة، مثل أن المتغير دائمًا عدد صحيح. إن كُسر الافتراض عاد المحرك إلى الكود الأبطأ العام وأعاد المحاولة لاحقًا. لذلك تثبيت أنواع القيم وأشكال الكائنات يساعد الأداء.", "A JIT generates fast code based on observed assumptions, such as a variable always being an integer. If the assumption breaks, the engine falls back to the slower generic code and tries again later. That is why keeping value types and object shapes stable helps performance.") },
      { lv: "senior", q: D("ما الفرق بين الترجمة المسبقة AOT والـ JIT؟", "What is the difference between AOT and JIT compilation?"), a: D("AOT تترجم كل شيء قبل التسليم فيبدأ التطبيق سريعًا بلا تكلفة ترجمة وقت التشغيل لكن بمعلومات أقل عن الاستخدام الفعلي. الـ JIT يترجم أثناء التشغيل مستفيدًا من ملف الاستخدام الحقيقي لكنه يدفع زمن إحماء وذاكرة إضافية.", "AOT compiles everything before delivery, so the app starts quickly with no run-time compilation cost but with less information about real usage. A JIT compiles while running, using the actual usage profile, but pays warm-up time and extra memory.") },
    ],
    refs: [
      wiki("Compiler", "المترجم في ويكيبيديا", "Compiler on Wikipedia"),
      wiki("Interpreter_(computing)", "المفسّر في ويكيبيديا", "Interpreter on Wikipedia"),
      wiki("Just-in-time_compilation", "الترجمة في وقت التشغيل JIT", "Just-in-time compilation"),
    ],
    quiz: [
      Q(`ماذا يحدث عند تشغيل هذا الملف في JavaScript؟${Q25a}`, `What happens when this file runs in JavaScript?${Q25a}`, [["يطبع <code>a</code> ثم يُرمى <code>TypeError</code>", "prints <code>a</code>, then a <code>TypeError</code> is thrown"], ["يُرمى <code>SyntaxError</code> ولا يُطبع شيء", "a <code>SyntaxError</code> is thrown and nothing prints"], ["يطبع <code>a</code> ثم <code>b</code>", "prints <code>a</code> then <code>b</code>"], ["يُرمى <code>TypeError</code> ولا يُطبع شيء", "a <code>TypeError</code> is thrown and nothing prints"]], 0, "تغيير ثابت <code>const</code> خطأ تنفيذي لا نحوي، فيُنفَّذ السطر الأول وتُطبع <code>a</code> ثم يفشل السطر الثالث.", "Reassigning a <code>const</code> is a runtime error, not a syntax error, so the first line runs and prints <code>a</code> and then the third line fails."),
      Q("بايثون لغة مفسَّرة، فلماذا ملف فيه خطأ نحوي في آخر سطر لا ينفّذ أي سطر قبله؟", "Python is interpreted, so why does a file with a syntax error on its last line run none of the earlier lines?", [["لأن بايثون تترجم الملف كله إلى بايت كود قبل بدء التنفيذ", "because Python compiles the whole file to bytecode before execution begins"], ["لأن المفسّرات تقرأ الملف من النهاية", "because interpreters read the file from the end"], ["لأن الطباعة مؤجلة حتى نهاية البرنامج دائمًا", "because printing is always deferred until the program ends"], ["لأن الخطأ النحوي يُحذف تلقائيًا ثم يُعاد التشغيل", "because syntax errors are auto-removed and the program restarts"]], 0, "التحليل النحوي للملف بأكمله مرحلة سابقة للتنفيذ، فيُرفض الملف قبل أن تعمل أي تعليمة؛ هذا يوضح أن الحدّ بين المترجم والمفسّر ضبابي.", "Parsing the entire file is a stage before execution, so the file is rejected before any instruction runs; this shows that the border between compiler and interpreter is blurry."),
    ],
  },
};
