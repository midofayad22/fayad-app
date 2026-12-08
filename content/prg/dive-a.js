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

  "prg-06": {
    deep: [
      T("كيف يقرأ الحاسوب سطرًا واحدًا: الرموز والصياغة", "How the computer reads one line: tokens and syntax",
        P("الحاسوب لا يقرأ الجملة كما نقرؤها نحن. أولًا يقطّع النص إلى قطع صغيرة تسمى <strong>رموز (tokens)</strong>، ثم يتأكد أن ترتيب الرموز يطابق قواعد اللغة. الصياغة (syntax) هي هذه القواعد: مثل قواعد الإملاء، حرف واحد خاطئ قد يجعل الجملة بلا معنى للآلة. تخيّل موظف استقبال حرفيًا يرفض أي استمارة فيها خانة ناقصة مهما كان المقصود واضحًا.", "The computer does not read a sentence the way we do. First it cuts the text into small pieces called <strong>tokens</strong>, then it checks that the order of tokens matches the language rules. Syntax is those rules: like spelling rules, one wrong character can make the sentence meaningless to the machine. Picture a literal receptionist who rejects any form with a missing box, however obvious the intent."),
        P("خذ السطر التالي وانظر كيف يُقطَّع:", "Take the following line and see how it is cut up:"),
        K(`let age = 25;
// tokens: let | age | = | 25 | ;`),
        UL(["<code>let</code> كلمة محجوزة تعني: أنشئ متغيرًا", "<code>let</code> is a keyword meaning: create a variable"], ["<code>age</code> اسم اخترناه نحن", "<code>age</code> is a name we chose"], ["<code>=</code> يعني: ضع القيمة التي على اليمين داخل الاسم", "<code>=</code> means: put the value on the right into the name"], ["<code>25</code> قيمة رقمية، و<code>;</code> تنهي العبارة", "<code>25</code> is a number value and <code>;</code> ends the statement"]),
        P("أخطاء الصياغة الشائعة عند المبتدئين، وكلها يكتشفها المحلل قبل تنفيذ أي سطر:", "Common syntax mistakes among beginners, all caught by the parser before any line runs:"),
        K(`console.log("Hello);     // string never closed
if (x > 1 {               // missing )
Console.log("A");         // ReferenceError: JavaScript is case-sensitive
function f() {            // missing closing }`),
        P("فخ لطيف: السطر الجديد قد يكون له معنى. إذا كتبت <code>return</code> ثم نزلت سطرًا، يضيف JavaScript فاصلة منقوطة تلقائيًا بعد <code>return</code> فتعود الدالة بـ <code>undefined</code>:", "A sneaky trap: a new line can carry meaning. If you write <code>return</code> and then break the line, JavaScript inserts a semicolon automatically after <code>return</code>, so the function returns <code>undefined</code>:"),
        K(`function getFive() {
  return
    5;
}
console.log(getFive()); // undefined, not 5`)),
    ],
    interview: [
      I("junior", "ما الفرق بين الصياغة (syntax) والمعنى (semantics)؟", "What is the difference between syntax and semantics?", "الصياغة هي شكل الكود الصحيح حسب قواعد اللغة، والمعنى هو ما يفعله الكود فعلًا. يمكن أن يكون الكود سليم الصياغة لكنه يعطي نتيجة خاطئة، مثل جمع بدل الطرح، وهذا خطأ منطقي لا يلتقطه المحلل.", "Syntax is the correct shape of code according to the language rules, while semantics is what the code actually does. Code can be syntactically valid yet produce a wrong result, such as adding instead of subtracting; that is a logic bug the parser cannot catch."),
      I("junior", "هل JavaScript حساسة لحالة الأحرف؟", "Is JavaScript case-sensitive?", "نعم. <code>name</code> و<code>Name</code> متغيران مختلفان، و<code>console.log</code> تعمل أما <code>Console.log</code> فتسبب ReferenceError. أغلب أخطاء المبتدئين الصغيرة تأتي من اختلاف حرف كبير أو صغير.", "Yes. <code>name</code> and <code>Name</code> are different variables, and <code>console.log</code> works while <code>Console.log</code> throws a ReferenceError. Many small beginner errors come from a capital or lowercase letter mismatch."),
      I("mid", "هل الفاصلة المنقوطة إلزامية في JavaScript؟", "Are semicolons mandatory in JavaScript?", "ليست إلزامية لأن الإدراج التلقائي للفاصلة (ASI) يضيفها في أغلب الحالات، لكن ASI له حالات غريبة مثل <code>return</code> متبوعة بسطر جديد. لذلك تلتزم الفرق بأسلوب واحد ثابت وبأداة تنسيق مثل Prettier.", "They are not mandatory because automatic semicolon insertion (ASI) adds them in most cases, but ASI has odd cases such as <code>return</code> followed by a new line. That is why teams settle on one consistent style plus a formatter like Prettier."),
      I("senior", "كيف تقرأ رسالة SyntaxError لتجد الخطأ الحقيقي؟", "How do you read a SyntaxError message to find the real mistake?", "المحلل يبلغ عن المكان الذي تعطّل عنده وليس بالضرورة مكان الخطأ الحقيقي. قوس مفتوح ناقص قد يظهر الخطأ بعده بعدة أسطر. أبدأ من الموقع المذكور وأرجع للخلف بحثًا عن قوس أو علامة اقتباس غير مغلقة، وأستفيد من تلوين المحرر وتنسيقه التلقائي لكشف عدم التوازن.", "The parser reports where it got stuck, not necessarily where the real mistake is. A missing opening or closing bracket may surface several lines later. I start at the reported location and look backward for an unclosed bracket or quote, using editor highlighting and auto-formatting to reveal the imbalance."),
    ],
    refs: [
      mdn("Web/JavaScript/Reference/Lexical_grammar", "MDN: القواعد اللفظية (Lexical grammar)", "MDN: Lexical grammar"),
      jsi("structure", "javascript.info: بنية الكود", "javascript.info: Code structure"),
    ],
    quiz: [
      Q("ما ناتج هذا الكود؟ <code>function f() { return\n 5; } console.log(f());</code> (علامة <code>\n</code> تعني سطرًا جديدًا)", "What does this code print? <code>function f() { return\n 5; } console.log(f());</code> (<code>\n</code> means a new line)",
        [["<code>5</code>", "<code>5</code>"], ["<code>undefined</code>", "<code>undefined</code>"], ["<code>SyntaxError</code>", "<code>SyntaxError</code>"], ["<code>null</code>", "<code>null</code>"]], 1,
        "الإدراج التلقائي للفاصلة المنقوطة يحوّل <code>return</code> إلى <code>return;</code> فتنتهي الدالة قبل الوصول إلى 5، والسطر 5 يصبح كودًا ميتًا غير منفّذ.", "Automatic semicolon insertion turns <code>return</code> into <code>return;</code>, so the function ends before reaching 5, and the 5 becomes unreachable dead code."),
      Q("ماذا يحدث؟ <code>let userName = 'Ali'; console.log(username);</code>", "What happens? <code>let userName = 'Ali'; console.log(username);</code>",
        [["يطبع <code>Ali</code>", "It prints <code>Ali</code>"], ["يطبع <code>undefined</code>", "It prints <code>undefined</code>"], ["<code>ReferenceError</code> لأن <code>username</code> غير معرّف", "<code>ReferenceError</code> because <code>username</code> is not defined"], ["<code>SyntaxError</code> قبل تشغيل أي سطر", "<code>SyntaxError</code> before any line runs"]], 2,
        "الكود سليم الصياغة فيعمل، لكن الاسم <code>username</code> بحرف n صغير يختلف عن <code>userName</code>، فيبحث المحرك عنه ولا يجده أثناء التشغيل.", "The code is syntactically valid so it runs, but <code>username</code> with a small n differs from <code>userName</code>, so the engine looks it up at runtime and cannot find it."),
    ],
  },

  "prg-07": {
    deep: [
      T("المتغير صندوق بعنوان: ماذا يحدث في الذاكرة", "A variable is a labeled box: what happens in memory",
        P("الذاكرة مثل خزانة فيها آلاف الأدراج المرقمة. عندما تكتب <code>let score = 10;</code> يحجز المحرك دُرجًا، ويضع فيه القيمة 10، ويربط الاسم <code>score</code> بهذا الدرج. الاسم مجرد ملصق: عندما تكتب <code>score = 12</code> فإنك تغيّر محتوى الدرج، لا الملصق. أما <code>const</code> فتقفل الربط بين الملصق والدرج: لا يمكن توجيهه لدرج آخر.", "Memory is like a cabinet with thousands of numbered drawers. When you write <code>let score = 10;</code> the engine reserves a drawer, puts 10 inside and attaches the name <code>score</code> to it. The name is just a label: writing <code>score = 12</code> changes the drawer's content, not the label. <code>const</code> locks the link between label and drawer: it cannot be pointed at another drawer."),
        P("تتبّع هذا البرنامج. لاحظ أن <code>b = a</code> ينسخ القيمة الحالية فقط:", "Trace this program. Notice that <code>b = a</code> copies only the current value:"),
        K(`let a = 5;
let b = a;   // b gets a copy of 5
a = 9;
console.log(a, b); // 9 5`),
        UL(["السطر 1: <code>a = 5</code>", "Line 1: <code>a = 5</code>"], ["السطر 2: <code>a = 5</code> و<code>b = 5</code>", "Line 2: <code>a = 5</code> and <code>b = 5</code>"], ["السطر 3: <code>a = 9</code> و<code>b = 5</code> لم تتغير", "Line 3: <code>a = 9</code> and <code>b = 5</code> unchanged"]),
        P("أخطاء شائعة: استخدام متغير قبل تعريفه (يعطي ReferenceError لأنه في \"المنطقة الميتة\" TDZ)، وإعادة تعيين <code>const</code> (TypeError)، وفهم خاطئ بأن <code>const</code> تجمّد المحتوى. فعلًا يمكنك تعديل داخل مصفوفة معرّفة بـ <code>const</code> لأن الربط ثابت لا المحتوى:", "Common bugs: using a variable before declaring it (a ReferenceError because it sits in the \"temporal dead zone\", TDZ), reassigning a <code>const</code> (TypeError), and wrongly believing <code>const</code> freezes contents. You can change the inside of a <code>const</code> array because the binding is fixed, not the content:"),
        K(`const list = [1, 2];
list.push(3);        // allowed
console.log(list);   // [1, 2, 3]
list = [9];          // TypeError: Assignment to constant variable`),
        P("قاعدة عملية: ابدأ بـ <code>const</code> دائمًا، وغيّرها إلى <code>let</code> فقط إذا احتجت لإعادة التعيين، وتجنّب <code>var</code> القديمة.", "Practical rule: always start with <code>const</code>, switch to <code>let</code> only when you need reassignment, and avoid the old <code>var</code>.")),
    ],
    interview: [
      I("junior", "ما الفرق بين <code>let</code> و<code>const</code>؟", "What is the difference between <code>let</code> and <code>const</code>?", "كلاهما محدود بالكتلة. <code>let</code> يسمح بإعادة تعيين القيمة لاحقًا، أما <code>const</code> فلا يسمح بإعادة تعيين الربط ويجب أن يُعطى قيمة عند التعريف. الأفضل استخدام <code>const</code> افتراضيًا لأنه يجعل الكود أسهل في التوقع.", "Both are block-scoped. <code>let</code> allows reassigning the value later, while <code>const</code> forbids reassigning the binding and must be given a value at declaration. Using <code>const</code> by default is better because it makes code easier to predict."),
      I("junior", "هل <code>const</code> تجعل القيمة غير قابلة للتغيير؟", "Does <code>const</code> make the value immutable?", "لا. تمنع <code>const</code> إعادة ربط الاسم فقط. إذا كانت القيمة كائنًا أو مصفوفة يمكن تعديل محتواها. لتجميد الكائن فعلًا نستخدم <code>Object.freeze</code> وهو تجميد سطحي.", "No. <code>const</code> only prevents rebinding the name. If the value is an object or array its contents can be modified. To really freeze an object use <code>Object.freeze</code>, which is shallow."),
      I("mid", "ما هي المنطقة الميتة الزمنية (TDZ)؟", "What is the temporal dead zone (TDZ)?", "هي الفترة من بداية الكتلة حتى سطر التصريح بمتغير <code>let</code> أو <code>const</code>. المتغير موجود لكنه غير مهيأ، وأي قراءة له تعطي ReferenceError. هذا أفضل من <code>var</code> التي تعطي <code>undefined</code> بصمت وتخفي الأخطاء.", "It is the period from the start of the block until the line that declares a <code>let</code> or <code>const</code> variable. The variable exists but is uninitialized, and reading it throws a ReferenceError. That beats <code>var</code>, which silently gives <code>undefined</code> and hides bugs."),
      I("senior", "لماذا يفضّل كثيرون تجنب <code>var</code>؟", "Why do many developers avoid <code>var</code>?", "لأن <code>var</code> محدودة بالدالة لا بالكتلة، وترفع تصريحها إلى أعلى الدالة بقيمة <code>undefined</code>، وتسمح بإعادة التصريح، وفي الحلقات تشترك كل الدورات في متغير واحد مما يسبب أخطاء الإغلاق (closures). <code>let</code> و<code>const</code> يعالجان كل ذلك.", "Because <code>var</code> is function-scoped rather than block-scoped, hoists its declaration to the top of the function as <code>undefined</code>, allows redeclaration, and in loops all iterations share one variable, causing closure bugs. <code>let</code> and <code>const</code> fix all of that."),
    ],
    refs: [
      mdn("Web/JavaScript/Reference/Statements/let", "MDN: عبارة let", "MDN: the let statement"),
      mdn("Web/JavaScript/Reference/Statements/const", "MDN: عبارة const", "MDN: the const statement"),
      jsi("variables", "javascript.info: المتغيرات", "javascript.info: Variables"),
    ],
    quiz: [
      Q("ما ناتج هذا الكود؟ <code>const a = [1]; a.push(2); console.log(a.length);</code>", "What does this code print? <code>const a = [1]; a.push(2); console.log(a.length);</code>",
        [["<code>1</code>", "<code>1</code>"], ["<code>2</code>", "<code>2</code>"], ["<code>TypeError</code>", "<code>TypeError</code>"], ["<code>undefined</code>", "<code>undefined</code>"]], 1,
        "<code>const</code> تثبّت الربط بين الاسم والمصفوفة، لكن <code>push</code> يعدّل محتوى المصفوفة نفسها، فيصبح طولها 2 دون أي خطأ.", "<code>const</code> fixes the binding between the name and the array, but <code>push</code> modifies the array's content itself, so its length becomes 2 with no error."),
      Q("ماذا يحدث؟ <code>console.log(v); let v = 3;</code>", "What happens? <code>console.log(v); let v = 3;</code>",
        [["يطبع <code>undefined</code>", "It prints <code>undefined</code>"], ["يطبع <code>3</code>", "It prints <code>3</code>"], ["يطبع <code>null</code>", "It prints <code>null</code>"], ["<code>ReferenceError</code> بسبب TDZ", "<code>ReferenceError</code> because of the TDZ"]], 3,
        "المتغير <code>v</code> موجود في الكتلة لكنه غير مهيأ حتى يصل التنفيذ لسطر <code>let</code>، فقراءته قبلها تعطي ReferenceError وليس <code>undefined</code>.", "<code>v</code> exists in the block but is uninitialized until execution reaches the <code>let</code> line, so reading it earlier throws a ReferenceError rather than giving <code>undefined</code>."),
    ],
  },

  "prg-08": {
    deep: [
      T("لماذا للقيم أنواع: كيف يتصرف الحاسوب مع كل نوع", "Why values have types: how the computer treats each kind",
        P("في الذاكرة كل شيء أصفار وواحدات. النوع هو ما يخبر الحاسوب كيف يفسّر هذه البتات: كعدد أم كحروف أم كصح/خطأ. وهو أيضًا يحدد العمليات المسموحة: يمكنك ضرب الأعداد، لكن ضرب كلمتين لا معنى له. تشبيه: علبة فيها مادة، والملصق (النوع) يقول هل هي سكر أم ملح، وبدونه قد تُفسد الوصفة.", "In memory everything is zeros and ones. The type tells the computer how to interpret those bits: as a number, as characters or as true/false. It also decides which operations are allowed: you can multiply numbers, but multiplying two words makes no sense. Analogy: a jar with a substance and a label (the type) saying whether it is sugar or salt; without it you may spoil the recipe."),
        P("JavaScript لغة <strong>ديناميكية الأنواع</strong>: النوع يتبع القيمة لا المتغير، وأحيانًا تحوّل اللغة الأنواع تلقائيًا (coercion) وهذا مصدر مفاجآت. لنتتبع:", "JavaScript is <strong>dynamically typed</strong>: the type belongs to the value, not the variable, and sometimes the language converts types automatically (coercion), which is a source of surprises. Let us trace:"),
        K(`console.log(typeof 42);        // "number"
console.log(typeof "42");       // "string"
console.log("5" + 3);           // "53"  (+ with a string joins text)
console.log("5" - 3);           // 2     (- forces numbers)
console.log(typeof null);       // "object" (a historic quirk)
console.log(0.1 + 0.2);         // 0.30000000000000004`),
        UL(["<code>+</code> مع نص تعني الدمج، فالرقم 3 يتحول إلى نص", "<code>+</code> with a string means joining, so the number 3 becomes text"], ["<code>-</code> لا معنى لها للنص، فيتحول <code>\"5\"</code> إلى رقم", "<code>-</code> has no text meaning, so <code>\"5\"</code> becomes a number"], ["الأعداد تُخزَّن بصيغة ثنائية عائمة، لذلك <code>0.1 + 0.2</code> ليست 0.3 تمامًا", "Numbers are stored in binary floating point, so <code>0.1 + 0.2</code> is not exactly 0.3"]),
        P("نصيحة: قارن دائمًا بـ <code>===</code>، وحوّل الأنواع صراحةً بـ <code>Number()</code> و<code>String()</code>، وللمال استخدم الأعداد الصحيحة بوحدة أصغر مثل القروش.", "Tip: always compare with <code>===</code>, convert types explicitly with <code>Number()</code> and <code>String()</code>, and for money use integers in a smaller unit such as cents.")),
    ],
    interview: [
      I("junior", "ما أنواع البيانات الأولية في JavaScript؟", "What are the primitive data types in JavaScript?", "هي string وnumber وboolean وnull وundefined وbigint وsymbol. القيم الأولية غير قابلة للتعديل وتُقارن بالقيمة، بينما الكائنات والمصفوفات والدوال تُقارن بالمرجع.", "They are string, number, boolean, null, undefined, bigint and symbol. Primitive values are immutable and compared by value, whereas objects, arrays and functions are compared by reference."),
      I("junior", "ما الفرق بين <code>null</code> و<code>undefined</code>؟", "What is the difference between <code>null</code> and <code>undefined</code>?", "<code>undefined</code> تعني أن المتغير لم يُعطَ قيمة بعد أو أن الخاصية غير موجودة. <code>null</code> قيمة يضعها المبرمج عمدًا لتعني لا شيء. وتذكر أن <code>typeof null</code> يعطي <code>object</code> بسبب خطأ تاريخي في اللغة.", "<code>undefined</code> means a variable has not been given a value yet or a property is missing. <code>null</code> is a value the programmer deliberately sets to mean nothing. Also remember <code>typeof null</code> gives <code>object</code> because of a historic mistake in the language."),
      I("mid", "لماذا <code>0.1 + 0.2 !== 0.3</code>؟ وكيف تقارن الأعداد العشرية؟", "Why is <code>0.1 + 0.2 !== 0.3</code>, and how do you compare decimals?", "لأن الأعداد تُخزن بصيغة IEEE 754 الثنائية، والكسر 0.1 لا يُمثَّل بدقة بالنظام الثنائي كما لا يُمثَّل 1/3 بدقة بالنظام العشري. نقارن بفرق صغير <code>Math.abs(a - b) &lt; Number.EPSILON</code> أو نعمل بأعداد صحيحة.", "Because numbers are stored in binary IEEE 754 format, and the fraction 0.1 cannot be represented exactly in binary, just as 1/3 cannot in decimal. We compare using a small tolerance <code>Math.abs(a - b) &lt; Number.EPSILON</code> or work with integers."),
      I("senior", "ما هو التحويل الضمني للأنواع وما خطورته؟", "What is implicit type coercion and why is it risky?", "هو تحويل اللغة للقيم تلقائيًا أثناء العمليات، مثل <code>\"5\" * 2</code> التي تعطي 10 بينما <code>\"5\" + 2</code> تعطي <code>\"52\"</code>. الخطورة أن النتائج تعتمد على قواعد دقيقة يصعب تذكرها، لذلك نفضّل <code>===</code> والتحويل الصريح، ونستخدم TypeScript لكشف الأخطاء مبكرًا.", "It is the language converting values automatically during operations, for example <code>\"5\" * 2</code> gives 10 while <code>\"5\" + 2</code> gives <code>\"52\"</code>. The risk is that results depend on subtle rules that are hard to remember, so we prefer <code>===</code> and explicit conversion, and use TypeScript to catch errors early."),
    ],
    refs: [
      mdn("Web/JavaScript/Data_structures", "MDN: أنواع وبنى البيانات في JavaScript", "MDN: JavaScript data types and data structures"),
      jsi("types", "javascript.info: أنواع البيانات", "javascript.info: Data types"),
    ],
    quiz: [
      Q("ما ناتج هذا الكود؟ <code>console.log('5' + 3, '5' - 3);</code>", "What does this code print? <code>console.log('5' + 3, '5' - 3);</code>",
        [["<code>8 2</code>", "<code>8 2</code>"], ["<code>53 2</code>", "<code>53 2</code>"], ["<code>53 53</code>", "<code>53 53</code>"], ["<code>8 NaN</code>", "<code>8 NaN</code>"]], 1,
        "العامل <code>+</code> مع نص يدمج النصوص فيعطي <code>'53'</code>، أما <code>-</code> فتجبر الطرفين على أن يكونا أرقامًا فتعطي 2.", "The <code>+</code> operator with a string joins text and gives <code>'53'</code>, while <code>-</code> forces both sides to numbers and gives 2."),
      Q("ما ناتج هذا الكود؟ <code>console.log(0.1 + 0.2 === 0.3, typeof null);</code>", "What does this code print? <code>console.log(0.1 + 0.2 === 0.3, typeof null);</code>",
        [["<code>true null</code>", "<code>true null</code>"], ["<code>false null</code>", "<code>false null</code>"], ["<code>true object</code>", "<code>true object</code>"], ["<code>false object</code>", "<code>false object</code>"]], 3,
        "الجمع العشري الثنائي يعطي 0.30000000000000004 فالمقارنة خاطئة، و<code>typeof null</code> يعطي <code>'object'</code> بسبب خطأ تاريخي في اللغة.", "Binary floating-point addition gives 0.30000000000000004 so the comparison is false, and <code>typeof null</code> gives <code>'object'</code> because of a historic quirk of the language."),
    ],
  },
  "prg-09": {
    deep: [
      T("المعاملات خطوة بخطوة: الأولوية والتحويل", "Operators step by step: precedence and coercion",
        P("المعامل (operator) يأخذ قيمة أو أكثر ويُنتج قيمة جديدة، تمامًا مثل آلة حاسبة. مثلًا <code>5 + 3</code> تعطي 8. عندما تجتمع عدة معاملات في سطر واحد يحسبها المحرك حسب <strong>الأولوية</strong>: الضرب والقسمة قبل الجمع والطرح، والأقواس تتغلب على الكل. تتبّع هذا السطر:", "An operator takes one or more values and produces a new value, just like a calculator. For example <code>5 + 3</code> gives 8. When several operators share a line the engine evaluates them by <strong>precedence</strong>: multiplication and division before addition and subtraction, and parentheses beat everything. Trace this line:"),
        K(`let r = 2 + 3 * 4 - 6 / 2;
// step 1: 3 * 4 = 12
// step 2: 6 / 2 = 3
// step 3: 2 + 12 = 14
// step 4: 14 - 3 = 11
console.log(r); // 11`),
        P("المعامل <code>+</code> مع النصوص يدمج بدل أن يجمع، وباقي المعاملات الحسابية تحوّل النص إلى رقم. هذا مصدر أخطاء كثيرة للمبتدئين:", "The <code>+</code> operator joins when a string is involved instead of adding, while the other arithmetic operators convert strings to numbers. This is a classic beginner trap:"),
        K(`console.log("5" + 3);   // "53"  (string join)
console.log("5" - 3);   // 2     (string becomes number)
console.log(5 === "5"); // false (different types)
console.log(5 == "5");  // true  (loose, avoid it)
console.log(7 % 3);     // 1     (remainder)`),
        P("تشبيه: <code>===</code> مثل موظف أمن يفحص الاسم والصورة معًا، أما <code>==</code> فيكتفي بأن الاسم يشبه. استخدم <code>===</code> دائمًا. وتذكّر أن <code>%</code> يعطي الباقي وهو مفيد لمعرفة الزوجي (<code>n % 2 === 0</code>).", "Analogy: <code>===</code> is a security guard checking both name and photo, while <code>==</code> is satisfied if the name looks similar. Always use <code>===</code>. Remember <code>%</code> gives the remainder, handy for checking even numbers (<code>n % 2 === 0</code>).")),
      T("المعاملات المنطقية والدائرة القصيرة", "Logical operators and short-circuiting",
        P("<code>&amp;&amp;</code> و<code>||</code> لا يعيدان true/false دائمًا، بل يعيدان إحدى القيمتين نفسها، ويتوقفان مبكرًا عندما تُحسم النتيجة (الدائرة القصيرة). <code>||</code> يعيد أول قيمة صادقة، و<code>&amp;&amp;</code> يعيد أول قيمة كاذبة.", "<code>&amp;&amp;</code> and <code>||</code> do not always return true/false; they return one of the operand values themselves and stop early once the result is decided (short-circuiting). <code>||</code> returns the first truthy value and <code>&amp;&amp;</code> returns the first falsy one."),
        K(`let name = "";
let shown = name || "Guest";   // "" is falsy -> "Guest"
let count = 0;
let a = count || 10;           // 10  (0 is falsy: bug?)
let b = count ?? 10;           // 0   (?? only skips null/undefined)
let user = null;
console.log(user && user.name); // null, no crash`),
        P("خطأ شائع: استخدام <code>||</code> لإعطاء قيمة افتراضية فيضيع الصفر أو النص الفارغ. استخدم <code>??</code> عندما يكون 0 قيمة صحيحة. القيم الكاذبة هي: <code>false, 0, \"\", null, undefined, NaN</code> وما عداها صادق.", "Common bug: using <code>||</code> for a default and losing a legitimate 0 or empty string. Use <code>??</code> when 0 is a valid value. The falsy values are <code>false, 0, \"\", null, undefined, NaN</code>; everything else is truthy.")),
    ],
    interview: [
      I("junior", "ما الفرق بين <code>==</code> و<code>===</code>؟", "What is the difference between <code>==</code> and <code>===</code>?", "<code>===</code> يقارن القيمة والنوع معًا دون أي تحويل، فتكون <code>5 === \"5\"</code> خطأ. أما <code>==</code> فيحاول تحويل النوع أولًا بقواعد معقدة تعطي نتائج مفاجئة. القاعدة العملية هي استخدام <code>===</code> دائمًا تقريبًا.", "<code>===</code> compares value and type together with no conversion, so <code>5 === \"5\"</code> is false. <code>==</code> first tries to convert types using complicated rules that give surprising results. The practical rule is to use <code>===</code> almost always."),
      I("junior", "ماذا يعطي <code>\"5\" + 3</code> و<code>\"5\" - 3</code>؟", "What do <code>\"5\" + 3</code> and <code>\"5\" - 3</code> give?", "الأولى تعطي النص <code>\"53\"</code> لأن <code>+</code> يدمج النصوص إذا كان أحد الطرفين نصًا. الثانية تعطي الرقم 2 لأن <code>-</code> لا معنى له مع النصوص فيحوّل النص إلى رقم. لذلك نحوّل المدخلات بـ <code>Number()</code> صراحةً.", "The first gives the string <code>\"53\"</code> because <code>+</code> concatenates when either side is a string. The second gives the number 2 because <code>-</code> has no string meaning so it converts the string to a number. That is why we convert inputs explicitly with <code>Number()</code>."),
      I("mid", "ما الفرق بين <code>||</code> و<code>??</code>؟", "What is the difference between <code>||</code> and <code>??</code>?", "<code>||</code> يستبدل أي قيمة كاذبة (0 والنص الفارغ و false)، أما <code>??</code> فيستبدل <code>null</code> و<code>undefined</code> فقط. لذا في إعدادات مثل الكمية أو الحجم حيث الصفر صحيح نستخدم <code>??</code> حتى لا نفقد القيمة.", "<code>||</code> replaces any falsy value (0, empty string, false) while <code>??</code> replaces only <code>null</code> and <code>undefined</code>. So for settings such as quantity or volume, where zero is valid, we use <code>??</code> so the value is not lost."),
      I("senior", "ما هي الدائرة القصيرة ولماذا هي مهمة؟", "What is short-circuit evaluation and why does it matter?", "في <code>a && b</code> لا يُقيَّم <code>b</code> إذا كان <code>a</code> كاذبًا، وفي <code>a || b</code> لا يُقيَّم الطرف الثاني إذا كان <code>a</code> صادقًا. هذا يحمي من الأخطاء (مثل <code>user && user.name</code>) ويؤجل العمليات المكلفة، لكن الآثار الجانبية داخل الطرف الثاني قد لا تحدث وهذا يربك القارئ.", "In <code>a && b</code>, <code>b</code> is not evaluated when <code>a</code> is falsy, and in <code>a || b</code> it is skipped when <code>a</code> is truthy. This guards against errors (like <code>user && user.name</code>) and defers costly work, but side effects in the second operand may not run, which can confuse readers."),
    ],
    refs: [
      mdn("Web/JavaScript/Guide/Expressions_and_operators", "MDN: التعابير والمعاملات", "MDN: Expressions and operators"),
      mdn("Web/JavaScript/Equality_comparisons_and_sameness", "MDN: المقارنة والتساوي", "MDN: Equality comparisons and sameness"),
      jsi("operators", "javascript.info: المعاملات الأساسية", "javascript.info: Basic operators"),
    ],
    quiz: [
      Q("ما ناتج <code>console.log(1 + 2 + \"3\")</code>؟", "What does <code>console.log(1 + 2 + \"3\")</code> print?",
        [["<code>\"123\"</code>", "<code>\"123\"</code>"], ["<code>\"33\"</code>", "<code>\"33\"</code>"], ["<code>6</code>", "<code>6</code>"], ["<code>NaN</code>", "<code>NaN</code>"]], 1,
        "التقييم من اليسار: <code>1 + 2</code> = 3 رقمًا، ثم <code>3 + \"3\"</code> يدمج فيصبح النص <code>\"33\"</code>.", "Evaluation goes left to right: <code>1 + 2</code> is the number 3, then <code>3 + \"3\"</code> concatenates into the string <code>\"33\"</code>."),
      Q("ما قيمة <code>x</code> هنا؟ <code>let n = 0; let x = (n || 5) ?? 7;</code>", "What is <code>x</code>? <code>let n = 0; let x = (n || 5) ?? 7;</code>",
        [["<code>0</code>", "<code>0</code>"], ["<code>5</code>", "<code>5</code>"], ["<code>7</code>", "<code>7</code>"], ["<code>undefined</code>", "<code>undefined</code>"]], 1,
        "<code>0 || 5</code> يعطي 5 لأن 0 كاذب، ثم <code>5 ?? 7</code> يبقى 5 لأنه ليس null أو undefined.", "<code>0 || 5</code> gives 5 because 0 is falsy, then <code>5 ?? 7</code> stays 5 because it is neither null nor undefined."),
    ],
  },
  "prg-10": {
    deep: [
      T("كيف يختار البرنامج مسارًا: تتبّع if / else if / else", "How a program picks a path: tracing if / else if / else",
        P("الشرط يشبه مفترق طرق: يقيّم المحرك التعبير داخل الأقواس إلى صادق أو كاذب، وينفّذ كتلة واحدة فقط ثم يقفز لما بعد السلسلة. الترتيب مهم لأن أول شرط صادق يفوز وتُهمل الباقي.", "A condition is a fork in the road: the engine evaluates the expression in parentheses to truthy or falsy, runs exactly one block, then jumps past the chain. Order matters because the first truthy condition wins and the rest are skipped."),
        K(`function grade(score) {
  if (score >= 90) return "A";
  else if (score >= 75) return "B";
  else if (score >= 50) return "C";
  else return "F";
}
console.log(grade(80)); // "B"`),
        UL(["<code>grade(80)</code>: هل 80 >= 90؟ لا، ننتقل", "<code>grade(80)</code>: is 80 >= 90? No, move on"], ["هل 80 >= 75؟ نعم، نرجع \"B\" ونتوقف", "Is 80 >= 75? Yes, return \"B\" and stop"], ["لا يُفحص الشرط الثالث أبدًا", "The third condition is never checked"]),
        P("خطأ شائع: ترتيب الشروط معكوسًا. لو كتبت <code>score >= 50</code> أولًا لحصل الجميع على C. وخطأ آخر: كتابة <code>=</code> بدل <code>===</code> داخل الشرط فتُسند القيمة بدل أن تُقارن:", "Common bug: ordering conditions backwards. If you wrote <code>score >= 50</code> first, everybody would get C. Another bug: writing <code>=</code> instead of <code>===</code> inside the condition, which assigns instead of comparing:"),
        K(`let x = 3;
if (x = 10) {            // assignment! always truthy
  console.log("runs");
}
console.log(x);          // 10, silently changed`)),
      T("الشرط الثلاثي وswitch والقيم الصادقة", "Ternary, switch and truthiness",
        P("للاختيار بين قيمتين نستخدم المعامل الثلاثي <code>cond ? a : b</code>، وهو تعبير يعيد قيمة. أما عند مقارنة متغير واحد بقيم كثيرة فـ <code>switch</code> أوضح، لكن تذكّر <code>break</code> وإلا يتابع التنفيذ إلى الحالة التالية (fall-through).", "To pick between two values use the ternary <code>cond ? a : b</code>, which is an expression that returns a value. When comparing one variable against many values <code>switch</code> is clearer, but remember <code>break</code> or execution falls through into the next case."),
        K(`const age = 20;
const label = age >= 18 ? "adult" : "minor";

switch (label) {
  case "adult":
    console.log("welcome");
    break;            // without this, falls into the next case
  case "minor":
    console.log("ask a parent");
    break;
  default:
    console.log("unknown");
}`),
        P("الشرط لا يحتاج true حرفيًا: أي قيمة صادقة تكفي. لذلك <code>if (items.length)</code> تعني \"إذا كان هناك عناصر\"، لكن انتبه أن <code>if (\"0\")</code> صادقة لأن النص غير الفارغ صادق.", "A condition does not need a literal true: any truthy value works. So <code>if (items.length)</code> means \"if there are items\", but beware that <code>if (\"0\")</code> is truthy because a non-empty string is truthy.")),
    ],
    interview: [
      I("junior", "متى ننفذ كتلة <code>else</code>؟", "When does the <code>else</code> block run?", "تُنفَّذ عندما يكون الشرط في <code>if</code> (وكل <code>else if</code> السابقة) كاذبًا. تُنفذ كتلة واحدة فقط من السلسلة كلها، وإذا لم توجد <code>else</code> ولم يصدق أي شرط فلا يُنفَّذ شيء.", "It runs when the condition in the <code>if</code> (and every earlier <code>else if</code>) is falsy. Only one block of the whole chain runs, and if there is no <code>else</code> and no condition is truthy then nothing runs."),
      I("junior", "ما الخطأ في <code>if (x = 5)</code>؟", "What is wrong with <code>if (x = 5)</code>?", "علامة <code>=</code> تُسند القيمة 5 إلى x وتعيد 5 وهي صادقة، فيدخل الشرط دائمًا ويتغير x. المقصود غالبًا <code>x === 5</code> للمقارنة. أدوات التحليل مثل ESLint تحذر من ذلك.", "The <code>=</code> sign assigns 5 to x and evaluates to 5, which is truthy, so the branch always runs and x changes. The intent was almost certainly <code>x === 5</code> to compare. Linters such as ESLint warn about this."),
      I("mid", "متى تفضّل <code>switch</code> على <code>if / else if</code>؟", "When would you prefer <code>switch</code> over <code>if / else if</code>?", "عندما تقارن تعبيرًا واحدًا بعدة قيم ثابتة، فيصبح الكود أقصر وأوضح. لكنه يستعمل المقارنة الصارمة ويحتاج <code>break</code>، ولا يناسب النطاقات مثل <code>score >= 90</code> حيث تكون سلسلة if أنسب.", "When you compare one expression against several constant values, which makes the code shorter and clearer. It uses strict comparison and needs <code>break</code>, and it does not suit ranges like <code>score >= 90</code>, where an if chain fits better."),
      I("senior", "كيف تقلّل التداخل العميق في الشروط؟", "How do you reduce deeply nested conditions?", "نستخدم الخروج المبكر (guard clauses): نفحص الحالات الخاطئة أولًا ونعمل <code>return</code> فورًا، فيبقى المسار الطبيعي مسطحًا. ويمكن أيضًا استخراج الشرط المعقد في دالة باسم واضح، أو استخدام جدول بحث (object) بدل سلسلة طويلة.", "Use early exits (guard clauses): check the bad cases first and <code>return</code> immediately so the happy path stays flat. You can also extract a complex condition into a well-named function, or use a lookup object instead of a long chain."),
    ],
    refs: [
      mdn("Web/JavaScript/Reference/Statements/if...else", "MDN: if...else", "MDN: if...else"),
      mdn("Web/JavaScript/Reference/Operators/Conditional_operator", "MDN: المعامل الشرطي", "MDN: Conditional (ternary) operator"),
      jsi("ifelse", "javascript.info: الفروع الشرطية", "javascript.info: Conditional branching"),
    ],
    quiz: [
      Q("ماذا يطبع؟ <code>switch (2) { case 2: console.log(\"a\"); case 3: console.log(\"b\"); break; default: console.log(\"c\"); }</code>", "What does it print? <code>switch (2) { case 2: console.log(\"a\"); case 3: console.log(\"b\"); break; default: console.log(\"c\"); }</code>",
        [["<code>a</code> فقط", "<code>a</code> only"], ["<code>a</code> ثم <code>b</code>", "<code>a</code> then <code>b</code>"], ["<code>a</code> ثم <code>b</code> ثم <code>c</code>", "<code>a</code> then <code>b</code> then <code>c</code>"], ["<code>c</code> فقط", "<code>c</code> only"]], 1,
        "لا يوجد <code>break</code> بعد الحالة 2 فيستمر التنفيذ إلى الحالة 3 (fall-through) ويتوقف عند أول <code>break</code>.", "There is no <code>break</code> after case 2 so execution falls through into case 3 and stops at the first <code>break</code>."),
      Q("ما ناتج الدالة <code>f(\"0\")</code>؟ <code>function f(v){ if (v) return \"yes\"; return \"no\"; }</code>", "What does <code>f(\"0\")</code> return? <code>function f(v){ if (v) return \"yes\"; return \"no\"; }</code>",
        [["<code>\"no\"</code> لأن 0 كاذب", "<code>\"no\"</code> because 0 is falsy"], ["<code>\"yes\"</code> لأن النص غير الفارغ صادق", "<code>\"yes\"</code> because a non-empty string is truthy"], ["<code>undefined</code>", "<code>undefined</code>"], ["خطأ TypeError", "a TypeError"]], 1,
        "القيمة هنا نص <code>\"0\"</code> وليست الرقم 0، وكل نص غير فارغ صادق، فيدخل الشرط.", "The value is the string <code>\"0\"</code>, not the number 0, and every non-empty string is truthy, so the branch runs."),
    ],
  },
  "prg-11": {
    deep: [
      T("تتبّع الحلقة: جدول التنفيذ دورة بدورة", "Tracing a loop: an iteration-by-iteration table",
        P("حلقة <code>for</code> لها ثلاثة أجزاء: تهيئة تُنفَّذ مرة واحدة، وشرط يُفحص قبل كل دورة، وتحديث يُنفَّذ بعد كل دورة. تشبه عدّاد الجري: تبدأ من الصفر، وتسأل \"هل وصلت؟\" قبل كل لفة، وتزيد العدّاد بعدها. تتبّع هذا المثال:", "A <code>for</code> loop has three parts: an initializer that runs once, a condition checked before every round, and an update that runs after every round. It is like a lap counter: start at zero, ask \"are we done?\" before each lap, and bump the counter afterwards. Trace this example:"),
        K(`let sum = 0;
for (let i = 1; i <= 3; i++) {
  sum = sum + i;
}
console.log(sum); // 6`),
        UL(["البداية: <code>i = 1</code>، <code>sum = 0</code>", "Start: <code>i = 1</code>, <code>sum = 0</code>"], ["الدورة 1: الشرط صادق، <code>sum = 1</code> ثم <code>i = 2</code>", "Round 1: condition true, <code>sum = 1</code> then <code>i = 2</code>"], ["الدورة 2: <code>sum = 3</code> ثم <code>i = 3</code>", "Round 2: <code>sum = 3</code> then <code>i = 3</code>"], ["الدورة 3: <code>sum = 6</code> ثم <code>i = 4</code>، الشرط كاذب فتنتهي الحلقة", "Round 3: <code>sum = 6</code> then <code>i = 4</code>, the condition is false so the loop ends"]),
        P("الحلقة <code>while</code> تفحص الشرط فقط وتترك التحديث لك، لذا إذا نسيته تدور إلى الأبد. وخطأ \"off-by-one\" الشهير يحدث عند استخدام <code>&lt;=</code> بدل <code>&lt;</code> مع طول المصفوفة:", "A <code>while</code> loop checks only the condition and leaves the update to you, so forgetting it makes it spin forever. The famous off-by-one bug happens when using <code>&lt;=</code> instead of <code>&lt;</code> with an array length:"),
        K(`const a = [10, 20, 30];
for (let i = 0; i <= a.length; i++) {  // bug: should be <
  console.log(a[i]);                    // last round prints undefined
}
let n = 3;
while (n > 0) {
  console.log(n);
  n--;                                  // forget this = infinite loop
}`)),
      T("اختيار الحلقة المناسبة و break و continue", "Choosing the right loop, plus break and continue",
        P("استخدم <code>for</code> عندما تعرف عدد الدورات، و<code>while</code> عندما تنتظر حدوث حالة ما، و<code>for...of</code> لقراءة عناصر مصفوفة دون عدّاد. الكلمة <code>break</code> تخرج من الحلقة كلها، و<code>continue</code> تتخطى بقية الدورة الحالية فقط.", "Use <code>for</code> when you know the number of rounds, <code>while</code> when you wait for a state to happen, and <code>for...of</code> to read array items with no counter. <code>break</code> leaves the whole loop, while <code>continue</code> skips only the rest of the current round."),
        K(`const nums = [4, 7, 0, 9];
for (const n of nums) {
  if (n === 0) continue;   // skip zero
  if (n > 8) break;        // stop completely
  console.log(n);          // 4 then 7
}`),
        P("نصيحة: لا تعدّل المصفوفة التي تدور عليها أثناء الحلقة، فالفهارس تتحرك وتفوّت عناصر. وللتحقق من حلقة غير منتهية ضع <code>console.log</code> للعدّاد في أول الكتلة.", "Tip: do not modify the array you are looping over, since indexes shift and elements get skipped. To debug an endless loop, put a <code>console.log</code> of the counter at the top of the block.")),
    ],
    interview: [
      I("junior", "ما الفرق بين <code>for</code> و<code>while</code>؟", "What is the difference between <code>for</code> and <code>while</code>?", "<code>for</code> يجمع التهيئة والشرط والتحديث في سطر واحد ويناسب العدّ المعروف. <code>while</code> يحتاج فقط شرطًا، والتهيئة والتحديث تُكتبان يدويًا، ويناسب التكرار حتى تتحقق حالة غير معروفة العدد مسبقًا. كلاهما يعطيان النتيجة نفسها إذا كُتبا بشكل صحيح.", "<code>for</code> packs initialization, condition and update into one line and suits a known count. <code>while</code> needs only a condition, with initialization and update written by hand, and suits repeating until a state occurs that has an unknown count. Both give the same result when written correctly."),
      I("junior", "ما هي الحلقة اللانهائية وكيف تتجنبها؟", "What is an infinite loop and how do you avoid it?", "هي حلقة لا يصبح شرطها كاذبًا أبدًا، غالبًا لأننا نسينا تحديث العدّاد أو كتبنا الشرط خطأ. نتجنبها بالتأكد من أن كل دورة تقرّب الشرط من الكذب، وبتجربة قيم صغيرة، وعند الطوارئ نغلق التبويب أو نوقف العملية.", "It is a loop whose condition never becomes false, usually because the counter update was forgotten or the condition is wrong. Avoid it by making sure every round moves the condition toward false, testing small values, and in an emergency closing the tab or killing the process."),
      I("mid", "ما الفرق بين <code>for...of</code> و<code>for...in</code>؟", "What is the difference between <code>for...of</code> and <code>for...in</code>?", "<code>for...of</code> يمر على <strong>قيم</strong> الكائنات القابلة للتكرار مثل المصفوفات والنصوص. <code>for...in</code> يمر على <strong>أسماء</strong> الخصائص القابلة للعدّ في الكائن (كنصوص) وقد يشمل خصائص موروثة، لذلك لا نستخدمه مع المصفوفات.", "<code>for...of</code> walks the <strong>values</strong> of iterables such as arrays and strings. <code>for...in</code> walks the enumerable property <strong>names</strong> of an object (as strings) and may include inherited ones, so we do not use it with arrays."),
      I("senior", "متى تستبدل الحلقة بـ <code>map</code> أو <code>filter</code> أو <code>reduce</code>؟", "When would you replace a loop with <code>map</code>, <code>filter</code> or <code>reduce</code>?", "عندما يكون الهدف تحويل مصفوفة إلى مصفوفة أخرى أو قيمة واحدة دون آثار جانبية، فهذه الدوال تعبّر عن النية بوضوح وتتجنب متغيرات العدّاد. نبقى مع الحلقة عند الحاجة إلى <code>break</code> المبكر أو الأداء الحرج أو منطق معقد بين الدورات.", "When the goal is turning an array into another array or a single value without side effects, those methods state the intent clearly and avoid counter variables. Stay with a loop when you need an early <code>break</code>, hot-path performance, or complex logic between rounds."),
    ],
    refs: [
      mdn("Web/JavaScript/Reference/Statements/for", "MDN: عبارة for", "MDN: the for statement"),
      mdn("Web/JavaScript/Reference/Statements/while", "MDN: عبارة while", "MDN: the while statement"),
      jsi("while-for", "javascript.info: حلقات while و for", "javascript.info: Loops while and for"),
    ],
    quiz: [
      Q("كم مرة يطبع؟ <code>for (let i = 0; i < 10; i += 3) console.log(i);</code>", "How many times does it print? <code>for (let i = 0; i < 10; i += 3) console.log(i);</code>",
        [["3", "3"], ["4", "4"], ["10", "10"], ["5", "5"]], 1,
        "قيم i هي 0 و3 و6 و9، وعند 12 يصبح الشرط كاذبًا. إذن 4 مرات.", "The values of i are 0, 3, 6 and 9; at 12 the condition is false. So 4 times."),
      Q("ماذا يطبع؟ <code>for (const n of [1,2,3,4]) { if (n % 2) continue; console.log(n); }</code>", "What does it print? <code>for (const n of [1,2,3,4]) { if (n % 2) continue; console.log(n); }</code>",
        [["1 ثم 3", "1 then 3"], ["2 ثم 4", "2 then 4"], ["1 ثم 2 ثم 3 ثم 4", "1 then 2 then 3 then 4"], ["لا شيء", "nothing"]], 1,
        "<code>n % 2</code> يساوي 1 (صادق) للأعداد الفردية فتُتخطى بـ continue، وتبقى الزوجية 2 و4.", "<code>n % 2</code> is 1 (truthy) for odd numbers so they are skipped by continue, leaving the even numbers 2 and 4."),
    ],
  },
  "prg-12": {
    deep: [
      T("ماذا يحدث عند استدعاء دالة: مكدس الاستدعاءات", "What happens when you call a function: the call stack",
        P("الدالة وصفة طبخ مكتوبة مرة واحدة ويمكن تنفيذها متى شئت. تعريف الدالة لا يشغّلها، الاستدعاء هو الذي يشغّلها. عند الاستدعاء يضع المحرك \"إطارًا\" جديدًا فوق المكدس يحمل متغيراتها، وعند <code>return</code> يُزال الإطار ويعود التنفيذ لمكان الاستدعاء بالقيمة المعادة. تتبّع:", "A function is a recipe written once that you can run whenever you like. Defining a function does not run it; calling does. On a call the engine pushes a new \"frame\" onto the stack holding its variables, and on <code>return</code> the frame is removed and execution resumes at the call site with the returned value. Trace:"),
        K(`function square(n) {
  return n * n;
}
function sumSquares(a, b) {
  return square(a) + square(b);
}
console.log(sumSquares(2, 3)); // 13`),
        UL(["<code>sumSquares(2, 3)</code> يدخل المكدس", "<code>sumSquares(2, 3)</code> is pushed on the stack"], ["<code>square(2)</code> تدخل ثم تعيد 4 وتخرج", "<code>square(2)</code> is pushed, returns 4 and pops"], ["<code>square(3)</code> تدخل ثم تعيد 9 وتخرج", "<code>square(3)</code> is pushed, returns 9 and pops"], ["<code>4 + 9</code> = 13 يعيدها الاستدعاء الخارجي", "<code>4 + 9</code> = 13 is returned by the outer call"]),
        P("أخطاء شائعة: نسيان <code>return</code> فتعطي الدالة <code>undefined</code>، وكتابة اسم الدالة بلا أقواس فتحصل على الدالة نفسها لا نتيجتها، وكتابة كود بعد <code>return</code> فلا يُنفَّذ أبدًا:", "Common bugs: forgetting <code>return</code> so the function gives <code>undefined</code>, writing the function name without parentheses so you get the function itself rather than its result, and writing code after <code>return</code>, which never runs:"),
        K(`function add(a, b) { a + b; }          // no return
console.log(add(1, 2));                  // undefined
function twice(x) { return x * 2; }
console.log(twice);                      // [Function: twice]
console.log(twice(4));                   // 8`)),
      T("ثلاث طرق لكتابة الدالة والدوال كقيم", "Three ways to write a function, and functions as values",
        P("في JavaScript الدوال قيم عادية: تُخزَّن في متغير وتُمرَّر وتُعاد. هناك التصريح <code>function</code> (يُرفع إلى أعلى النطاق فيمكن استدعاؤه قبل سطره)، والتعبير، والدالة السهمية المختصرة.", "In JavaScript functions are ordinary values: you can store them in a variable, pass them and return them. There is the <code>function</code> declaration (hoisted, so callable before its line), the expression, and the compact arrow function."),
        K(`console.log(a(1)); // 2: declarations are hoisted
function a(x) { return x + 1; }

const b = function (x) { return x + 1; };
const c = (x) => x + 1;

console.log([1, 2, 3].map(c)); // [2, 3, 4]`),
        P("القاعدة الذهبية: كل دالة تقوم بمهمة واحدة باسم فعل واضح مثل <code>calculateTotal</code>. إذا احتجت كلمة \"و\" لوصفها فقسّمها إلى دالتين.", "Golden rule: each function does one job with a clear verb name such as <code>calculateTotal</code>. If describing it needs the word \"and\", split it into two functions.")),
    ],
    interview: [
      I("junior", "ما الفرق بين تعريف الدالة واستدعائها؟", "What is the difference between defining and calling a function?", "التعريف يكتب الوصفة ويعطيها اسمًا دون تنفيذها. الاستدعاء <code>name()</code> يشغّلها فعلًا وينتج قيمة معادة. يمكن تعريف الدالة مرة واحدة واستدعاؤها آلاف المرات بمدخلات مختلفة.", "Definition writes the recipe and names it without running it. Calling <code>name()</code> actually runs it and produces a return value. You can define a function once and call it thousands of times with different inputs."),
      I("junior", "ماذا تُعيد الدالة التي لا تحتوي <code>return</code>؟", "What does a function without <code>return</code> give back?", "تعيد <code>undefined</code>. ينفَّذ جسمها وقد تنتج آثارًا جانبية مثل الطباعة، لكن لا قيمة تُستخدم. وهذا من أكثر أخطاء المبتدئين عندما يكتبون <code>a + b;</code> وينسون <code>return</code>.", "It returns <code>undefined</code>. Its body runs and may produce side effects such as printing, but there is no usable value. This is one of the most common beginner mistakes, writing <code>a + b;</code> and forgetting <code>return</code>."),
      I("mid", "ما الفرق بين تصريح الدالة وتعبير الدالة من حيث الرفع (hoisting)؟", "How do function declarations and function expressions differ regarding hoisting?", "التصريح <code>function f(){}</code> يُرفع بكامله فيمكن استدعاؤه قبل مكانه في الملف. أما <code>const f = function(){}</code> فالمتغير يخضع لـ TDZ، وأي استدعاء قبل السطر يعطي ReferenceError. لذلك نعرّف الدوال التعبيرية قبل استعمالها.", "A declaration <code>function f(){}</code> is hoisted entirely so it can be called before its position in the file. With <code>const f = function(){}</code> the variable is subject to the TDZ, and any call before the line throws a ReferenceError. So we define expression-style functions before use."),
      I("senior", "ما معنى أن الدوال \"مواطنون من الدرجة الأولى\" في JavaScript؟", "What does it mean that functions are first-class citizens in JavaScript?", "أي أن الدالة قيمة مثل الأرقام: يمكن تخزينها في متغيرات ومصفوفات، وتمريرها كوسيط (callbacks)، وإعادتها من دوال أخرى (higher-order functions و closures). هذا أساس البرمجة الوظيفية ودوال مثل <code>map</code> و<code>filter</code> ومعالجات الأحداث.", "It means a function is a value like numbers: it can be stored in variables and arrays, passed as an argument (callbacks), and returned from other functions (higher-order functions and closures). This underlies functional programming and tools like <code>map</code>, <code>filter</code> and event handlers."),
    ],
    refs: [
      mdn("Web/JavaScript/Guide/Functions", "MDN: دليل الدوال", "MDN: Functions guide"),
      mdn("Web/JavaScript/Reference/Functions/Arrow_functions", "MDN: الدوال السهمية", "MDN: Arrow function expressions"),
      jsi("function-basics", "javascript.info: أساسيات الدوال", "javascript.info: Functions"),
    ],
    quiz: [
      Q("ماذا يطبع؟ <code>function f(){ return; } console.log(f());</code>", "What does it print? <code>function f(){ return; } console.log(f());</code>",
        [["<code>null</code>", "<code>null</code>"], ["<code>0</code>", "<code>0</code>"], ["<code>undefined</code>", "<code>undefined</code>"], ["خطأ", "an error"]], 2,
        "<code>return</code> بلا قيمة، مثل غياب return، تعيد <code>undefined</code>.", "A bare <code>return</code>, like having no return at all, gives <code>undefined</code>."),
      Q("ماذا يحدث؟ <code>console.log(g(2)); const g = (x) => x * 2;</code>", "What happens? <code>console.log(g(2)); const g = (x) => x * 2;</code>",
        [["يطبع 4", "it prints 4"], ["يطبع <code>undefined</code>", "it prints <code>undefined</code>"], ["<code>ReferenceError</code>", "a <code>ReferenceError</code>"], ["<code>TypeError: g is not a function</code> دائمًا", "always <code>TypeError: g is not a function</code>"]], 2,
        "<code>const g</code> في المنطقة الميتة TDZ قبل سطر التعريف، فالاستدعاء المبكر يعطي ReferenceError.", "<code>const g</code> is in the TDZ before its definition line, so the early call throws a ReferenceError."),
    ],
  },
  "prg-13": {
    deep: [
      T("المعاملات والوسائط: كيف تنتقل القيم", "Parameters and arguments: how values travel",
        P("المعامل (parameter) هو اسم في تعريف الدالة، والوسيط (argument) هو القيمة الفعلية عند الاستدعاء. تخيل عامل مطعم: \"الطلب\" هو المعامل، و\"بيتزا\" هي الوسيط. عند الاستدعاء يُنشأ متغير محلي لكل معامل ويأخذ نسخة من الوسيط. تتبّع:", "A parameter is a name in the function definition and an argument is the actual value at the call. Think of a restaurant waiter: \"the order\" is the parameter and \"pizza\" is the argument. On a call a local variable is created per parameter and receives the argument. Trace:"),
        K(`function greet(name, greeting = "Hello") {
  return greeting + ", " + name;
}
console.log(greet("Sara"));          // "Hello, Sara"
console.log(greet("Omar", "Hi"));    // "Hi, Omar"
console.log(greet());                // "Hello, undefined"`),
        UL(["<code>greet(\"Sara\")</code>: <code>name = \"Sara\"</code> و<code>greeting</code> تأخذ الافتراضي", "<code>greet(\"Sara\")</code>: <code>name = \"Sara\"</code> and <code>greeting</code> takes its default"], ["الوسيط الناقص يصبح <code>undefined</code> ثم تُطبَّق القيمة الافتراضية", "A missing argument becomes <code>undefined</code> and then the default applies"], ["الوسائط الزائدة تُتجاهل بلا خطأ", "Extra arguments are ignored without error"]),
        P("الأنواع البدائية تُمرَّر بالنسخة، أما الكائنات والمصفوفات فيُمرَّر المرجع نفسه، لذا تعديلها داخل الدالة يغيّر الأصل. هذا مصدر أخطاء مخفية:", "Primitives are passed by copy, but objects and arrays pass the same reference, so changing them inside the function changes the original. This is a source of hidden bugs:"),
        K(`function bump(n, list) {
  n = n + 1;         // changes only the local copy
  list.push(99);     // changes the caller's array!
}
let x = 1, arr = [];
bump(x, arr);
console.log(x, arr); // 1 [99]`)),
      T("المعاملات المتبقية وترتيب الوسائط", "Rest parameters and argument order",
        P("الوسائط تُطابَق بالترتيب لا بالاسم، فعكس الترتيب يعطي نتائج خاطئة بصمت. وعندما لا نعرف عدد الوسائط نستخدم المعامل المتبقي <code>...rest</code> الذي يجمعها في مصفوفة حقيقية.", "Arguments are matched by position, not name, so swapping the order silently gives wrong results. When the number of arguments is unknown, use the rest parameter <code>...rest</code>, which collects them into a real array."),
        K(`function total(...nums) {
  let sum = 0;
  for (const n of nums) sum += n;
  return sum;
}
console.log(total(1, 2, 3, 4)); // 10

function area({ w, h }) { return w * h; }  // named via an object
console.log(area({ h: 2, w: 5 }));         // 10, order is irrelevant`),
        P("نصيحة: إذا زادت المعاملات عن ثلاثة، مرّر كائنًا واحدًا بخصائص مسمّاة فيصبح الاستدعاء مقروءًا ولا يهم الترتيب.", "Tip: when a function takes more than three parameters, pass a single object with named properties so the call is readable and order stops mattering.")),
    ],
    interview: [
      I("junior", "ما الفرق بين المعامل (parameter) والوسيط (argument)؟", "What is the difference between a parameter and an argument?", "المعامل هو الاسم الذي نكتبه في تعريف الدالة كحاوية للمدخل. الوسيط هو القيمة الفعلية التي نمررها عند الاستدعاء. في <code>function f(a){}</code> الاسم <code>a</code> معامل، وفي <code>f(5)</code> العدد 5 وسيط.", "A parameter is the name we write in the function definition as a container for input. An argument is the actual value we pass at the call. In <code>function f(a){}</code> the name <code>a</code> is a parameter, and in <code>f(5)</code> the number 5 is an argument."),
      I("junior", "ماذا يحدث إذا مررنا وسائط أقل أو أكثر من المعاملات؟", "What happens if we pass fewer or more arguments than parameters?", "الوسائط الناقصة تجعل المعاملات المقابلة <code>undefined</code> دون خطأ، والزائدة تُتجاهل (ويمكن قراءتها بـ <code>...rest</code>). لذلك نضع قيمًا افتراضية أو نتحقق من المدخلات داخل الدالة.", "Missing arguments leave the matching parameters <code>undefined</code> with no error, and extra ones are ignored (but can be read with <code>...rest</code>). So we add default values or validate inputs inside the function."),
      I("mid", "هل JavaScript تمرر بالقيمة أم بالمرجع؟", "Does JavaScript pass by value or by reference?", "دائمًا بالقيمة، لكن قيمة الكائن هي مرجع إلى مكانه في الذاكرة. لذا تعديل خصائص الكائن داخل الدالة يظهر خارجها، أما إعادة إسناد المعامل لكائن جديد فلا يؤثر على الأصل. لتفادي ذلك ننسخ الكائن أولًا بـ spread أو <code>structuredClone</code>.", "Always by value, but an object's value is a reference to its place in memory. So changing an object's properties inside the function shows outside, while reassigning the parameter to a new object does not affect the original. To avoid that, copy the object first with spread or <code>structuredClone</code>."),
      I("senior", "ما مخاطر القيم الافتراضية للمعاملات؟", "What are the pitfalls of default parameter values?", "تُحسب القيمة الافتراضية عند كل استدعاء، فالكائن أو المصفوفة الافتراضية جديد كل مرة (وهذا جيد). لكنها تُفعَّل فقط مع <code>undefined</code> وليس <code>null</code> أو 0. ويمكنها الإشارة لمعاملات سابقة فقط، ويؤثر ترتيب المعاملات في طريقة الاستدعاء.", "The default is evaluated on every call, so a default object or array is fresh each time (good). But it activates only for <code>undefined</code>, not <code>null</code> or 0. It can reference only earlier parameters, and parameter order affects how calls are written."),
    ],
    refs: [
      mdn("Web/JavaScript/Reference/Functions/Default_parameters", "MDN: القيم الافتراضية للمعاملات", "MDN: Default parameters"),
      mdn("Web/JavaScript/Reference/Functions/rest_parameters", "MDN: المعاملات المتبقية", "MDN: Rest parameters"),
      jsi("function-basics", "javascript.info: أساسيات الدوال", "javascript.info: Function basics"),
    ],
    quiz: [
      Q("ماذا يطبع؟ <code>function f(a, b = a * 2) { return b; } console.log(f(3, null));</code>", "What does it print? <code>function f(a, b = a * 2) { return b; } console.log(f(3, null));</code>",
        [["<code>6</code>", "<code>6</code>"], ["<code>null</code>", "<code>null</code>"], ["<code>0</code>", "<code>0</code>"], ["<code>undefined</code>", "<code>undefined</code>"]], 1,
        "القيمة الافتراضية تُفعَّل مع <code>undefined</code> فقط، و<code>null</code> قيمة مقصودة فتبقى كما هي.", "The default only applies to <code>undefined</code>; <code>null</code> is an intentional value so it stays."),
      Q("ماذا يطبع؟ <code>function f(o){ o.x = 2; o = { x: 3 }; } const p = { x: 1 }; f(p); console.log(p.x);</code>", "What does it print? <code>function f(o){ o.x = 2; o = { x: 3 }; } const p = { x: 1 }; f(p); console.log(p.x);</code>",
        [["<code>1</code>", "<code>1</code>"], ["<code>2</code>", "<code>2</code>"], ["<code>3</code>", "<code>3</code>"], ["<code>undefined</code>", "<code>undefined</code>"]], 1,
        "<code>o.x = 2</code> يعدّل الكائن الأصلي عبر المرجع، أما <code>o = {x:3}</code> فيعيد ربط المعامل المحلي فقط ولا يغيّر <code>p</code>.", "<code>o.x = 2</code> modifies the original object through the reference, but <code>o = {x:3}</code> only rebinds the local parameter and does not change <code>p</code>."),
    ],
  },
  "prg-14": {
    deep: [
      T("النطاق: من يرى من؟ سلسلة النطاقات", "Scope: who can see what? The scope chain",
        P("النطاق مثل غرف في بيت: تستطيع الغرفة الداخلية رؤية ما في الممرّ الخارجي، لكن الممر لا يرى ما بداخل الغرف. عندما تبحث JavaScript عن اسم تبدأ من النطاق الحالي ثم تصعد للخارجي حتى النطاق العام، وتتوقف عند أول تطابق. هناك نطاق عام، ونطاق دالة، ونطاق كتلة <code>{ }</code> لـ <code>let</code> و<code>const</code>.", "Scope is like rooms in a house: an inner room can see the hallway outside, but the hallway cannot see inside the rooms. When JavaScript looks up a name it starts in the current scope and climbs outward to the global scope, stopping at the first match. There is global scope, function scope, and block scope <code>{ }</code> for <code>let</code> and <code>const</code>."),
        K(`const x = "global";
function outer() {
  const y = "outer";
  function inner() {
    const z = "inner";
    console.log(x, y, z); // all three found by climbing
  }
  inner();
  console.log(z);          // ReferenceError: z is not defined
}
outer();`),
        UL(["داخل <code>inner</code>: <code>z</code> محلي، و<code>y</code> من <code>outer</code>، و<code>x</code> من العام", "Inside <code>inner</code>: <code>z</code> is local, <code>y</code> comes from <code>outer</code>, <code>x</code> from global"], ["في <code>outer</code> الاسم <code>z</code> غير موجود في أي نطاق أعلى فيحدث ReferenceError", "In <code>outer</code> the name <code>z</code> exists in no scope upward, so a ReferenceError occurs"]),
        P("التظليل (shadowing): إذا عرّفت اسمًا بنفس اسم متغير خارجي فإن الداخلي يخفي الخارجي دون تغييره:", "Shadowing: if you declare a name equal to an outer variable, the inner one hides the outer without changing it:"),
        K(`let level = 1;
function test() {
  let level = 2;      // new variable, shadows the outer one
  console.log(level); // 2
}
test();
console.log(level);   // 1`)),
      T("الإغلاق (closure) وفخ var في الحلقات", "Closures and the var-in-loops trap",
        P("الدالة تتذكر النطاق الذي وُلدت فيه حتى بعد انتهاء النطاق الخارجي، وهذا هو الإغلاق (closure). مثل حقيبة ظهر تحمل متغيرات الدالة الأم. يُستخدم لعدّادات ومتغيرات خاصة.", "A function remembers the scope where it was born even after the outer scope has finished; that is a closure. It is like a backpack carrying the parent function's variables. It is used for counters and private variables."),
        K(`function makeCounter() {
  let n = 0;
  return () => ++n;   // remembers n
}
const c = makeCounter();
console.log(c(), c(), c()); // 1 2 3

const fs = [];
for (var i = 0; i < 3; i++) fs.push(() => i);
console.log(fs.map((f) => f())); // [3, 3, 3] with var
// with let each round gets its own i: [0, 1, 2]`),
        P("السبب: <code>var</code> تعطي متغيرًا واحدًا للدالة كلها فتشترك فيه الدوال الثلاث، أما <code>let</code> فتنشئ متغيرًا جديدًا لكل دورة. ومن الأخطاء الشائعة أيضًا إسناد قيمة لاسم غير معرّف فيُنشأ متغير عام بالخطأ في الوضع غير الصارم.", "The reason: <code>var</code> gives one variable for the whole function shared by all three functions, while <code>let</code> creates a fresh variable per round. Another common bug is assigning to an undeclared name, which creates an accidental global in sloppy mode.")),
    ],
    interview: [
      I("junior", "ما هو النطاق (scope)؟", "What is scope?", "هو المنطقة من الكود التي يمكن الوصول فيها إلى متغير. المتغير المعرّف داخل دالة يكون محليًا لا يُرى من الخارج، والمتغير العام يُرى من كل مكان. تقليل النطاق يقلل الأخطاء ويمنع تعارض الأسماء.", "It is the region of code where a variable can be accessed. A variable declared in a function is local and invisible outside, while a global variable is visible everywhere. Keeping scope small reduces bugs and prevents name clashes."),
      I("junior", "لماذا نتجنب المتغيرات العامة؟", "Why do we avoid global variables?", "لأن أي جزء من البرنامج يستطيع تغييرها، فيصعب تتبع من غيّرها، وقد تتصادم الأسماء مع مكتبات أخرى، ويصعب اختبار الدوال التي تعتمد عليها. الأفضل تمرير القيم كوسائط وحصر المتغيرات في أضيق نطاق.", "Because any part of the program can change them, making it hard to trace who did, names can collide with other libraries, and functions depending on them are hard to test. It is better to pass values as arguments and keep variables in the narrowest scope."),
      I("mid", "ما هو الإغلاق (closure) وأين نستخدمه؟", "What is a closure and where do we use it?", "هو دالة تحتفظ بإمكانية الوصول إلى متغيرات نطاقها الخارجي حتى بعد انتهاء تنفيذ ذلك النطاق. نستخدمه لإنشاء بيانات خاصة، وعدّادات، ودوال مصنعية، ومعالجات أحداث تتذكر حالتها، وفي التخزين المؤقت (memoization).", "It is a function that keeps access to the variables of its outer scope even after that scope has finished running. We use it for private data, counters, factory functions, event handlers that remember state, and memoization."),
      I("senior", "اشرح لماذا تعطي <code>var</code> نتائج غريبة في حلقة مع <code>setTimeout</code>.", "Explain why <code>var</code> behaves strangely in a loop with <code>setTimeout</code>.", "لأن <code>var</code> محدودة بالدالة، فكل الدورات تشترك في متغير واحد، وعندما تعمل دوال المؤقت بعد انتهاء الحلقة يكون المتغير قد وصل لقيمته النهائية. <code>let</code> تنشئ ربطًا جديدًا لكل دورة، أو نلتف بدالة فورية تلتقط القيمة.", "Because <code>var</code> is function-scoped, all iterations share one variable, and when the timer callbacks run after the loop ends it already has its final value. <code>let</code> creates a fresh binding per iteration, or you can wrap in an immediately-invoked function that captures the value."),
    ],
    refs: [
      mdn("Glossary/Scope", "MDN: مسرد النطاق", "MDN: Scope (glossary)"),
      mdn("Web/JavaScript/Closures", "MDN: الإغلاقات", "MDN: Closures"),
      jsi("closure", "javascript.info: النطاق والإغلاق", "javascript.info: Variable scope, closure"),
    ],
    quiz: [
      Q("ماذا يطبع؟ <code>const fs=[]; for (let i=0;i&lt;3;i++) fs.push(()=>i); console.log(fs[0](), fs[2]());</code>", "What does it print? <code>const fs=[]; for (let i=0;i&lt;3;i++) fs.push(()=>i); console.log(fs[0](), fs[2]());</code>",
        [["<code>3 3</code>", "<code>3 3</code>"], ["<code>0 2</code>", "<code>0 2</code>"], ["<code>0 0</code>", "<code>0 0</code>"], ["<code>undefined undefined</code>", "<code>undefined undefined</code>"]], 1,
        "<code>let</code> ينشئ ربطًا جديدًا لـ i في كل دورة، فتلتقط كل دالة قيمتها الخاصة: 0 و2.", "<code>let</code> creates a new binding of i per iteration, so each function captures its own value: 0 and 2."),
      Q("ماذا يطبع؟ <code>let v = 1; function f(){ console.log(v); let v = 2; } f();</code>", "What does it print? <code>let v = 1; function f(){ console.log(v); let v = 2; } f();</code>",
        [["<code>1</code>", "<code>1</code>"], ["<code>2</code>", "<code>2</code>"], ["<code>undefined</code>", "<code>undefined</code>"], ["<code>ReferenceError</code>", "<code>ReferenceError</code>"]], 3,
        "الـ <code>let v</code> الداخلي يظلّل الخارجي في كامل جسم الدالة، فالقراءة قبل تعريفه تقع في TDZ وتعطي ReferenceError.", "The inner <code>let v</code> shadows the outer one across the whole function body, so reading it before its declaration hits the TDZ and throws a ReferenceError."),
    ],
  },
  "prg-15": {
    deep: [
      T("المصفوفة في الذاكرة: الفهرس يبدأ من الصفر", "The array in memory: why the index starts at zero",
        P("المصفوفة صف من الخانات المرقمة تحمل قيمًا بالترتيب، كقطار عرباته مرقمة من 0. الفهرس هو بُعد العربة عن الأول، لذلك الأولى بُعدها صفر والأخيرة رقمها <code>length - 1</code>. قراءة فهرس غير موجود لا تسبب خطأ بل تعطي <code>undefined</code>.", "An array is a row of numbered slots holding values in order, like train cars numbered from 0. The index is the distance from the first car, so the first is at distance zero and the last is at <code>length - 1</code>. Reading a missing index is not an error; it gives <code>undefined</code>."),
        K(`const fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]);            // "apple"
console.log(fruits[fruits.length - 1]); // "cherry"
console.log(fruits[5]);            // undefined
fruits.push("date");               // add to end
fruits.pop();                      // remove from end
console.log(fruits.length);        // 3`),
        UL(["<code>push</code> و<code>pop</code> يعملان على النهاية وهما سريعان", "<code>push</code> and <code>pop</code> work at the end and are fast"], ["<code>unshift</code> و<code>shift</code> يعملان على البداية ويزيحان كل العناصر", "<code>unshift</code> and <code>shift</code> work at the start and shift every element"], ["<code>length</code> يتغير تلقائيًا", "<code>length</code> updates automatically"]),
        P("تتبّع <code>map</code> و<code>filter</code>: كلاهما يعيد مصفوفة جديدة دون تعديل الأصلية. أما <code>sort</code> فيعدّل الأصلية، وبلا دالة مقارنة يرتب كنصوص فيضع 10 قبل 2:", "Trace <code>map</code> and <code>filter</code>: both return a new array without changing the original. <code>sort</code>, however, mutates the original and with no compare function sorts as strings, placing 10 before 2:"),
        K(`const n = [1, 2, 3, 4];
console.log(n.map((x) => x * 2));       // [2, 4, 6, 8]
console.log(n.filter((x) => x % 2 === 0)); // [2, 4]
console.log([10, 2, 1].sort());          // [1, 10, 2]  (strings!)
console.log([10, 2, 1].sort((a, b) => a - b)); // [1, 2, 10]`)),
      T("المصفوفات مراجع: النسخ والمقارنة", "Arrays are references: copying and comparing",
        P("المصفوفة كائن، فالمتغير يحمل مرجعًا إليها. إسناد <code>b = a</code> لا ينسخ العناصر بل يجعل الاسمين يشيران إلى المصفوفة نفسها، والمقارنة بـ <code>===</code> تقارن المراجع لا المحتوى.", "An array is an object, so the variable holds a reference to it. Assigning <code>b = a</code> does not copy the elements but makes both names point to the same array, and comparing with <code>===</code> compares references, not content."),
        K(`const a = [1, 2];
const b = a;
b.push(3);
console.log(a);                 // [1, 2, 3]  same array!
const c = [...a];               // real (shallow) copy
c.push(4);
console.log(a.length, c.length); // 3 4
console.log([1] === [1]);       // false
console.log(JSON.stringify(a) === JSON.stringify(b)); // true`),
        P("خطأ شائع: تعديل المصفوفة داخل حلقة تدور عليها، وكذلك استخدام <code>for...in</code> عليها. استخدم <code>for...of</code> أو <code>forEach</code>. ولاحظ أن النسخ بـ spread سطحي: العناصر التي هي كائنات تبقى مشتركة.", "Common bug: mutating an array inside a loop that iterates over it, or using <code>for...in</code> on it. Use <code>for...of</code> or <code>forEach</code>. Note that spread copying is shallow: elements that are objects stay shared.")),
    ],
    interview: [
      I("junior", "لماذا يبدأ فهرس المصفوفة من الصفر؟", "Why does an array index start at zero?", "لأن الفهرس يمثل الإزاحة (offset) عن عنوان أول عنصر في الذاكرة، والعنصر الأول إزاحته صفر. هذه عادة موروثة من لغات مثل C وصارت معيارًا. لذلك آخر عنصر فهرسه <code>length - 1</code>.", "Because the index represents an offset from the address of the first element in memory, and the first element has an offset of zero. It is a convention inherited from languages such as C and became standard. So the last element has the index <code>length - 1</code>."),
      I("junior", "ما الفرق بين <code>push</code> و<code>pop</code> و<code>shift</code> و<code>unshift</code>؟", "What is the difference between <code>push</code>, <code>pop</code>, <code>shift</code> and <code>unshift</code>?", "<code>push</code> يضيف عنصرًا في النهاية و<code>pop</code> يزيل الأخير ويعيده. <code>unshift</code> يضيف في البداية و<code>shift</code> يزيل الأول ويعيده. العمليات على البداية أبطأ لأن كل العناصر تتحرك لتعيد ترقيمها.", "<code>push</code> adds an element at the end and <code>pop</code> removes and returns the last one. <code>unshift</code> adds at the start and <code>shift</code> removes and returns the first. Operations at the start are slower because every element moves to be renumbered."),
      I("mid", "ما الفرق بين <code>map</code> و<code>forEach</code>؟", "What is the difference between <code>map</code> and <code>forEach</code>?", "<code>map</code> يعيد مصفوفة جديدة بنتائج الدالة لكل عنصر ويُستخدم للتحويل. <code>forEach</code> لا يعيد شيئًا ويُستخدم للآثار الجانبية مثل الطباعة. استخدام <code>map</code> وتجاهل نتيجته خطأ شائع يدل على أن <code>forEach</code> هو المقصود.", "<code>map</code> returns a new array with the function's result for each element and is used for transformation. <code>forEach</code> returns nothing and is used for side effects such as printing. Using <code>map</code> and ignoring its result is a common smell indicating <code>forEach</code> was meant."),
      I("senior", "كيف تنسخ مصفوفة ولماذا لا يكفي <code>b = a</code>؟", "How do you copy an array and why is <code>b = a</code> not enough?", "<code>b = a</code> ينسخ المرجع فيشير الاسمان إلى المصفوفة نفسها. للنسخ السطحي نستخدم <code>[...a]</code> أو <code>a.slice()</code>، وللنسخ العميق مع كائنات متداخلة نستخدم <code>structuredClone(a)</code>. النسخ السطحي يترك الكائنات الداخلية مشتركة.", "<code>b = a</code> copies the reference so both names point to the same array. For a shallow copy use <code>[...a]</code> or <code>a.slice()</code>, and for a deep copy with nested objects use <code>structuredClone(a)</code>. A shallow copy leaves inner objects shared."),
    ],
    refs: [
      mdn("Web/JavaScript/Reference/Global_Objects/Array", "MDN: كائن Array", "MDN: The Array object"),
      mdn("Web/JavaScript/Guide/Indexed_collections", "MDN: المجموعات المفهرسة", "MDN: Indexed collections"),
      jsi("array", "javascript.info: المصفوفات", "javascript.info: Arrays"),
    ],
    quiz: [
      Q("ماذا يطبع؟ <code>const a=[1,2,3]; const b=a; b.pop(); console.log(a.length);</code>", "What does it print? <code>const a=[1,2,3]; const b=a; b.pop(); console.log(a.length);</code>",
        [["<code>3</code>", "<code>3</code>"], ["<code>2</code>", "<code>2</code>"], ["<code>1</code>", "<code>1</code>"], ["<code>undefined</code>", "<code>undefined</code>"]], 1,
        "<code>b</code> و<code>a</code> يشيران إلى المصفوفة نفسها، فحذف عنصر عبر b يظهر في a ويصبح الطول 2.", "<code>b</code> and <code>a</code> point to the same array, so removing an element through b shows in a and the length becomes 2."),
      Q("ما ناتج <code>[3, 20, 100].sort()</code>؟", "What does <code>[3, 20, 100].sort()</code> return?",
        [["<code>[3, 20, 100]</code>", "<code>[3, 20, 100]</code>"], ["<code>[100, 20, 3]</code>", "<code>[100, 20, 3]</code>"], ["<code>[100, 3, 20]</code>", "<code>[100, 3, 20]</code>"], ["<code>[20, 100, 3]</code>", "<code>[20, 100, 3]</code>"]], 1,
        "بلا دالة مقارنة يرتب <code>sort</code> العناصر كنصوص: \"100\" ثم \"20\" ثم \"3\" فتكون النتيجة <code>[100, 20, 3]</code>. للأرقام نستخدم <code>(a, b) => a - b</code>.", "Without a compare function <code>sort</code> orders elements as strings: \"100\", \"20\", \"3\" (here the printed result is <code>[100, 20, 3]</code> as strings order). For numbers use <code>(a, b) => a - b</code>."),
    ],
  },
  "prg-16": {
    deep: [
      T("الكائن: خصائص وقيم ومرجع واحد", "The object: properties, values and one reference",
        P("الكائن حاوية من أزواج <strong>مفتاح: قيمة</strong>، مثل بطاقة هوية فيها حقول مسمّاة. الوصول بالنقطة <code>user.name</code> أو بالأقواس <code>user[\"name\"]</code> (وهي ضرورية عندما يكون المفتاح في متغير أو يحوي مسافة). قراءة مفتاح غير موجود تعطي <code>undefined</code>.", "An object is a container of <strong>key: value</strong> pairs, like an ID card with named fields. Access with dot <code>user.name</code> or brackets <code>user[\"name\"]</code> (needed when the key is in a variable or contains a space). Reading a missing key gives <code>undefined</code>."),
        K(`const user = { name: "Sara", age: 25, skills: ["js", "css"] };
user.age = 26;                 // update
user.city = "Cairo";           // add
delete user.skills;            // remove
const key = "name";
console.log(user[key]);        // "Sara"
console.log(user.phone);       // undefined
console.log("age" in user);    // true`),
        UL(["الأسطر 2-4: نعدّل الكائن نفسه حتى لو كان معرّفًا بـ <code>const</code>", "Lines 2-4: we mutate the same object even though it is declared with <code>const</code>"], ["<code>user[key]</code> يستخدم قيمة المتغير كاسم للخاصية", "<code>user[key]</code> uses the variable's value as the property name"], ["<code>in</code> يفحص وجود المفتاح لا قيمته", "<code>in</code> checks for the key's existence, not its value"]),
        P("خطأ شائع: قراءة خاصية من قيمة غير موجودة: <code>user.address.street</code> تنهار إذا كان <code>address</code> غير معرّف (TypeError). الحل هو التسلسل الاختياري <code>?.</code>:", "Common bug: reading a property of a missing value: <code>user.address.street</code> crashes if <code>address</code> is undefined (TypeError). The fix is optional chaining <code>?.</code>:"),
        K(`console.log(user.address?.street);        // undefined, no crash
console.log(user.address?.street ?? "n/a"); // "n/a"
// console.log(user.address.street);        // TypeError`)),
      T("الكائنات مراجع ودمج الكائنات والمرور على الخصائص", "Objects are references, merging and iterating keys",
        P("مثل المصفوفات، الكائن يُمرَّر ويُنسخ بالمرجع. <code>b = a</code> لا ينشئ نسخة. للنسخ السطحي استخدم spread <code>{ ...a }</code>، وهو أيضًا يدمج كائنين حيث تفوز القيمة الأخيرة. وللمرور على الخصائص استخدم <code>Object.keys</code> و<code>Object.values</code> و<code>Object.entries</code>.", "Like arrays, objects are passed and copied by reference. <code>b = a</code> creates no copy. For a shallow copy use spread <code>{ ...a }</code>, which also merges two objects where the last value wins. To iterate properties use <code>Object.keys</code>, <code>Object.values</code> and <code>Object.entries</code>."),
        K(`const a = { x: 1, y: 2 };
const b = a;           // same object
b.x = 99;
console.log(a.x);      // 99

const c = { ...a, y: 5, z: 7 };  // copy + override + add
console.log(c);        // { x: 99, y: 5, z: 7 }

for (const [k, v] of Object.entries(c)) {
  console.log(k + "=" + v);
}`),
        P("وفي الدوال: عندما يكون الكائن عمليًا وصفًا لشيء (مستخدم، منتج) استخدمه، وعندما تحتاج قائمة مرتبة من عناصر متشابهة استخدم المصفوفة، وغالبًا نجمع الاثنين: مصفوفة من الكائنات.", "In practice: use an object when it describes one thing (a user, a product), use an array for an ordered list of similar items, and very often combine both: an array of objects.")),
    ],
    interview: [
      I("junior", "ما الفرق بين الوصول بالنقطة والوصول بالأقواس؟", "What is the difference between dot and bracket access?", "<code>obj.name</code> أقصر لكنه يتطلب اسم خاصية ثابتًا وصالحًا. <code>obj[\"name\"]</code> يقبل أي نص أو متغير، فنستخدمه عندما يكون المفتاح ديناميكيًا أو يحتوي على مسافة أو شرطة. كلاهما يعطي النتيجة نفسها للمفاتيح العادية.", "<code>obj.name</code> is shorter but needs a fixed, valid property name. <code>obj[\"name\"]</code> accepts any string or variable, so we use it when the key is dynamic or contains a space or dash. Both give the same result for ordinary keys."),
      I("junior", "ماذا يحدث عند قراءة خاصية غير موجودة؟", "What happens when you read a property that does not exist?", "تعيد <code>undefined</code> دون خطأ. لكن قراءة خاصية من <code>undefined</code> نفسه (مثل <code>a.b.c</code> حيث b غير موجودة) تسبب TypeError. نستخدم <code>?.</code> للحماية ونفحص الوجود بـ <code>in</code> أو <code>Object.hasOwn</code>.", "It returns <code>undefined</code> without an error. But reading a property of <code>undefined</code> itself (like <code>a.b.c</code> where b is missing) throws a TypeError. Use <code>?.</code> for protection and check existence with <code>in</code> or <code>Object.hasOwn</code>."),
      I("mid", "كيف تنسخ كائنًا؟ وما الفرق بين النسخ السطحي والعميق؟", "How do you copy an object, and what is the difference between shallow and deep copy?", "النسخ السطحي <code>{ ...obj }</code> أو <code>Object.assign</code> ينسخ الخصائص الأولى فقط، فالكائنات الداخلية تبقى مشتركة. النسخ العميق <code>structuredClone(obj)</code> ينسخ كل المستويات (دون الدوال). تجنب <code>JSON.parse(JSON.stringify())</code> لأنه يفقد التواريخ والدوال و<code>undefined</code>.", "A shallow copy <code>{ ...obj }</code> or <code>Object.assign</code> copies only the top-level properties, so inner objects stay shared. A deep copy <code>structuredClone(obj)</code> copies all levels (except functions). Avoid <code>JSON.parse(JSON.stringify())</code> because it loses dates, functions and <code>undefined</code>."),
      I("senior", "متى تستخدم <code>Map</code> بدل الكائن العادي؟", "When would you use a <code>Map</code> instead of a plain object?", "عندما تكون المفاتيح غير نصية أو غير معروفة مسبقًا أو كثيرة التغير، فـ <code>Map</code> يقبل أي نوع مفتاح، ويحافظ على ترتيب الإدخال، وله خاصية <code>size</code>، ولا يتعارض مع مفاتيح موروثة مثل <code>toString</code>. الكائن العادي أنسب لبيانات ثابتة الشكل ولـ JSON.", "When keys are non-string, not known in advance, or change frequently: <code>Map</code> accepts any key type, keeps insertion order, has a <code>size</code> property and does not clash with inherited keys like <code>toString</code>. A plain object suits fixed-shape data and JSON."),
    ],
    refs: [
      mdn("Web/JavaScript/Guide/Working_with_objects", "MDN: العمل مع الكائنات", "MDN: Working with objects"),
      mdn("Web/JavaScript/Reference/Operators/Optional_chaining", "MDN: التسلسل الاختياري", "MDN: Optional chaining"),
      jsi("object", "javascript.info: الكائنات", "javascript.info: Objects"),
    ],
    quiz: [
      Q("ماذا يطبع؟ <code>const o = { a: { b: 1 } }; const c = { ...o }; c.a.b = 2; console.log(o.a.b);</code>", "What does it print? <code>const o = { a: { b: 1 } }; const c = { ...o }; c.a.b = 2; console.log(o.a.b);</code>",
        [["<code>1</code>", "<code>1</code>"], ["<code>2</code>", "<code>2</code>"], ["<code>undefined</code>", "<code>undefined</code>"], ["<code>TypeError</code>", "<code>TypeError</code>"]], 1,
        "الـ spread ينسخ سطحيًا: الكائن الداخلي <code>a</code> يبقى مشتركًا بين <code>o</code> و<code>c</code> فيظهر التعديل في الأصل.", "Spread copies shallowly: the inner object <code>a</code> stays shared between <code>o</code> and <code>c</code>, so the change shows in the original."),
      Q("ماذا يعطي؟ <code>const u = { name: \"A\" }; console.log(u.profile?.age ?? \"none\");</code>", "What does it give? <code>const u = { name: \"A\" }; console.log(u.profile?.age ?? \"none\");</code>",
        [["<code>TypeError</code>", "<code>TypeError</code>"], ["<code>undefined</code>", "<code>undefined</code>"], ["<code>\"none\"</code>", "<code>\"none\"</code>"], ["<code>null</code>", "<code>null</code>"]], 2,
        "<code>u.profile</code> غير موجود فيتوقف <code>?.</code> ويعيد <code>undefined</code> دون خطأ، ثم يستبدله <code>??</code> بـ \"none\".", "<code>u.profile</code> is missing so <code>?.</code> short-circuits to <code>undefined</code> with no error, and <code>??</code> then replaces it with \"none\"."),
    ],
  },
};
