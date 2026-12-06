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
};
