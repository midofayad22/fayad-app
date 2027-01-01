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
      ["النوع المستنتج للمتغير يعتمد على إمكانية تغييره. <code>const</code> يحتفظ بالحرفية لأن القيمة ثابتة، و<code>let</code> يوسّعها إلى النوع الأعم. الكائنات تتوسع خصائصها أيضًا: <code>const o = { mode: \"fast\" }</code> نوع <code>mode</code> فيه <code>string</code> لا <code>\"fast\"</code>، فإن مررت <code>o.mode</code> لدالة تتوقع <code>\"fast\" | \"slow\"</code> ستحصل على خطأ. الحل <code>as const</code> أو <code>satisfies</code> أو كتابة النوع.",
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
  "ts-04": E(
    [dp("عناصر المصفوفة والفهرس الآمن", "Array elements and safe indexing",
      ["<code>xs[5]</code> على مصفوفة من 3 عناصر يُعطي <code>undefined</code> وقت التشغيل لكن TypeScript يقول <code>number</code>. تفعيل <code>noUncheckedIndexedAccess</code> يغيّر النوع إلى <code>number | undefined</code> فتُجبر على فحص الوجود. هو ليس ضمن <code>strict</code> لكنه يُنصح به في المشاريع الجديدة. للحلقات استخدم <code>for...of</code> الذي لا يمر بالفهرس.",
        pre(`const xs = [10, 20, 30];
const v = xs[5];        // number (without the flag)
// with noUncheckedIndexedAccess: number | undefined
if (v !== undefined) console.log(v + 1);`)],
      ["<code>xs[5]</code> on a 3-element array gives <code>undefined</code> at run time but TypeScript says <code>number</code>. Enabling <code>noUncheckedIndexedAccess</code> changes the type to <code>number | undefined</code> so you must check for existence. It is not part of <code>strict</code> but is recommended for new projects. For loops use <code>for...of</code>, which does not go through indexes.",
        pre(`const xs = [10, 20, 30];
const v = xs[5];        // number (without the flag)
// with noUncheckedIndexedAccess: number | undefined
if (v !== undefined) console.log(v + 1);`)]),
     dp("كائن as const مقابل enum بالتفصيل", "as const object versus enum in detail",
      ["<code>as const</code> يجعل الكائن للقراءة فقط بقيم حرفية، و<code>typeof Role</code> يعطي نوع الكائن و<code>keyof typeof Role</code> مفاتيحه، وبفهرسته بالمفاتيح تحصل على union القيم. تكسب: لا شيفرة إضافية، وتتوافق القيم مع نصوص عادية قادمة من API (<code>\"admin\"</code> يُقبل مباشرة) بينما الـ enum النصي لا يقبل النص العادي. وتخسر: الـ enum يعطي اسمًا واحدًا بنوعه وقيمته بسهولة وبحثًا عكسيًا للرقمي.",
        "الخلاصة العملية: للقيم المتبادلة مع الخارج (JSON، قاعدة بيانات) فضّل union أو <code>as const</code>."],
      ["<code>as const</code> makes the object read-only with literal values, <code>typeof Role</code> gives the object type and <code>keyof typeof Role</code> its keys, and indexing by the keys gives the union of values. You gain: no extra code, and values are compatible with plain strings coming from an API (<code>\"admin\"</code> is accepted directly) whereas a string enum does not accept a plain string. You lose: enum gives one name for type and value with ease, and reverse lookup for numeric ones.",
        "The practical takeaway: for values exchanged with the outside (JSON, a database) prefer a union or <code>as const</code>."])],
    [iq("junior", "ما الفرق بين الـ tuple والمصفوفة؟", "What is the difference between a tuple and an array type?",
        "الـ tuple بطول ثابت وأنواع محددة لكل موضع، والمصفوفة بطول مفتوح ونوع واحد للعناصر.",
        "A tuple has a fixed length and a specific type per position, an array has an open length and one element type."),
      iq("junior", "كيف أمنع تعديل مصفوفة؟", "How do I prevent an array from being modified?",
        "أكتب نوعها <code>readonly T[]</code> أو أستخدم <code>as const</code> على القيمة الحرفية؛ وهذا فحص وقت الترجمة فقط ولا يجمّد المصفوفة وقت التشغيل (لذلك <code>Object.freeze</code> لو أردت ذلك).",
        "I write its type as <code>readonly T[]</code> or use <code>as const</code> on the literal; this is a compile-time check only and does not freeze the array at run time (use <code>Object.freeze</code> for that)."),
      iq("mid", "ما عيوب الـ enum الرقمي؟", "What are the drawbacks of numeric enums?",
        "يقبل أي رقم تقريبًا في بعض الإصدارات القديمة، ويولّد كائنًا بحثًا مزدوجًا، ويخفي معنى القيم عند الطباعة، ويصعب تغيير ترتيبه دون كسر البيانات المخزنة.",
        "In older versions it accepted nearly any number, it generates a two-way lookup object, hides value meaning when printed, and is hard to reorder without breaking stored data."),
      iq("senior", "ما <code>erasableSyntaxOnly</code> ولماذا ظهر؟", "What is <code>erasableSyntaxOnly</code> and why did it appear?",
        "خيار يمنع الصيغ التي تحتاج تحويلًا حقيقيًا (enum، namespace، خصائص المعاملات في الكلاسات) ليبقى كل TypeScript قابلًا للحذف ببساطة، وهو ما يتيح لـ Node تشغيل ملفات <code>.ts</code> بإزالة الأنواع فقط.",
        "An option that forbids syntax needing real transformation (enum, namespace, parameter properties in classes) so all TypeScript can simply be erased, which lets Node run <code>.ts</code> files by just stripping types.")],
    [ts("handbook/2/everyday-types.html#arrays", "الدليل: المصفوفات", "TypeScript Handbook: Arrays"),
      ts("handbook/2/objects.html#tuple-types", "الدليل: Tuple types", "TypeScript Handbook: Tuple Types"),
      ts("handbook/enums.html", "الدليل: Enums", "TypeScript Handbook: Enums"),
      w3("typescript_arrays.php", "W3Schools: المصفوفات", "W3Schools: TypeScript Arrays")]),
  "ts-05": E(
    [dp("التبعية في المعاملات (parameter bivariance) وstrictFunctionTypes", "Parameter variance and strictFunctionTypes",
      ["عند تعيين دالة إلى نوع دالة، يتحقق المترجم من المعاملات بالعكس (contravariance): الدالة التي تقبل نوعًا أعم يمكن استخدامها مكان دالة تقبل نوعًا أضيق، لا العكس. الخيار <code>strictFunctionTypes</code> (ضمن strict) يفرض ذلك على الدوال، بينما تبقى الطرق المكتوبة بصيغة method مرنة (bivariant) لأسباب توافق. نتيجة عملية: عرّف أحداثك بصيغة خاصية دالة <code>onClick: (e: Ev) =&gt; void</code> لتحصل على فحص أصرم.",
        pre(`type Handler = (e: MouseEvent) => void;
const generic: (e: Event) => void = () => {};
const ok: Handler = generic;   // accepts wider type: fine
// const bad: (e: Event) => void = (e: MouseEvent) => {}; // error`)],
      ["When assigning a function to a function type the compiler checks parameters in reverse (contravariance): a function that accepts a wider type can stand in for one that accepts a narrower type, not the other way round. The option <code>strictFunctionTypes</code> (part of strict) enforces this for functions, while members written in method syntax stay lenient (bivariant) for compatibility reasons. Practical result: declare your events as function properties <code>onClick: (e: Ev) =&gt; void</code> to get stricter checking.",
        pre(`type Handler = (e: MouseEvent) => void;
const generic: (e: Event) => void = () => {};
const ok: Handler = generic;   // accepts wider type: fine
// const bad: (e: Event) => void = (e: MouseEvent) => {}; // error`)]),
     dp("الـ overloads: الترتيب والتنفيذ", "Overloads: order and the implementation",
      ["المترجم يجرّب التواقيع من الأعلى إلى الأسفل ويأخذ أول مطابق، فضع الأخص أولًا. توقيع التنفيذ لا يُحسب كأحد التواقيع العامة، ويجب أن يكون متوافقًا مع كلها. وإن وجدت نفسك تكتب خمسة overloads فالغالب أن generic مع conditional type أو دوال منفصلة التسمية أوضح."],
      ["The compiler tries signatures from top to bottom and takes the first match, so put the most specific first. The implementation signature does not count as a public one and must be compatible with all of them. If you find yourself writing five overloads, a generic with a conditional type or separately named functions is usually clearer."])],
    [iq("junior", "كيف أجعل معاملًا اختياريًا؟", "How do I make a parameter optional?",
        "بإضافة <code>?</code> بعد اسمه، أو بإعطائه قيمة افتراضية. المعامل الاختياري يصبح نوعه متحدًا مع <code>undefined</code> داخل الدالة، فيجب التعامل مع هذه الحالة.",
        "By adding <code>?</code> after its name, or by giving it a default value. An optional parameter includes <code>undefined</code> in its type inside the function, so that case has to be handled."),
      iq("junior", "ما نوع الإرجاع المستنتج لدالة بلا <code>return</code>؟", "What return type is inferred for a function with no <code>return</code>?",
        "<code>void</code>، أي أن قيمة الاستدعاء لا يُفترض استخدامها. أما الدالة التي ترمي خطأ دائمًا ويُصرَّح بنوعها فنوعها <code>never</code>.",
        "<code>void</code>, meaning the result of the call is not meant to be used. A function that always throws can instead be annotated with <code>never</code>."),
      iq("mid", "ما الفرق بين <code>void</code> و<code>undefined</code> كنوع إرجاع؟", "What is the difference between <code>void</code> and <code>undefined</code> as a return type?",
        "<code>undefined</code> يعني أن الدالة يجب أن تُرجع القيمة <code>undefined</code> صراحةً، أما <code>void</code> فتعني «لا يهم ما يرجع»، ولذلك يُستخدم في callbacks.",
        "<code>undefined</code> means the function must explicitly return the value <code>undefined</code>, while <code>void</code> means \"what is returned does not matter\", so it is used for callbacks."),
      iq("senior", "ما هو contravariance للمعاملات ولماذا يهم؟", "What is parameter contravariance and why does it matter?",
        "الدالة المقبولة مكان نوع دالة يجب أن تتقبل كل ما يتقبله النوع المتوقع (أو أكثر). يمنع هذا تمرير معالج يتوقع نوعًا أضيق إلى مكان سيُستدعى فيه بنوع أعم فيفشل وقت التشغيل.",
        "A function accepted in place of a function type must accept everything the expected type accepts (or more). This prevents passing a handler that expects a narrower type to a place where it will be called with a wider one and fail at run time.")],
    [ts("handbook/2/functions.html", "الدليل: عن الدوال", "TypeScript Handbook: More on Functions"),
      ts("handbook/2/everyday-types.html#functions", "الدليل: الدوال اليومية", "TypeScript Handbook: Functions in Everyday Types"),
      mdn("Web/JavaScript/Guide/Functions", "MDN: الدوال", "MDN: Functions"),
      w3("typescript_functions.php", "W3Schools: الدوال", "W3Schools: TypeScript Functions")]),
  "ts-06": E(
    [dp("البنيوية مقابل الاسمية ومشكلة الأنواع المتشابهة", "Structural versus nominal typing and look-alike types",
      ["لأن الأنواع بنيوية فإن <code>UserId</code> و<code>OrderId</code> إذا كان كلاهما <code>number</code> قابلان للتبديل دون تحذير، وهذا مصدر أخطاء حقيقية. الحل المعروف هو الأنواع الموسومة (branded types) التي نراها في درس لاحق. وبالمقابل البنيوية تسهّل الاختبار: يكفيك تمرير كائن بسيط يطابق الشكل بدل محاكاة كلاس كامل.",
        pre(`type UserId = number;
type OrderId = number;
const u: UserId = 1;
const o: OrderId = u; // allowed: same structure`)],
      ["Because types are structural, <code>UserId</code> and <code>OrderId</code>, if both are <code>number</code>, are interchangeable without a warning, which is a real source of bugs. The known fix is branded types, which we see in a later lesson. On the other hand structural typing makes testing easier: you just pass a plain object matching the shape instead of mocking a whole class.",
        pre(`type UserId = number;
type OrderId = number;
const u: UserId = 1;
const o: OrderId = u; // allowed: same structure`)]),
     dp("اختر type أم interface عمليًا", "Choosing type or interface in practice",
      ["رسائل الخطأ في <code>interface</code> تعرض الاسم، وفي <code>type</code> المعقد قد تعرض البنية كاملة. <code>extends</code> يكتشف التعارض مبكرًا ويعطي خطأ عند الوراثة، بينما التقاطع <code>&amp;</code> قد يُنتج <code>never</code> بصمت. لذلك للأشكال التي تُورَّث فضّل interface، ولأي شيء يحتاج union أو mapped type فلا بديل عن type."],
      ["Error messages show the name for an <code>interface</code>, while for a complex <code>type</code> they may print the whole structure. <code>extends</code> detects conflicts early and errors on inheritance, whereas an intersection <code>&amp;</code> may silently produce <code>never</code>. So for shapes that get extended prefer interface, and for anything needing a union or a mapped type there is no alternative to type."])],
    [iq("junior", "ما الفرق بين <code>type</code> و<code>interface</code>؟", "What is the difference between <code>type</code> and <code>interface</code>?",
        "كلاهما يصف الكائنات؛ interface قابل للدمج والوراثة بـ extends، وtype يصف union وtuple والأنواع المشتقة ولا يُدمج.",
        "Both describe objects; interface can be merged and extended with extends, type describes unions, tuples and derived types and cannot merge."),
      iq("junior", "كيف أصف قاموسًا بمفاتيح غير معروفة؟", "How do I describe a dictionary with unknown keys?",
        "<code>Record&lt;string, T&gt;</code> أو index signature <code>{ [k: string]: T }</code>.",
        "<code>Record&lt;string, T&gt;</code> or an index signature <code>{ [k: string]: T }</code>."),
      iq("mid", "لماذا يقبل TypeScript كائنًا بخصائص زائدة أحيانًا ويرفضه أحيانًا؟", "Why does TypeScript sometimes accept an object with extra properties and sometimes reject it?",
        "الفحص الزائد يعمل فقط على كائن حرفي يُسند مباشرة إلى نوع معروف، لأنه الحالة التي يغلب أن يكون فيها الزائد خطأ إملائيًا. المتغيرات تُقارن بنيويًا.",
        "The excess check works only on an object literal assigned directly to a known type, since that is where extras are most likely typos. Variables are compared structurally."),
      iq("senior", "كيف تمنع خلط معرّفين من نفس النوع الأساسي؟", "How do you stop two identifiers of the same base type being mixed up?",
        "باستخدام branded types: <code>type UserId = number &amp; { readonly __brand: \"UserId\" }</code> مع دالة إنشاء تتحقق من القيمة، فلا يُقبل رقم عادي ولا معرّف من نوع آخر.",
        "With branded types: <code>type UserId = number &amp; { readonly __brand: \"UserId\" }</code> plus a constructor function that validates the value, so neither a plain number nor another id type is accepted.")],
    [ts("handbook/2/objects.html", "الدليل: أنواع الكائنات", "TypeScript Handbook: Object Types"),
      ts("handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces", "الدليل: type مقابل interface", "TypeScript Handbook: Type Aliases and Interfaces"),
      ts("handbook/declaration-merging.html", "الدليل: دمج التعريفات", "TypeScript Handbook: Declaration Merging"),
      w3("typescript_object_types.php", "W3Schools: أنواع الكائنات", "W3Schools: TypeScript Object Types")]),
  "ts-07": E(
    [dp("نمذجة الحالات المستحيلة: اجعلها غير قابلة للتمثيل", "Modelling impossible states: make them unrepresentable",
      ["بدل <code>{ loading: boolean; data?: T; error?: string }</code> الذي يسمح بـ loading وerror معًا، استخدم اتحادًا مميَّزًا لا يمكن فيه وجود حالة متناقضة. يقل عدد الفحوص <code>if</code> في الواجهة وتختفي أخطاء «عرض البيانات القديمة مع الخطأ». هذا ما يسمى make illegal states unrepresentable.",
        pre(`type State<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };`)],
      ["Instead of <code>{ loading: boolean; data?: T; error?: string }</code>, which allows loading and error together, use a discriminated union in which a contradictory state cannot exist. The number of <code>if</code> checks in the UI drops and bugs like \"showing stale data with the error\" disappear. This is known as making illegal states unrepresentable.",
        pre(`type State<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };`)]),
     dp("التضييق بـ in وبعدة طرق", "Narrowing with in and other ways",
      ["إن لم يوجد حقل مميِّز، يمكن التضييق بعامل <code>in</code> (<code>\"r\" in s</code>) أو بدالة type guard مخصصة تُرجع <code>s is Square</code>. لكن الحقل الحرفي أوضح وأسرع وأقل عرضة للخطأ عندما تتحكم في تعريف الأنواع."],
      ["When no discriminant field exists you can narrow with the <code>in</code> operator (<code>\"r\" in s</code>) or a custom type guard that returns <code>s is Square</code>. But a literal field is clearer, faster and less error-prone when you control the type definitions."])],
    [iq("junior", "ما الاتحاد في TypeScript؟", "What is a union in TypeScript?",
        "نوع يقبل قيمة من عدة أنواع مكتوبة بـ <code>|</code>.",
        "A type that accepts a value from several types written with <code>|</code>."),
      iq("mid", "ما الاتحاد المميَّز وفائدته؟", "What is a discriminated union and what is it for?",
        "اتحاد من كائنات يشترك كلٌّ منها في حقل حرفي يعرّف حالته، فيضيّق المترجم النوع تلقائيًا عند فحص الحقل، ويتيح فحصًا شاملًا لكل الحالات.",
        "A union of objects that each share a literal field identifying their case, so the compiler narrows the type automatically when the field is checked, and enables exhaustive checking of all cases."),
      iq("mid", "ما الفرق بين الاتحاد والتقاطع؟", "What is the difference between union and intersection?",
        "الاتحاد «أو»: القيمة من نوع واحد فقط من الأنواع. التقاطع «و»: القيمة تحقق كل الأنواع معًا.",
        "A union is \"or\": the value is of just one of the types. An intersection is \"and\": the value satisfies all the types together."),
      iq("senior", "كيف تضمن أن إضافة حالة جديدة لا تُنسى في كل الأماكن؟", "How do you make sure a new case is never forgotten everywhere?",
        "بالفحص الشامل: في default أسند القيمة إلى <code>never</code> (أو دالة <code>assertNever</code>)، أو بقاعدة typescript-eslint <code>switch-exhaustiveness-check</code>، فيفشل البناء عند أي حالة غير معالجة.",
        "With exhaustiveness checking: in default assign the value to <code>never</code> (or an <code>assertNever</code> function), or the typescript-eslint rule <code>switch-exhaustiveness-check</code>, so the build fails on any unhandled case.")],
    [ts("handbook/2/everyday-types.html#union-types", "الدليل: الاتحادات", "TypeScript Handbook: Union Types"),
      ts("handbook/2/narrowing.html#discriminated-unions", "الدليل: الاتحادات المميَّزة", "TypeScript Handbook: Discriminated Unions"),
      ts("handbook/2/objects.html#intersection-types", "الدليل: التقاطعات", "TypeScript Handbook: Intersection Types"),
      w3("typescript_union_types.php", "W3Schools: الاتحادات", "W3Schools: TypeScript Union Types")]),
};
