// Deep-dive layer for the Programming Fundamentals track, lessons 01-16 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const p = (x) => `<p>${x}</p>`;
const P = (a, e) => ["p", a, e];
const UL = (...li) => ["ul", li];
const K = (c) => ["k", c];
const rend = (parts, i) => parts.map((x) => x[0] === "p" ? p(x[i]) : x[0] === "ul" ? `<ul>${x[1].map((l) => `<li>${l[i - 1]}</li>`).join("")}</ul>` : `<pre><code>${esc(x[1])}</code></pre>`).join("");
const T = (ta, te, ...parts) => ({ t: D(ta, te), html: D(rend(parts, 1), rend(parts, 2)) });
const I = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(p(aa), p(ae)) });
const wiki = (path, ar, en) => ({ s: "Wikipedia", u: "https://en.wikipedia.org/wiki/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const jsi = (path, ar, en) => ({ s: "JSI", u: "https://javascript.info/" + path, t: D(ar, en) });
const cs50 = (path, ar, en) => ({ s: "CS50", u: "https://cs50.harvard.edu/" + path, t: D(ar, en) });

export const DEEP = {
  "prg-01": {
    deep: [
      T("الحاسوب ينفّذ حرفيًا: تتبّع برنامج صغير", "The computer is literal: tracing a tiny program",
        P("تخيّل أنك تعطي وصفة لشخص ينفّذ كل كلمة بلا أي ذكاء: لن يفترض أن الماء يجب أن يُغلى قبل الشاي إن لم تكتب ذلك. هذا هو الحاسوب تمامًا: سريع جدًا لكنه لا يخمّن. لذلك وظيفتك كمبرمج أن تكتب خطوات كاملة ومرتبة.", "Imagine handing a recipe to someone who follows every word with zero intelligence: they will not assume the water must be boiled before the tea unless you write it. That is exactly the computer: extremely fast but it never guesses. Your job as a programmer is to write complete, ordered steps."),
        P("أفضل عادة للمبتدئ هي <strong>التتبّع اليدوي</strong>: تنفّذ الكود بنفسك سطرًا سطرًا وتسجل قيمة كل متغير في جدول. جرّب على هذا البرنامج الذي يجمع الأعداد من 1 إلى 3:", "The best beginner habit is <strong>manual tracing</strong>: you run the code yourself line by line and write each variable value in a table. Try it on this program that adds the numbers from 1 to 3:"),
        K(`let total = 0;
for (let i = 1; i <= 3; i++) {
  total = total + i;
}
console.log(total); // 6`),
        UL(["<code>total = 0</code> قبل الحلقة", "<code>total = 0</code> before the loop"], ["الدورة 1: <code>i = 1</code> فيصبح <code>total = 1</code>", "Round 1: <code>i = 1</code> so <code>total = 1</code>"], ["الدورة 2: <code>i = 2</code> فيصبح <code>total = 3</code>", "Round 2: <code>i = 2</code> so <code>total = 3</code>"], ["الدورة 3: <code>i = 3</code> فيصبح <code>total = 6</code> ثم يتوقف التكرار لأن <code>i</code> أصبح 4", "Round 3: <code>i = 3</code> so <code>total = 6</code>, then it stops because <code>i</code> becomes 4"]),
        P("عند ظهور خطأ: لا تغيّر الكود عشوائيًا. قارن ما <strong>توقعته</strong> بما <strong>طبعه فعلًا</strong>، فالسطر الذي يختلف عنده الاثنان هو مكان البحث.", "When a bug appears, do not change code at random. Compare what you <strong>expected</strong> with what was <strong>actually printed</strong>; the line where they first differ is where to look.")),
    ],
    interview: [
      I("junior", "ما الفرق بين المبرمج والحاسوب في حل المشكلة؟", "What is the difference between the programmer and the computer when solving a problem?", "المبرمج يحلل المشكلة ويحوّلها إلى خطوات منطقية واضحة، أما الحاسوب فينفّذ هذه الخطوات بسرعة ودقة دون فهم للهدف. أي غموض أو نقص في الخطوات يصبح خطأ في النتيجة.", "The programmer analyzes the problem and turns it into clear logical steps, while the computer executes those steps fast and exactly without understanding the goal. Any ambiguity or missing step becomes a wrong result."),
      I("junior", "هل تعلّم البرمجة يعني حفظ الأوامر؟", "Does learning programming mean memorizing commands?", "لا. الأوامر يمكن البحث عنها في التوثيق في أي وقت، أما المهارة الأساسية فهي تفكيك المشكلة إلى خطوات، وقراءة الأخطاء، وتجربة الحلول. الحفظ يأتي تلقائيًا مع التكرار.", "No. Commands can be looked up in the documentation at any time; the core skill is breaking a problem into steps, reading errors and testing solutions. Memorization comes naturally with repetition."),
      I("mid", "كيف تتعامل مع برنامج يعطي نتيجة خاطئة دون رسالة خطأ؟", "How do you handle a program that gives a wrong result with no error message?", "هذا خطأ منطقي. أتتبّع القيم بجدول أو أطبع قيم المتغيرات في نقاط مختلفة بـ <code>console.log</code>، وأحدد أول نقطة تختلف فيها القيمة الفعلية عن المتوقعة، ثم أصغّر المثال حتى يبقى السطر المسبب فقط.", "This is a logic bug. I trace values with a table or print variables at several points with <code>console.log</code>, find the first point where the actual value differs from the expected one, then shrink the example until only the offending line remains."),
      I("mid", "لماذا نكتب الخوارزمية بالكلمات قبل الكود؟", "Why write the algorithm in words before the code?", "لأن فصل التفكير عن الصياغة يكشف الأخطاء المنطقية مبكرًا وبتكلفة أقل، ويجعل الحل مستقلًا عن لغة البرمجة، فيمكن ترجمته إلى JavaScript أو Python بسهولة.", "Separating thinking from syntax exposes logic errors early and cheaply, and keeps the solution independent of the language so it can be translated to JavaScript or Python easily."),
      I("senior", "ما أنواع الأخطاء الثلاثة الأساسية وكيف يختلف تشخيصها؟", "What are the three basic kinds of bugs and how does diagnosing each differ?", "أخطاء الصياغة يوقفها المحلل قبل التشغيل برسالة تحدد السطر تقريبًا. أخطاء وقت التشغيل تقع أثناء التنفيذ برسالة ومسار استدعاء. الأخطاء المنطقية لا تعطي رسالة وتتطلب فرضية واختبارًا وتتبعًا للقيم، وهي الأصعب لأن البرنامج يبدو سليمًا.", "Syntax errors are caught by the parser before running, with a message that roughly points to the line. Runtime errors happen during execution with a message and a stack trace. Logic errors give no message and need a hypothesis, tests and value tracing, making them the hardest because the program looks healthy."),
    ],
    refs: [
      wiki("Computer_program", "ويكيبيديا: البرنامج الحاسوبي", "Wikipedia: Computer program"),
      cs50("x/weeks/0/", "CS50: الأسبوع 0 (التفكير الحاسوبي)", "CS50: Week 0 (computational thinking)"),
    ],
    quiz: [
      Q("ما ناتج هذا الكود؟ <code>let a = 1; let b = 2; a = b; b = a; console.log(a, b);</code>", "What does this code print? <code>let a = 1; let b = 2; a = b; b = a; console.log(a, b);</code>",
        [["<code>2 1</code>", "<code>2 1</code>"], ["<code>1 2</code>", "<code>1 2</code>"], ["<code>2 2</code>", "<code>2 2</code>"], ["<code>1 1</code>", "<code>1 1</code>"]], 2,
        "بعد <code>a = b</code> تصبح <code>a</code> تساوي 2 وضاعت القيمة القديمة 1. ثم <code>b = a</code> تنسخ 2 أيضًا. لتبديل القيمتين نحتاج متغيرًا مؤقتًا.", "After <code>a = b</code>, <code>a</code> is 2 and the old value 1 is lost. Then <code>b = a</code> copies 2 again. To swap two values you need a temporary variable."),
      Q("برنامج يحسب مجموع الأعداد 1 إلى 4 بهذا الكود: <code>let s = 0; for (let i = 1; i &lt; 4; i++) s += i;</code> ثم يطبع <code>s</code>. ما الخطأ وما القيمة المطبوعة؟", "A program sums 1 to 4 with <code>let s = 0; for (let i = 1; i &lt; 4; i++) s += i;</code> then prints <code>s</code>. What is wrong and what is printed?",
        [["خطأ منطقي: الشرط <code>i &lt; 4</code> يستثني 4 فتطبع 6", "Logic bug: the condition <code>i &lt; 4</code> excludes 4, so it prints 6"], ["خطأ صياغة يمنع التشغيل", "Syntax error that prevents running"], ["خطأ وقت تشغيل يوقف البرنامج", "Runtime error that stops the program"], ["لا خطأ والناتج 10", "No bug and the output is 10"]], 0,
        "الكود سليم صياغيًا ويعمل، لكن النتيجة 1+2+3 = 6 وليست 10. هذا خطأ منطقي من نوع off-by-one، ويظهر بالتتبع اليدوي.", "The code is syntactically valid and runs, but the result is 1+2+3 = 6, not 10. It is an off-by-one logic bug that manual tracing reveals."),
    ],
  },

  "prg-02": {
    deep: [
      T("رحلة السطر من النص إلى النتيجة", "A line's journey from text to result",
        P("الحاسوب لا يفهم النص الذي كتبته. المعالج يفهم تعليمات ثنائية فقط. لذلك يمر الكود بمراحل: <strong>التحليل اللفظي</strong> (تقطيع النص إلى كلمات ورموز)، ثم <strong>التحليل النحوي</strong> (التأكد من صحة الترتيب وبناء شجرة)، ثم التنفيذ. المترجم (compiler) يحوّل البرنامج كله مسبقًا إلى كود آلة، والمفسّر (interpreter) ينفّذ خطوة بخطوة، والمحركات الحديثة مثل V8 تجمع الأسلوبين.", "The computer does not understand the text you wrote; the processor only understands binary instructions. So code passes through stages: <strong>lexing</strong> (cutting text into words and symbols), <strong>parsing</strong> (checking the order is valid and building a tree), then execution. A compiler translates the whole program ahead of time into machine code, an interpreter runs it step by step, and modern engines such as V8 combine both."),
        P("هذا يفسّر فرقًا مهمًا بين نوعي الأخطاء. خطأ الصياغة يكتشفه المحلل قبل تنفيذ أي سطر، فلا يظهر شيء. أما خطأ وقت التشغيل فيحدث في منتصف التنفيذ بعد أن تكون الأسطر السابقة قد عملت:", "This explains an important difference between two kinds of errors. A syntax error is caught by the parser before any line runs, so nothing appears. A runtime error happens mid-execution after earlier lines have already run:"),
        K(`// File 1: parser fails first, "A" is never printed
console.log("A");
console.log("B";

// File 2: parses fine, fails at line 2
console.log("A");   // prints A
const o = null;
console.log(o.x);   // TypeError: cannot read properties of null
console.log("C");   // never reached`),
        P("نصيحة تنقيح: اقرأ رسالة الخطأ من أولها، فنوع الخطأ (<code>SyntaxError</code> أو <code>TypeError</code> أو <code>ReferenceError</code>) يخبرك في أي مرحلة وقعت المشكلة.", "Debugging tip: read the error message from the start; the error type (<code>SyntaxError</code>, <code>TypeError</code> or <code>ReferenceError</code>) tells you in which stage the problem occurred.")),
    ],
    interview: [
      I("junior", "ما الفرق بين المترجم (compiler) والمفسّر (interpreter)؟", "What is the difference between a compiler and an interpreter?", "المترجم يحوّل البرنامج كاملًا إلى كود آلة قبل التشغيل، فيُنفَّذ بسرعة لاحقًا ويُكتشف كثير من الأخطاء مبكرًا. المفسّر يقرأ الكود وينفّذه أثناء التشغيل خطوة بخطوة. عمليًا كثير من اللغات تستخدم مزيجًا منهما.", "A compiler translates the whole program to machine code before running, so it runs fast later and many errors are found early. An interpreter reads and executes code during the run, step by step. In practice many languages use a mix of both."),
      I("junior", "لماذا لا يظهر أي ناتج أحيانًا عند وجود خطأ في آخر سطر؟", "Why does nothing print sometimes when there is an error on the last line?", "إذا كان الخطأ في الصياغة فإن المحلل يرفض الملف كله قبل تنفيذ أي سطر، فلا يُطبع شيء حتى من الأسطر السليمة. أما أخطاء وقت التشغيل فتُنفَّذ الأسطر السابقة لها أولًا.", "If the error is in the syntax, the parser rejects the whole file before running any line, so even the valid lines print nothing. Runtime errors let the earlier lines run first."),
      I("mid", "ما هي شجرة الصياغة المجردة (AST)؟", "What is an abstract syntax tree (AST)?", "هي تمثيل شجري لبنية البرنامج ينتجه المحلل النحوي، حيث تصبح العبارات والعمليات عُقدًا. المحركات والأدوات مثل المترجمات والمنسّقات ومدققات الكود تعمل على هذه الشجرة لا على النص الخام.", "It is a tree representation of the program's structure produced by the parser, where statements and operations become nodes. Engines and tools such as compilers, formatters and linters work on this tree rather than raw text."),
      I("senior", "ما معنى JIT وكيف يحسّن أداء JavaScript؟", "What does JIT mean and how does it improve JavaScript performance?", "JIT هو الترجمة أثناء التشغيل. يبدأ المحرك بتنفيذ bytecode بمفسّر، ويراقب الدوال الساخنة المتكررة، ثم يترجمها إلى كود آلة محسّن مبني على افتراضات عن الأنواع. وإذا تغيرت الأنواع تُلغى الترجمة المحسّنة ويعود للمفسّر.", "JIT means compiling while running. The engine starts executing bytecode in an interpreter, watches hot repeated functions, then compiles them to optimized machine code based on assumptions about types. If types change, the optimized code is discarded and execution falls back to the interpreter."),
    ],
    refs: [
      wiki("Compiler", "ويكيبيديا: المترجم", "Wikipedia: Compiler"),
      wiki("Interpreter_(computing)", "ويكيبيديا: المفسّر", "Wikipedia: Interpreter (computing)"),
      mdn("Web/JavaScript/Guide/Introduction", "دليل JavaScript على MDN: مقدمة", "MDN JavaScript Guide: Introduction"),
    ],
    quiz: [
      Q("ملف JavaScript فيه: <code>console.log(1); console.log(2; console.log(3);</code> على أسطر منفصلة. ماذا يحدث عند التشغيل؟", "A JavaScript file contains <code>console.log(1); console.log(2; console.log(3);</code> on separate lines. What happens when it runs?",
        [["يطبع 1 ثم يتوقف عند الخطأ", "It prints 1 then stops at the error"], ["لا يطبع شيئًا ويظهر SyntaxError", "It prints nothing and shows a SyntaxError"], ["يطبع 1 و 3 ويتجاوز السطر الخاطئ", "It prints 1 and 3 and skips the bad line"], ["يطبع 1 و 2 و 3", "It prints 1, 2 and 3"]], 1,
        "المحلل يفحص الملف كله قبل التنفيذ، والقوس المفقود خطأ صياغة، فيُرفض الملف ولا يُنفَّذ حتى السطر الأول.", "The parser checks the whole file before execution, and the missing parenthesis is a syntax error, so the file is rejected and not even the first line runs."),
      Q("ما الذي يُطبع؟ <code>console.log(&quot;a&quot;); undefinedFn(); console.log(&quot;b&quot;);</code>", "What is printed? <code>console.log(&quot;a&quot;); undefinedFn(); console.log(&quot;b&quot;);</code>",
        [["<code>a</code> ثم ReferenceError", "<code>a</code> then a ReferenceError"], ["<code>a</code> ثم <code>b</code>", "<code>a</code> then <code>b</code>"], ["لا شيء مع SyntaxError", "Nothing, with a SyntaxError"], ["<code>b</code> فقط", "<code>b</code> only"]], 0,
        "الصياغة سليمة فيمر المحلل، فيُنفَّذ السطر الأول ويطبع a. ثم استدعاء دالة غير معرّفة يرمي ReferenceError فيتوقف البرنامج قبل b.", "The syntax is valid so the parser accepts it, the first line runs and prints a. Then calling an undefined function throws a ReferenceError and the program stops before b."),
    ],
  },

  "prg-03": {
    deep: [
      T("التفكير الحاسوبي على مثال: أكبر رقم في قائمة", "Computational thinking on an example: the largest number in a list",
        P("لنطبّق الأركان الأربعة. <strong>التجزئة</strong>: المشكلة تتكون من قراءة عنصر، ومقارنته، وتذكّر الأفضل حتى الآن. <strong>التعرف على النمط</strong>: نفس المقارنة تتكرر لكل عنصر. <strong>التجريد</strong>: لا يهم هل الأرقام درجات أو أسعار. <strong>الخوارزمية</strong>: خطوات ثابتة تعمل على أي قائمة. تشبيه: كمن يبحث عن أطول طالب في الصف، يتذكر أطول واحد رآه ويقارنه بالتالي.", "Let us apply the four pillars. <strong>Decomposition</strong>: the problem is read an item, compare it, remember the best so far. <strong>Pattern recognition</strong>: the same comparison repeats for every item. <strong>Abstraction</strong>: it does not matter whether the numbers are grades or prices. <strong>Algorithm</strong>: fixed steps that work on any list. Analogy: like finding the tallest student in a class, you remember the tallest seen so far and compare it with the next one."),
        K(`function largest(list) {
  let best = list[0];          // start from a real element
  for (let i = 1; i < list.length; i++) {
    if (list[i] > best) best = list[i];
  }
  return best;
}
console.log(largest([3, 9, 4])); // 9`),
        UL(["البداية: <code>best = 3</code>", "Start: <code>best = 3</code>"], ["<code>i = 1</code>: القيمة 9 أكبر من 3 فيصبح <code>best = 9</code>", "<code>i = 1</code>: 9 is greater than 3 so <code>best = 9</code>"], ["<code>i = 2</code>: القيمة 4 ليست أكبر من 9 فيبقى <code>best = 9</code>", "<code>i = 2</code>: 4 is not greater than 9 so <code>best = 9</code> stays"]),
        P("خطأ شائع: كتابة <code>let best = 0</code>. هذا يعطي نتيجة خاطئة إذا كانت كل الأرقام سالبة، لأن 0 ليس عنصرًا في القائمة. اختبر دائمًا الحالات الحدية: قائمة بعنصر واحد، وأرقام سالبة، وأرقام متساوية.", "A common bug: writing <code>let best = 0</code>. That gives a wrong result when all numbers are negative, because 0 is not an element of the list. Always test edge cases: a one-item list, negative numbers, equal numbers.")),
    ],
    interview: [
      I("junior", "ما هي التجزئة (Decomposition) ولماذا هي مهمة؟", "What is decomposition and why does it matter?", "هي تقسيم مشكلة كبيرة إلى مشكلات صغيرة يسهل حل كل منها واختبارها منفصلة. مثلًا بناء متجر يُقسَّم إلى عرض المنتجات والسلة والدفع. هذا يقلل التعقيد ويسمح بتوزيع العمل.", "It is splitting a big problem into small ones that are each easy to solve and test separately. For example, building a shop splits into showing products, the cart and payment. This reduces complexity and lets work be shared."),
      I("junior", "أعطِ مثالًا على التجريد في الحياة اليومية.", "Give a daily-life example of abstraction.", "خريطة المترو تعرض المحطات والخطوط فقط وتخفي المسافات الحقيقية والشوارع. نحتفظ بما يفيد في القرار ونخفي التفاصيل غير اللازمة. في البرمجة الدالة تخفي تفاصيل تنفيذها خلف اسم واضح.", "A metro map shows only stations and lines and hides real distances and streets. We keep what helps the decision and hide unneeded details. In programming a function hides its implementation behind a clear name."),
      I("mid", "كيف تختبر خوارزمية قبل كتابة الكود؟", "How do you test an algorithm before writing code?", "أنفّذها يدويًا على أمثلة صغيرة مع جدول تتبّع، وأختار حالات حدية مثل القائمة الفارغة أو العنصر الوحيد أو القيم المتساوية أو السالبة. إذا فشلت على الورق فلن تنجح في الكود.", "I run it by hand on small examples with a trace table and choose edge cases such as an empty list, a single item, equal values or negatives. If it fails on paper it will not succeed in code."),
      I("senior", "متى يصبح التجريد ضارًا؟", "When does abstraction become harmful?", "عندما يُبنى قبل فهم المشكلة فيتكلف تعقيدًا لا حاجة له، أو عندما يخفي تفاصيل تؤثر على الأداء أو الصحة فيصعب تنقيح الأخطاء. القاعدة العملية أن تنتظر تكرار النمط مرتين أو ثلاثًا قبل تعميمه.", "When it is built before the problem is understood, adding needless complexity, or when it hides details that affect performance or correctness and makes debugging hard. A practical rule is to wait until a pattern repeats two or three times before generalizing it."),
    ],
    refs: [
      wiki("Computational_thinking", "ويكيبيديا: التفكير الحاسوبي", "Wikipedia: Computational thinking"),
      wiki("Abstraction_(computer_science)", "ويكيبيديا: التجريد في علوم الحاسوب", "Wikipedia: Abstraction (computer science)"),
    ],
    quiz: [
      Q("الدالة <code>function f(l){ let best = 0; for (const x of l) if (x &gt; best) best = x; return best; }</code> تُستدعى بـ <code>f([-5, -2, -9])</code>. ماذا تُرجع وما السبب؟", "The function <code>function f(l){ let best = 0; for (const x of l) if (x &gt; best) best = x; return best; }</code> is called with <code>f([-5, -2, -9])</code>. What does it return and why?",
        [["<code>-2</code> لأنه الأكبر", "<code>-2</code> because it is the largest"], ["<code>0</code> لأن البداية ليست عنصرًا من القائمة", "<code>0</code> because the start value is not an element of the list"], ["<code>undefined</code>", "<code>undefined</code>"], ["خطأ وقت تشغيل", "A runtime error"]], 1,
        "لا يوجد عنصر أكبر من 0 فلا يتغير <code>best</code> أبدًا. الحل: البدء بـ <code>l[0]</code>.", "No element is greater than 0, so <code>best</code> never changes. Fix: start from <code>l[0]</code>."),
      Q("ما قيمة <code>c</code> بعد تنفيذ: <code>let c = 0; for (const x of [2, 3, 4, 6]) { if (x % 2 === 0) c++; }</code>", "What is the value of <code>c</code> after: <code>let c = 0; for (const x of [2, 3, 4, 6]) { if (x % 2 === 0) c++; }</code>",
        [["2", "2"], ["4", "4"], ["3", "3"], ["15", "15"]], 2,
        "الأعداد الزوجية هي 2 و4 و6، فيزداد العداد ثلاث مرات.", "The even numbers are 2, 4 and 6, so the counter increases three times."),
    ],
  },

  "prg-04": {
    deep: [
      T("خصائص الخوارزمية الجيدة وعدّ الخطوات", "Properties of a good algorithm and counting steps",
        P("الخوارزمية الصحيحة لها مدخلات ومخرجات، وكل خطوة فيها <strong>محددة بلا غموض</strong>، وهي <strong>تنتهي</strong> بعد عدد محدود من الخطوات. وصفة الطبخ تقترب من ذلك لكن عبارة مثل «أضف ملحًا بحسب الذوق» غير محددة، والحاسوب لا يقبلها.", "A correct algorithm has inputs and outputs, every step is <strong>precisely defined</strong>, and it <strong>terminates</strong> after a finite number of steps. A cooking recipe comes close, but a phrase like add salt to taste is not precise, and a computer cannot accept it."),
        P("لنقارن طريقتين للبحث عن رقم. <strong>البحث الخطي</strong> يفحص كل عنصر بالترتيب. <strong>البحث الثنائي</strong> يعمل على قائمة مرتبة فقط: يفتح عند المنتصف ويرمي نصف القائمة في كل خطوة، تشبيه: البحث عن كلمة في قاموس بفتحه من المنتصف.", "Compare two ways to find a number. <strong>Linear search</strong> checks each item in order. <strong>Binary search</strong> works only on a sorted list: it looks at the middle and discards half of the list at each step, like finding a word in a dictionary by opening it in the middle."),
        K(`function linearSearch(list, target) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === target) return i;
  }
  return -1; // not found
}
// Sorted list, target 7: [1,3,5,7,9,11]
// low=0 high=5 mid=2 -> 5 < 7  -> low=3
// low=3 high=5 mid=4 -> 9 > 7  -> high=3
// low=3 high=3 mid=3 -> 7 found`),
        P("مع قائمة من مليون عنصر يحتاج الخطي حتى مليون مقارنة، والثنائي نحو 20 فقط (لأن 2 مرفوعة للقوة 20 تقارب مليونًا). هذا ما يعنيه أن الخوارزمية أسرع: لا سرعة الجهاز بل عدد الخطوات مع كبر المدخلات.", "With a million items, linear needs up to a million comparisons while binary needs about 20 (since 2 to the power 20 is roughly a million). That is what a faster algorithm means: not the speed of the machine but how the number of steps grows with the input.")),
    ],
    interview: [
      I("junior", "ما الفرق بين الخوارزمية والبرنامج؟", "What is the difference between an algorithm and a program?", "الخوارزمية فكرة الحل كخطوات مستقلة عن أي لغة، أما البرنامج فهو تنفيذ واحد أو أكثر من الخوارزميات بلغة معينة مع التعامل مع الإدخال والإخراج والأخطاء.", "An algorithm is the idea of the solution as steps independent of any language, while a program is an implementation of one or more algorithms in a specific language, including input, output and error handling."),
      I("junior", "ما هي الشفرة الزائفة (pseudocode) ولماذا تُستخدم؟", "What is pseudocode and why is it used?", "هي وصف للخوارزمية بعبارات شبه برمجية دون قواعد لغة محددة، مثل <code>for each item in list</code>. تساعد على التركيز على المنطق ومشاركته مع من لا يعرف اللغة قبل كتابة الكود.", "It is a description of an algorithm in code-like phrases without the rules of a specific language, such as <code>for each item in list</code>. It helps focus on the logic and share it with people who do not know the language before writing code."),
      I("mid", "لماذا يتطلب البحث الثنائي قائمة مرتبة؟", "Why does binary search require a sorted list?", "لأنه يقرر أي نصف يرميه بمقارنة العنصر الأوسط بالهدف، وهذا القرار صحيح فقط إذا كانت القيم مرتبة. في قائمة غير مرتبة قد يوجد الهدف في النصف الذي تم تجاهله.", "Because it decides which half to discard by comparing the middle item with the target, and that decision is only valid if values are sorted. In an unsorted list the target may be in the discarded half."),
      I("senior", "ماذا يعني تعقيد O(n) و O(log n) بكلمات بسيطة؟", "What do O(n) and O(log n) mean in simple words?", "رمز O يصف كيف ينمو عدد الخطوات مع حجم المدخلات n بصرف النظر عن الثوابت. O(n) ينمو بنفس نسبة الحجم، فمضاعفة القائمة تضاعف العمل. O(log n) ينمو ببطء شديد، فمضاعفة القائمة تضيف خطوة واحدة فقط.", "The O notation describes how the number of steps grows with input size n, ignoring constants. O(n) grows in proportion to size, so doubling the list doubles the work. O(log n) grows very slowly, so doubling the list adds only one step."),
    ],
    refs: [
      wiki("Algorithm", "ويكيبيديا: الخوارزمية", "Wikipedia: Algorithm"),
      wiki("Binary_search_algorithm", "ويكيبيديا: خوارزمية البحث الثنائي", "Wikipedia: Binary search algorithm"),
    ],
    quiz: [
      Q("قائمة مرتبة من 1000 عنصر. ما أقصى عدد تقريبي من المقارنات يحتاجه البحث الثنائي؟", "A sorted list has 1000 items. About how many comparisons does binary search need at most?",
        [["500", "500"], ["10", "10"], ["100", "100"], ["1000", "1000"]], 1,
        "كل خطوة تنصّف القائمة: 1000 ثم 500 ثم 250 وهكذا حتى 1 بعد نحو 10 خطوات لأن 2 مرفوعة للقوة 10 تساوي 1024.", "Each step halves the list: 1000, 500, 250 and so on down to 1 after about 10 steps because 2 to the power 10 is 1024."),
      Q("ما ناتج <code>f(472)</code>؟ <code>function f(n){ let s = 0; while (n &gt; 0) { s += n % 10; n = Math.floor(n / 10); } return s; }</code>", "What does <code>f(472)</code> return? <code>function f(n){ let s = 0; while (n &gt; 0) { s += n % 10; n = Math.floor(n / 10); } return s; }</code>",
        [["472", "472"], ["13", "13"], ["9", "9"], ["247", "247"]], 1,
        "الدورة 1: 472%10=2 فتصبح s=2 وn=47. الدورة 2: 7 فتصبح s=9 وn=4. الدورة 3: 4 فتصبح s=13 وn=0. إذن مجموع الأرقام 13.", "Round 1: 472%10=2 so s=2 and n=47. Round 2: 7 so s=9 and n=4. Round 3: 4 so s=13 and n=0. So the digit sum is 13."),
    ],
  },

  "prg-05": {
    deep: [
      T("مستويات اللغات وكيف تختار", "Language levels and how to choose",
        P("اللغات تتدرج من <strong>منخفضة المستوى</strong> (قريبة من عتاد الجهاز مثل لغة التجميع وC، سريعة لكن تفاصيلها كثيرة) إلى <strong>عالية المستوى</strong> (قريبة من تفكير الإنسان مثل Python وJavaScript، أسهل لكنها تضيف طبقات بينك وبين الجهاز). تشبيه: قيادة سيارة يدوية مقابل أوتوماتيكية.", "Languages range from <strong>low-level</strong> (close to the hardware like assembly and C, fast but with many details) to <strong>high-level</strong> (close to human thinking like Python and JavaScript, easier but with layers between you and the machine). Analogy: a manual car versus an automatic one."),
        P("وتختلف أيضًا في <strong>نظام الأنواع</strong>: في اللغات الديناميكية (JavaScript وPython) يُعرف نوع القيمة أثناء التشغيل، وفي الساكنة (Java وC) يُفحص النوع قبل التشغيل. كل منهما يغيّر نوع الأخطاء التي تلتقطها مبكرًا. وهذه المهمة نفسها بلغتين:", "They also differ in <strong>type system</strong>: in dynamic languages (JavaScript, Python) a value's type is known at run time, while in static ones (Java, C) types are checked before running. Each changes which errors you catch early. The same task in two languages:"),
        K(`// JavaScript
const names = ["Sara", "Omar"];
for (const n of names) console.log("Hello " + n);

# Python
names = ["Sara", "Omar"]
for n in names:
    print("Hello " + n)`),
        P("المفاهيم (متغير، شرط، حلقة، دالة) واحدة في كل اللغات، وما يتغير هو الصياغة. لذلك تعلّم لغة أولى جيدًا يجعل الثانية أسرع بكثير.", "The concepts (variable, condition, loop, function) are the same in every language; only the syntax changes. That is why learning a first language well makes the second much faster.")),
    ],
    interview: [
      I("junior", "لماذا توجد لغات برمجة كثيرة؟", "Why are there so many programming languages?", "لأن كل لغة صُممت لحل مشكلات معينة بأولويات مختلفة: السرعة، أو سهولة التعلم، أو الأمان، أو بيئة التشغيل. لا توجد لغة أفضل في كل شيء، والاختيار يعتمد على المشروع والفريق.", "Because each language was designed for certain problems with different priorities: speed, ease of learning, safety or runtime environment. No language is best at everything; the choice depends on the project and the team."),
      I("junior", "ما الفرق بين لغة عالية المستوى ومنخفضة المستوى؟", "What is the difference between a high-level and a low-level language?", "المنخفضة قريبة من تعليمات المعالج وتعطي تحكمًا أكبر بالذاكرة وسرعة، لكنها أصعب. العالية تخفي تفاصيل الجهاز وتدير الذاكرة تلقائيًا فتسهّل الكتابة على حساب بعض التحكم.", "Low-level languages are close to processor instructions and give more control over memory and speed, but are harder. High-level ones hide machine details and manage memory automatically, making writing easier at the cost of some control."),
      I("mid", "ما الفرق بين الكتابة الساكنة والديناميكية؟", "What is the difference between static and dynamic typing?", "في الساكنة تُحدَّد الأنواع وتُفحص قبل التشغيل فتُلتقط أخطاء كثيرة مبكرًا. في الديناميكية تُربط الأنواع بالقيم أثناء التشغيل فتكون الكتابة أسرع لكن أخطاء النوع تظهر عند تنفيذ السطر. TypeScript تضيف فحصًا ساكنًا فوق JavaScript.", "In static typing, types are declared and checked before running, catching many errors early. In dynamic typing, types are attached to values at run time, which is faster to write but type errors show up when the line executes. TypeScript adds static checking on top of JavaScript."),
      I("senior", "كيف تختار لغة لمشروع جديد؟", "How do you choose a language for a new project?", "أنظر إلى بيئة التشغيل (المتصفح لا ينفّذ أصلًا إلا JavaScript وWebAssembly)، ومكتبات المجال، وخبرة الفريق، ومتطلبات الأداء، وسهولة التوظيف والصيانة. القرار هندسي بالموازنة وليس بالموضة.", "I look at the runtime environment (browsers natively run only JavaScript and WebAssembly), domain libraries, team experience, performance needs, and ease of hiring and maintenance. It is an engineering trade-off, not fashion."),
    ],
    refs: [
      wiki("Programming_language", "ويكيبيديا: لغة البرمجة", "Wikipedia: Programming language"),
      wiki("Type_system", "ويكيبيديا: نظام الأنواع", "Wikipedia: Type system"),
    ],
    quiz: [
      Q("ما الذي يطبعه هذا الكود في JavaScript؟ <code>console.log(&quot;5&quot; + 3, &quot;5&quot; - 3);</code>", "What does this print in JavaScript? <code>console.log(&quot;5&quot; + 3, &quot;5&quot; - 3);</code>",
        [["<code>8 2</code>", "<code>8 2</code>"], ["<code>53 2</code>", "<code>53 2</code>"], ["<code>53 53</code>", "<code>53 53</code>"], ["<code>8 NaN</code>", "<code>8 NaN</code>"]], 1,
        "العامل + مع نص يدمج النصوص فيعطي النص 53، أما - فيحوّل النص إلى رقم فيعطي 2. هذا مثال على الكتابة الديناميكية الضعيفة.", "The + operator with a string concatenates, giving the string 53, while - converts the string to a number giving 2. This is an example of dynamic, loose typing."),
      Q("فريقك يريد أن تعمل ميزة تفاعلية مباشرة داخل المتصفح دون إضافات. أي عبارة صحيحة؟", "Your team wants an interactive feature to run directly in the browser without plugins. Which statement is correct?",
        [["كل اللغات عالية المستوى تعمل أصلًا في المتصفح", "Every high-level language runs natively in the browser"], ["JavaScript هي اللغة التي ينفذها المتصفح أصلًا (إضافةً إلى WebAssembly)", "JavaScript is the language browsers execute natively (besides WebAssembly)"], ["لا يمكن تنفيذ تفاعل في المتصفح بدون C", "Interactivity in a browser is impossible without C"], ["Python هي لغة المتصفح الرسمية", "Python is the browser's official language"]], 1,
        "المتصفحات تضم محرك JavaScript، أما اللغات الأخرى فتحتاج ترجمة إلى JavaScript أو WebAssembly أو تعمل على الخادم.", "Browsers include a JavaScript engine; other languages need compiling to JavaScript or WebAssembly, or run on the server."),
    ],
  },
};
