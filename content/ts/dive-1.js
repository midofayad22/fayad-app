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
};
