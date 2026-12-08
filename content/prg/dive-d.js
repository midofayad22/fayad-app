// Deep-dive layer for the Programming Fundamentals track, lessons 29-31 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const wiki = (path, ar, en) => ({ s: "Wikipedia", u: "https://en.wikipedia.org/wiki/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const jsi = (path, ar, en) => ({ s: "JSI", u: "https://javascript.info/" + path, t: D(ar, en) });

const C29a = pre(`function locate(src, pos) {
  const before = src.slice(0, pos);
  const line = before.split("\\n").length;
  const col = pos - (before.lastIndexOf("\\n") + 1) + 1;
  const text = src.split("\\n")[line - 1];
  return "line " + line + ", col " + col + "\\n" + text + "\\n" + " ".repeat(col - 1) + "^";
}
console.log(locate("let x = 5\\nprint x +", 19));`);
const C29b = pre(`function parseAll(tokens) {
  const errors = [];
  let i = 0;
  while (i < tokens.length) {
    try { i = parseStatement(tokens, i); }
    catch (e) {
      errors.push(e.message);
      while (i < tokens.length && tokens[i].type !== "nl") i++; // skip to the statement boundary
      i++;
    }
  }
  return errors;
}`);
const C30a = pre(`class Env {
  constructor(parent) { this.vars = new Map(); this.parent = parent || null; }
  get(name) {
    if (this.vars.has(name)) return this.vars.get(name);
    if (this.parent) return this.parent.get(name);
    throw new Error("Undefined variable '" + name + "'");
  }
  define(name, value) { this.vars.set(name, value); }
}
const g = new Env(); g.define("x", 1);
const l = new Env(g); l.define("x", 2);
console.log(g.get("x"), l.get("x"));`);
const C30b = pre(`function run(stmts, env, out) {
  for (const s of stmts) {
    if (s.kind === "let") env.set(s.name, ev(s.value, env)); // value first, then store
    else if (s.kind === "print") out.push(ev(s.value, env));
  }
  return out;
}
// "let a = 1" then "let a = a + 1": the right side sees the OLD a`);
const C31a = pre(`const cases = [
  ["2 + 3 * 4", 14],
  ["(2 + 3) * 4", 20],
  ["10 - 4 - 3", 3],
  ["-2 * 3", -6],
];
for (const [src, want] of cases) {
  const got = runFay("print " + src)[0];
  console.log(got === want ? "ok  " : "FAIL", src, got);
}`);
const C31b = pre(`function power() {          // right-associative: 2 ^ 3 ^ 2 = 2 ^ (3 ^ 2)
  const left = unary();
  if (isOp("^")) { next(); return { kind: "bin", op: "^", left, right: power() }; }
  return left;
}
function term() {           // left-associative: 10 - 4 - 3 = (10 - 4) - 3
  let left = power();
  while (isOp("*") || isOp("/") || isOp("%")) {
    const op = next().value;
    left = { kind: "bin", op, left, right: power() };
  }
  return left;
}`);
const Q29a = pre(`const src = "let x = 5\\nprint x +";
const pos = src.length;
const line = src.slice(0, pos).split("\\n").length;
const col = pos - (src.lastIndexOf("\\n", pos - 1) + 1) + 1;
console.log(line, col);`);
const Q30a = C30a;
const Q30b = pre(`let a = 1
let a = a + 1
let b = a * 3
print b`);
const Q31a = pre(`print 2 + 3 * 4 % 5`);

export const DEEP = {
  "prg-29": {
    deep: [
      {
        t: D("من موضع الخطأ إلى رسالة يفهمها المستخدم", "From an error position to a message the user can use"),
        html: D(
          `<p>الدرس يعلّمك أن Tokenizer يحفظ موضع كل رمز وأن الـ Parser يذكره في الرسالة. لكن رقم الموضع الخام مثل 19 لا يفيد من يكتب برنامجًا من عشرة أسطر. الخطوة التالية تحويل الموضع إلى سطر وعمود، وطباعة السطر المعيب مع علامة تحته:</p>${C29a}<p>الدالة تقطع النص قبل الموضع وتعدّ أسطره لتعرف رقم السطر، وتبحث عن آخر <code>\\n</code> لتحسب العمود. الناتج للمثال هو السطر 2 والعمود 10، وهي نقطة نهاية النص بعد العامل <code>+</code> مباشرة. هذا ما تفعله المفسّرات الجادة، وهو يوفر على المستخدم عدّ الحروف بيده.</p><p>تنبيه: الخطأ يُكتشف غالبًا بعد وقوعه بقليل، فالـ Parser لا يعرف أن <code>+</code> ناقصة الطرف حتى يصل إلى النهاية. لذلك قد تشير الرسالة إلى مكان الاكتشاف لا إلى مكان السبب الحقيقي، كقوس لم يُغلق قبل ثلاثة أسطر. اقرأ الرسالة كنقطة بداية للبحث وليست الحكم النهائي.</p>`,
          `<p>The lesson teaches that the tokenizer remembers each token's position and the parser quotes it in the message. But a raw offset such as 19 is no help to someone writing a ten-line program. The next step is turning the offset into a line and column, and printing the offending line with a marker under it:</p>${C29a}<p>The function cuts the text before the position and counts its lines to get the line number, and looks for the last <code>\\n</code> to compute the column. For the example the result is line 2, column 10, which is the end of the text just after the <code>+</code> operator. This is what serious interpreters do, and it saves the user from counting characters by hand.</p><p>Caution: an error is usually detected a little after it happens, since the parser does not know the <code>+</code> is missing its right side until it reaches the end. So the message may point to where the problem was found, not to its real cause, such as a bracket left unclosed three lines earlier. Read the message as a starting point for the search, not the final verdict.</p>`
        ),
      },
      {
        t: D("الاستمرار بعد الخطأ الأول: التعافي بالمزامنة", "Carrying on after the first error: synchronising recovery"),
        html: D(
          `<p>مفسّرنا يتوقف عند أول خطأ برمي استثناء، وهذا مناسب لسطر واحد. أما المحرّرات والمترجمات الكبيرة فتريد عرض عدة أخطاء دفعة واحدة. الحيلة المعروفة هي «التعافي بالمزامنة»: عند الخطأ تسجّل الرسالة ثم تتخطى الرموز حتى حد العبارة التالية وتستأنف:</p>${C29b}<p>الحلقة الداخلية تتجاهل ما تبقى من العبارة المعطوبة، فيبدأ التحليل من السطر التالي بحالة نظيفة. من دونها قد يكمل الـ Parser من منتصف عبارة فيولّد سلسلة أخطاء وهمية ناتجة عن الخطأ الأول وحده.</p><p>القيد أن الرسائل اللاحقة أقل موثوقية من الأولى. لذلك تعرض الأدوات عادة الأولى بوضوح وتلمّح إلى ما بعدها. وإن كان للغتك فاصل عبارات واضح كالسطر الجديد أو الفاصلة المنقوطة فالمزامنة سهلة، وهذا أحد أسباب وجود تلك الفواصل في اللغات.</p>`,
          `<p>Our interpreter stops at the first error by throwing an exception, which suits a single line. Editors and large compilers want to show several errors at once. The well-known trick is "synchronising recovery": on an error you record the message, then skip tokens up to the next statement boundary and resume:</p>${C29b}<p>The inner loop discards what is left of the broken statement, so parsing restarts at the next line in a clean state. Without it the parser might continue from the middle of a statement and produce a chain of phantom errors caused by the first one alone.</p><p>The limit is that later messages are less reliable than the first. That is why tools usually show the first clearly and only hint at the rest. If your language has a clear statement separator such as a newline or a semicolon, synchronising is easy, which is one reason such separators exist in languages.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين خطأ نحوي وخطأ وقت التشغيل؟", "What is the difference between a syntax error and a runtime error?"), a: D("الخطأ النحوي يُكتشف قبل التنفيذ لأن الشيفرة لا تطابق قواعد اللغة، كقوس ناقص. أما خطأ وقت التشغيل فيظهر أثناء التنفيذ رغم أن الشيفرة سليمة نحويًا، كاستخدام متغير غير معرّف أو القسمة على صفر في لغة تمنعها.", "A syntax error is found before execution because the code does not match the grammar, such as a missing bracket. A runtime error appears during execution even though the code is grammatical, such as using an undefined variable or dividing by zero in a language that forbids it.") },
      { lv: "junior", q: D("لماذا نخزّن موضع كل Token؟", "Why do we store the position of every token?"), a: D("لأن المراحل اللاحقة تحتاجه لتقول للمستخدم أين المشكلة. بعد أن يتحول النص إلى رموز يضيع موقعها الأصلي، فإن لم يُحفظ مع الرمز فلن تقدر رسائل الـ Parser والمفسّر إلا على قول إن هناك خطأ دون تحديد مكانه.", "Because later stages need it to tell the user where the problem is. Once text becomes tokens its original location is lost, so unless it is saved with the token, the parser and interpreter can only say that an error exists without saying where.") },
      { lv: "mid", q: D("لماذا يشير الخطأ أحيانًا إلى سطر بعيد عن السبب الحقيقي؟", "Why does an error sometimes point at a line far from its real cause?"), a: D("لأن الـ Parser لا يعرف أن شيئًا ناقص إلا حين يصادف رمزًا لا يتوقعه. قوس مفتوح في السطر الأول يبقى مقبولًا حتى يصل إلى نهاية الملف، فيُبلَّغ الخطأ هناك. الحل أن تبحث عن الأقواس والفواصل غير المتوازنة قبل الموضع المذكور.", "Because the parser only knows something is missing when it meets a token it does not expect. A bracket opened on line one stays acceptable until the parser reaches the end of the file, so the error is reported there. The fix is to look for unbalanced brackets and separators before the reported position.") },
      { lv: "mid", q: D("ما التعافي من الأخطاء في الـ Parser ولماذا نحتاجه؟", "What is error recovery in a parser and why do we need it?"), a: D("هو أن يتجاوز الـ Parser الخطأ ويتابع التحليل ليكشف أخطاء أخرى في المرة نفسها بدل التوقف عند الأول. نحتاجه في المحرّرات لأن المستخدم لا يريد دورة تشغيل لكل خطأ. الأسلوب الشائع تخطي الرموز حتى حد العبارة التالية.", "It is when the parser gets past an error and keeps analysing so it can find further errors in the same run instead of stopping at the first. We need it in editors because users do not want a run cycle for every single error. The common approach is skipping tokens up to the next statement boundary.") },
      { lv: "senior", q: D("كيف تصمّم رسائل خطأ جيدة للمفسّر؟", "How do you design good error messages for an interpreter?"), a: D("أذكر المتوقع والموجود معًا، والسطر والعمود، وأعرض السطر المعيب مع علامة. أتجنب مصطلحات الـ Parser الداخلية في الرسالة، وأجعل صياغة الرسائل موحّدة ويمكن اختبارها آليًا. وأضيف اقتراحًا حين يكون السبب شبه مؤكد، كقوس ناقص عند نهاية الملف.", "I state both what was expected and what was found, plus line and column, and show the offending line with a marker. I avoid internal parser jargon in the message, keep wording consistent and testable by machine, and add a suggestion when the cause is nearly certain, such as a missing bracket at the end of a file.") },
    ],
    refs: [
      wiki("Syntax_error", "الخطأ النحوي في ويكيبيديا", "Syntax error on Wikipedia"),
      mdn("Web/JavaScript/Reference/Global_Objects/SyntaxError", "SyntaxError في MDN", "SyntaxError on MDN"),
      jsi("try-catch", "معالجة الأخطاء في javascript.info", "Error handling on javascript.info"),
    ],
    quiz: [
      Q(`ما الناتج المطبوع؟${Q29a}`, `What is printed?${Q29a}`, [["<code>2 9</code>", "<code>2 9</code>"], ["<code>2 10</code>", "<code>2 10</code>"], ["<code>1 19</code>", "<code>1 19</code>"], ["<code>2 11</code>", "<code>2 11</code>"]], 1, "النص 19 حرفًا: التسعة الأولى للسطر الأول و<code>\\n</code> ثم تسعة في السطر الثاني. الموضع 19 بعد آخر حرف، أي العمود العاشر من السطر 2.", "The text is 19 characters: nine on line one, the <code>\\n</code>, then nine on line two. Position 19 is just after the last character, which is column 10 of line 2."),
      Q("أي مرحلة في خط FAY ترفض البرنامج <code>let = 5</code> وبأي نوع من الأخطاء؟", "Which stage of the FAY pipeline rejects the program <code>let = 5</code>, and with what kind of error?", [["الـ Tokenizer، خطأ معجمي", "The tokenizer, a lexical error"], ["الـ Parser، خطأ نحوي", "The parser, a syntax error"], ["المفسّر، خطأ وقت تشغيل", "The interpreter, a runtime error"], ["لا أحد، فهي تُنفَّذ بنجاح", "None, it runs successfully"]], 1, "كل رمز فيها مقبول للـ Tokenizer (كلمة وعلامة يساوي وعدد). لكن الـ Parser يتوقع اسمًا بعد <code>let</code> فيرفض، وهذا خطأ في البنية أي نحوي.", "Every symbol in it is acceptable to the tokenizer (a word, an equals sign and a number). But the parser expects a name after <code>let</code> and rejects it, which is a structural, that is syntax, error."),
    ],
  },
  "prg-30": {
    deep: [
      {
        t: D("البيئات المتداخلة وحجب الأسماء", "Nested environments and shadowing"),
        html: D(
          `<p>الدرس يستخدم بيئة واحدة تخزّن المتغيرات. لكن اللغات التي فيها دوال أو كتل تحتاج سلسلة من البيئات: كل نطاق له جدوله الخاص ورابط إلى النطاق المحيط. البحث يبدأ من الأقرب ويصعد حتى يجد الاسم أو ينتهي بخطأ:</p>${C30a}<p>الناتج <code>1 2</code>: الاسم <code>x</code> في البيئة الداخلية يحجب (shadows) الخارجية دون أن يغيّرها. وإن طلبت اسمًا غير موجود في الداخلية فستجده في الأب. هذه هي آلية النطاق المعجمي (lexical scope) التي تعمل بها JavaScript وغيرها.</p><p>لو أردت إضافة كتل أو دوال إلى FAY فلن تغيّر المفسّر كثيرًا: تنشئ <code>new Env(current)</code> عند الدخول وتتخلى عنها عند الخروج، فتختفي متغيراتها المحلية تلقائيًا. لاحظ أن هذا يفصل بين <code>define</code> التي تنشئ في النطاق الحالي فقط، وبين التعيين على اسم موجود الذي يجب أن يبحث صعودًا.</p>`,
          `<p>The lesson uses one environment that stores the variables. But languages with functions or blocks need a chain of environments: each scope has its own table and a link to the enclosing scope. Lookup starts from the nearest and climbs until it finds the name or ends in an error:</p>${C30a}<p>The output is <code>1 2</code>: the name <code>x</code> in the inner environment shadows the outer one without changing it. If you ask for a name missing from the inner one, it is found in the parent. This is the lexical scope mechanism by which JavaScript and others work.</p><p>If you wanted to add blocks or functions to FAY you would barely change the interpreter: create <code>new Env(current)</code> on entry and drop it on exit, and its local variables vanish automatically. Notice that this separates <code>define</code>, which creates in the current scope only, from assigning to an existing name, which must search upward.</p>`
        ),
      },
      {
        t: D("ترتيب التقييم في عبارة let", "Evaluation order inside a let statement"),
        html: D(
          `<p>عبارة <code>let</code> تفعل أمرين: تقيّم الطرف الأيمن ثم تخزّن النتيجة. الترتيب مهم لأن الطرف الأيمن قد يشير إلى الاسم نفسه. انظر إلى منفّذ العبارات المبسّط:</p>${C30b}<p>لأن القيمة تُحسب أولًا بالبيئة الحالية، فإن <code>let a = a + 1</code> تقرأ <code>a</code> القديمة ثم تكتب الجديدة فوقها. وإن لم تكن <code>a</code> معرّفة سابقًا فالتقييم يرمي خطأ «Undefined variable» قبل أن يصل إلى التخزين، ولا يبقى في البيئة أثر للمحاولة الفاشلة.</p><p>كذلك تُجمع مخرجات <code>print</code> في مصفوفة بدل الطباعة المباشرة، وهذا يجعل المفسّر دالة نقية تقريبًا: النص يدخل والمخرجات تخرج، فيسهل اختباره آليًا كما في درس المشروع النهائي. والخطأ في منتصف البرنامج يوقف التنفيذ لكن المخرجات السابقة تبقى متاحة للتشخيص.</p>`,
          `<p>A <code>let</code> statement does two things: it evaluates the right side, then stores the result. The order matters because the right side may mention the very same name. Look at the simplified statement runner:</p>${C30b}<p>Because the value is computed first in the current environment, <code>let a = a + 1</code> reads the old <code>a</code> and then writes the new one over it. If <code>a</code> was not defined before, evaluation throws an "Undefined variable" error before reaching the storing step, and the failed attempt leaves no trace in the environment.</p><p>Also, <code>print</code> output is collected in an array instead of printed directly, which makes the interpreter nearly a pure function: text goes in and output comes out, so it is easy to test automatically as in the final project lesson. An error mid-program stops execution, but earlier output stays available for diagnosis.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما البيئة (Environment) في المفسّر؟", "What is the environment in an interpreter?"), a: D("هي الجدول الذي يربط أسماء المتغيرات بقيمها الحالية أثناء التنفيذ. عبارة التعريف تضيف إليه، وتعبير المتغير يقرأ منه، فإن لم يوجد الاسم رمى المفسّر خطأ. هي ذاكرة اللغة بين العبارات.", "It is the table that maps variable names to their current values during execution. A definition statement adds to it and a variable expression reads from it, and if the name is missing the interpreter throws an error. It is the language's memory between statements.") },
      { lv: "junior", q: D("ما الفرق بين التعبير والعبارة؟", "What is the difference between an expression and a statement?"), a: D("التعبير له قيمة يمكن استخدامها داخل تعبير آخر، مثل <code>2 + 3</code>. العبارة تنفّذ فعلًا كالتخزين أو الطباعة ولا يُنتظر منها قيمة. هذا التمييز يبسّط المفسّر لأن الأولى تُرجع قيمة والثانية تغيّر الحالة أو المخرجات.", "An expression has a value that can be used inside another expression, such as <code>2 + 3</code>. A statement performs an action like storing or printing and is not expected to give a value. This split simplifies the interpreter because the first returns a value while the second changes state or output.") },
      { lv: "mid", q: D("كيف تعمل دالة evaluate التكرارية على الشجرة؟", "How does a recursive evaluate function work on the tree?"), a: D("تفحص نوع العقدة: الورقة (عدد) تُرجع قيمتها، والمتغير يُجلب من البيئة، والعقدة الثنائية تقيّم ابنيها بنداءين تكراريين ثم تطبق العامل على النتيجتين. يتم التقييم من الأعمق إلى الأعلى، فتتحقق الأولوية من شكل الشجرة نفسه.", "It checks the node kind: a leaf (number) returns its value, a variable is fetched from the environment, and a binary node evaluates its two children with two recursive calls then applies the operator to the results. Evaluation goes deepest first, so precedence comes from the shape of the tree itself.") },
      { lv: "mid", q: D("ماذا يحدث للمتغيرات المحلية عند الخروج من نطاق؟", "What happens to local variables when you leave a scope?"), a: D("إن كانت لكل نطاق بيئته الخاصة فتُهمَل تلك البيئة عند الخروج فتختفي متغيراتها دون عمل إضافي، وتبقى بيئة الأب كما هي. الاستثناء هو الإغلاق (closure) الذي يحتفظ بمرجع للبيئة فتبقى حية ما دامت الدالة قابلة للاستدعاء.", "If each scope has its own environment, that environment is discarded on exit and its variables vanish with no extra work, while the parent environment stays as it is. The exception is a closure, which keeps a reference to the environment so it stays alive as long as the function can be called.") },
      { lv: "senior", q: D("ما عيوب مفسّر يمشي على الشجرة مقارنة بآلة افتراضية للبايت كود؟", "What are the drawbacks of a tree-walking interpreter compared to a bytecode VM?"), a: D("المشي على الشجرة سهل الكتابة والتتبع لكنه أبطأ: كل عقدة نداء دالة وفحص نوع، وتوزيع الذاكرة مبعثر. البايت كود يحوّل الشجرة مرة واحدة إلى تعليمات خطية مدمجة تنفَّذ في حلقة ضيقة، فيحسّن الأداء ويسهّل التحسينات، لكن بكلفة تعقيد المترجم.", "Tree walking is easy to write and trace but slower: every node costs a function call and a type check, and memory is scattered. Bytecode converts the tree once into compact linear instructions run in a tight loop, which improves speed and enables optimisation, at the cost of a more complex compiler.") },
    ],
    refs: [
      wiki("Scope_(computer_science)", "النطاق في علوم الحاسوب على ويكيبيديا", "Scope (computer science) on Wikipedia"),
      wiki("Interpreter_(computing)", "المفسّر على ويكيبيديا", "Interpreter (computing) on Wikipedia"),
      mdn("Web/JavaScript/Reference/Global_Objects/Map", "Map في MDN", "Map on MDN"),
    ],
    quiz: [
      Q(`ما الناتج المطبوع؟${Q30a}`, `What is printed?${Q30a}`, [["<code>2 2</code>", "<code>2 2</code>"], ["<code>1 1</code>", "<code>1 1</code>"], ["<code>1 2</code>", "<code>1 2</code>"], ["<code>2 1</code>", "<code>2 1</code>"]], 2, "<code>l.define</code> تكتب في جدول <code>l</code> فقط، فتحجب الاسم دون تعديل <code>g</code>. فالقراءة من <code>g</code> تعطي 1 ومن <code>l</code> تعطي 2.", "<code>l.define</code> writes only into the table of <code>l</code>, shadowing the name without modifying <code>g</code>. So reading from <code>g</code> gives 1 and from <code>l</code> gives 2."),
      Q(`ماذا يطبع هذا البرنامج بلغة FAY؟${Q30b}`, `What does this FAY program print?${Q30b}`, [["<code>3</code>", "<code>3</code>"], ["<code>6</code>", "<code>6</code>"], ["<code>4</code>", "<code>4</code>"], ["خطأ: <code>a</code> معرّف مرتين", "An error: <code>a</code> is defined twice"]], 1, "السطر الثاني يقيّم <code>a + 1</code> بالقيمة القديمة 1 فيخزّن 2 مكانها، ثم <code>b = 2 * 3 = 6</code>. إعادة التعريف مسموحة هنا وتستبدل القيمة.", "The second line evaluates <code>a + 1</code> with the old value 1 and stores 2 in its place, then <code>b = 2 * 3 = 6</code>. Redefinition is allowed here and replaces the value."),
    ],
  },
  "prg-31": {
    deep: [
      {
        t: D("اختبار الخط كاملًا بجدول حالات", "Testing the whole pipeline with a table of cases"),
        html: D(
          `<p>بعد أن اكتمل الخط من النص إلى المخرجات، كيف تتأكد أنك لم تكسر شيئًا عند كل تعديل؟ الجواب اختبارات صغيرة على شكل جدول: كل صف نص مصدري والنتيجة المتوقعة، وحلقة واحدة تشغّلها كلها:</p>${C31a}<p>الحالات تغطي ما يخطئ فيه الجميع: الأولوية بين الضرب والجمع، وتأثير الأقواس، واتجاه التجميع في الطرح، والسالب الأحادي. وكل خطأ تجده لاحقًا يجب أن يتحول إلى صف جديد في الجدول كي لا يعود، وهذا هو اختبار الانحدار (regression test).</p><p>أضف أيضًا حالات تتوقع فشلًا: نص مثل <code>3 $ 4</code> يجب أن يرمي رسالة معينة. اختبار رسائل الأخطاء يحمي تجربة المستخدم كما يحمي الاختبار الإيجابي النتائج. وبما أن <code>runFay</code> دالة تأخذ نصًا وتُرجع مخرجات، فلا تحتاج إلى متصفح أو واجهة لاختبارها.</p>`,
          `<p>Once the pipeline is complete from text to output, how do you make sure you broke nothing on each change? The answer is small tests in table form: each row a source text and its expected result, and one loop runs them all:</p>${C31a}<p>The cases cover what everyone gets wrong: precedence between multiplication and addition, the effect of brackets, the direction of grouping in subtraction, and unary minus. Every bug you find later should become a new row in the table so it never returns, which is a regression test.</p><p>Also add cases that expect failure: a text such as <code>3 $ 4</code> should throw a specific message. Testing error messages protects the user experience just as the positive tests protect results. And since <code>runFay</code> is a function that takes text and returns output, you need no browser or interface to test it.</p>`
        ),
      },
      {
        t: D("توسيع اللغة: عامل أُسّي يجمّع من اليمين", "Extending the language: a right-associative power operator"),
        html: D(
          `<p>أفضل تمرين بعد الانتهاء هو إضافة ميزة. خذ عامل الأس <code>^</code>. مشكلته أنه يُجمَّع من اليمين: <code>2 ^ 3 ^ 2</code> تعني <code>2 ^ (3 ^ 2)</code> أي 512 وليس 64. بينما الطرح والقسمة يُجمَّعان من اليسار. الفرق كله في شكل دالة التحليل:</p>${C31b}<p>في <code>term</code> حلقة <code>while</code> تلفّ الشجرة إلى اليسار: كل عملية جديدة تأخذ ما سبقها ابنًا أيسر. في <code>power</code> نداء تكراري لنفسها للطرف الأيمن، فتتشكل الشجرة مائلة إلى اليمين. والمستوى الأعلى أولوية يوضع أعمق في سلسلة الدوال، لذا تستدعيه <code>term</code> لا العكس.</p><p>الخطوات الأخرى لا تتغير: يضيف الـ Tokenizer الرمز <code>^</code> إلى نمط العوامل، ويضيف المفسّر حالة في <code>switch</code> تستخدم <code>Math.pow</code> أو <code>**</code>. هكذا ترى أن كل مرحلة مسؤولة عن شيء واحد، وإضافة ميزة تمس كل مرحلة بقدر بسيط.</p>`,
          `<p>The best exercise after finishing is adding a feature. Take the power operator <code>^</code>. Its catch is that it groups from the right: <code>2 ^ 3 ^ 2</code> means <code>2 ^ (3 ^ 2)</code>, which is 512 and not 64. Subtraction and division, by contrast, group from the left. The whole difference lies in the shape of the parsing function:</p>${C31b}<p>In <code>term</code> a <code>while</code> loop wraps the tree to the left: each new operation takes what came before as its left child. In <code>power</code> a recursive call to itself handles the right side, so the tree leans to the right. The higher-precedence level sits deeper in the chain of functions, so <code>term</code> calls it and not the other way round.</p><p>The other steps hardly change: the tokenizer adds the <code>^</code> symbol to the operator pattern, and the interpreter adds a <code>switch</code> case using <code>Math.pow</code> or <code>**</code>. You see that each stage is responsible for one thing, and adding a feature touches every stage by a small amount.</p>`
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما المراحل الخمس في لغة FAY وما الذي ينتقل بينها؟", "What are the five stages of the FAY language and what passes between them?"), a: D("النص المصدري يدخل الـ Tokenizer فيخرج مصفوفة رموز مع مواضعها، فيحوّلها الـ Parser إلى شجرة AST، ثم يمشي المفسّر على الشجرة مع بيئة المتغيرات ويُنتج المخرجات. كل مرحلة تأخذ ناتج التي قبلها فقط.", "The source text enters the tokenizer, which outputs an array of tokens with positions; the parser turns them into an AST; then the interpreter walks the tree with a variable environment and produces output. Each stage takes only the output of the one before it.") },
      { lv: "junior", q: D("لماذا نفصل المراحل بدل كتابة كل شيء في دالة واحدة؟", "Why separate the stages instead of writing everything in one function?"), a: D("لأن كل مرحلة تحل مشكلة واحدة ويمكن اختبارها وتصحيحها وحدها. الفصل يسهّل تتبع الخطأ لأنك تعرف المرحلة المسؤولة، ويسمح بتغيير جزء كاستبدال المفسّر بمترجم دون إعادة كتابة الباقي.", "Because each stage solves one problem and can be tested and debugged alone. Separation makes errors easier to trace since you know which stage is responsible, and lets you change one part, such as replacing the interpreter with a compiler, without rewriting the rest.") },
      { lv: "mid", q: D("كيف تتحكم الأولوية والتجميع في شكل الشجرة؟", "How do precedence and associativity control the shape of the tree?"), a: D("الأولوية تحدد أي عامل يكون أعمق في الشجرة فيُنفَّذ أولًا، وتُنفَّذ بترتيب دوال التحليل من الأضعف إلى الأقوى. التجميع يحدد اتجاه التدرج حين تتساوى الأولوية: حلقة تنتج شجرة يسارية، ونداء تكراري للطرف الأيمن ينتج شجرة يمينية.", "Precedence decides which operator sits deeper in the tree and so runs first, and is implemented by ordering parse functions from weakest to strongest. Associativity decides the direction of growth when precedence ties: a loop yields a left-leaning tree, and a recursive call for the right side yields a right-leaning one.") },
      { lv: "mid", q: D("ما أنواع الاختبارات التي تضعها لمفسّر لغة جديدة؟", "What kinds of tests would you write for a new language interpreter?"), a: D("جدول حالات يغطي كل عامل والأولوية والأقواس والمتغيرات، واختبارات خطأ تتحقق من الرسالة والموضع، واختبارات انحدار لكل علة سابقة. كذلك برامج كاملة صغيرة تتحقق من المخرجات النهائية، لأن الخطأ قد يظهر من تفاعل المراحل لا من مرحلة واحدة.", "A table of cases covering every operator, precedence, brackets and variables; error tests that check the message and position; and regression tests for every past bug. Also small whole programs that check final output, since a bug can come from the interaction of stages rather than a single stage.") },
      { lv: "senior", q: D("ماذا تحتاج لإضافة الدوال إلى FAY؟", "What would you need to add functions to FAY?"), a: D("في الـ Parser عبارات تعريف ونداء، وفي الشجرة عقدتان جديدتان. في المفسّر قيمة دالة تحمل المعاملات والجسم والبيئة التي عُرّفت فيها، وبيئة جديدة لكل نداء ابنة لتلك البيئة. وتحتاج إلى عبارة إرجاع تُنفَّذ بآلية خروج، وحدًّا لعمق الاستدعاءات لمنع التكرار اللانهائي.", "In the parser, definition and call syntax; in the tree, two new node kinds. In the interpreter, a function value that carries the parameters, the body and the environment it was defined in, and a fresh environment per call that is a child of that one. You also need a return statement handled by an exit mechanism, and a call-depth limit to stop infinite recursion.") },
    ],
    refs: [
      wiki("Recursive_descent_parser", "المحلل التنازلي التكراري على ويكيبيديا", "Recursive descent parser on Wikipedia"),
      wiki("Abstract_syntax_tree", "شجرة التركيب المجردة على ويكيبيديا", "Abstract syntax tree on Wikipedia"),
      mdn("Web/JavaScript/Reference/Operators/Operator_precedence", "أولوية العوامل في MDN", "Operator precedence on MDN"),
    ],
    quiz: [
      Q(`بأولوية العوامل المعتادة (الضرب والقسمة والباقي أقوى من الجمع والطرح، وكلها تُجمَّع من اليسار) ما الذي يطبعه هذا؟${Q31a}`, `With the usual operator precedence (multiply, divide and remainder bind tighter than add and subtract, all grouping from the left), what does this print?${Q31a}`, [["<code>0</code>", "<code>0</code>"], ["<code>14</code>", "<code>14</code>"], ["<code>4</code>", "<code>4</code>"], ["<code>2</code>", "<code>2</code>"]], 2, "<code>*</code> و<code>%</code> بالمستوى نفسه من اليسار: <code>(3 * 4) % 5 = 12 % 5 = 2</code>، ثم <code>2 + 2 = 4</code>. الناتج 0 يأتي من جمع أولًا خطأً، و14 من تقديم <code>4 % 5</code>.", "<code>*</code> and <code>%</code> are on the same level, from the left: <code>(3 * 4) % 5 = 12 % 5 = 2</code>, then <code>2 + 2 = 4</code>. The result 0 comes from wrongly adding first, and 14 from doing <code>4 % 5</code> first."),
      Q("لتحليل <code>2 ^ 3 ^ 2</code> كـ <code>2 ^ (3 ^ 2)</code>، أي تغيير في دالة التحليل صحيح؟", "To parse <code>2 ^ 3 ^ 2</code> as <code>2 ^ (3 ^ 2)</code>, which change in the parse function is right?", [["استخدام حلقة <code>while</code> تأخذ ما سبق ابنًا أيسر", "Use a <code>while</code> loop that takes what came before as the left child"], ["أن يستدعي الطرف الأيمن الدالة نفسها تكراريًا", "Let the right operand call the same function recursively"], ["تقييم الطرف الأيمن في المفسّر قبل الأيسر", "Evaluate the right operand before the left one in the interpreter"], ["إعطاء <code>^</code> أولوية أقل من <code>+</code>", "Give <code>^</code> a lower precedence than <code>+</code>"]], 1, "النداء التكراري للطرف الأيمن يلتهم <code>3 ^ 2</code> أولًا فتميل الشجرة يمينًا. الحلقة تعطي تجميعًا يساريًا، وترتيب التقييم لا يغيّر شكل الشجرة، والأولوية مسألة مختلفة عن الاتجاه.", "The recursive call for the right operand swallows <code>3 ^ 2</code> first, so the tree leans right. A loop gives left grouping, evaluation order does not change the tree shape, and precedence is a different matter from direction."),
    ],
  },
};
