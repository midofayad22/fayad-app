// Deep-dive layer for the Programming Fundamentals track, lessons 26-28 (tokenizer, parser, calculator project). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const wiki = (path, ar, en) => ({ s: "Wikipedia", u: "https://en.wikipedia.org/wiki/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const jsi = (path, ar, en) => ({ s: "JSI", u: "https://javascript.info/" + path, t: D(ar, en) });

const C26a = pre(`function tokenize(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const two = src.slice(i, i + 2);
    if (two === "<=" || two === ">=" || two === "==") { out.push(two); i += 2; }
    else if ("<>=+-*/()".includes(src[i])) { out.push(src[i]); i++; }
    else if (src[i] === " ") i++;
    else throw new Error("Unexpected '" + src[i] + "' at " + i);
  }
  return out;
}
console.log(tokenize("a<=b".replace("a", "1").replace("b", "2")));`);
const C26b = pre(`const re = /\\s*(?:(\\d+(?:\\.\\d+)?)|([-+*/()]))/y;
function tokenize(src) {
  const out = [];
  re.lastIndex = 0;
  while (re.lastIndex < src.length) {
    const start = re.lastIndex;
    const m = re.exec(src);
    if (!m) throw new Error("Bad input at " + start);
    out.push(m[1] ? { t: "num", v: Number(m[1]) } : { t: "op", v: m[2] });
  }
  return out;
}`);
const C27a = pre(`// left-recursive loop: 10 - 4 - 3
let node = { num: 10 };
for (const n of [4, 3]) node = { op: "-", left: node, right: { num: n } };
// ((10 - 4) - 3) = 3

// right-recursive call: wrong for "-"
function sub(t) {
  const l = t.shift();
  if (t[0] === "-") { t.shift(); return l - sub(t); }
  return l;
}
console.log(sub([10, "-", 4, "-", 3])); // 10 - (4 - 3)`);
const C27b = pre(`const BP = { "+": [10, 11], "-": [10, 11], "*": [20, 21], "^": [31, 30] };
function parseExpr(t, min = 0) {
  let left = { num: t.shift() };
  while (t.length && BP[t[0]][0] >= min) {
    const op = t.shift();
    const right = parseExpr(t, BP[op][1]);
    left = { op, left, right };
  }
  return left;
}
// 2 ^ 3 ^ 2 builds 2 ^ (3 ^ 2) = 512`);
const C28a = pre(`const cases = [
  ["2 + 3 * 4", 14],
  ["(2 + 3) * 4", 20],
  ["10 - 4 - 3", 3],
  ["100 / 10 / 5", 2],
  ["7 % 4 * 3", 9],
];
for (const [src, want] of cases) {
  const got = calc(src);
  console.log(got === want ? "ok  " : "FAIL", src, "=>", got);
}`);
const C28b = pre(`// factor := "-" factor | NUMBER | "(" expression ")"
function factor() {
  if (peek() === "-") { next(); return { op: "neg", arg: factor() }; }
  if (peek() === "(") { next(); const e = expression(); next(); return e; }
  return { num: Number(next()) };
}
// in evaluate:
// if (node.op === "neg") return -evaluate(node.arg);
const r = evaluate(parseText("1 / (2 - 2)"));
if (!Number.isFinite(r)) throw new Error("Math error");`);
const Q26a = pre(`console.log(JSON.stringify("1.5.2".match(/\\d+(?:\\.\\d+)?/g)));`);
const Q26b = pre(`console.log("a<=b".match(/[a-z]+|<|<=|=/g));`);
const Q27a = pre(`function sub(t) {
  const l = t.shift();
  if (t[0] === "-") { t.shift(); return l - sub(t); }
  return l;
}
console.log(sub([10, "-", 4, "-", 3]));`);
const Q27b = pre(`// AST of: 1 + 2 * 3 - 4
// ((1 + (2 * 3)) - 4)`);
const Q28a = pre(`// grammar: factor := "-" factor | NUMBER | "(" expression ")"
// expression: -2 * 3 - -4`);
const Q28b = pre(`const r = evaluate(parseText("1 / (2 - 2)"));
console.log(r);`);

export const DEEP = {
  "prg-26": {
    deep: [
      {
        t: D("أطول تطابق وحرف النظر الأمامي", "Longest match and one-character lookahead"),
        html: D(
          `<p>الدرس قطّع الأحرف إلى أعداد وعوامل من حرف واحد. لكن اللغات الحقيقية فيها رموز من حرفين مثل <code>&lt;=</code>. القاعدة المتّبعة اسمها <strong>أطول تطابق</strong> (maximal munch): جرّب الرمز الأطول أولًا، ولا تقبل الأقصر إلا إن فشل. بدونها يُقطَّع <code>&lt;=</code> إلى <code>&lt;</code> ثم <code>=</code> فيتغير المعنى كليًا:</p>${C26a}<p>الـ Tokenizer هنا يقرأ حرفين بالنظر إلى <code>src.slice(i, i + 2)</code> من غير أن يستهلك شيئًا قبل التأكد، وهذا هو "النظر الأمامي". وكذلك الأعداد: <code>3.5</code> يجب أن تبقى رمزًا واحدًا، فبعد النقطة نتأكد أن رقمًا يليها قبل أن نكمل القراءة. أخيرًا لاحظ أن الخطأ يحمل الموضع <code>i</code>، فلا تتخلَّ عنه حين تعقّد الخوارزمية.</p>`,
          `<p>The lesson split characters into numbers and one-character operators. Real languages also have two-character symbols such as <code>&lt;=</code>. The usual rule is called <strong>maximal munch</strong>: try the longest symbol first and accept a shorter one only if that fails. Without it, <code>&lt;=</code> is cut into <code>&lt;</code> then <code>=</code>, which changes the meaning entirely:</p>${C26a}<p>The tokenizer here reads two characters by peeking with <code>src.slice(i, i + 2)</code> without consuming anything until it is sure, which is what "lookahead" means. Numbers follow the same idea: <code>3.5</code> must stay one token, so after the dot we check that a digit follows before reading on. Finally, notice that the error carries the position <code>i</code>; do not drop it as the algorithm grows more complicated.</p>`,
        ),
      },
      {
        t: D("Tokenizer بتعبير نمطي لاصق مع تتبّع الموضع", "A sticky-regex tokenizer that tracks position"),
        html: D(
          `<p>استخدام <code>match(/.../g)</code> كما في مثال الدرس قصير لكنه يتجاهل بصمت أي حرف لا يطابق. البديل الأدق هو العلَم <code>y</code> (sticky) الذي يُلزم التطابق أن يبدأ تمامًا عند <code>lastIndex</code>، فإن لم يوجد تطابق عرفنا فورًا الموضع الخاطئ:</p>${C26b}<p>كل مجموعة التقاط ترمز لنوع: الأولى للعدد، الثانية للعامل. والمسافات تُبتلع في بداية النمط بـ <code>\\s*</code>. العيب الوحيد أن مسافات نهاية النص قد تُحدث خطأً زائفًا، فعالجها بقص النص قبل البدء. هذا الأسلوب هو أساس مولّدات الـ lexer الكبيرة: قائمة أنماط مرتبة، يُجرَّب كل منها عند الموضع الحالي.</p>`,
          `<p>Using <code>match(/.../g)</code> as in the lesson example is short but silently skips any character that does not match. The more precise alternative is the <code>y</code> (sticky) flag, which forces a match to start exactly at <code>lastIndex</code>, so when nothing matches we know the offending position immediately:</p>${C26b}<p>Each capture group stands for a type: the first for numbers, the second for operators. Whitespace is swallowed at the start of the pattern by <code>\\s*</code>. The one drawback is that trailing spaces at the end of the text can cause a false error, so trim the text before starting. This style is the basis of large lexer generators: an ordered list of patterns, each tried at the current position.</p>`,
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين الـ Lexer والـ Parser؟", "What is the difference between a lexer and a parser?"), a: D("الـ Lexer يعمل على الأحرف وينتج قائمة رموز بنوع وقيمة، ولا يعرف شيئًا عن الأقواس المتوازنة أو الأولوية. الـ Parser يعمل على الرموز وينتج شجرة تمثل البنية. فصلهما يبسّط كل مرحلة ويجعل رسائل الخطأ أوضح، لأن الخطأ المعجمي يختلف عن الخطأ النحوي.", "The lexer works on characters and produces a list of tokens with a type and a value; it knows nothing about balanced brackets or precedence. The parser works on tokens and produces a tree representing structure. Separating them simplifies each stage and makes error messages clearer, because a lexical error differs from a syntax error.") },
      { lv: "junior", q: D("لماذا لا نكتفي بـ <code>split(\" \")</code> لتقطيع التعبير؟", "Why is <code>split(\" \")</code> not enough to tokenize an expression?"), a: D("لأن <code>3*4</code> بلا مسافات سيبقى قطعة واحدة، ولأن الرموز قد تلتصق بالأعداد والأقواس. والتقطيع بالمسافة لا يميّز نوع الرمز ولا يكتشف الأحرف غير المسموحة. الـ Tokenizer الحقيقي يمشي حرفًا حرفًا ويقرر النوع بحسب الحرف الحالي.", "Because <code>3*4</code> without spaces would stay a single piece, and symbols can touch numbers and brackets. Splitting on spaces also cannot tell the type of a token or detect disallowed characters. A real tokenizer walks character by character and decides the type from the current character.") },
      { lv: "mid", q: D("ما قاعدة أطول تطابق ولماذا تهم؟", "What is the maximal munch rule and why does it matter?"), a: D("تقول إن الـ Lexer يختار أطول رمز ممكن عند الموضع الحالي. تهم لأن <code>&lt;=</code> و<code>==</code> و<code>++</code> تبدأ بحروف هي رموز صالحة وحدها؛ لو قبلنا الأقصر لتغيّر المعنى. وتظهر بالصورة نفسها في الكلمات المفتاحية مقابل المعرّفات: <code>iffy</code> معرّف وليس <code>if</code> يتبعها <code>fy</code>.", "It says the lexer picks the longest possible token at the current position. It matters because <code>&lt;=</code>, <code>==</code> and <code>++</code> start with characters that are valid tokens alone; accepting the shorter one would change the meaning. It appears in the same form with keywords versus identifiers: <code>iffy</code> is one identifier, not <code>if</code> followed by <code>fy</code>.") },
      { lv: "mid", q: D("كيف تُنتج رسالة خطأ معجمي مفيدة؟", "How do you produce a useful lexical error message?"), a: D("خزّن مع كل Token موضع بدايته (والسطر والعمود في النصوص متعددة الأسطر)، وعند أول حرف غير معروف اذكر الحرف والموضع واعرض سطر الدخل مع سهم تحته. وتجنّب إيقاف التحليل بعد الخطأ الأول إن أمكن، فإظهار عدة أخطاء دفعة واحدة يوفر على المستخدم محاولات متكررة.", "Store each token's start position (and line and column for multi-line input), and at the first unknown character report the character and position and show the input line with a caret below it. Where possible avoid stopping after the first error, since showing several errors at once saves the user repeated attempts.") },
      { lv: "senior", q: D("كيف تعالج الـ Tokenizer الأعداد السالبة مثل <code>-5</code> في <code>3 -5</code>؟", "How does a tokenizer deal with negative numbers such as <code>-5</code> in <code>3 -5</code>?"), a: D("الأفضل ألا يدمج الـ Lexer الإشارة في العدد، فهو لا يعرف السياق: <code>3 -5</code> قد تعني طرحًا. يُصدر <code>-</code> كرمز عامل دائمًا، ويقرر الـ Parser أنه أحادي إذا جاء حيث يُنتظر معامل (بداية التعبير أو بعد عامل أو قوس مفتوح). بهذا تبقى المرحلة الأولى بلا حالة وتبقى القواعد في مكان واحد.", "It is best if the lexer does not fold the sign into the number, since it lacks context: <code>3 -5</code> might mean subtraction. It always emits <code>-</code> as an operator token, and the parser decides it is unary when it appears where an operand is expected (start of expression, after an operator, or after an opening bracket). That keeps the first stage stateless and keeps the rules in one place.") },
    ],
    refs: [
      wiki("Lexical_analysis", "التحليل المعجمي في ويكيبيديا", "Lexical analysis on Wikipedia"),
      mdn("Web/JavaScript/Reference/Global_Objects/RegExp/sticky", "العلَم sticky في MDN", "RegExp sticky flag on MDN"),
      jsi("regexp-sticky", "البحث اللاصق في javascript.info", "Sticky flag on javascript.info"),
    ],
    quiz: [
      Q(`ما ناتج الطباعة؟${Q26a}`, `What is printed?${Q26a}`, [["<code>[\"1.5.2\"]</code>", "<code>[\"1.5.2\"]</code>"], ["<code>[\"1.5\",\"2\"]</code>", "<code>[\"1.5\",\"2\"]</code>"], ["<code>[\"1.5\",\".2\"]</code>", "<code>[\"1.5\",\".2\"]</code>"], ["<code>[\"1\",\"5\",\"2\"]</code>", "<code>[\"1\",\"5\",\"2\"]</code>"]], 1, "بعد مطابقة <code>1.5</code> يبقى <code>.2</code>؛ النمط يبدأ بأرقام فتُتجاهل النقطة بصمت ويُطابَق <code>2</code>. هذا بالضبط ما تخفيه <code>match</code> بالعلَم g: لا خطأ ولا إشعار.", "After <code>1.5</code> matches, <code>.2</code> remains; the pattern must start with digits, so the dot is silently skipped and <code>2</code> matches. This is exactly what <code>match</code> with the g flag hides: no error and no notice."),
      Q(`ما ناتج الطباعة؟${Q26b}`, `What is printed?${Q26b}`, [["<code>[\"a\",\"<=\",\"b\"]</code>", "<code>[\"a\",\"<=\",\"b\"]</code>"], ["<code>[\"a\",\"<\",\"b\"]</code>", "<code>[\"a\",\"<\",\"b\"]</code>"], ["<code>[\"a\",\"<\",\"=\",\"b\"]</code>", "<code>[\"a\",\"<\",\"=\",\"b\"]</code>"], ["<code>[\"a\",\"=\",\"b\"]</code>", "<code>[\"a\",\"=\",\"b\"]</code>"]], 2, "البدائل في التعبير النمطي تُجرَّب بالترتيب لا بالطول، فيفوز <code>&lt;</code> لأنه قبل <code>&lt;=</code>، ثم يُطابَق <code>=</code> وحده. الحل: ضع الأطول أولًا <code>&lt;=|&lt;</code>.", "Alternatives in a regular expression are tried in order, not by length, so <code>&lt;</code> wins because it comes before <code>&lt;=</code>, and then <code>=</code> matches alone. The fix is to put the longer one first: <code>&lt;=|&lt;</code>."),
    ],
  },
  "prg-27": {
    deep: [
      {
        t: D("التجميع من اليسار: لماذا <code>10 - 4 - 3</code> تساوي 3", "Left associativity: why <code>10 - 4 - 3</code> is 3"),
        html: D(
          `<p>الدرس شرح الأولوية (الضرب قبل الجمع). هناك مسألة ثانية لا تقل أهمية: <strong>الترابط</strong> حين تتساوى الأولوية. الطرح والقسمة يتجمعان من اليسار، فالصحيح <code>(10 - 4) - 3 = 3</code>. والخطأ الشائع أن يكتب المبتدئ القاعدة بتكرار ذاتي من اليمين فتخرج النتيجة 9:</p>${C27a}<p>الحلقة <code>while</code> في دالة <code>expression</code> هي سر الحل: تبدأ بأول معامل، ثم تلفّه داخل عقدة جديدة في كل دورة، فتنمو الشجرة إلى اليسار. أما الاستدعاء الذاتي من اليمين فيبني <code>10 - (4 - 3)</code>. القاعدة الذهبية: في النحو الكلاسيكي استعمل التكرار <code>( ... )*</code> للعوامل اليسارية، ولا تكتب قاعدة تبدأ باستدعاء نفسها (تكرار يساري) في المحلل التنازلي لأنه يدور بلا نهاية.</p>`,
          `<p>The lesson explained precedence (multiplication before addition). A second issue matters just as much: <strong>associativity</strong> when precedence is equal. Subtraction and division group from the left, so the correct reading is <code>(10 - 4) - 3 = 3</code>. A common beginner mistake is writing the rule with right-side self recursion, which gives 9:</p>${C27a}<p>The <code>while</code> loop in the <code>expression</code> function is the key: it starts with the first operand and then wraps it in a new node on every turn, so the tree grows to the left. The right-hand recursive call instead builds <code>10 - (4 - 3)</code>. The golden rule: in the classic grammar use repetition <code>( ... )*</code> for left-associative operators, and never write a rule that starts by calling itself (left recursion) in a recursive descent parser, because it loops forever.</p>`,
        ),
      },
      {
        t: D("أولوية بقوى الارتباط (Pratt) وعامل القوة", "Binding powers (Pratt) and the power operator"),
        html: D(
          `<p>كتابة دالة لكل مستوى أولوية تصبح مملة حين تكثر العوامل (مقارنات، منطق، قوة...). طريقة <strong>Pratt</strong> تستبدلها بجدول واحد: لكل عامل رقمان، قوة ارتباطه من اليسار ومن اليمين، ودالة واحدة تتكرر. الفرق بين الرقمين هو ما يحدد الترابط:</p>${C27b}<p>الجمع والضرب <code>[10, 11]</code> و<code>[20, 21]</code>: الرقم الأيمن أكبر قليلًا فيتوقف التكرار عند عامل مساوٍ، فيتجمع من اليسار. أما القوة <code>[31, 30]</code> فالأيمن أصغر، فيستمر الاستدعاء الداخلي ويلتهم القوة التالية، فيتجمع من اليمين وتصبح <code>2 ^ 3 ^ 2</code> مساوية <code>2 ^ 9 = 512</code> كما في الرياضيات. إضافة عامل جديد صارت سطرًا في الجدول.</p>`,
          `<p>Writing one function per precedence level gets tedious when operators multiply (comparisons, logic, power...). The <strong>Pratt</strong> method replaces them with a single table: each operator has two numbers, its binding power on the left and on the right, and one function recurses. The difference between the two numbers decides associativity:</p>${C27b}<p>Addition and multiplication use <code>[10, 11]</code> and <code>[20, 21]</code>: the right number is slightly bigger, so the recursion stops at an equal operator and it groups from the left. Power uses <code>[31, 30]</code>: the right number is smaller, so the inner call continues and swallows the next power, grouping from the right, and <code>2 ^ 3 ^ 2</code> becomes <code>2 ^ 9 = 512</code> as in mathematics. Adding a new operator is now one line in the table.</p>`,
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين شجرة التحليل وشجرة AST؟", "What is the difference between a parse tree and an AST?"), a: D("شجرة التحليل تحتفظ بكل قاعدة نحوية مرّ بها المحلل بما فيها الأقواس والفواصل. شجرة AST مجردة: تحذف التفاصيل التي لا معنى لها بعد التحليل وتبقي العمليات ومعاملاتها فقط. ولهذا لا توجد عقدة للأقواس في الـ AST، فشكل الشجرة نفسه يحمل الترتيب.", "A parse tree keeps every grammar rule the parser went through, including brackets and separators. An AST is abstract: it drops details that have no meaning after parsing and keeps only operations and their operands. That is why an AST has no node for brackets: the shape of the tree itself carries the order.") },
      { lv: "junior", q: D("ما معنى أن الطرح يتجمع من اليسار؟", "What does it mean that subtraction is left-associative?"), a: D("يعني أن <code>a - b - c</code> تُقرأ <code>(a - b) - c</code>. القيمة تختلف عن <code>a - (b - c)</code> لأن الطرح ليس تجميعيًا. يحققها المحلل التنازلي بحلقة تلف العقدة الحالية في عقدة جديدة، لا باستدعاء ذاتي من اليمين.", "It means <code>a - b - c</code> is read as <code>(a - b) - c</code>. The value differs from <code>a - (b - c)</code> because subtraction is not associative. A recursive descent parser achieves it with a loop that wraps the current node in a new one, not with right-side self recursion.") },
      { lv: "mid", q: D("ما التكرار اليساري في النحو ولماذا يكسر المحلل التنازلي؟", "What is left recursion in a grammar and why does it break a recursive descent parser?"), a: D("هو قاعدة مثل <code>expr := expr \"+\" term</code> تبدأ باستدعاء نفسها. دالة <code>expr</code> ستنادي <code>expr</code> قبل أن تستهلك أي Token، فلا يتقدم الموضع أبدًا وتنهار المكدّسة بـ stack overflow. الحل أن تُحوَّل إلى تكرار <code>term (\"+\" term)*</code> وتبنى الشجرة اليسارية يدويًا بحلقة.", "It is a rule like <code>expr := expr \"+\" term</code> that begins by calling itself. The <code>expr</code> function would call <code>expr</code> before consuming any token, so the position never advances and the call stack overflows. The fix is to rewrite it as the repetition <code>term (\"+\" term)*</code> and build the left-leaning tree by hand in a loop.") },
      { lv: "mid", q: D("كيف تتعامل مع خطأ نحوي مثل <code>2 + * 3</code>؟", "How do you handle a syntax error such as <code>2 + * 3</code>?"), a: D("حين يصل <code>factor</code> إلى رمز لا يبدأ عددًا ولا قوسًا يرمي خطأً يذكر ما وجد وما كان متوقعًا وموضعه، مثل: وُجد <code>*</code> بينما المتوقع عدد. وبعد انتهاء التحليل تحقق أنه لم تبقَ رموز غير مستهلكة، وإلا فالدخل <code>2 3</code> سيُقبل بصمت ويُقرأ كأنه <code>2</code>.", "When <code>factor</code> reaches a token that starts neither a number nor a bracket, it throws an error naming what it found, what it expected, and the position, for example found <code>*</code> where a number was expected. After parsing finishes, also check that no unconsumed tokens remain, or input like <code>2 3</code> is silently accepted and read as <code>2</code>.") },
      { lv: "senior", q: D("متى تفضّل Pratt أو Precedence Climbing على الدوال المتعددة؟", "When would you prefer Pratt or precedence climbing over one function per level?"), a: D("حين تكون العوامل كثيرة أو يُتوقع إضافتها (لغات حقيقية فيها عشرات المستويات)، أو حين يتغير الجدول ديناميكيًا كما في لغات تسمح بتعريف عوامل جديدة. الدوال المتعددة أوضح وأسهل في الشرح لعدد صغير من المستويات، وتُظهر النحو مباشرة في الشيفرة. كلا الأسلوبين ينتج الشجرة نفسها، والاختيار مسألة صيانة لا صحة.", "When operators are many or expected to grow (real languages with dozens of levels), or when the table changes dynamically, as in languages that let you define new operators. One function per level is clearer to teach for a small number of levels and shows the grammar directly in the code. Both approaches produce the same tree, so the choice is about maintenance, not correctness.") },
    ],
    refs: [
      wiki("Abstract_syntax_tree", "شجرة الصيغة المجردة في ويكيبيديا", "Abstract syntax tree on Wikipedia"),
      wiki("Operator-precedence_parser", "محلل أولوية العوامل في ويكيبيديا", "Operator-precedence parser on Wikipedia"),
      jsi("recursion", "التكرار الذاتي في javascript.info", "Recursion on javascript.info"),
    ],
    quiz: [
      Q(`ما ناتج الطباعة؟${Q27a}`, `What is printed?${Q27a}`, [["<code>3</code>", "<code>3</code>"], ["<code>17</code>", "<code>17</code>"], ["<code>9</code>", "<code>9</code>"], ["<code>NaN</code>", "<code>NaN</code>"]], 2, "الدالة تنادي نفسها على الجزء الأيمن فتحسب <code>10 - (4 - 3) = 9</code>. القيمة الصحيحة للطرح اليساري هي 3، ولذلك يُبنى الطرح بحلقة لا باستدعاء ذاتي أيمن.", "The function calls itself on the right-hand part, so it computes <code>10 - (4 - 3) = 9</code>. The correct left-associative value is 3, which is why subtraction is built with a loop and not with right-side recursion."),
      Q(`كم عقدة (أوراق وعمليات معًا) في هذه الشجرة؟${Q27b}`, `How many nodes (leaves and operators together) are in this tree?${Q27b}`, [["<code>6</code>", "<code>6</code>"], ["<code>7</code>", "<code>7</code>"], ["<code>8</code>", "<code>8</code>"], ["<code>5</code>", "<code>5</code>"]], 1, "الأوراق أربع: 1 و2 و3 و4، والعمليات ثلاث: <code>+</code> و<code>*</code> و<code>-</code>. لا عقد للأقواس، فالمجموع 7.", "There are four leaves: 1, 2, 3 and 4, and three operations: <code>+</code>, <code>*</code> and <code>-</code>. Brackets have no nodes, so the total is 7."),
    ],
  },
  "prg-28": {
    deep: [
      {
        t: D("اختبر المفسّر بجدول حالات", "Test the interpreter with a table of cases"),
        html: D(
          `<p>اللغات الصغيرة تفسد بصمت: خطأ في الأولوية أو الترابط لا يرمي استثناءً بل يعطي رقمًا خاطئًا. لذلك أفضل استثمار بعد اكتمال المشروع جدول حالات يُجرَّب عند كل تعديل، وفيه حالات تغطي كل مرحلة:</p>${C28a}<p>الحالة الأولى تثبت الأولوية، والثانية الأقواس، والثالثة والرابعة الترابط اليساري، والأخيرة العامل <code>%</code> المضاف. أي إضافة جديدة تبدأ بسطر جديد في الجدول يفشل، ثم تعدّل المراحل الثلاث حتى ينجح. هذه هي منهجية الاختبار أولًا (TDD) بأصغر صورها، وستحميك حين تعدّل القواعد لإضافة ميزة وتكسر ميزة قديمة دون أن تلاحظ.</p>`,
          `<p>Small languages fail silently: a mistake in precedence or associativity throws no exception, it just returns a wrong number. So the best investment once the project works is a table of cases run after every change, covering each stage:</p>${C28a}<p>The first case pins down precedence, the second brackets, the third and fourth left associativity, and the last the added <code>%</code> operator. Any new feature starts with a new failing row in the table, and then you change the three stages until it passes. This is test-driven development in its smallest form, and it protects you when you edit the rules to add a feature and break an old one without noticing.</p>`,
        ),
      },
      {
        t: D("العامل الأحادي وأخطاء الحساب", "Unary minus and math errors"),
        html: D(
          `<p>اقتراح الدرس للتطوير: <code>-5</code>. الفكرة أن للإشارة السالبة قاعدة خاصة بها في المستوى الأعمق (<code>factor</code>)، فتصبح أقوى ارتباطًا من الضرب، وتعمل معها عقدة بمعامل واحد بدل اثنين. وعند التقييم لا تنسَ أن JavaScript تعيد <code>Infinity</code> للقسمة على صفر، فاللغة التي تبنيها تحتاج قرارًا صريحًا:</p>${C28b}<p>القاعدة تنادي نفسها فتسمح بـ <code>- -4</code> وبـ <code>-(2 + 1)</code>. وفحص <code>Number.isFinite</code> يلتقط <code>Infinity</code> و<code>NaN</code> معًا قبل أن يصلا للمستخدم. قرار الخطأ لك: رمي استثناء، أو إرجاع قيمة خاصة، لكن المهم أن يكون موثقًا ومختبرًا ضمن جدول الحالات.</p>`,
          `<p>The lesson's suggestion for growth was <code>-5</code>. The idea is that the minus sign gets its own rule at the deepest level (<code>factor</code>), so it binds tighter than multiplication, and it works with a node that has one operand instead of two. When evaluating, remember that JavaScript returns <code>Infinity</code> for division by zero, so the language you build needs an explicit decision:</p>${C28b}<p>The rule calls itself, which allows <code>- -4</code> and <code>-(2 + 1)</code>. The <code>Number.isFinite</code> check catches both <code>Infinity</code> and <code>NaN</code> before they reach the user. The error policy is yours: throw an exception or return a special value, but what matters is that it is documented and tested in the table of cases.</p>`,
        ),
      },
    ],
    interview: [
      { lv: "junior", q: D("ما المراحل الثلاث في المفسّر الذي بنيناه؟", "What are the three stages of the interpreter we built?"), a: D("الأولى Tokenizer تحوّل النص إلى رموز، والثانية Parser تحوّل الرموز إلى شجرة AST تحمل الأولوية، والثالثة Evaluator يمشي على الشجرة بالاستدعاء الذاتي ويحسب القيمة. كل مرحلة تأخذ ناتج السابقة فقط، فيمكن اختبار كل منها منفردة وتبديلها دون لمس الباقي.", "The first is the tokenizer, which turns text into tokens; the second is the parser, which turns tokens into an AST carrying precedence; the third is the evaluator, which walks the tree recursively and computes the value. Each stage takes only the previous one's output, so each can be tested alone and swapped without touching the others.") },
      { lv: "junior", q: D("ما الخطوات اللازمة لإضافة عامل جديد مثل <code>%</code>؟", "What steps are needed to add a new operator such as <code>%</code>?"), a: D("ثلاث خطوات: يعرفه الـ Tokenizer (يضاف الرمز إلى النمط)، ويعرف الـ Parser مستواه في القواعد (مع <code>*</code> و<code>/</code>)، ويعرف الـ Evaluator معناه. إهمال أي مرحلة يعني أن العامل لا يُقرأ أو لا يُحلَّل أو لا يُحسب. ثم أضف حالات إلى جدول الاختبار.", "Three steps: the tokenizer must know it (add the symbol to the pattern), the parser must know its level in the grammar (alongside <code>*</code> and <code>/</code>), and the evaluator must know its meaning. Skipping any stage means the operator is not read, not parsed, or not computed. Then add cases to the test table.") },
      { lv: "mid", q: D("كيف تضيف المتغيرات مثل <code>x = 3</code> إلى اللغة؟", "How would you add variables such as <code>x = 3</code> to the language?"), a: D("تضيف نوع Token للمعرّفات وللعلامة <code>=</code>، وعقدتين في الـ AST: <code>var</code> للقراءة و<code>assign</code> للكتابة. ويمرَّر للـ Evaluator كائن <strong>بيئة</strong> (Map من الأسماء إلى القيم) يُقرأ منه ويُكتب إليه. قراءة اسم غير معرّف يجب أن ترمي خطأً واضحًا لا أن تُرجع <code>undefined</code> بصمت.", "You add a token type for identifiers and for <code>=</code>, and two AST nodes: <code>var</code> for reading and <code>assign</code> for writing. The evaluator is passed an <strong>environment</strong> object (a Map from names to values) that it reads from and writes to. Reading an undefined name should throw a clear error instead of silently returning <code>undefined</code>.") },
      { lv: "mid", q: D("لماذا لا نستخدم <code>eval</code> بدل بناء مفسّر؟", "Why not use <code>eval</code> instead of building an interpreter?"), a: D("<code>eval</code> ينفذ أي شيفرة JavaScript، لا الحساب وحده، فمن يتحكم بالنص يستطيع الوصول إلى بياناتك أو تنفيذ أوامر، وهذا ثغرة حقن خطيرة. المفسّر الخاص يقبل لغة ضيقة جدًا ولا يستطيع فعل غير ما صمّمته عليه، فضلًا عن أنه يتيح رسائل خطأ مخصصة وتحكمًا في الأداء والحدود.", "<code>eval</code> executes any JavaScript, not just arithmetic, so whoever controls the text can reach your data or run commands, which is a serious injection hole. A custom interpreter accepts a very narrow language and can do nothing beyond what you designed, and it also allows custom error messages and control over performance and limits.") },
      { lv: "senior", q: D("كيف تحمي مفسّرًا يقبل نصوصًا من المستخدمين من الإدخال العدائي؟", "How do you protect an interpreter that accepts user text from hostile input?"), a: D("حدّد طول الدخل وعمق التداخل، لأن آلاف الأقواس المتداخلة تُفجّر المكدّسة في المحلل التنازلي. ضع سقفًا لعدد الخطوات أو الزمن إن دعمت حلقات أو دوال، وأعد أخطاء منظمة لا تكشف تفاصيل داخلية. ولا تعتمد على <code>eval</code> أو <code>new Function</code> في أي مرحلة. وأخيرًا جرّب المدخلات العشوائية (fuzzing) لتكتشف الانهيارات.", "Limit input length and nesting depth, since thousands of nested brackets blow the call stack in a recursive descent parser. Put a cap on steps or time if you support loops or functions, and return structured errors that leak no internals. Do not rely on <code>eval</code> or <code>new Function</code> at any stage. Finally, try random inputs (fuzzing) to discover crashes.") },
    ],
    refs: [
      wiki("Interpreter_(computing)", "المفسّر في ويكيبيديا", "Interpreter (computing) on Wikipedia"),
      wiki("Recursive_descent_parser", "المحلل التنازلي التراجعي في ويكيبيديا", "Recursive descent parser on Wikipedia"),
      mdn("Web/JavaScript/Reference/Global_Objects/Number/isFinite", "الدالة isFinite في MDN", "Number.isFinite on MDN"),
    ],
    quiz: [
      Q(`ما قيمة هذا التعبير؟${Q28a}`, `What is the value of this expression?${Q28a}`, [["<code>-10</code>", "<code>-10</code>"], ["<code>2</code>", "<code>2</code>"], ["<code>-2</code>", "<code>-2</code>"], ["<code>10</code>", "<code>10</code>"]], 2, "الإشارة الأحادية ترتبط أقوى من الضرب: <code>(-2) * 3 = -6</code>، ثم الطرح من <code>-4</code> أي <code>-6 - (-4) = -2</code>.", "The unary sign binds tighter than multiplication: <code>(-2) * 3 = -6</code>, then subtracting <code>-4</code> gives <code>-6 - (-4) = -2</code>."),
      Q(`ما ناتج الطباعة إن لم نضف أي فحص خاص؟${Q28b}`, `What is printed if we add no special check?${Q28b}`, [["<code>NaN</code>", "<code>NaN</code>"], ["<code>0</code>", "<code>0</code>"], ["<code>Infinity</code>", "<code>Infinity</code>"], ["<code>RangeError</code>", "<code>RangeError</code>"]], 2, "<code>2 - 2</code> تساوي 0، والقسمة <code>1 / 0</code> في JavaScript تعطي <code>Infinity</code> ولا ترمي خطأً. أما <code>0 / 0</code> فتعطي <code>NaN</code>.", "<code>2 - 2</code> is 0, and <code>1 / 0</code> in JavaScript gives <code>Infinity</code> and throws no error. Only <code>0 / 0</code> gives <code>NaN</code>."),
    ],
  },
};
