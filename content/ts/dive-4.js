// Deep-dive layer, part 4 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D } from "../_deep.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const ts = (path, ar, en) => ({ s: "TS", u: "https://www.typescriptlang.org/docs/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const w3s = (path, ar, en) => ({ s: "W3S", u: "https://www.w3schools.com/typescript/" + path, t: D(ar, en) });
const doc = (u, ar, en) => ({ s: "DOCS", u, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

export const DEEP = {
  "ts-22": E(
    [dp("fetch لا يرمي عند 404", "fetch does not throw on 404",
      ["<code>fetch</code> يرفض الوعد فقط عند أخطاء الشبكة؛ استجابة 404 أو 500 تُعدّ نجاحًا من ناحية الوعد و<code>res.ok</code> يكون false. لذلك تحتاج فحص <code>res.ok</code> يدويًا ورمي خطأ مخصص يحمل الحالة. ثم تحقق من الجسم قبل الاستخدام. اجمع الخطوات في دالة <code>getJson</code> مرة واحدة بدل تكرارها في كل مكان.",
        pre(`async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}`)],
      ["<code>fetch</code> rejects only on network failures; a 404 or 500 response counts as success for the promise and <code>res.ok</code> is false. So you must check <code>res.ok</code> yourself and throw a custom error carrying the status. Then validate the body before use. Gather the steps in one <code>getJson</code> function instead of repeating them everywhere.",
        pre(`async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}`)]),
     dp("ثلاثة مستويات لتعريف الأنواع في الـ DOM", "Three levels of typing in the DOM",
      ["(1) <code>getElementById</code> يعطي <code>HTMLElement | null</code>، (2) <code>querySelector&lt;T&gt;</code> يقبل معامل نوع لكنه تأكيد غير مفحوص، (3) التضييق بـ <code>instanceof</code> هو الأصدق لأنه يفحص وقت التشغيل. وأحداث DOM لها أنواعها: <code>MouseEvent</code> و<code>KeyboardEvent</code> و<code>SubmitEvent</code>، و<code>event.currentTarget</code> أدق من <code>target</code> في الغالب."],
      ["(1) <code>getElementById</code> gives <code>HTMLElement | null</code>, (2) <code>querySelector&lt;T&gt;</code> accepts a type parameter but it is an unchecked assertion, (3) narrowing with <code>instanceof</code> is the most honest because it checks at run time. DOM events have their own types: <code>MouseEvent</code>, <code>KeyboardEvent</code> and <code>SubmitEvent</code>, and <code>event.currentTarget</code> is usually more precise than <code>target</code>."])],
    [iq("junior", "لماذا لا تثق في <code>res.json()</code>؟", "Why not trust <code>res.json()</code>?",
        "لأنه يُرجع بيانات لم تُفحص قد تختلف عن النوع الذي تتوقعه.",
        "Because it returns unchecked data that may differ from the type you expect."),
      iq("mid", "كيف تكتب دالة fetch آمنة الأنواع؟", "How do you write a type-safe fetch helper?",
        "دالة عامة تأخذ guard أو مخططًا: تفحص <code>res.ok</code> ثم تتحقق من الجسم وتُرجع <code>T</code> أو ترمي خطأً محددًا.",
        "A generic function taking a guard or schema: it checks <code>res.ok</code> then validates the body and returns <code>T</code> or throws a specific error."),
      iq("mid", "ما الفرق بين <code>target</code> و<code>currentTarget</code>؟", "What is the difference between <code>target</code> and <code>currentTarget</code>?",
        "<code>target</code> العنصر الذي وقع عليه الحدث فعلًا (قد يكون ابنًا)، و<code>currentTarget</code> العنصر الذي رُبط به المستمع ونوعه أدق.",
        "<code>target</code> is the element the event actually occurred on (maybe a child), and <code>currentTarget</code> is the element the listener is attached to and its type is more precise."),
      iq("senior", "كيف تولّد أنواع API تلقائيًا؟", "How do you generate API types automatically?",
        "من مواصفة OpenAPI بأداة مثل <code>openapi-typescript</code> أو من مخطط GraphQL بـ codegen، فتبقى الأنواع مطابقة للخادم، ومع ذلك أتحقق وقت التشغيل للبيانات الحساسة.",
        "From an OpenAPI specification with a tool such as <code>openapi-typescript</code> or from a GraphQL schema with codegen, so types match the server, and I still validate at run time for sensitive data.")],
    [mdn("Web/API/Fetch_API/Using_Fetch", "MDN: استخدام fetch", "MDN: Using Fetch"),
      mdn("Web/API/Document/querySelector", "MDN: querySelector", "MDN: querySelector"),
      ts("handbook/dom-manipulation.html", "الدليل: التعامل مع DOM", "TypeScript Handbook: DOM Manipulation"),
      doc("https://nodejs.org/api/typescript.html", "Node.js: دعم TypeScript", "Node.js: TypeScript support")]),
  "ts-23": E(
    [dp("Builder يفرض الترتيب بالأنواع", "A builder that enforces order with types",
      ["بدل متغير يتغير، تُرجع كل خطوة <em>نوعًا جديدًا</em> يحمل ما ضُبط. لا يظهر <code>build()</code> إلا حين يحوي النوع كل الحقول المطلوبة. يفيد في إعدادات معقدة (بناء استعلام SQL، طلب HTTP) لتجنب خطأ نسيان خطوة. الثمن: أنواع أطول وتعقيد؛ استخدمه فقط حيث يكلف الخطأ كثيرًا.",
        pre(`class Req<H extends boolean = false> {
  url(u: string): Req<true> { return new Req<true>(); }
  build(this: Req<true>) { return "ready"; }
}
new Req().url("/a").build();   // ok
// new Req().build();          // error: url() not called`)],
      ["Instead of a mutable variable, each step returns a <em>new type</em> carrying what has been set. <code>build()</code> appears only when the type holds all required fields. It helps with complex setups (building an SQL query, an HTTP request) to avoid forgetting a step. The cost: longer types and complexity; use it only where a mistake is costly.",
        pre(`class Req<H extends boolean = false> {
  url(u: string): Req<true> { return new Req<true>(); }
  build(this: Req<true>) { return "ready"; }
}
new Req().url("/a").build();   // ok
// new Req().build();          // error: url() not called`)]),
     dp("الأنواع الموسومة مقابل الأنواع المعتمة", "Branded versus opaque types",
      ["بعض الفرق تستخدم <code>unique symbol</code> للوسم: <code>declare const brand: unique symbol; type Id = number &amp; { [brand]: true }</code> وهو أقوى لأنه لا يمكن تزييفه بكائن حرفي. كلاهما يُمحى. مكتبات مثل <code>type-fest</code> توفر <code>Tagged</code> و<code>Opaque</code> جاهزة. المهم أن يكون هناك مكان واحد لإنشاء القيمة."],
      ["Some teams use a <code>unique symbol</code> for the brand: <code>declare const brand: unique symbol; type Id = number &amp; { [brand]: true }</code>, which is stronger since it cannot be faked with an object literal. Both are erased. Libraries such as <code>type-fest</code> provide ready <code>Tagged</code> and <code>Opaque</code>. What matters is having one place to create the value."])],
    [iq("junior", "لماذا نحتاج أنواعًا موسومة؟", "Why do we need branded types?",
        "لأن الأنواع بنيوية فلا تمنع استخدام رقم معرّف مستخدم مكان معرّف طلب؛ الوسم يجعلهما نوعين مختلفين.",
        "Because types are structural so they do not prevent using a user id number in place of an order id; the brand makes them two different types."),
      iq("mid", "كيف تفرض ترتيب خطوات في API بالأنواع؟", "How do you enforce step order in an API with types?",
        "بأن تُرجع كل دالة نوعًا يحوي الحالة الجديدة (generic أو كلاس مختلف) وتُعرّف الدوال اللاحقة فقط على الحالات المناسبة.",
        "By making each method return a type carrying the new state (a generic or a different class) and defining later methods only on the suitable states."),
      iq("mid", "ما الفرق بين الحالات المُنمذجة بأعلام وباتحاد مميَّز؟", "What is the difference between states modelled by flags and by a discriminated union?",
        "الأعلام تسمح بحالات متناقضة (loading وerror معًا)، أما الاتحاد المميَّز فلا يمثل إلا الحالات الصحيحة.",
        "Flags allow contradictory states (loading and error together), while a discriminated union represents only valid states."),
      iq("senior", "متى تتوقف عن إضافة أنواع صارمة؟", "When do you stop adding strict types?",
        "حين تتجاوز كلفة القراءة والتعقيد فائدة منع الخطأ؛ أستثمر في الأنواع حول المال والصلاحيات والمعرفات والحدود، وأترك الشيفرة الداخلية البسيطة للاستنتاج.",
        "When the cost of readability and complexity exceeds the benefit of preventing the error; I invest types around money, permissions, identifiers and boundaries, and leave simple internal code to inference.")],
    [ts("handbook/2/everyday-types.html#literal-types", "الدليل: الأنواع الحرفية", "TypeScript Handbook: Literal Types"),
      ts("handbook/2/mapped-types.html", "الدليل: Mapped Types", "TypeScript Handbook: Mapped Types"),
      doc("https://github.com/sindresorhus/type-fest", "مكتبة type-fest", "The type-fest library"),
      w3s("typescript_basic_generics.php", "W3Schools: Generics", "W3Schools: TypeScript Generics")]),
  "ts-24": E(
    [dp("typescript-eslint: القواعد المعتمدة على الأنواع", "typescript-eslint: type-aware rules",
      ["القواعد العادية تقرأ الشيفرة فقط، أما <em>type-aware linting</em> فتشغّل المترجم لتعرف أنواع التعابير، وبه تكشف أخطاء كبيرة: وعد غير مُنتظَر، استخدام <code>any</code> غير آمن (<code>no-unsafe-assignment</code>)، قارنات غير ضرورية، وحالات switch ناقصة. التكلفة بطء أكبر، فاضبط <code>projectService: true</code> وشغّلها في CI وفي المحرر. ابدأ بمجموعة <code>recommendedTypeChecked</code> ثم ارفع إلى <code>strictTypeChecked</code>.",
        pre(`// eslint.config.js
import tseslint from "typescript-eslint";
export default tseslint.config(
  ...tseslint.configs.strictTypeChecked,
  { languageOptions: { parserOptions: { projectService: true } } },
);`)],
      ["Ordinary rules only read the code, while <em>type-aware linting</em> runs the compiler to know the types of expressions, and thereby catches serious bugs: an unawaited promise, unsafe <code>any</code> use (<code>no-unsafe-assignment</code>), unnecessary comparisons and incomplete switch cases. The cost is more slowness, so set <code>projectService: true</code> and run it in CI and the editor. Start with <code>recommendedTypeChecked</code> then raise to <code>strictTypeChecked</code>.",
        pre(`// eslint.config.js
import tseslint from "typescript-eslint";
export default tseslint.config(
  ...tseslint.configs.strictTypeChecked,
  { languageOptions: { parserOptions: { projectService: true } } },
);`)]),
     dp("ثلاث طبقات من الأمان", "Three layers of safety",
      ["(1) الأنواع تمنع فئة كاملة من الأخطاء وقت الكتابة. (2) lint يمنع الأنماط الخطرة. (3) الاختبارات تثبت السلوك الفعلي. ولا تحل طبقة محل أخرى: الأنواع لا تعرف أن <code>add</code> تجمع ولا تطرح. وفي CI رتّبها من الأسرع (format ثم typecheck ثم lint) إلى الأبطأ (الاختبارات) لتفشل بسرعة."],
      ["(1) Types prevent a whole class of bugs at write time. (2) lint prevents dangerous patterns. (3) Tests prove actual behaviour. No layer replaces another: types do not know that <code>add</code> adds rather than subtracts. In CI order them from fastest (format then typecheck then lint) to slowest (tests) so it fails fast."])],
    [iq("junior", "ما الفرق بين Prettier وESLint؟", "What is the difference between Prettier and ESLint?",
        "Prettier يُنسّق الشكل، وESLint يكتشف الأخطاء والأنماط السيئة. يُستخدمان معًا، مع تعطيل قواعد التنسيق في ESLint حتى لا يتعارضا.",
        "Prettier formats appearance, ESLint finds bugs and bad patterns. They are used together, with ESLint's formatting rules switched off so the two do not fight."),
      iq("mid", "لماذا نشغّل <code>tsc --noEmit</code> في CI؟", "Why run <code>tsc --noEmit</code> in CI?",
        "لأن المحوّلات السريعة تحذف الأنواع دون فحص، فهذا الأمر هو الذي يفحصها فعليًا ويمنع دمج أخطاء الأنواع.",
        "Because fast transformers strip types without checking, so this command is what actually checks them and blocks merging type errors."),
      iq("mid", "كيف تختبر الأنواع نفسها؟", "How do you test types themselves?",
        "بـ <code>expectTypeOf</code> في Vitest أو <code>tsd</code> أو نمط <code>Expect&lt;Equal&lt;A,B&gt;&gt;</code>، وللشيفرة التي يجب أن تفشل <code>@ts-expect-error</code>.",
        "With <code>expectTypeOf</code> in Vitest, <code>tsd</code> or the <code>Expect&lt;Equal&lt;A,B&gt;&gt;</code> pattern, and <code>@ts-expect-error</code> for code that must fail."),
      iq("senior", "كيف تسرّع الفحص في مشروع ضخم؟", "How do you speed up checking in a huge project?",
        "<code>incremental</code> وreferences مع <code>tsc -b</code>، و<code>skipLibCheck</code>، وتقسيم الحزم، وتخزين الناتج مؤقتًا في CI، وتجنب الأنواع الشرطية العميقة، وانتظار المترجم الأصلي في TS 7.",
        "<code>incremental</code> and references with <code>tsc -b</code>, <code>skipLibCheck</code>, splitting packages, caching output in CI, avoiding deep conditional types, and looking forward to the native compiler in TS 7.")],
    [doc("https://typescript-eslint.io/getting-started/", "typescript-eslint: البدء", "typescript-eslint: Getting started"),
      doc("https://vitest.dev/guide/testing-types.html", "Vitest: اختبار الأنواع", "Vitest: Testing types"),
      doc("https://prettier.io/docs/", "توثيق Prettier", "Prettier documentation"),
      ts("handbook/release-notes/typescript-3-0.html#project-references", "Project References", "Project References")]),
  "ts-25": E(
    [dp("props متغيرة حسب variant بالاتحاد المميَّز", "Variant-dependent props with a discriminated union",
      ["مكوّن <code>Alert</code> يحتاج <code>onRetry</code> فقط عندما يكون <code>kind=\"error\"</code>. بدل جعله اختياريًا دائمًا، اجعل الـ props اتحادًا مميَّزًا: يُلزم المترجم بتمريره في حالة الخطأ ويمنعه في غيرها. انتبه: عند فك الـ props بالتفكيك (destructuring) في توقيع الدالة قد يضيع التضييق في إصدارات قديمة؛ مع TS 4.6 فصاعدًا يعمل للمتغيرات المفككة من نفس الاتحاد.",
        pre(`type AlertProps =
  | { kind: "info"; text: string }
  | { kind: "error"; text: string; onRetry: () => void };
function Alert(p: AlertProps) {
  if (p.kind === "error") p.onRetry();   // narrowed
}`)],
      ["An <code>Alert</code> component needs <code>onRetry</code> only when <code>kind=\"error\"</code>. Instead of making it always optional, make the props a discriminated union: the compiler forces passing it in the error case and forbids it otherwise. Note: when destructuring props in the function signature narrowing could be lost in old versions; from TS 4.6 onward it works for destructured variables of the same union.",
        pre(`type AlertProps =
  | { kind: "info"; text: string }
  | { kind: "error"; text: string; onRetry: () => void };
function Alert(p: AlertProps) {
  if (p.kind === "error") p.onRetry();   // narrowed
}`)]),
     dp("أنواع React في المشاريع الحديثة", "React types in modern projects",
      ["الأنواع تأتي من <code>@types/react</code> و<code>@types/react-dom</code> (أو من الحزمة نفسها لاحقًا). في React 19 تغيّرت أمور: <code>ref</code> كـ prop، وإزالة <code>defaultProps</code> للمكوّنات الدالية، وأنواع <code>useRef</code> تتطلب وسيطًا. وللبيانات: TanStack Query وReact Hook Form مع Zod توفر أنواعًا مشتقة من المخطط. والـ Server Components تفرض أن تكون الـ props القابلة للنقل بيانات بسيطة لا دوال."],
      ["Types come from <code>@types/react</code> and <code>@types/react-dom</code> (or from the package itself later). In React 19 things changed: <code>ref</code> as a prop, removal of <code>defaultProps</code> for function components, and <code>useRef</code> types requiring an argument. For data: TanStack Query and React Hook Form with Zod provide types derived from the schema. Server Components require that props crossing the boundary be simple data not functions."])],
    [iq("junior", "كيف تكتب نوع props لمكوّن؟", "How do you write the props type of a component?",
        "<code>interface Props {...}</code> ثم <code>function C({ a }: Props)</code>.",
        "<code>interface Props {...}</code> then <code>function C({ a }: Props)</code>."),
      iq("mid", "كيف تكتب hook مخصصًا يُرجع قيمتين؟", "How do you write a custom hook returning two values?",
        "أُرجع tuple للقراءة فقط بـ <code>as const</code> أو أكتب نوع الإرجاع <code>readonly [T, (v: T) =&gt; void]</code> وإلا استُنتج مصفوفة اتحاد.",
        "I return a read-only tuple with <code>as const</code> or write the return type <code>readonly [T, (v: T) =&gt; void]</code>, otherwise a union array is inferred."),
      iq("mid", "ما نوع حدث تغيير input؟", "What is the type of an input change event?",
        "<code>React.ChangeEvent&lt;HTMLInputElement&gt;</code>، ويُستنتج تلقائيًا إن كُتب المعالج مضمّنًا في JSX.",
        "<code>React.ChangeEvent&lt;HTMLInputElement&gt;</code>, inferred automatically if the handler is written inline in JSX."),
      iq("senior", "كيف تصمم مكوّنًا عامًا قابلًا لإعادة الاستخدام مثل Select؟", "How do you design a reusable generic component such as Select?",
        "بمعامل نوع <code>T</code> للخيارات مع دوال <code>getLabel</code> و<code>getValue</code>، وقيمة مختارة من النوع <code>T | null</code>، و<code>onChange: (v: T) =&gt; void</code>؛ فيُستنتج النوع من البيانات ولا حاجة لتحويل نصوص.",
        "With a type parameter <code>T</code> for options and <code>getLabel</code> and <code>getValue</code> functions, a selected value of type <code>T | null</code>, and <code>onChange: (v: T) =&gt; void</code>; the type is inferred from the data and no string conversions are needed.")],
    [doc("https://react.dev/learn/typescript", "React: استخدام TypeScript", "React: Using TypeScript"),
      doc("https://react-typescript-cheatsheet.netlify.app/", "React TypeScript Cheatsheet", "React TypeScript Cheatsheet"),
      ts("handbook/jsx.html", "الدليل: JSX", "TypeScript Handbook: JSX"),
      w3s("typescript_basic_generics.php", "W3Schools: Generics", "W3Schools: TypeScript Generics")]),
  "ts-26": E(
    [dp("القوالب خارج نطاق tsc", "Templates are outside tsc's scope",
      ["ملفات <code>.vue</code> وقوالب Angular ليست TypeScript خالصًا، فلا يفحصها <code>tsc</code> وحده. في Vue تستخدم <code>vue-tsc</code> وفي Angular مترجم <code>ngc</code> مع <code>strictTemplates</code>. ومحرر VS Code يستخدم إضافة Vue (Volar) أو Angular Language Service لتقديم الإكمال في القوالب. إن لم تشغّل هذه الأدوات في CI فقد تمرّ أخطاء القوالب إلى الإنتاج رغم نجاح <code>tsc</code>.",
        pre(`// package.json (Vue)
"typecheck": "vue-tsc --noEmit"
// package.json (Angular)
"build": "ng build"   // strictTemplates in tsconfig angularCompilerOptions`)],
      ["<code>.vue</code> files and Angular templates are not pure TypeScript, so <code>tsc</code> alone does not check them. In Vue you use <code>vue-tsc</code> and in Angular the <code>ngc</code> compiler with <code>strictTemplates</code>. The VS Code editor uses the Vue extension (Volar) or the Angular Language Service for template completion. If you do not run these tools in CI, template errors may reach production even though <code>tsc</code> passes.",
        pre(`// package.json (Vue)
"typecheck": "vue-tsc --noEmit"
// package.json (Angular)
"build": "ng build"   // strictTemplates in tsconfig angularCompilerOptions`)]),
     dp("اختيار طريقة التفاعل: Signals مقابل RxJS", "Choosing reactivity: Signals versus RxJS",
      ["Signals ممتازة للحالة المتزامنة داخل المكوّنات (قيمة حالية دائمًا، واعتماديات تلقائية). RxJS لتدفقات الزمن: أحداث متكررة، إلغاء، إعادة المحاولة، دمج مصادر. في Angular الحديثة تُستخدم معًا مع <code>toSignal</code> و<code>toObservable</code>. في Vue يؤدي <code>ref</code> دور signal، ويبقى RxJS اختياريًا."],
      ["Signals are excellent for synchronous state inside components (always a current value, automatic dependencies). RxJS is for streams over time: repeated events, cancellation, retries, merging sources. In modern Angular they are used together with <code>toSignal</code> and <code>toObservable</code>. In Vue <code>ref</code> plays the role of a signal and RxJS stays optional."])],
    [iq("junior", "كيف تفعّل TypeScript في مكوّن Vue؟", "How do you enable TypeScript in a Vue component?",
        "بإضافة <code>lang=\"ts\"</code> إلى وسم <code>&lt;script setup&gt;</code>.",
        "By adding <code>lang=\"ts\"</code> to the <code>&lt;script setup&gt;</code> tag."),
      iq("mid", "ما الفرق بين <code>vue-tsc</code> و<code>tsc</code>؟", "What is the difference between <code>vue-tsc</code> and <code>tsc</code>?",
        "<code>vue-tsc</code> يفهم ملفات <code>.vue</code> وقوالبها فيفحص الأنواع فيها، أما <code>tsc</code> فلا يعالجها.",
        "<code>vue-tsc</code> understands <code>.vue</code> files and their templates so it checks types in them, while <code>tsc</code> does not process them."),
      iq("mid", "كيف تكتب خدمة Angular قابلة للاختبار؟", "How do you write a testable Angular service?",
        "كلاس <code>@Injectable</code> يعتمد على واجهات أو رموز حقن لا تنفيذات مباشرة، فيمكن استبدال الاعتماديات في الاختبار بمزوّدات وهمية بالنوع نفسه.",
        "An <code>@Injectable</code> class depending on interfaces or injection tokens not direct implementations, so dependencies can be replaced in tests by fake providers of the same type."),
      iq("senior", "كيف تضمن تطابق أنواع الواجهة الأمامية مع الخادم؟", "How do you ensure front-end types match the server?",
        "توليد الأنواع من مصدر مشترك (OpenAPI أو tRPC أو مخطط مشترك بـ Zod في monorepo) بدل كتابتها مرتين، مع التحقق وقت التشغيل عند الحدود.",
        "Generating types from a shared source (OpenAPI, tRPC or a shared Zod schema in a monorepo) instead of writing them twice, with run-time validation at the boundary.")],
    [doc("https://vuejs.org/guide/typescript/overview.html", "Vue: TypeScript", "Vue: TypeScript with Vue"),
      doc("https://vuejs.org/guide/typescript/composition-api.html", "Vue: Composition API مع TS", "Vue: TS with Composition API"),
      doc("https://angular.dev/guide/typescript-configuration", "Angular: إعداد TypeScript", "Angular: TypeScript configuration"),
      doc("https://angular.dev/guide/signals", "Angular: Signals", "Angular: Signals")]),
  "ts-27": E(
    [dp("JSDoc: أنواع بلا تحويل", "JSDoc: types without conversion",
      ["بعض الفرق تبقى على JavaScript وتستفيد من TypeScript عبر JSDoc، فلا تحتاج خطوة بناء. <code>@param {string} a</code>، <code>@returns {number}</code>، <code>@typedef {{ id: number }} User</code>، <code>@template T</code> للعامة، و<code>@type {const}</code>. المترجم يفهم معظم أنواع TypeScript داخل التعليقات. العيوب: تعليقات أطول وأقل راحة للأنواع المعقدة. وهو مناسب لمكتبات صغيرة وسكربتات وبدايات الترحيل.",
        pre(`// @ts-check
/**
 * @param {number[]} xs
 * @returns {number}
 */
export function avg(xs) { return xs.reduce((a, b) => a + b, 0) / xs.length; }`)],
      ["Some teams stay with JavaScript and benefit from TypeScript through JSDoc, with no build step needed. <code>@param {string} a</code>, <code>@returns {number}</code>, <code>@typedef {{ id: number }} User</code>, <code>@template T</code> for generics, and <code>@type {const}</code>. The compiler understands most TypeScript types inside comments. The drawbacks: longer comments and less comfort for complex types. It suits small libraries, scripts and migration starts.",
        pre(`// @ts-check
/**
 * @param {number[]} xs
 * @returns {number}
 */
export function avg(xs) { return xs.reduce((a, b) => a + b, 0) / xs.length; }`)]),
     dp("قياس تقدم الترحيل", "Measuring migration progress",
      ["اجعل التقدم مرئيًا: نسبة ملفات <code>.ts</code> إلى الكل، وعدد <code>any</code> الصريحة (قاعدة <code>no-explicit-any</code> بتحذير)، وعدد تعليقات <code>@ts-expect-error</code>. ضعها في لوحة CI أو تقرير أسبوعي. وضع قاعدة «لا يُسمح بملفات JavaScript جديدة» يمنع التراجع أثناء الترحيل."],
      ["Make progress visible: the ratio of <code>.ts</code> files to all, the count of explicit <code>any</code> (the <code>no-explicit-any</code> rule as a warning), and the number of <code>@ts-expect-error</code> comments. Put them on a CI dashboard or weekly report. A rule \"no new JavaScript files allowed\" prevents regression during the migration."])],
    [iq("junior", "كيف تبدأ ترحيل مشروع؟", "How do you start migrating a project?",
        "أضيف tsconfig مع <code>allowJs</code> وأحوّل ملفات صغيرة تدريجيًا مع إبقاء الاختبارات تعمل.",
        "I add a tsconfig with <code>allowJs</code> and convert small files gradually while keeping tests running."),
      iq("mid", "ما الفرق بين <code>allowJs</code> و<code>checkJs</code>؟", "What is the difference between <code>allowJs</code> and <code>checkJs</code>?",
        "<code>allowJs</code> يسمح بوجود ملفات JavaScript في المشروع، و<code>checkJs</code> يفحص أنواعها أيضًا.",
        "<code>allowJs</code> allows JavaScript files in the project, and <code>checkJs</code> also checks their types."),
      iq("mid", "كيف تتعامل مع مكتبة بلا أنواع أثناء الترحيل؟", "How do you handle a library without types during migration?",
        "أثبّت <code>@types/…</code> إن وجدت، وإلا أكتب <code>declare module</code> مؤقتًا ثم تعريفًا صغيرًا لما أستخدمه فعلًا.",
        "I install <code>@types/…</code> if it exists, otherwise write a temporary <code>declare module</code> then a small declaration for what I actually use."),
      iq("senior", "كيف تقنع الفريق بالترحيل وتقيس العائد؟", "How do you convince the team to migrate and measure the return?",
        "أبدأ بوحدة تتكرر فيها الأخطاء وأقيس أخطاء الإنتاج قبل/بعد وزمن مراجعة الشيفرة وإكمال المحرر، وأعرض نجاحًا صغيرًا، وأُبقي الترحيل تدريجيًا بلا توقف عن التطوير.",
        "I start with a module where bugs recur and measure production errors before/after, code review time and editor completion, show a small win, and keep the migration gradual without stopping development.")],
    [ts("handbook/migrating-from-javascript.html", "الدليل: الترحيل من JavaScript", "TypeScript Handbook: Migrating from JavaScript"),
      ts("handbook/type-checking-javascript-files.html", "الدليل: فحص ملفات JS", "TypeScript Handbook: Type Checking JavaScript Files"),
      ts("handbook/jsdoc-supported-types.html", "الدليل: أنواع JSDoc المدعومة", "TypeScript Handbook: JSDoc Reference"),
      w3s("typescript_definitely_typed.php", "W3Schools: DefinitelyTyped", "W3Schools: TypeScript Definitely Typed")]),
  "ts-28": E(
    [dp("خريطة المراجعة قبل المقابلة", "A review map before the interview",
      ["قسّم مراجعتك إلى خمسة محاور: (1) الأساسيات: الأنواع البدائية، الاستنتاج، any/unknown/never، type مقابل interface. (2) الأنواع الجبرية: union وintersection وdiscriminated union والتضييق. (3) generics والقيود. (4) الأنواع المتقدمة: keyof وmapped وconditional وinfer وtemplate literal. (5) الممارسة: tsconfig وstrict، الحدود والتحقق، الأخطاء، الأدوات، وReact/Node. لكل محور احفظ مثالين صغيرين يمكنك كتابتهما من الذاكرة.",
        "تمرين مفيد: اشرح لزميل متخيل لماذا لا تحمي الأنواع من JSON فاسد، ثم اكتب type guard، ثم استبدله بمخطط."],
      ["Divide your review into five axes: (1) Basics: primitive types, inference, any/unknown/never, type versus interface. (2) Algebraic types: union, intersection, discriminated unions and narrowing. (3) generics and constraints. (4) Advanced types: keyof, mapped, conditional, infer and template literal. (5) Practice: tsconfig and strict, boundaries and validation, errors, tooling, and React/Node. For each axis memorize two small examples you can write from memory.",
        "A useful exercise: explain to an imagined colleague why types do not protect against corrupt JSON, then write a type guard, then replace it with a schema."]),
     dp("أفخاخ تظهر في الاختبارات العملية", "Traps that appear in practical tests",
      ["(1) <code>Object.keys</code>/<code>Object.entries</code> تفقد المفاتيح المحددة. (2) <code>arr.filter(Boolean)</code> لا يضيّق النوع إلا بـ type guard صريح. (3) مقارنة <code>[]</code> بـ <code>[]</code> دائمًا false. (4) <code>0 | \"\"</code> مع فحص الصدق. (5) <code>enum</code> الرقمي يقبل أرقامًا لا تمثله في إصدارات قديمة. (6) <code>readonly</code> سطحي. (7) الأنواع تُمحى فلا <code>instanceof Interface</code>. ذكر هذه الفخاخ وتفاديها بسرعة يميّزك."],
      ["(1) <code>Object.keys</code>/<code>Object.entries</code> lose the specific keys. (2) <code>arr.filter(Boolean)</code> does not narrow the type without an explicit type guard. (3) Comparing <code>[]</code> with <code>[]</code> is always false. (4) <code>0 | \"\"</code> with a truthiness check. (5) A numeric <code>enum</code> accepts numbers that do not represent it in old versions. (6) <code>readonly</code> is shallow. (7) Types are erased so there is no <code>instanceof Interface</code>. Naming these traps and avoiding them quickly sets you apart."])],
    [iq("junior", "ما الفرق بين TypeScript وJavaScript؟", "What is the difference between TypeScript and JavaScript?",
        "TypeScript يضيف نظام أنواع ساكنًا فوق JavaScript يُفحص وقت الكتابة ثم يُمحى عند الترجمة.",
        "TypeScript adds a static type system on top of JavaScript that is checked at write time then erased on compilation."),
      iq("mid", "ما الفرق بين الأنواع الاسمية والبنيوية؟", "What is the difference between nominal and structural typing?",
        "الاسمية تتطلب نفس الاسم أو الوراثة، والبنيوية تكتفي بتطابق الشكل، وTypeScript بنيوي ويمكن محاكاة الاسمية بالوسم.",
        "Nominal requires the same name or inheritance, structural only requires matching shape, and TypeScript is structural and nominal can be simulated with branding."),
      iq("mid", "متى تستخدم <code>unknown</code> بدل <code>any</code>؟", "When do you use <code>unknown</code> instead of <code>any</code>?",
        "دائمًا للقيم الخارجية أو المجهولة: يجبرني على التحقق قبل الاستخدام، فيبقى الأمان.",
        "Always for external or unknown values: it forces me to check before use, so safety remains."),
      iq("senior", "صمّم نوعًا آمنًا لاستدعاء API بمسارات وأفعال ونتائج مختلفة", "Design a type-safe API call for different paths, verbs and results",
        "خريطة <code>type Routes = { \"GET /users\": { res: User[] }; \"POST /users\": { body: NewUser; res: User } }</code> ودالة <code>call&lt;K extends keyof Routes&gt;(route: K, ...args)</code> تشتق جسم الطلب والرد من المفتاح، مع تحقق وقت التشغيل من الرد بمخطط.",
        "A map <code>type Routes = { \"GET /users\": { res: User[] }; \"POST /users\": { body: NewUser; res: User } }</code> and a function <code>call&lt;K extends keyof Routes&gt;(route: K, ...args)</code> deriving the request body and response from the key, with run-time validation of the response by a schema.")],
    [ts("handbook/intro.html", "الدليل: مقدمة", "TypeScript Handbook: Introduction"),
      ts("handbook/2/types-from-types.html", "الدليل: أنواع من أنواع", "TypeScript Handbook: Creating Types from Types"),
      doc("https://www.totaltypescript.com/tutorials", "Total TypeScript: دروس مجانية", "Total TypeScript: free tutorials"),
      doc("https://github.com/type-challenges/type-challenges", "تحديات الأنواع Type Challenges", "Type Challenges")]),
};
