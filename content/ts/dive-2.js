// Deep-dive layer, part 2 (see content/_deep.js). Original explanations; references point to primary documentation.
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

export const DEEP = {
  "ts-08": E(
    [dp("تحليل التدفق (control flow analysis)", "Control flow analysis",
      ["لا يكتفي المترجم بفحص الفروع المباشرة؛ بل يبني مخطط تدفق لكل دالة ويحسب نوع كل متغير عند كل نقطة. لذلك يفهم <code>return</code> وthrow وcontinue و<code>||</code> و<code>&amp;&amp;</code> و<code>??</code>. وهذا يفسّر لماذا يضيع التضييق بعد استدعاء دالة قد تعدّل المتغير في حالة <code>let</code> المشتركة.",
        pre(`function f(x: string | number | null) {
  if (x == null) return;        // removes null and undefined
  if (typeof x === "number") return x.toFixed();
  return x.toUpperCase();       // string here
}`)],
      ["The compiler does not only check the direct branches; it builds a flow graph for every function and computes each variable's type at each point. So it understands <code>return</code>, throw, continue, <code>||</code>, <code>&amp;&amp;</code> and <code>??</code>. This also explains why narrowing is lost after a call that might modify a shared <code>let</code> variable.",
        pre(`function f(x: string | number | null) {
  if (x == null) return;        // removes null and undefined
  if (typeof x === "number") return x.toFixed();
  return x.toUpperCase();       // string here
}`)]),
     dp("التحقق من البيانات الخارجية: type guard أم مكتبة؟", "Validating external data: type guard or library?",
      ["كتابة type guard يدوي لكائن كبير مملة وعرضة للخطأ. المكتبات مثل Zod وValibot تعرّف مخططًا واحدًا تستنتج منه النوع (<code>z.infer</code>) وتتحقق من البيانات وقت التشغيل فلا يتفرق التعريف والفحص. تُستخدم على حدود النظام: استجابات API وملفات الإعداد ومدخلات النماذج. وسنعود لهذا في درس معالجة الأخطاء."],
      ["Writing a manual type guard for a large object is tedious and error-prone. Libraries such as Zod and Valibot define one schema from which the type is inferred (<code>z.infer</code>) and the data is validated at run time, so definition and check never drift apart. They are used at the system boundary: API responses, config files and form input. We return to this in the error handling lesson."])],
    [iq("junior", "ما هو type narrowing؟", "What is type narrowing?",
        "أن يستنتج المترجم نوعًا أدق لمتغير داخل فرع بعد فحص مثل <code>typeof</code>.",
        "The compiler inferring a more precise type for a variable inside a branch after a check such as <code>typeof</code>."),
      iq("mid", "متى تكتب type guard مخصصًا؟", "When do you write a custom type guard?",
        "عندما لا تكفي الفحوص المدمجة، كالتحقق من شكل كائن قادم من الخارج، فأعيد <code>v is T</code> وأتحقق فعليًا من الخصائص.",
        "When built-in checks are not enough, such as verifying the shape of an external object; I return <code>v is T</code> and genuinely check the properties."),
      iq("mid", "ما الفرق بين <code>x is T</code> و<code>asserts x is T</code>؟", "What is the difference between <code>x is T</code> and <code>asserts x is T</code>?",
        "الأول يرجع boolean ويضيّق داخل الشرط، والثاني لا يرجع قيمة بل يرمي خطأ إن فشل ويضيّق كل ما بعده.",
        "The first returns a boolean and narrows inside the condition; the second returns no value but throws on failure and narrows everything after it."),
      iq("senior", "لماذا قد يكون <code>as</code> أفضل أحيانًا من type guard ضعيف؟", "Why might <code>as</code> sometimes be better than a weak type guard?",
        "كلاهما غير آمن، لكن <code>as</code> واضح للمراجع أنه افتراض، أما guard يُرجع true دون فحص حقيقي فيعطي إحساسًا زائفًا بالأمان. الأفضل التحقق الحقيقي بمكتبة مخططات.",
        "Both are unsafe, but <code>as</code> is visibly an assumption to a reviewer, while a guard returning true without a real check gives a false sense of safety. Best is real validation with a schema library.")],
    [ts("handbook/2/narrowing.html", "الدليل: Narrowing", "TypeScript Handbook: Narrowing"),
      ts("handbook/2/functions.html#assertion-functions", "الدليل: دوال التوكيد", "TypeScript Handbook: Assertion Functions"),
      mdn("Web/JavaScript/Reference/Operators/typeof", "MDN: typeof", "MDN: typeof"),
      w3("typescript_casting.php", "W3Schools: التحويل", "W3Schools: TypeScript Casting")]),
  "ts-09": E(
    [dp("كيف يستنتج المترجم T", "How the compiler infers T",
      ["يجمع المترجم «مرشحين» لـ T من كل الوسائط ثم يختار نوعًا يناسب الجميع. إن لم يجد (رقم ونص) يأخذ أول مرشح ويشكو من الباقي. يمكنك توجيه الاستنتاج بقيد <code>extends</code> (الدرس التالي) أو بكتابة T صراحة. ويسلك الاستنتاج أيضًا من نوع إرجاع الـ callback كما في <code>map</code> فيجد <code>U</code> من الدالة المُمرَّرة.",
        pre(`function pick<T>(a: T, b: T): T { return a; }
pick(1, 2);                        // T = number
pick<string | number>(1, "a");     // explicit T`)],
      ["The compiler collects \"candidates\" for T from all arguments then picks a type that fits all. If it finds none (a number and a string) it takes the first candidate and complains about the rest. You can steer inference with an <code>extends</code> constraint (next lesson) or by writing T explicitly. Inference also works from the return type of a callback as in <code>map</code>, finding <code>U</code> from the passed function.",
        pre(`function pick<T>(a: T, b: T): T { return a; }
pick(1, 2);                        // T = number
pick<string | number>(1, "a");     // explicit T`)]),
     dp("الـ Generics تُمحى", "Generics are erased",
      ["الأنواع العامة لا وجود لها وقت التشغيل: لا يمكنك كتابة <code>new T()</code> ولا <code>typeof T</code> ولا <code>x instanceof T</code>. إن أردت إنشاء كائن من نوع عام فمرّر <em>الدالة المنشئة</em> كوسيط: <code>create&lt;T&gt;(ctor: new () =&gt; T): T</code>."],
      ["Generic types do not exist at run time: you cannot write <code>new T()</code>, <code>typeof T</code> or <code>x instanceof T</code>. If you want to create an object of a generic type, pass the <em>constructor</em> as an argument: <code>create&lt;T&gt;(ctor: new () =&gt; T): T</code>."])],
    [iq("junior", "ما الـ generics؟", "What are generics?",
        "طريقة لكتابة دوال وأنواع تعمل مع أنواع مختلفة مع الحفاظ على العلاقة بينها، عبر معامل نوع مثل <code>T</code>.",
        "A way to write functions and types that work with different types while preserving the relationships between them, using a type parameter like <code>T</code>."),
      iq("junior", "لماذا لا نستخدم any بدلًا من generics؟", "Why not use any instead of generics?",
        "<code>any</code> يُفقد النوع بعد الدالة، أما generics فتُبقي النوع الدقيق للمخرج وتعطي إكمالًا وفحصًا صحيحين.",
        "<code>any</code> loses the type after the function, while generics keep the precise output type and give correct completion and checking."),
      iq("mid", "هل تبقى الأنواع العامة وقت التشغيل؟", "Do generic types survive at run time?",
        "لا، تُمحى بالكامل عند الترجمة؛ لذلك لا يمكن استخدام <code>T</code> في تعبيرات وقت التشغيل مثل <code>new T()</code>.",
        "No, they are erased entirely on compilation; so <code>T</code> cannot be used in run-time expressions such as <code>new T()</code>."),
      iq("senior", "متى يكون معامل النوع علامة سيئة (code smell)؟", "When is a type parameter a code smell?",
        "حين يظهر مرة واحدة، أو يظهر في نوع الإرجاع فقط (تأكيد نوع مقنّع)، أو حين تتشعب القيود بحيث تصبح التواقيع أصعب قراءة من التكرار.",
        "When it appears once, or only in the return type (a disguised type assertion), or when constraints branch so much that signatures are harder to read than duplication.")],
    [ts("handbook/2/generics.html", "الدليل: Generics", "TypeScript Handbook: Generics"),
      ts("handbook/2/functions.html#generic-functions", "الدليل: الدوال العامة", "TypeScript Handbook: Generic Functions"),
      w3("typescript_basic_generics.php", "W3Schools: Generics", "W3Schools: TypeScript Generics"),
      mdn("Web/JavaScript/Reference/Global_Objects/Array/map", "MDN: Array.map", "MDN: Array.prototype.map")]),
  "ts-10": E(
    [dp("القيد ليس نوعًا للمخرج", "A constraint is not the output type",
      ["الخطأ الشائع: <code>function id(x: { length: number }): { length: number }</code> تُضيع النوع الأصلي: تمرر نصًا وتحصل على <code>{length:number}</code> فلا تستطيع استدعاء <code>toUpperCase</code>. أما <code>&lt;T extends {length:number}&gt;(x: T): T</code> فتُبقيه. هذه هي الفائدة الأساسية للقيود: «تقبل شيئًا بحد أدنى وتحتفظ بالنوع الكامل».",
        pre(`function a(x: { length: number }) { return x; }
function b<T extends { length: number }>(x: T) { return x; }
a("hi").toUpperCase; // error: not on { length }
b("hi").toUpperCase; // ok: T = "hi"`)],
      ["A common mistake: <code>function id(x: { length: number }): { length: number }</code> loses the original type: you pass a string and get <code>{length:number}</code> so you cannot call <code>toUpperCase</code>. But <code>&lt;T extends {length:number}&gt;(x: T): T</code> keeps it. This is the core value of constraints: \"accept something with a minimum while keeping the full type\".",
        pre(`function a(x: { length: number }) { return x; }
function b<T extends { length: number }>(x: T) { return x; }
a("hi").toUpperCase; // error: not on { length }
b("hi").toUpperCase; // ok: T = "hi"`)]),
     dp("const type parameters", "const type parameters",
      ["منذ TypeScript 5.0 يمكن كتابة <code>function f&lt;const T&gt;(x: T)</code> ليستنتج المترجم النوع الحرفي والقراءة فقط كأنك كتبت <code>as const</code> عند الاستدعاء. مفيد لدوال تأخذ إعدادات أو مسارات وتريد الحفاظ على القيم الدقيقة دون أن يضطر المستدعي لكتابة <code>as const</code>."],
      ["Since TypeScript 5.0 you can write <code>function f&lt;const T&gt;(x: T)</code> so the compiler infers the literal, read-only type as if you wrote <code>as const</code> at the call. Useful for functions taking configuration or routes where you want to keep exact values without the caller having to write <code>as const</code>."])],
    [iq("junior", "ما معنى <code>extends</code> في معامل النوع؟", "What does <code>extends</code> mean in a type parameter?",
        "قيد: يجب أن يكون T نوعًا فرعيًا من النوع المذكور أي يملك على الأقل خصائصه.",
        "A constraint: T must be a subtype of the stated type, i.e. have at least its properties."),
      iq("mid", "لماذا نكتب <code>K extends keyof T</code> بدل <code>string</code>؟", "Why write <code>K extends keyof T</code> instead of <code>string</code>?",
        "لضمان أن المفتاح موجود فعلًا، ولحساب نوع القيمة <code>T[K]</code> بدقة، ولتحصل على إكمال تلقائي للمفاتيح.",
        "To guarantee the key actually exists, to compute the value type <code>T[K]</code> precisely, and to get autocomplete for keys."),
      iq("mid", "ما الفرق بين الدالة العامة المقيّدة والدالة التي تأخذ النوع المقيِّد مباشرة؟", "What is the difference between a constrained generic function and one taking the constraint type directly?",
        "العامة المقيّدة تحتفظ بالنوع المحدد المُمرَّر في المخرج، أما المباشرة فتُرجع النوع الأعم فتفقد المعلومات.",
        "The constrained generic preserves the specific passed type in the output, whereas the direct one returns the wider type and loses information."),
      iq("senior", "كيف تصمم repository عامًا آمنًا في TypeScript؟", "How would you design a safe generic repository in TypeScript?",
        "واجهة <code>Repo&lt;T extends {id: ID}, ID = T[\"id\"]&gt;</code> مع دوال find/add/update، ونوع منفصل للإنشاء <code>Omit&lt;T, \"id\"&gt;</code>، وتنفيذات متعددة (ذاكرة، API) تحترم نفس العقد، فيسهل الاختبار.",
        "An interface <code>Repo&lt;T extends {id: ID}, ID = T[\"id\"]&gt;</code> with find/add/update, a separate creation type <code>Omit&lt;T, \"id\"&gt;</code>, and several implementations (memory, API) honoring the same contract, which makes testing easy.")],
    [ts("handbook/2/generics.html#generic-constraints", "الدليل: القيود", "TypeScript Handbook: Generic Constraints"),
      ts("handbook/2/generics.html#generic-classes", "الدليل: الكلاسات العامة", "TypeScript Handbook: Generic Classes"),
      ts("handbook/2/keyof-types.html", "الدليل: keyof", "TypeScript Handbook: Keyof Type Operator"),
      w3("typescript_keyof.php", "W3Schools: keyof", "W3Schools: TypeScript Keyof")]),
  "ts-11": E(
    [dp("مصدر حقيقة واحد: القيمة أولًا", "One source of truth: value first",
      ["النمط العملي: عرّف الثوابت (قائمة أدوار، مسارات، رموز أخطاء) كقيمة <code>as const</code> ثم اشتق الأنواع منها. بذلك تضيف عنصرًا واحدًا في مكان واحد فيتحدث النوع وقوائم الاختيار والتحقق. على العكس: تعريف النوع أولًا ثم قائمة منفصلة يؤدي إلى انحراف بينهما مع الوقت.",
        pre(`const ROLES = ["admin", "editor", "viewer"] as const;
type Role = (typeof ROLES)[number];
// add "owner" to ROLES and Role updates by itself`)],
      ["The practical pattern: define constants (list of roles, routes, error codes) as an <code>as const</code> value then derive the types from it. You add one element in one place and the type, option lists and validation all update. By contrast, defining the type first and a separate list leads to drift between them over time.",
        pre(`const ROLES = ["admin", "editor", "viewer"] as const;
type Role = (typeof ROLES)[number];
// add "owner" to ROLES and Role updates by itself`)]),
     dp("satisfies مقابل as مقابل التصريح", "satisfies versus as versus annotation",
      ["التصريح <code>: T</code> يوسّع ويفحص. <code>as T</code> يفرض النوع بلا فحص حقيقي (قد يكذب). <code>satisfies T</code> يفحص ولا يوسّع. القاعدة: ابدأ بـ <code>satisfies</code> للكائنات الثابتة، واستخدم التصريح عند الحدود العامة، وتجنب <code>as</code> إلا حين تعلم ما لا يعلمه المترجم."],
      ["The annotation <code>: T</code> widens and checks. <code>as T</code> forces the type without real checking (it may lie). <code>satisfies T</code> checks and does not widen. The rule: start with <code>satisfies</code> for constant objects, use annotations at public boundaries, and avoid <code>as</code> unless you know what the compiler cannot."])],
    [iq("junior", "ما استخدام <code>keyof</code>؟", "What is <code>keyof</code> used for?",
        "يعطي اتحاد أسماء مفاتيح نوع ما، ويُستخدم كثيرًا مع الـ generics حتى لا تقبل الدالة إلا اسم خاصية موجودة فعلًا.",
        "It gives the union of the key names of a type, and is often paired with generics so a function only accepts a property name that really exists."),
      iq("mid", "ماذا يفعل <code>as const</code>؟", "What does <code>as const</code> do?",
        "يجعل القيمة الحرفية للقراءة فقط مع أنواع حرفية دقيقة، فيمكن الاشتقاق منها.",
        "It makes the literal value read-only with precise literal types so types can be derived from it."),
      iq("mid", "متى تستخدم <code>satisfies</code> بدل التصريح؟", "When do you use <code>satisfies</code> instead of an annotation?",
        "حين أريد التحقق من أن القيمة تطابق نوعًا لكن أحتاج الاحتفاظ بنوعها الدقيق، كإعدادات وجداول مسارات.",
        "When I want to verify a value matches a type but need to keep its precise type, as in configuration and route tables."),
      iq("senior", "كيف تشتق نوع عنصر من دالة ترجع Promise لمصفوفة؟", "How do you derive the element type from a function returning a Promise of an array?",
        "<code>type Item = Awaited&lt;ReturnType&lt;typeof load&gt;&gt;[number]</code>: <code>ReturnType</code> يأخذ نوع الإرجاع، <code>Awaited</code> يفك الـ Promise، والفهرس <code>[number]</code> يعطي نوع العنصر.",
        "<code>type Item = Awaited&lt;ReturnType&lt;typeof load&gt;&gt;[number]</code>: <code>ReturnType</code> takes the return type, <code>Awaited</code> unwraps the Promise, and the <code>[number]</code> index gives the element type.")],
    [ts("handbook/2/keyof-types.html", "الدليل: keyof", "TypeScript Handbook: keyof"),
      ts("handbook/2/typeof-types.html", "الدليل: typeof", "TypeScript Handbook: typeof"),
      ts("handbook/2/indexed-access-types.html", "الدليل: Indexed Access", "TypeScript Handbook: Indexed Access Types"),
      ts("handbook/release-notes/typescript-4-9.html#the-satisfies-operator", "ملاحظات 4.9: satisfies", "Release notes 4.9: satisfies")]),
  "ts-12": E(
    [dp("التوزيع في الأنواع الشرطية", "Distribution in conditional types",
      ["عندما يكون المعامل المفحوص عاريًا (T وحده قبل extends) وأُعطي union، يُنفَّذ الشرط على كل عضو ثم تُجمع النتائج. هذا سر عمل <code>Exclude&lt;T, U&gt;</code> و<code>Extract</code>: <code>Exclude&lt;\"a\"|\"b\", \"a\"&gt;</code> تفحص كل عضو فتعطي <code>\"b\"</code>. و<code>never</code> هو «اتحاد فارغ» فيُنتج الشرط الموزَّع عليه <code>never</code> دائمًا، وهو مصدر مفاجآت حتى تلف المعامل بمصفوفة.",
        pre(`type Exclude2<T, U> = T extends U ? never : T;
type R = Exclude2<"a" | "b" | "c", "a">; // "b" | "c"`)],
      ["When the checked parameter is naked (T alone before extends) and given a union, the condition runs on each member and the results are joined. This is the secret of <code>Exclude&lt;T, U&gt;</code> and <code>Extract</code>: <code>Exclude&lt;\"a\"|\"b\", \"a\"&gt;</code> checks each member giving <code>\"b\"</code>. And <code>never</code> is the \"empty union\" so a distributive condition on it always yields <code>never</code>, a source of surprises until you wrap the parameter in an array.",
        pre(`type Exclude2<T, U> = T extends U ? never : T;
type R = Exclude2<"a" | "b" | "c", "a">; // "b" | "c"`)]),
     dp("تكلفة الأنواع المعقدة", "The cost of complex types",
      ["الأنواع الشرطية المتداخلة والتكرارية تبطئ المترجم والمحرر وقد تصل إلى حد العمق (<em>Type instantiation is excessively deep</em>). إرشادات: أبقِ الأنواع في ملفات الأنواع ولا تكررها، استعمل أنواعًا مسماة بدل التعبيرات الطويلة (تُخزَّن مؤقتًا)، اكتب اختبارات أنواع بسيطة، واقبل شيئًا من التكرار بدل نوع لا يفهمه أحد."],
      ["Nested and recursive conditional types slow the compiler and editor and can hit the depth limit (<em>Type instantiation is excessively deep</em>). Guidelines: keep types in type files and do not repeat them, use named types rather than long expressions (they are cached), write simple type tests, and accept some repetition over a type nobody understands."])],
    [iq("junior", "ما الـ mapped type؟", "What is a mapped type?",
        "نوع يُبنى بالمرور على مفاتيح نوع آخر وتحويل كل خاصية، مثل <code>Partial</code>.",
        "A type built by looping over another type's keys and transforming each property, like <code>Partial</code>."),
      iq("mid", "كيف تُنفَّذ <code>Partial&lt;T&gt;</code> داخليًا؟", "How is <code>Partial&lt;T&gt;</code> implemented internally?",
        "<code>type Partial&lt;T&gt; = { [K in keyof T]?: T[K] }</code> أي mapped type يضيف <code>?</code> لكل خاصية.",
        "<code>type Partial&lt;T&gt; = { [K in keyof T]?: T[K] }</code>, a mapped type adding <code>?</code> to each property."),
      iq("mid", "ما الفرق بين <code>Exclude</code> و<code>Omit</code>؟", "What is the difference between <code>Exclude</code> and <code>Omit</code>?",
        "<code>Exclude</code> يعمل على أعضاء union فيحذف بعضها، و<code>Omit</code> يعمل على مفاتيح كائن فيحذف خصائص.",
        "<code>Exclude</code> works on union members removing some, and <code>Omit</code> works on object keys removing properties."),
      iq("senior", "كيف تكتب نوعًا يحول كل دوال كائن إلى نسخ async؟", "How do you write a type converting all of an object's functions into async versions?",
        "mapped type مع شرط: <code>{ [K in keyof T]: T[K] extends (...a: infer A) =&gt; infer R ? (...a: A) =&gt; Promise&lt;Awaited&lt;R&gt;&gt; : T[K] }</code>، ويُلتقط الوسائط والإرجاع بـ infer.",
        "A mapped type with a condition: <code>{ [K in keyof T]: T[K] extends (...a: infer A) =&gt; infer R ? (...a: A) =&gt; Promise&lt;Awaited&lt;R&gt;&gt; : T[K] }</code>, capturing arguments and return with infer.")],
    [ts("handbook/2/mapped-types.html", "الدليل: Mapped Types", "TypeScript Handbook: Mapped Types"),
      ts("handbook/2/conditional-types.html", "الدليل: Conditional Types", "TypeScript Handbook: Conditional Types"),
      ts("handbook/2/conditional-types.html#inferring-within-conditional-types", "الدليل: infer", "TypeScript Handbook: Inferring Within Conditional Types"),
      w3("typescript_utility_types.php", "W3Schools: Utility Types", "W3Schools: TypeScript Utility Types")]),
  "ts-13": E(
    [dp("كيف تعمل Pick وOmit وRecord داخليًا", "How Pick, Omit and Record work internally",
      ["كلها mapped types قصيرة. فهمها يزيل الغموض ويسمح لك بكتابة نسخ مخصصة (مثل <code>DeepPartial</code> و<code>StrictOmit</code>). <code>StrictOmit</code> تحل مشكلة الأخطاء الإملائية بتقييد K.",
        pre(`type Pick2<T, K extends keyof T> = { [P in K]: T[P] };
type Record2<K extends keyof any, V> = { [P in K]: V };
type Omit2<T, K extends keyof any> = Pick2<T, Exclude<keyof T, K>>;
type StrictOmit<T, K extends keyof T> = Omit<T, K>;`)],
      ["They are all short mapped types. Understanding them removes the mystery and lets you write custom versions (such as <code>DeepPartial</code> and <code>StrictOmit</code>). <code>StrictOmit</code> solves the typo problem by constraining K.",
        pre(`type Pick2<T, K extends keyof T> = { [P in K]: T[P] };
type Record2<K extends keyof any, V> = { [P in K]: V };
type Omit2<T, K extends keyof any> = Pick2<T, Exclude<keyof T, K>>;
type StrictOmit<T, K extends keyof T> = Omit<T, K>;`)]),
     dp("أنواع DTO مشتقة من نموذج واحد", "DTO types derived from one model",
      ["في تطبيق حقيقي لديك نموذج واحد (<code>User</code>) وتحتاج أنواعًا للإنشاء والتحديث والعرض العام. اشتقها من الأصل: <code>CreateUser = Omit&lt;User, \"id\" | \"createdAt\"&gt;</code> و<code>UpdateUser = Partial&lt;CreateUser&gt;</code> و<code>PublicUser = Omit&lt;User, \"passwordHash\"&gt;</code>. فلا ينحرف أي نوع عن الأصل، لكن حقلًا سريًا جديدًا يُضاف إلى الأصل سيتسرب عبر <code>Omit</code>؛ وللأمان الأقوى اختر ما يُسمح بعرضه بـ <code>Pick</code> (قائمة سماح) بدل ما يُحذف."],
      ["In a real app you have one model (<code>User</code>) and need types for creation, update and public display. Derive them from the original: <code>CreateUser = Omit&lt;User, \"id\" | \"createdAt\"&gt;</code>, <code>UpdateUser = Partial&lt;CreateUser&gt;</code> and <code>PublicUser = Omit&lt;User, \"passwordHash\"&gt;</code>. No type drifts from the original, but note that a new secret field added to the original would leak through an <code>Omit</code>; for stronger safety choose what may be shown with <code>Pick</code> (an allow-list) instead of what is removed."])],
    [iq("junior", "ما استخدام <code>Partial</code>؟", "What is <code>Partial</code> used for?",
        "يجعل كل خصائص النوع اختيارية، مناسب لبيانات التحديث الجزئي.",
        "It makes all properties of a type optional, suitable for partial update data."),
      iq("mid", "الفرق بين <code>Record&lt;string, T&gt;</code> و<code>{ [k: string]: T }</code>؟", "What is the difference between <code>Record&lt;string, T&gt;</code> and <code>{ [k: string]: T }</code>?",
        "عمليًا متطابقان لـ string. <code>Record</code> يقبل union مفاتيح محددة أيضًا فيعطي كائنًا بمفاتيح محددة، أما index signature فلمفاتيح مفتوحة فقط.",
        "Practically identical for string. <code>Record</code> also accepts a specific key union giving an object with exact keys, whereas an index signature is for open keys only."),
      iq("mid", "كيف تعمل <code>ReturnType</code>؟", "How does <code>ReturnType</code> work?",
        "نوع شرطي <code>T extends (...args: any) =&gt; infer R ? R : any</code> يلتقط نوع الإرجاع بـ infer.",
        "A conditional type <code>T extends (...args: any) =&gt; infer R ? R : any</code> capturing the return type with infer."),
      iq("senior", "لماذا تفضّل قائمة السماح (Pick) على الحذف (Omit) للبيانات العامة؟", "Why prefer an allow-list (Pick) over removal (Omit) for public data?",
        "لأن الحقل الجديد الحساس يتسرب تلقائيًا مع Omit حتى تتذكر حذفه، أما Pick فلا يعرض إلا ما اخترته صراحة، فهو آمن افتراضيًا.",
        "Because a new sensitive field leaks automatically with Omit until you remember to remove it, whereas Pick exposes only what you explicitly chose, so it is safe by default.")],
    [ts("handbook/utility-types.html", "مرجع: Utility Types", "Reference: Utility Types"),
      ts("handbook/2/mapped-types.html", "الدليل: Mapped Types", "TypeScript Handbook: Mapped Types"),
      w3("typescript_utility_types.php", "W3Schools: Utility Types", "W3Schools: TypeScript Utility Types"),
      mdn("Glossary/Shallow_copy", "MDN: النسخ السطحي", "MDN: Shallow copy")]),
  "ts-14": E(
    [dp("نمط الأحداث الآمن (typed emitter)", "The type-safe event pattern (typed emitter)",
      ["بدل <code>on(name: string, fn: Function)</code> تعرّف خريطة أحداث <code>type Events = { login: {id: number}; logout: void }</code> ويكون <code>on&lt;K extends keyof Events&gt;(name: K, fn: (p: Events[K]) =&gt; void)</code>. فالاسم الخاطئ يُرفض ونوع الحمولة يُستنتج من الاسم. ويمكن توليد أسماء <code>onLogin</code> بالقالب النصي. سنبني نسخة كاملة في درس الأنماط الآمنة.",
        pre(`type Events = { login: { id: number }; logout: undefined };
declare function on<K extends keyof Events>(
  name: K, fn: (payload: Events[K]) => void): void;
on("login", (p) => p.id);   // p is { id: number }`)],
      ["Instead of <code>on(name: string, fn: Function)</code> you define an event map <code>type Events = { login: {id: number}; logout: void }</code> and <code>on&lt;K extends keyof Events&gt;(name: K, fn: (p: Events[K]) =&gt; void)</code>. A wrong name is rejected and the payload type is inferred from the name. Names like <code>onLogin</code> can be generated with the template literal. We build a full version in the type-safe patterns lesson.",
        pre(`type Events = { login: { id: number }; logout: undefined };
declare function on<K extends keyof Events>(
  name: K, fn: (payload: Events[K]) => void): void;
on("login", (p) => p.id);   // p is { id: number }`)]),
     dp("حدود الأنواع النصية", "Limits of string types",
      ["الأنواع النصية تفحص <em>الشكل</em> لا <em>المعنى</em>: <code>`${number}px`</code> يقبل <code>\"1e3px\"</code> و<code>\"-5px\"</code>. ولا تتحقق من وجود الملف أو صحة البريد. استعملها لحراسة الاتفاقيات (التسمية، البادئات) لا للتحقق الأمني من المدخلات؛ هذا يحتاج فحصًا وقت التشغيل."],
      ["String types check <em>shape</em> not <em>meaning</em>: <code>`${number}px`</code> accepts <code>\"1e3px\"</code> and <code>\"-5px\"</code>. They do not verify that a file exists or an email is valid. Use them to guard conventions (naming, prefixes), not for security validation of input; that needs a run-time check."])],
    [iq("junior", "ما الـ template literal types؟", "What are template literal types?",
        "أنواع نصية تُبنى بقالب مثل <code>`on${string}`</code> وتقبل كل النصوص المطابقة للشكل.",
        "String types built with a template like <code>`on${string}`</code> that accept all strings matching the pattern."),
      iq("mid", "كيف تولّد أسماء getters من خصائص نوع؟", "How do you generate getter names from a type's properties?",
        "mapped type مع <code>as</code>: <code>[K in keyof T as `get${Capitalize&lt;K &amp; string&gt;}`]: () =&gt; T[K]</code>.",
        "A mapped type with <code>as</code>: <code>[K in keyof T as `get${Capitalize&lt;K &amp; string&gt;}`]: () =&gt; T[K]</code>."),
      iq("mid", "لماذا نكتب <code>K &amp; string</code> داخل القالب؟", "Why write <code>K &amp; string</code> inside the template?",
        "لأن <code>keyof T</code> قد يشمل number وsymbol، والقالب لا يقبل إلا string وnumber وbigint وboolean، فالتقاطع مع string يضيّق المفاتيح لنصوص.",
        "Because <code>keyof T</code> may include number and symbol, and the template accepts only string, number, bigint and boolean, so intersecting with string narrows keys to strings."),
      iq("senior", "كيف تستخرج معاملات المسار من <code>\"/a/:id/b/:slug\"</code> وتبني كائنًا؟", "How do you extract path params from <code>\"/a/:id/b/:slug\"</code> and build an object?",
        "نوع تكراري Params كالمثال يعطي union أسماء المعاملات، ثم <code>Record&lt;Params&lt;S&gt;, string&gt;</code> يكوّن الكائن؛ هذا ما تفعله الراوترات الحديثة.",
        "A recursive Params type like the example gives the union of parameter names, then <code>Record&lt;Params&lt;S&gt;, string&gt;</code> builds the object; this is what modern routers do.")],
    [ts("handbook/2/template-literal-types.html", "الدليل: Template Literal Types", "TypeScript Handbook: Template Literal Types"),
      ts("handbook/release-notes/typescript-4-1.html", "ملاحظات 4.1", "Release notes 4.1"),
      ts("handbook/2/mapped-types.html#key-remapping-via-as", "الدليل: إعادة تسمية المفاتيح", "TypeScript Handbook: Key Remapping via as"),
      mdn("Web/JavaScript/Reference/Template_literals", "MDN: Template literals", "MDN: Template literals")]),
};
