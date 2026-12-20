// Deep-dive layer, part 1 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D } from "../_deep.js";

const T = "https://www.typescriptlang.org/docs/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const ts = (path, ar, en) => ({ s: "TS", u: T + path, t: D(ar, en) });
const node = (path, ar, en) => ({ s: "NODE", u: "https://nodejs.org/api/" + path, t: D(ar, en) });
const w3 = (path, ar, en) => ({ s: "W3S", u: "https://www.w3schools.com/typescript/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

const C01 = pre(`// input.ts
interface User { id: number; name: string }
const u: User = { id: 1, name: "Sara" };
console.log(u.name.toUpperCase());

// output.js (after tsc): types are simply gone
const u = { id: 1, name: "Sara" };
console.log(u.name.toUpperCase());`);
const C02 = pre(`// Compile-time only: the compiler trusts the annotation
const data = JSON.parse(text) as { id: number };

// Run-time check at the boundary: now the type is earned
function isUser(v: unknown): v is { id: number } {
  return typeof v === "object" && v !== null && typeof (v as { id?: unknown }).id === "number";
}`);

export const DEEP = {
  "ts-01": E(
    [dp("ماذا يفعل tsc بالضبط", "What tsc actually does",
      ["يمر المترجم بمراحل: يحلل الملفات إلى شجرة (parse)، ويربط الأسماء بتصريحاتها (bind)، ثم يفحص الأنواع (check)، وأخيرًا يخرج JavaScript و/أو ملفات <code>.d.ts</code> (emit). مرحلة الفحص والإخراج مستقلتان، ولهذا يمكن استخدام أدوات مثل esbuild أو Node نفسه لحذف الأنواع فقط بلا فحص، ويبقى <code>tsc --noEmit</code> مسؤولًا عن الفحص وحده.",
        C01,
        "نتيجة هذا الفصل: أخطاء الأنواع لا تمنع التشغيل بحد ذاتها، والتشغيل الناجح لا يعني أن الأنواع سليمة. في خط التسليم المستمر شغّل الفحص صراحةً ولا تعتمد على أن البناء «نجح»."],
      ["The compiler runs in phases: it parses files into a tree, binds names to their declarations, checks types, and finally emits JavaScript and/or <code>.d.ts</code> files. Checking and emitting are independent, which is why tools such as esbuild, or Node itself, can strip types without checking anything, while <code>tsc --noEmit</code> remains responsible for checking alone.",
        C01,
        "The consequence: type errors do not stop a program by themselves, and a program that runs successfully does not prove the types are sound. In continuous integration run the check explicitly instead of assuming that a build \"succeeded\"."]),
     dp("الأنواع وعد وليست ضمانًا", "Types are a promise, not a guarantee",
      ["النوع في TypeScript هو ادعاء يقبله المترجم ثم يبني عليه. الحالات التي يقدّم فيها المطور ادعاءً دون دليل: <code>as</code> و<code>any</code> وعلامة <code>!</code> وإعلانات المكتبات الخاطئة. أما البيانات القادمة من الشبكة أو التخزين أو المستخدم فشكلها مجهول وقت التشغيل مهما كُتب.",
        C02,
        "الحل ليس تجنب TypeScript بل وضع التحقق عند الحدود (مكتبات مثل Zod أو دوال type guard يدوية) ثم ترك بقية الكود يثق بالأنواع. سنعود لهذا في دروس معالجة الأخطاء وكتابة واجهات API."],
      ["A type in TypeScript is a claim that the compiler accepts and then builds upon. The places where a developer makes a claim without evidence are <code>as</code>, <code>any</code>, the <code>!</code> operator and incorrect library declarations. Data coming from the network, storage or a user has an unknown shape at run time no matter what is written.",
        C02,
        "The answer is not to avoid TypeScript but to validate at the boundaries (libraries such as Zod, or hand-written type guard functions) and then let the rest of the code trust the types. We return to this in the error-handling and API-typing lessons."]),
     dp("لماذا نقلوا المترجم إلى Go", "Why the compiler moved to Go",
      ["مع كبر المشاريع صار الفحص بطيئًا على المحرك القديم المكتوب بـ JavaScript. في TypeScript 7.0 (يوليو 2026) أعاد الفريق كتابة المترجم بلغة Go كبرنامج أصلي يستفيد من تعدد الأنوية والذاكرة المشتركة، مع الحفاظ على سلوك الفحص نفسه قدر الإمكان، فتقارب السرعة 10 أضعاف في البناء الكامل وتصبح استجابة المحرر أسرع بكثير.",
        "ما يعنيك كمطور: الأمر <code>tsc</code> نفسه، وكود TypeScript نفسه. تأثر الأدوات التي تستعمل واجهة المترجم البرمجية (محللات lint وبعض الأطر) ريثما تتوفر واجهة جديدة، وأُزيلت خيارات قديمة بأخطاء صريحة. راجع ملاحظات الإصدار قبل ترقية مشروع كبير."],
      ["As projects grew, checking became slow on the old engine written in JavaScript. In TypeScript 7.0 (July 2026) the team rewrote the compiler in Go as a native program that exploits multiple cores and shared memory, keeping checking behavior as identical as possible, so full builds are roughly 10x faster and the editor responds much more quickly.",
        "What it means for you: the same <code>tsc</code> command and the same TypeScript code. Tools that use the compiler's programmatic API (lint rules, some frameworks) are affected until a new API is available, and old options were removed with hard errors. Read the release notes before upgrading a large project."])],
    [iq("junior", "ما الفرق بين TypeScript و JavaScript؟", "What is the difference between TypeScript and JavaScript?",
        "TypeScript هو JavaScript مضافًا إليه نظام أنواع ساكن. تُفحص الأنواع وقت البناء ثم تُمحى، والناتج JavaScript يعمل في أي بيئة. أي كود JavaScript صحيح هو كود TypeScript صحيح، لكن العكس ليس صحيحًا.",
        "TypeScript is JavaScript plus a static type system. Types are checked at build time and then erased, and the output is JavaScript that runs anywhere. Any valid JavaScript is valid TypeScript, but not the other way round."),
      iq("junior", "هل يعمل TypeScript مباشرة في المتصفح؟", "Does TypeScript run directly in the browser?",
        "لا. المتصفح يشغل JavaScript فقط، فيجب تحويل الملفات بـ <code>tsc</code> أو أداة بناء مثل Vite أو esbuild. أما في Node الحديث فيمكن تشغيل ملفات <code>.ts</code> التي تحتوي صياغة قابلة للمحو مباشرة دون فحص أنواع.",
        "No. Browsers only run JavaScript, so files must be converted by <code>tsc</code> or a build tool such as Vite or esbuild. In modern Node you can run <code>.ts</code> files that contain only erasable syntax directly, without type checking."),
      iq("mid", "ما هو type erasure وما نتائجه العملية؟", "What is type erasure and what are its practical consequences?",
        "هو حذف كل بنى الأنواع عند التحويل. نتائجه: لا يوجد <code>instanceof</code> على <code>interface</code>، ولا يمكن تغيير سلوك البرنامج بحسب نوع generic، ولا ضمان لشكل بيانات الخارج، فنستخدم type guards أو مكتبات تحقق عند الحدود.",
        "It is the removal of all type constructs during compilation. Consequences: no <code>instanceof</code> on an <code>interface</code>, no way to change behavior based on a generic type, and no guarantee about external data, so we use type guards or validation libraries at the boundaries."),
      iq("mid", "ما الفرق بين <code>any</code> و<code>unknown</code>؟", "What is the difference between <code>any</code> and <code>unknown</code>?",
        "<code>any</code> يطفئ الفحص: يمكن استخدام القيمة بأي طريقة وتُسند لأي نوع. <code>unknown</code> يقبل أي قيمة لكن لا يسمح بأي استخدام قبل تضييق النوع بفحص. استخدم <code>unknown</code> للبيانات غير الموثوقة.",
        "<code>any</code> switches checking off: the value can be used any way and assigned to any type. <code>unknown</code> accepts any value but allows no use until you narrow the type with a check. Prefer <code>unknown</code> for untrusted data."),
      iq("senior", "كيف تقنع فريقًا بإدخال TypeScript إلى قاعدة JavaScript كبيرة؟", "How would you convince a team to adopt TypeScript in a large JavaScript codebase?",
        "أبدأ بالتدرج لا بإعادة كتابة: <code>allowJs</code> و<code>checkJs</code> أو JSDoc، ثم تحويل الملفات الأكثر تغيّرًا والحدود المشتركة (واجهات API والنماذج) أولًا، وتشغيل <code>tsc --noEmit</code> في CI، ورفع الصرامة تدريجيًا. أقيس النتيجة بعدد الأخطاء المكتشفة قبل الإنتاج وسرعة إعادة الهيكلة.",
        "I would go incremental, not rewrite: <code>allowJs</code> and <code>checkJs</code> or JSDoc, then convert the most-changed files and shared boundaries (API contracts, models) first, run <code>tsc --noEmit</code> in CI, and raise strictness gradually. I would measure success by bugs caught before production and the speed of refactors.")],
    [ts("handbook/typescript-from-scratch.html", "TypeScript للمبتدئين: ما هو وكيف يعمل", "TypeScript Handbook: TypeScript for the Absolute Beginner"),
      ts("handbook/2/basic-types.html", "الدليل: الأنواع الأساسية والمحو", "TypeScript Handbook: The Basics (static type-checking, erased types)"),
      ts("tsconfig/", "مرجع خيارات tsconfig (strict وغيرها)", "TSConfig reference (strict and the rest)"),
      w3("typescript_intro.php", "W3Schools: مقدمة TypeScript", "W3Schools: TypeScript Introduction")]),
  "ts-02": E(
    [dp("ماذا يحدث عندما تكتب <code>npx tsc</code>", "What happens when you run <code>npx tsc</code>",
      ["يبحث <code>tsc</code> عن <code>tsconfig.json</code> صعودًا من المجلد الحالي، فيقرأ <code>include</code> و<code>files</code> ليعرف الملفات، ثم يطبق <code>compilerOptions</code>. الأمر <code>npx</code> يشغّل النسخة الموجودة في <code>node_modules/.bin</code> فتضمن أن الجميع يستخدمون الإصدار المثبت في <code>package.json</code>. إن مرّرت اسم ملف مباشرة (<code>tsc file.ts</code>) يتجاهل <code>tsconfig.json</code> تمامًا، وهذا مصدر ارتباك شائع.",
        pre(`npx tsc            # uses tsconfig.json
npx tsc file.ts    # IGNORES tsconfig.json (defaults apply)
npx tsc -p tsconfig.build.json   # a specific config
npx tsc --showConfig             # print the resolved configuration`)],
      ["<code>tsc</code> looks for <code>tsconfig.json</code> upward from the current folder, reads <code>include</code> and <code>files</code> to find the sources, then applies <code>compilerOptions</code>. <code>npx</code> runs the copy in <code>node_modules/.bin</code>, so everyone uses the version pinned in <code>package.json</code>. If you pass a file name directly (<code>tsc file.ts</code>) it ignores <code>tsconfig.json</code> entirely, a common source of confusion.",
        pre(`npx tsc            # uses tsconfig.json
npx tsc file.ts    # IGNORES tsconfig.json (defaults apply)
npx tsc -p tsconfig.build.json   # a specific config
npx tsc --showConfig             # print the resolved configuration`)]),
     dp("أي طريقة تشغيل تختار", "Which way of running to choose",
      ["هناك ثلاث طرق متكاملة لا متنافسة: (1) <strong>tsc</strong> للفحص والبناء الكامل وتوليد ملفات <code>.d.ts</code>؛ (2) <strong>tsx</strong> أو <strong>Node</strong> لتشغيل ملف دون بناء أثناء التطوير؛ (3) <strong>Vite أو esbuild أو الحزم</strong> لتطبيقات الويب، وهي تحذف الأنواع فقط وتترك الفحص لـ <code>tsc --noEmit</code> في السكربت وCI. قاعدة جيدة: اجعل <code>npm run typecheck</code> إلزاميًا قبل الدمج، ولا تعتمد على أن التطبيق «يعمل».",
        pre(`{
  "scripts": {
    "dev": "tsx --watch src/index.ts",
    "typecheck": "tsc --noEmit",
    "build": "tsc",
    "test": "vitest run"
  }
}`)],
      ["There are three complementary ways, not competing ones: (1) <strong>tsc</strong> for checking, full builds and generating <code>.d.ts</code> files; (2) <strong>tsx</strong> or <strong>Node</strong> to run a file without a build during development; (3) <strong>Vite, esbuild or bundlers</strong> for web apps, which only strip types and leave checking to <code>tsc --noEmit</code> in a script and in CI. A good rule: make <code>npm run typecheck</code> mandatory before merging, and never rely on the app merely \"working\".",
        pre(`{
  "scripts": {
    "dev": "tsx --watch src/index.ts",
    "typecheck": "tsc --noEmit",
    "build": "tsc",
    "test": "vitest run"
  }
}`)])],
    [iq("junior", "كيف تبدأ مشروع TypeScript من الصفر؟", "How do you start a TypeScript project from scratch?",
        "<code>npm init -y</code> ثم <code>npm i -D typescript</code> ثم <code>npx tsc --init</code>، وتنشئ مجلد <code>src</code>، وتضبط <code>rootDir</code> و<code>outDir</code>، وتشغل <code>npx tsc</code> أو <code>--watch</code>.",
        "<code>npm init -y</code>, then <code>npm i -D typescript</code>, then <code>npx tsc --init</code>; create a <code>src</code> folder, set <code>rootDir</code> and <code>outDir</code>, and run <code>npx tsc</code> or <code>--watch</code>."),
      iq("junior", "ما وظيفة <code>tsconfig.json</code>؟", "What does <code>tsconfig.json</code> do?",
        "يحدد جذر المشروع والملفات المضمّنة وخيارات المترجم (الهدف والوحدات والصرامة والمسارات). وجوده يجعل <code>tsc</code> والمحرر يتعاملان مع المجلد كمشروع واحد.",
        "It marks the project root, the included files and the compiler options (target, modules, strictness, paths). Its presence makes <code>tsc</code> and the editor treat the folder as one project."),
      iq("mid", "لماذا لا يكفي أن «يعمل» التطبيق بعد التشغيل عبر tsx أو Vite؟", "Why is it not enough that the app \"works\" when run via tsx or Vite?",
        "لأن هذه الأدوات تحذف الأنواع ولا تفحصها. قد يعمل الكود وفيه أخطاء أنواع. الفحص الحقيقي يتم بـ <code>tsc --noEmit</code> أو بالمحرر، ويجب أن يكون في CI.",
        "Because these tools only strip types and never check them. Code can run while containing type errors. The real check is <code>tsc --noEmit</code> or the editor, and it must be part of CI."),
      iq("mid", "ما الفرق بين <code>tsc --init</code> و<code>tsc --showConfig</code>؟", "What is the difference between <code>tsc --init</code> and <code>tsc --showConfig</code>?",
        "<code>--init</code> ينشئ ملف <code>tsconfig.json</code> جديدًا بقيم افتراضية معلّقة، أما <code>--showConfig</code> فيطبع الإعدادات النهائية بعد دمج <code>extends</code> دون كتابة أي ملف، وهو مفيد لتشخيص ما يُطبَّق فعلًا.",
        "<code>--init</code> creates a new <code>tsconfig.json</code> with commented defaults, while <code>--showConfig</code> prints the final configuration after resolving <code>extends</code> without writing anything, which is useful to diagnose what actually applies."),
      iq("senior", "كيف تضبط مستودعًا يحتوي عدة حزم TypeScript؟", "How would you set up a repository with several TypeScript packages?",
        "ملف <code>tsconfig.base.json</code> مشترك تمتد منه ملفات كل حزمة بـ <code>extends</code>، ومع <code>references</code> و<code>composite</code> للبناء التدريجي، وسكربت <code>tsc -b</code> في الجذر، ويفضّل أن تحدد الحزم نقاط دخولها في <code>exports</code> بملفات <code>.d.ts</code>.",
        "A shared <code>tsconfig.base.json</code> that each package extends with <code>extends</code>, plus <code>references</code> and <code>composite</code> for incremental builds, a root <code>tsc -b</code> script, and packages that declare their entry points in <code>exports</code> with <code>.d.ts</code> files.")],
    [ts("handbook/tsconfig-json.html", "الدليل: ما هو ملف tsconfig.json", "TypeScript Handbook: What is a tsconfig.json"),
      ts("tsconfig/", "مرجع خيارات المترجم", "TSConfig reference"),
      node("typescript.html", "Node.js: تشغيل TypeScript (type stripping)", "Node.js: Running TypeScript natively"),
      w3("typescript_getstarted.php", "W3Schools: البدء مع TypeScript", "W3Schools: TypeScript Getting Started")]),
  "ts-03": E(
    [dp("التوسيع (widening) والتضييق: لماذا يتغير النوع", "Widening and narrowing: why the type changes",
      ["النوع المستنتج للمتغير يعتمد على إمكانية تغييره. <code>const</code> يحتفظ بالحرفية لأن القيمة ثابتة، و<code>let</code> يوسّعها إلى النوع الأعم. الكائنات تتوسع خصائصها أيضًا: <code>const o = { mode: \"fast\" }</code> نوع <code>mode</code> فيه <code>string</code> لا <code>\"fast\"</code>، فإن مررت <code>o</code> لدالة تتوقع <code>\"fast\" | \"slow\"</code> ستحصل على خطأ. الحل <code>as const</code> أو <code>satisfies</code> أو كتابة النوع.",
        pre(`const mode = "fast";                 // "fast"
let m2 = "fast";                     // string
const o = { mode: "fast" };          // { mode: string }
const p = { mode: "fast" } as const; // { readonly mode: "fast" }

function run(m: "fast" | "slow") {}
run(mode);   // ok
// run(o.mode); // error: string is not assignable
run(p.mode); // ok`)],
      ["The inferred type of a variable depends on whether it can change. <code>const</code> keeps the literal because the value is fixed, while <code>let</code> widens it to the general type. Object properties widen too: in <code>const o = { mode: \"fast\" }</code> the type of <code>mode</code> is <code>string</code>, not <code>\"fast\"</code>, so passing <code>o.mode</code> to a function expecting <code>\"fast\" | \"slow\"</code> is an error. The fix is <code>as const</code>, <code>satisfies</code> or writing the type.",
        pre(`const mode = "fast";                 // "fast"
let m2 = "fast";                     // string
const o = { mode: "fast" };          // { mode: string }
const p = { mode: "fast" } as const; // { readonly mode: "fast" }

function run(m: "fast" | "slow") {}
run(mode);   // ok
// run(o.mode); // error: string is not assignable
run(p.mode); // ok`)]),
     dp("هل نكتب نوع الإرجاع دائمًا؟", "Should you always write the return type?",
      ["لا يوجد قاعدة مطلقة. الاستنتاج جيد للدوال المحلية الصغيرة. أما الدوال المُصدَّرة والواجهات العامة فكتابة نوع الإرجاع صراحةً تفيد في ثلاثة أمور: تمنع تسريب نوع غير مقصود إذا غيّرت الجسم، وتسرّع المترجم في المشاريع الكبيرة، وتجعل رسالة الخطأ تظهر في مكان التعريف لا عند المستدعي. كثير من الفرق تفرض ذلك على الدوال المُصدَّرة بقاعدة lint.",
        "مثال: دالة تُرجع <code>user.name</code> ثم عدّلت الجسم ليُرجع <code>user</code> كاملًا؛ بدون نوع إرجاع مكتوب تنكسر كل الاستدعاءات بعيدًا عن الدالة."],
      ["There is no absolute rule. Inference is fine for small local functions. For exported functions and public APIs, writing the return type explicitly helps in three ways: it prevents an unintended type from leaking if you change the body, it speeds up the compiler in large projects, and it makes the error appear where the function is defined rather than at the caller. Many teams enforce it for exported functions with a lint rule.",
        "Example: a function returns <code>user.name</code> and you later change the body to return the whole <code>user</code>; without a written return type every caller far from the function breaks."])],
    [iq("junior", "ما الفرق بين <code>null</code> و<code>undefined</code> في TypeScript؟", "What is the difference between <code>null</code> and <code>undefined</code> in TypeScript?",
        "<code>undefined</code> يعني قيمة لم تُعيّن (متغير بلا قيمة أو خاصية غير موجودة)، و<code>null</code> قيمة «لا شيء» يضعها المبرمج عمدًا. في الوضع الصارم كلاهما نوع مستقل ويجب ذكره صراحةً في النوع.",
        "<code>undefined</code> means a value that was not set (a variable without a value or a missing property), and <code>null</code> is an intentional \"nothing\" set by the programmer. In strict mode each is its own type and must be mentioned explicitly in a type."),
      iq("junior", "متى أكتب النوع ومتى أترك الاستنتاج؟", "When do I write the type and when do I leave inference?",
        "أكتب أنواع معاملات الدوال والواجهات العامة، وأترك المتغيرات المحلية المُهيّأة للاستنتاج.",
        "I write parameter types and public interfaces, and leave initialized local variables to inference."),
      iq("mid", "ما الفرق بين <code>any</code> و<code>unknown</code> و<code>never</code>؟", "What is the difference between <code>any</code>, <code>unknown</code> and <code>never</code>?",
        "<code>any</code> يعطّل الفحص، <code>unknown</code> أعلى نوع آمن (أي قيمة تُسند إليه لكن لا يُستخدم قبل التضييق)، و<code>never</code> أدنى نوع (لا توجد قيمة له) ويُستخدم للدوال التي لا ترجع وللفحص الشامل.",
        "<code>any</code> disables checking, <code>unknown</code> is the safe top type (any value can be assigned to it but it cannot be used before narrowing), and <code>never</code> is the bottom type (it has no values), used for functions that never return and for exhaustiveness checks."),
      iq("mid", "ماذا يفعل <code>noImplicitAny</code>؟", "What does <code>noImplicitAny</code> do?",
        "يجعل المترجم يرفض أي معامل أو متغير لا يستطيع استنتاج نوعه وسيصبح <code>any</code> ضمنيًا، ويجبرك على كتابة النوع. وهو ضمن <code>strict</code>.",
        "It makes the compiler reject any parameter or variable whose type it cannot infer and which would become an implicit <code>any</code>, forcing you to write the type. It is part of <code>strict</code>."),
      iq("senior", "كيف تتعامل مع <code>any</code> الموروث من مكتبة أو JSON؟", "How do you deal with an <code>any</code> inherited from a library or JSON?",
        "أحصره عند الحدود: أستقبله كـ <code>unknown</code> وأتحقق منه بـ type guard أو مكتبة تحقق (Zod وغيرها) ثم أمرر النوع الدقيق للداخل. وأفعّل قواعد lint مثل <code>no-explicit-any</code> و<code>no-unsafe-*</code> لمنع انتشاره.",
        "I contain it at the boundary: receive it as <code>unknown</code>, validate with a type guard or a validation library (Zod and others), then pass the precise type inward. I enable lint rules such as <code>no-explicit-any</code> and <code>no-unsafe-*</code> to stop it spreading.")],
    [ts("handbook/2/everyday-types.html", "الدليل: الأنواع اليومية", "TypeScript Handbook: Everyday Types"),
      ts("handbook/2/types-from-types.html", "الدليل: الأنواع المشتقة من الأنواع", "TypeScript Handbook: Creating Types from Types"),
      ts("handbook/type-inference.html", "الدليل: الاستنتاج", "TypeScript Handbook: Type Inference"),
      w3("typescript_simple_types.php", "W3Schools: الأنواع البسيطة", "W3Schools: TypeScript Simple Types")]),
};
