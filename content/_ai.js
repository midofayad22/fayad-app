// "Work with AI" layer: one setup-and-standards card on each track's first lesson, plus an AI activity on every
// lesson (deeper ones below, the rest in content/_ai/*.js).
// Like _deep.js it only APPENDS to lesson.body (ids, quizzes and progress are untouched). Prompts are written in English on
// purpose (the same text in both languages); <code>/<pre> content and order must stay identical between ar and en.
import web1 from "./_ai/web1.js";
import web2 from "./_ai/web2.js";
import rest from "./_ai/rest.js";

const ROWS = { ...web1, ...web2, ...rest };
const code = (s) => s.replace(/‹([^›]*)›/g, (_, c) => `<code>${esc(c)}</code>`);
function rows(track) {
  return (ROWS[track] || "").trim().split("\n").map((line) => {
    const [n, prompt, ca, ce, ta, te] = line.split("|");
    if (!te) throw new Error(`bad AI row for ${track}: ${line}`);
    return { n: Number(n), title: ["طبّق الدرس مع الـ AI", "Practise this lesson with AI"], prompt, check: [[code(ca), code(ce)]], task: [code(ta), code(te)] };
  });
}
const P = (ar, en) => [ar, en];
/** start(currentStandard, legacyNote, setupCommandsOrNull) */
const start = (now, old, cmd) => ({ start: true, now, old, cmd });
/** C(lessonNumber, title, prompt, check[], task) */
const C = (n, title, prompt, check, task) => ({ n, title, prompt, check, task });

export const AI = {
  com: [
    start(P("تعلّم كيف يعمل الجهاز فعليًا، لأن أي أداة AI ستشرح لك بثقة حتى وهي مخطئة. معرفتك هي التي تكشف الخطأ.", "Learn how the machine really works, because an AI tool explains with confidence even when it is wrong. Your knowledge is what catches the mistake."), P("لا تحفظ أسماء قطع وأرقامًا قديمة. افهم الدور: من يعالج، ومن يخزّن مؤقتًا، ومن يخزّن دائمًا.", "Do not memorise part names and old numbers. Understand the role: what processes, what stores temporarily, what stores permanently."), null),
    C(5, P("اختبر شرح الـ AI للذاكرة", "Test an AI explanation of memory"), "Explain the difference between RAM and storage to a beginner with one everyday analogy. Then tell me where the analogy breaks down.", [P("هل قال إن الـ RAM تفقد محتواها عند قطع الكهرباء؟", "Did it say RAM loses its content when power is off?"), P("هل ذكر أين يفشل التشبيه فعلًا؟", "Did it really say where the analogy fails?")], P("اكتب الفرق بكلماتك في سطرين دون النظر للإجابة.", "Write the difference in two lines in your own words without looking.")),
    C(14, P("تتبّع تنفيذ برنامج", "Trace how a program runs"), "I will describe what happens when I open a text editor and save a file. Quiz me step by step: ask one question at a time about disk, RAM, CPU and the OS. Do not give answers until I try.", [P("هل سأل سؤالًا واحدًا كل مرة؟", "Did it ask one question at a time?"), P("قارن تسلسلك بما ورد في الدرس.", "Compare your sequence with the lesson.")], P("ارسم المسار من القرص إلى الشاشة بأربع خطوات.", "Draw the path from disk to screen in four steps.")),
    C(17, P("رسالة تصيّد أم لا؟", "Phishing or not?"), "Write three short fictional emails for security training: two phishing and one legitimate. Do not say which is which until I answer and give my reasons.", [P("الأمثلة خيالية فقط ولا تضغط أي رابط.", "Examples are fictional only; never click any link."), P("اذكر علامتين على الأقل لكل حكم.", "Give at least two signs for each verdict.")], P("اكتب قائمة من 4 علامات تصيّد تستخدمها في الواقع.", "Write a list of 4 phishing signs you will actually use.")),
  ],
  prg: [
    start(P("اكتب الحل بنفسك أولًا، ثم استخدم الـ AI للمراجعة والشرح. المطلوب منك اليوم هو تحديد المشكلة والتحقق من الحل، لا مجرد طلب الكود.", "Write the solution yourself first, then use AI to review and explain. What is asked of you today is to specify the problem and verify the answer, not just to request code."), P("نسخ كود لا تفهمه ليس إنجازًا. إن لم تستطع شرح كل سطر فلا تسلّمه.", "Copying code you do not understand is not progress. If you cannot explain every line, do not ship it."), null),
    C(11, P("خمّن ناتج الحلقة", "Predict the loop output"), "Give me 3 short JavaScript loops with off-by-one traps. Ask me to predict the output of each before you reveal it.", [P("شغّل كل حلقة بنفسك وتأكد من الناتج.", "Run each loop yourself and confirm the output."), P("لا تثق بالناتج الذي يذكره دون تشغيل.", "Do not trust a stated output without running it.")], P("أصلح إحدى الحلقات ثم اشرح سبب الخطأ.", "Fix one loop and explain the bug.")),
    C(17, P("صحّح الخطأ مع الـ AI", "Debug with AI"), "Here is my code and the exact error message. Do not rewrite it. Ask me what I expected, then give one hint at a time.", [P("أعطه رسالة الخطأ كاملة وما توقعت حدوثه.", "Give the full error message and what you expected."), P("لا تلصق مفاتيح أو كلمات سر.", "Never paste keys or passwords.")], P("اكتب: السبب، والإصلاح، وكيف تمنعه.", "Write: the cause, the fix, and how to prevent it.")),
    C(18, P("مواصفة قبل الكود", "Specification before code"), "Before writing any code, help me write a short specification: inputs, outputs, rules and 5 test cases, including edge cases.", [P("هل توجد حالة المدخل الفارغ والمدخل الخاطئ؟", "Are there cases for empty and invalid input?"), P("هل يمكن اختبار كل قاعدة؟", "Can every rule be tested?")], P("نفّذ الحل بنفسك حتى تنجح الحالات الخمس.", "Implement it yourself until all five cases pass.")),
  ],
  html: [
    start(P("HTML دلالي وقابل للوصول أولًا: العنصر يُختار بحسب معناه. هذا ما يقرؤه قارئ الشاشة ومحرك البحث وأدوات الـ AI.", "Semantic, accessible HTML first: choose an element for its meaning. That is what screen readers, search engines and AI tools read."), P("لا تستخدم الجداول للتخطيط، ولا <code>&lt;div&gt;</code> مكان الأزرار، ولا وسوم التنسيق القديمة.", "No tables for layout, no <code>&lt;div&gt;</code> as a button, no old styling tags."), "npx serve ."),
    C(12, P("راجع دلالية صفحة", "Review page semantics"), "Review this HTML for semantics and accessibility. List each problem, why it matters to a user, and the smallest fix. Do not redesign it.", [P("هل اقترح عنصرًا أصليًا قبل إضافة <code>role</code>؟", "Did it suggest a native element before adding <code>role</code>?"), P("جرّب التنقل بلوحة المفاتيح بنفسك.", "Try keyboard navigation yourself.")], P("أصلح صفحة مليئة بـ <code>&lt;div&gt;</code> ثم قارن.", "Fix a page full of <code>&lt;div&gt;</code> and compare.")),
    C(13, P("اطلب نموذجًا ثم دقّقه", "Ask for a form, then audit it"), "Create a sign-up form in plain HTML with native validation, a label for every field and correct autocomplete attributes. Explain each attribute.", [P("كل حقل له <code>&lt;label&gt;</code> مرتبط.", "Every field has a linked <code>&lt;label&gt;</code>."), P("التحقق في المتصفح لا يكفي: الخادم يتحقق أيضًا.", "Browser validation is not enough: the server must validate too.")], P("احذف السمات التي لا تفهمها أو تعلّمها.", "Delete attributes you do not understand, or learn them.")),
    C(30, P("ابنِ من مواصفة", "Build from a specification"), "Act as my reviewer. I will write a spec for a portfolio page first; point out what is missing before I write any HTML.", [P("المواصفة فيها أقسام ومحتوى وحالة الهاتف.", "The spec covers sections, content and the phone layout."), P("مرّر الصفحة على مدقق HTML.", "Run the page through an HTML validator.")], P("انشر الصفحة واكتب ما الذي غيّرته بعد المراجعة.", "Publish the page and note what you changed after the review.")),
  ],
  css: [
    start(P("CSS الحديث: Flexbox وGrid، ووحدات مرنة، و<code>clamp()</code>، واستعلامات الحاوية، والخصائص المنطقية لدعم RTL.", "Modern CSS: Flexbox and Grid, fluid units, <code>clamp()</code>, container queries, and logical properties for RTL."), P("<code>float</code> لالتفاف النص حول صورة، لا لبناء التخطيط.", "<code>float</code> is for wrapping text around an image, not for building layouts."), "npx serve ."),
    C(10, P("احسب العرض قبل المتصفح", "Compute the width before the browser does"), "Give me 3 box model puzzles mixing width, padding, border and box-sizing. Wait for my numbers before revealing yours.", [P("تأكد من الأرقام في تبويب Computed بأدوات المطور.", "Confirm the numbers in the DevTools Computed tab.")], P("اشرح أثر <code>box-sizing: border-box</code> بمثال من عندك.", "Explain <code>box-sizing: border-box</code> with your own example.")),
    C(18, P("راجع تخطيطًا مولّدًا", "Review a generated layout"), "Write a responsive card row with Flexbox that works from 320px up, without fixed widths. Explain what each flex value does.", [P("صغّر النافذة إلى 320px: لا تمرير أفقي.", "Shrink to 320px: no horizontal scroll."), P("اقلب الاتجاه إلى <code>rtl</code>.", "Switch the direction to <code>rtl</code>.")], P("أعد بناءه بـ Grid وقارن أيهما أبسط.", "Rebuild it with Grid and compare which is simpler.")),
    C(27, P("حُلّ تعارض المحددات", "Resolve a specificity fight"), "Here are two CSS rules that conflict. Ask me which wins and why, then suggest a fix without using !important.", [P("الحل لا يعتمد على <code>!important</code>.", "The fix does not rely on <code>!important</code>.")], P("أعد تنظيم القواعد باستخدام <code>@layer</code>.", "Reorganise the rules with <code>@layer</code>.")),
  ],
  js: [
    start(P("JavaScript الحديث: <code>const</code> و<code>let</code>، والوحدات ES Modules، و<code>async/await</code>، و<code>fetch</code>.", "Modern JavaScript: <code>const</code> and <code>let</code>, ES Modules, <code>async/await</code> and <code>fetch</code>."), P("<code>var</code> و<code>XMLHttpRequest</code> تقرؤهما في الكود القديم، ولا تكتب بهما جديدًا.", "You will read <code>var</code> and <code>XMLHttpRequest</code> in old code; do not write new code with them."), "node --version"),
    C(7, P("أكمل الدالة واختبرها", "Complete the function and test it"), "Give me a function signature and 5 test cases. Do not write the body. After I write it, review it for edge cases.", [P("شغّل الحالات بنفسك.", "Run the test cases yourself."), P("جرّب مدخلًا فارغًا ونوعًا خاطئًا.", "Try empty input and a wrong type.")], P("أضف حالة اختبار لم يفكر فيها الـ AI.", "Add a test case the AI did not think of.")),
    C(17, P("اكتشف ثغرة XSS", "Spot the XSS"), "Show me two snippets that put user input on a page, one unsafe and one safe. Make me identify the unsafe one and explain the risk.", [P("الآمن يستخدم <code>textContent</code> للنص.", "The safe one uses <code>textContent</code> for text.")], P("أصلح كل <code>innerHTML</code> يستقبل إدخال المستخدم في مشروعك.", "Fix every <code>innerHTML</code> that receives user input in your project.")),
    C(24, P("راجع طلب الشبكة", "Review a network request"), "Review my fetch code. Check: response.ok, errors, loading state, cancellation and timeouts. List problems only; do not rewrite.", [P("<code>fetch</code> لا يرفض الطلب عند خطأ 404: افحص <code>response.ok</code>.", "<code>fetch</code> does not reject on 404: check <code>response.ok</code>."), P("المفاتيح السرية لا توضع في كود المتصفح.", "Secret keys never go in browser code.")], P("أضف حالة خطأ يراها المستخدم.", "Add an error state the user can see.")),
  ],
  ajs: [
    start(P("افهم آلية اللغة: النطاق، وحلقة الأحداث، والوعود. هذه أكثر الأماكن التي يبدو فيها كود الـ AI صحيحًا وهو ليس كذلك.", "Understand the mechanics: scope, the event loop, promises. These are where AI code most often looks right and is not."), P("لا تكتب سلاسل callbacks متداخلة حيث يكفي <code>async/await</code>.", "Do not nest callbacks where <code>async/await</code> is enough."), "node --version"),
    C(2, P("اشرح الإغلاق", "Explain the closure"), "Give me 3 closure puzzles with loops and timers. Ask for the output first, then explain using the scope chain.", [P("شغّل الكود وقارن.", "Run the code and compare.")], P("ابنِ عدّادًا خاصًا دون متغير عام.", "Build a private counter with no global variable.")),
    C(15, P("رتّب المخرجات", "Order the output"), "Write a snippet mixing console.log, setTimeout and promises. I will give the order; correct me and name the queue for each line.", [P("المهام الدقيقة (promises) تسبق المؤقتات.", "Microtasks (promises) run before timers.")], P("اكتب لغزًا من تأليفك.", "Write your own puzzle.")),
    C(17, P("راجع كود async مولّدًا", "Review generated async code"), "Review this async code for unhandled rejections, sequential awaits that could run in parallel, and missing cancellation.", [P("هل <code>await</code> داخل حلقة مقصود؟", "Is the <code>await</code> inside a loop intentional?"), P("كل وعد له معالجة خطأ.", "Every promise has error handling.")], P("حوّل الطلبات المستقلة إلى <code>Promise.all</code> وقِس الفرق.", "Move independent requests to <code>Promise.all</code> and measure.")),
  ],
  ts: [
    start(P("فعّل <code>strict</code> من أول يوم. الأنواع هي أسرع مراجع لأي كود يكتبه الـ AI.", "Turn on <code>strict</code> from day one. Types are the fastest reviewer for any AI-written code."), P("<code>any</code> يلغي الفائدة. استخدم <code>unknown</code> ثم ضيّق النوع.", "<code>any</code> throws the benefit away. Use <code>unknown</code> and narrow it."), "npm i -D typescript\nnpx tsc --init"),
    C(8, P("ضيّق ولا تُجبر", "Narrow, do not force"), "Here is a function that uses 'as' to silence an error. Show me how to fix it with type guards and explain what the assertion was hiding.", [P("لا <code>as</code> ولا <code>any</code> في الحل.", "No <code>as</code> and no <code>any</code> in the fix.")], P("شغّل <code>npx tsc --noEmit</code> دون أخطاء.", "Make <code>npx tsc --noEmit</code> pass.")),
    C(9, P("صمّم نوعًا عامًا", "Design a generic"), "Ask me to type a groupBy function with generics. Give hints one at a time and test my types with a wrong call that must fail.", [P("الاستدعاء الخاطئ يجب أن يفشل عند الترجمة.", "The wrong call must fail to compile.")], P("اشرح كل متغير نوع بجملة.", "Explain each type parameter in one sentence.")),
    C(21, P("لا تثق بالبيانات الخارجية", "Do not trust external data"), "My API response is cast to an interface. Explain why that is unsafe and show runtime validation for it.", [P("الأنواع تختفي وقت التشغيل.", "Types disappear at runtime.")], P("أضف تحققًا وقت التشغيل لطلب واحد.", "Add runtime validation to one request.")),
  ],
  bs: [
    start(P("Bootstrap 5 لا يحتاج jQuery. استخدم الشبكة والمكوّنات الجاهزة عندما تحتاج واجهة سريعة ومتسقة.", "Bootstrap 5 needs no jQuery. Use its grid and components when you need a fast, consistent interface."), P("<code>data-toggle</code> و<code>ml-*</code> من Bootstrap 4. الحالي <code>data-bs-toggle</code> و<code>ms-*</code>.", "<code>data-toggle</code> and <code>ml-*</code> are Bootstrap 4. Today it is <code>data-bs-toggle</code> and <code>ms-*</code>."), "npm i bootstrap"),
    C(3, P("اكشف كود الإصدار القديم", "Catch old-version code"), "Build a 3-column responsive layout with Bootstrap 5.3. After the code, list any class or attribute that would be different in Bootstrap 4.", [P("لا <code>data-toggle</code> ولا <code>ml-*</code> ولا jQuery.", "No <code>data-toggle</code>, <code>ml-*</code> or jQuery.")], P("اختبر عند 320px و768px و1200px.", "Test at 320px, 768px and 1200px.")),
    C(12, P("دقّق النموذج", "Audit the form"), "Review this Bootstrap form for labels, validation messages and keyboard use.", [P("رسالة الخطأ مرتبطة بحقلها.", "Each error message is linked to its field.")], P("أكمل النموذج بلوحة المفاتيح فقط.", "Complete the form with the keyboard only.")),
    C(19, P("خصّص دون فوضى", "Customise cleanly"), "How do I change Bootstrap's primary color and support dark mode and RTL without overriding component CSS one by one?", [P("يستخدم متغيرات CSS أو Sass لا <code>!important</code>.", "It uses CSS or Sass variables, not <code>!important</code>.")], P("طبّق الوضع الداكن بـ <code>data-bs-theme</code>.", "Apply dark mode with <code>data-bs-theme</code>.")),
  ],
  tw: [
    start(P("Tailwind v4: الإعداد داخل CSS بـ <code>@import \"tailwindcss\"</code> و<code>@theme</code>.", "Tailwind v4: setup lives in CSS with <code>@import \"tailwindcss\"</code> and <code>@theme</code>."), P("<code>@tailwind base</code> و<code>tailwind.config.js</code> أسلوب v3. أدوات AI كثيرة ما زالت تقترحه.", "<code>@tailwind base</code> and <code>tailwind.config.js</code> are v3 style. Many AI tools still suggest it."), "npm install tailwindcss @tailwindcss/vite"),
    C(11, P("متجاوب من الأصغر", "Mobile first"), "Make this card responsive with Tailwind v4, mobile first. Explain every breakpoint prefix you use.", [P("الأصناف بلا بادئة للهاتف أولًا.", "Unprefixed classes target the phone first.")], P("احذف أي صنف لا يغيّر شيئًا.", "Delete any class that changes nothing.")),
    C(14, P("وضع داكن صحيح", "Dark mode done right"), "Add dark mode to this component in Tailwind v4 and keep text contrast accessible.", [P("لا يستخدم إعداد <code>darkMode</code> القديم.", "No old <code>darkMode</code> config."), P("افحص التباين بأدوات المطور.", "Check contrast in DevTools.")], P("اختبر الحالتين.", "Test both modes.")),
    C(18, P("متى تستخرج مكوّنًا؟", "When to extract a component"), "These class lists repeat. Should I use @apply, a framework component, or leave them? Give trade-offs.", [P("المكوّن غالبًا أولى من <code>@apply</code>.", "A component is usually better than <code>@apply</code>.")], P("استخرج مكوّنًا واحدًا واشرح قرارك.", "Extract one component and explain why.")),
  ],
  react: [
    start(P("مشروع React جديد يبدأ بإطار (framework) أو بـ Vite. المكوّنات دوال، والحالة بالـ Hooks.", "A new React app starts with a framework or with Vite. Components are functions; state uses Hooks."), P("Create React App متوقف للمشاريع الجديدة، ومكوّنات الأصناف تقرؤها في الكود القديم فقط.", "Create React App is deprecated for new apps, and class components are for reading old code."), "npm create vite@latest my-app -- --template react-ts\ncd my-app\nnpm install\nnpm run dev"),
    C(6, P("متى تتغير الشاشة؟", "When does the screen change?"), "Give me 3 state bugs: direct mutation, stale value and derived state stored twice. Let me find each before explaining.", [P("الحالة لا تُعدَّل مباشرة.", "State is never mutated directly.")], P("أصلح واحدة واكتب السبب.", "Fix one and write the cause.")),
    C(14, P("هل تحتاج useEffect؟", "Do you need useEffect?"), "Review my component. For every useEffect, tell me if it is really needed or should be an event handler or a value computed during render.", [P("القيم المشتقة تُحسب أثناء العرض.", "Derived values are computed during render."), P("الاعتماديات كاملة وهناك تنظيف.", "Dependencies are complete and there is cleanup.")], P("احذف effect واحدًا غير ضروري.", "Remove one unnecessary effect.")),
    C(20, P("الحالات الأربع", "The four states"), "For this data screen, list the loading, error, empty and success states and write a test idea for each.", [P("الحالة الفارغة ليست خطأ.", "Empty is not an error.")], P("نفّذ الحالات الأربع.", "Implement all four states.")),
  ],
  vue: [
    start(P("Composition API مع <code>&lt;script setup&gt;</code> في ملفات <code>.vue</code>، وPinia للحالة المشتركة، وVite للبناء.", "The Composition API with <code>&lt;script setup&gt;</code> in <code>.vue</code> files, Pinia for shared state, Vite for builds."), P("Options API وVuex تقرؤهما في المشاريع الأقدم. كثير من أدوات AI تخلط بين الأسلوبين.", "You will read the Options API and Vuex in older projects. Many AI tools mix the two styles."), "npm create vue@latest"),
    C(4, P("ref أم قيمة عادية؟", "ref or plain value?"), "Give me 3 Vue Composition API snippets with reactivity bugs (missing .value, destructured reactive). I will find them.", [P("<code>.value</code> في JavaScript لا في القالب.", "<code>.value</code> in JavaScript, not in the template.")], P("أصلحها وشغّلها.", "Fix and run them.")),
    C(15, P("حوّل الأسلوب القديم", "Convert the old style"), "Convert this Options API component to <script setup>. Explain each mapping and anything that does not map one to one.", [P("لا يبقى أي <code>this</code>.", "No <code>this</code> remains."), P("السلوك نفسه قبل وبعد.", "Behaviour is the same before and after.")], P("اختبر الأحداث بين الأب والابن.", "Test the parent and child events.")),
    C(18, P("computed أم watch؟", "computed or watch?"), "For each of these cases tell me computed, watch or neither, and why. Ask me first.", [P("الاشتقاق = <code>computed</code>، والأثر الجانبي = <code>watch</code>.", "Derivation = <code>computed</code>, side effect = <code>watch</code>.")], P("استبدل watch غير لازم بـ computed.", "Replace an unnecessary watcher with computed.")),
  ],
  angular: [
    start(P("Angular الحديث: مكوّنات standalone، وsignals، و<code>@if</code> و<code>@for</code>، و<code>inject()</code>.", "Modern Angular: standalone components, signals, <code>@if</code> and <code>@for</code>, and <code>inject()</code>."), P("<code>NgModule</code> و<code>*ngIf</code> تقرؤهما في المشاريع الأقدم.", "You will read <code>NgModule</code> and <code>*ngIf</code> in older projects."), "npm install -g @angular/cli\nng new my-app\ncd my-app\nng serve"),
    C(12, P("اكشف الصياغة القديمة", "Catch old syntax"), "Rewrite this template with the built-in control flow and explain the track expression in @for.", [P("لا <code>*ngIf</code> ولا <code>*ngFor</code>.", "No <code>*ngIf</code> or <code>*ngFor</code>."), P("<code>track</code> يستخدم معرّفًا ثابتًا.", "<code>track</code> uses a stable id.")], P("جرّب قائمة فارغة.", "Try an empty list.")),
    C(23, P("راجع طلب HTTP", "Review an HTTP call"), "Review my Angular service for typed responses, error handling, loading state and unsubscribe leaks.", [P("الخطأ يظهر للمستخدم.", "The user sees the error."), P("لا أسرار في كود الواجهة.", "No secrets in front-end code.")], P("أضف حالة التحميل.", "Add a loading state.")),
    C(28, P("Signal أم RxJS؟", "Signal or RxJS?"), "Give me 4 scenarios and ask me to choose signals or RxJS for each, then discuss.", [P("الحالة المتزامنة: signals. تيارات الأحداث: RxJS.", "Synchronous state: signals. Event streams: RxJS.")], P("حوّل خاصية واحدة إلى signal.", "Convert one property to a signal.")),
  ],
};

const UI = {
  ar: { kicker: "اشتغل مع الـ AI", setup: "المعيار الحالي وطريقة العمل", now: "المعيار الحالي", old: "انتبه للقديم", cmd: "جهّز بيئتك", loop: "دورة العمل", loopText: "حدّد المطلوب، ثم اطلب، ثم اقرأ كل سطر، ثم شغّل واختبر، ثم أصلح.", safety: "لا تلصق مفاتيح أو كلمات سر أو بيانات شخصية في أي أداة.", prompt: "جرّب هذا الطلب (يمكنك كتابته بالعربية)", check: "تحقّق من الإجابة", task: "دورك" },
  en: { kicker: "Work with AI", setup: "The current standard and how to work", now: "Current standard", old: "Watch out for old style", cmd: "Set up your environment", loop: "The working loop", loopText: "Specify, ask, read every line, run and test, then fix.", safety: "Never paste keys, passwords or personal data into any tool.", prompt: "Try this prompt", check: "Verify the answer", task: "Your turn" },
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function aiCard(item, lang) {
  const u = UI[lang], i = lang === "ar" ? 0 : 1;
  const head = (h) => `<article class="content-card ai-card"><div class="info-label">${u.kicker}</div><h2>${h}</h2>`;
  if (item.start) return `${head(u.setup)}<h3>${u.now}</h3><p>${item.now[i]}</p><h3>${u.old}</h3><p>${item.old[i]}</p>${item.cmd ? `<h3>${u.cmd}</h3><pre dir="ltr"><code>${esc(item.cmd)}</code></pre>` : ""}<h3>${u.loop}</h3><p>${u.loopText}</p><p class="ai-safety">${u.safety}</p></article>`;
  return `${head(item.title[i])}<h3>${u.prompt}</h3><pre class="ai-prompt" dir="ltr"><code>${esc(item.prompt)}</code></pre><h3>${u.check}</h3><ul>${item.check.map((c) => `<li>${c[i]}</li>`).join("")}</ul><h3>${u.task}</h3><p>${item.task[i]}</p></article>`;
}

export function applyAI(track, lessons) {
  const special = AI[track] || [], done = new Set(special.filter((x) => !x.start).map((x) => x.n));
  for (const item of [...special, ...rows(track).filter((x) => !done.has(x.n))]) {
    const id = `${track}-${String(item.start ? 1 : item.n).padStart(2, "0")}`;
    const l = lessons.find((x) => x.id === id);
    if (!l) throw new Error("AI card for unknown lesson " + id);
    const body = l.body && typeof l.body === "object" ? l.body : (l.body = { ar: "" });
    const en = typeof body.en === "string" && body.en ? body.en : body.ar;
    body.en = en + aiCard(item, "en"); body.ar = body.ar + aiCard(item, "ar");
  }
}
