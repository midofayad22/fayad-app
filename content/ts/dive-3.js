// Deep-dive layer for the TypeScript track, lessons 15-21 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D } from "../_deep.js";

const TSH = "https://www.typescriptlang.org/docs/handbook/";
const M = "https://developer.mozilla.org/en-US/docs/";
const W = "https://www.w3schools.com/typescript/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const ts = (path, ar, en) => ({ s: "TS", u: "https://www.typescriptlang.org/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: M + path, t: D(ar, en) });
const w3s = (page, ar, en) => ({ s: "W3S", u: W + page, t: D(ar, en) });
const doc = (u, ar, en) => ({ s: "DOCS", u, t: D(ar, en) });
const nd = (path, ar, en) => ({ s: "NODE", u: "https://nodejs.org/api/" + path, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

export const DEEP = {
  "ts-15": E(
    [dp("ماذا يبقى من الكلاس بعد المحو؟", "What survives erasure of a class?",
      [`المترجم يمحو: المعدّلات <code>public/private/protected/readonly</code>، والكلمة <code>abstract</code>، وإعلانات الحقول بلا قيمة (حسب <code>useDefineForClassFields</code>)، والأنواع. ويبقى: <code>#fields</code>، و<code>static</code>، والـ getters/setters، وتوليد الإسناد لـ parameter properties.`,
        pre("class A { private a = 1; #b = 2; static s = 3; constructor(readonly c: number) {} }\n// emitted (ES2022): fields a and #b, static s, and this.c = c in the constructor"),
        `الخلاصة التطبيقية: لا تبنِ أمانًا على <code>private</code>. هو أداة تصميم لمنع الاستخدام الخاطئ داخل الفريق، لا حدّ أمني.`],
      [`The compiler erases: the modifiers <code>public/private/protected/readonly</code>, the keyword <code>abstract</code>, bare field declarations (depending on <code>useDefineForClassFields</code>) and types. What stays: <code>#fields</code>, <code>static</code>, getters/setters and the generated assignment for parameter properties.`,
        pre("class A { private a = 1; #b = 2; static s = 3; constructor(readonly c: number) {} }\n// emitted (ES2022): fields a and #b, static s, and this.c = c in the constructor"),
        `The practical conclusion: never build security on <code>private</code>. It is a design tool that prevents misuse inside a team, not a security boundary.`]),
     dp("ترتيب التهيئة وفخ الاستدعاء من المُنشئ", "Initialization order and the constructor-call trap",
      [`في كلاس بلا وراثة: تُهيّأ الحقول بترتيب كتابتها ثم يُنفَّذ جسم المُنشئ. في كلاس يرث: يعمل مُنشئ الأب أولًا وبعد عودة <code>super()</code> تُهيّأ حقول الابن. لذلك أي دالة يستدعيها الأب وتتجاوزها الابن ترى حقول الابن غير مهيأة.`,
        `النمط الآمن: المُنشئ يهيّئ الحالة فقط، وأي سلوك قابل للتجاوز يُستدعى من دالة منفصلة (<code>start()</code>) بعد الإنشاء. المترجم لا يحذّرك من هذا لأن النوع صحيح.`],
      [`In a class without inheritance, fields are initialized in the order written and then the constructor body runs. In a derived class the base constructor runs first, and the subclass fields are initialized after <code>super()</code> returns. So any method the base calls and the subclass overrides sees uninitialized subclass fields.`,
        `The safe pattern: constructors only set up state, and overridable behavior is triggered from a separate method (<code>start()</code>) after construction. The compiler does not warn you because the types are correct.`])],
    [iq("junior", "ما الفرق بين <code>private</code> و <code>#private</code>؟", "What is the difference between <code>private</code> and <code>#private</code>?",
        "الأولى فحص ترجمة يُمحى والحقل يبقى خاصية عادية. الثانية ميزة JavaScript تعطي خصوصية حقيقية وقت التشغيل ولا تظهر في المفاتيح ولا يراها الأبناء.",
        "The first is a compile-time check that is erased, and the field stays an ordinary property. The second is a JavaScript feature giving real runtime privacy; it does not show up in keys and subclasses cannot see it."),
      iq("junior", "ما هي parameter properties ولماذا تُستخدم؟", "What are parameter properties and why use them?",
        "هي باراميترات المُنشئ التي يسبقها معدّل فتتحول إلى حقول وتُسند تلقائيًا، فتختصر الكود المتكرر. عيبها أنها لا تعمل مع <code>erasableSyntaxOnly</code>.",
        "They are constructor parameters prefixed with a modifier, which become fields and are assigned automatically, removing boilerplate. Their drawback is that they do not work with <code>erasableSyntaxOnly</code>."),
      iq("mid", "متى تختار <code>abstract class</code> بدل <code>interface</code>؟", "When do you pick an <code>abstract class</code> over an <code>interface</code>?",
        "عندما تريد مشاركة كود فعلي (دوال مكتملة وحالة) مع فرض أجزاء على الأبناء، أو تحتاج فحص <code>instanceof</code> وقت التشغيل. الواجهة تُمحى فلا يمكن فحصها، وهي الأفضل لوصف الشكل فقط.",
        "When you want to share real code (complete methods and state) while forcing parts on subclasses, or you need a runtime <code>instanceof</code> check. An interface is erased and cannot be tested at runtime; it is best for describing shape only."),
      iq("senior", "كلاس مجرد يستدعي دالة مجردة من مُنشئه ويقرأ حقلًا من الابن: ما المشكلة؟", "An abstract class calls an abstract method from its constructor and the subclass reads its own field there: what is the problem?",
        "حقول الابن لا تُهيّأ إلا بعد <code>super()</code>، فتُقرأ <code>undefined</code> رغم أن الأنواع لا تشتكي. الحل: لا تستدعِ دوالًا قابلة للتجاوز من المُنشئ، أو مرّر القيم كباراميترات، أو استخدم دالة <code>init</code> صريحة بعد الإنشاء.",
        "Subclass fields are initialized only after <code>super()</code>, so they are read as <code>undefined</code> even though the types raise no complaint. Fix: do not call overridable methods from a constructor, pass values as parameters, or use an explicit <code>init</code> method after construction.")],
    [ts("docs/handbook/2/classes.html", "الكلاسات في الـ Handbook", "Classes in the Handbook"),
      mdn("Web/JavaScript/Reference/Classes/Private_elements", "عناصر الكلاس الخاصة (#) في MDN", "Private elements (#) in MDN"),
      w3s("typescript_classes.php", "الكلاسات في W3Schools", "Classes in W3Schools"),
      ts("tsconfig/#erasableSyntaxOnly", "الخيار erasableSyntaxOnly", "The erasableSyntaxOnly option")]),
  "ts-16": E(
    [dp("ترتيب التهيئة في الوراثة", "Initialization order in inheritance",
      ["ترتيب التنفيذ: حقول الأب ثم مُنشئ الأب، ثم حقول الفرع بعد عودة <code>super()</code>، ثم بقية مُنشئ الفرع. لذلك إن استدعى مُنشئ الأب دالة يعاد تعريفها في الفرع فسترى حقول الفرع غير مهيّأة بعد. تجنب استدعاء دوال قابلة لإعادة التعريف داخل المُنشئ.",
        pre(`class Base { constructor() { this.init(); } init() {} }
class Child extends Base {
  value = 42;
  override init() { console.log(this.value); } // prints undefined
}
new Child();`)],
      ["Execution order: the parent's fields then the parent's constructor, then the subclass fields after <code>super()</code> returns, then the rest of the subclass constructor. So if the parent constructor calls a method overridden in the subclass, it sees the subclass fields not yet initialized. Avoid calling overridable methods inside a constructor.",
        pre(`class Base { constructor() { this.init(); } init() {} }
class Child extends Base {
  value = 42;
  override init() { console.log(this.value); } // prints undefined
}
new Child();`)]),
     dp("mixin أم تركيب؟", "Mixin or composition?",
      ["الـ mixins تعمل لكنها تجعل تتبع الأنواع ورسائل الأخطاء أصعب وتتعارض أسماء الأعضاء بصمت. في كثير من الحالات يكفي التركيب: <code>class Note { stamp = new Timestamp() }</code>. استعمل mixin عندما تحتاج فعلًا أن تظهر القدرة على نفس الكائن كأنها جزء منه (مثل مكوّنات واجهة)."],
      ["Mixins work but make type tracking and error messages harder, and member names can collide silently. In many cases composition is enough: <code>class Note { stamp = new Timestamp() }</code>. Use a mixin when you really need the capability to appear on the same object as if part of it (such as UI components)."])],
    [iq("junior", "ما الفرق بين <code>extends</code> و<code>implements</code>؟", "What is the difference between <code>extends</code> and <code>implements</code>?",
        "<code>extends</code> يرث الشيفرة من كلاس واحد، و<code>implements</code> يتحقق فقط أن الكلاس يطابق واجهة ولا ينقل شيئًا.",
        "<code>extends</code> inherits code from one class, <code>implements</code> only checks that the class matches an interface and transfers nothing."),
      iq("mid", "متى تستخدم كلاسًا مجردًا بدل واجهة؟", "When do you use an abstract class instead of an interface?",
        "حين أريد مشاركة تنفيذ جزئي وحالة بين الفروع مع فرض أعضاء معينة، فالواجهة لا تحمل شيفرة وتُمحى.",
        "When I want to share partial implementation and state between subclasses while forcing certain members; an interface carries no code and is erased."),
      iq("mid", "لماذا يجب استدعاء super قبل this؟", "Why must super be called before this?",
        "لأن كائن الفرع يُنشأ بواسطة مُنشئ الأب؛ قبل ذلك لا يوجد <code>this</code> بعد.",
        "Because the subclass object is created by the parent's constructor; before that there is no <code>this</code> yet."),
      iq("senior", "ما مخاطر الوراثة العميقة وكيف تعالجها؟", "What are the risks of deep inheritance and how do you address them?",
        "تجعل التغيير في الأب يكسر الفروع (fragile base class) وتخفي مصدر السلوك. أحدّ العمق، أفضّل التركيب والواجهات، وأستخدم override لأعرف متى يتغير الأب.",
        "A change in the base breaks subclasses (the fragile base class problem) and hides where behaviour comes from. I limit depth, prefer composition and interfaces, and use override so I learn when the base changes.")],
    [ts("docs/handbook/2/classes.html#inheritance-implements", "الدليل: الكلاسات والوراثة", "TypeScript Handbook: Classes and Inheritance"),
      ts("docs/handbook/mixins.html", "الدليل: Mixins", "TypeScript Handbook: Mixins"),
      mdn("Web/JavaScript/Reference/Classes/extends", "MDN: extends", "MDN: extends"),
      w3s("typescript_classes.php", "W3Schools: الكلاسات", "W3Schools: TypeScript Classes")]),
  "ts-17": E(
    [dp("ماذا يحدث عند حل الوحدات؟", "What happens during module resolution?",
      ["عند <code>import \"lib\"</code> يبحث المترجم بحسب <code>moduleResolution</code>: مع <code>node16</code>/<code>nodenext</code> يتبع قواعد Node الحقيقية (حقل <code>exports</code> وامتداد الملف الإلزامي <code>.js</code> في الاستيراد النسبي)، ومع <code>bundler</code> يسمح بمرونة المُجمِّعات (بلا امتدادات). اختيار الإعداد الخاطئ هو أشهر سبب لأخطاء «Cannot find module» رغم أن الحزمة مثبتة. القاعدة: Node مباشرة → nodenext، تطبيق مع Vite/webpack → bundler.",
        pre(`// tsconfig.json
{ "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "verbatimModuleSyntax": true } }`)],
      ["On <code>import \"lib\"</code> the compiler searches according to <code>moduleResolution</code>: with <code>node16</code>/<code>nodenext</code> it follows Node's real rules (the <code>exports</code> field and the mandatory <code>.js</code> extension on relative imports), while <code>bundler</code> allows bundler flexibility (no extensions). Picking the wrong setting is the most common reason for \"Cannot find module\" errors even though the package is installed. Rule: Node directly → nodenext, an app with Vite/webpack → bundler.",
        pre(`// tsconfig.json
{ "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "verbatimModuleSyntax": true } }`)]),
     dp("كتابة .d.ts لمكتبة قديمة", "Writing a .d.ts for an old library",
      ["أنشئ ملف <code>types/old-lib.d.ts</code> فيه <code>declare module \"old-lib\" { export function parse(s: string): number; }</code> وتأكد أن مجلده مدرج في <code>include</code>. ابدأ بما تستخدمه فعلًا فقط ثم وسّع. وإن كانت مفتوحة المصدر ففكّر في المساهمة في DefinitelyTyped."],
      ["Create a file <code>types/old-lib.d.ts</code> with <code>declare module \"old-lib\" { export function parse(s: string): number; }</code> and make sure its folder is in <code>include</code>. Start with only what you actually use then expand. If it is open source consider contributing to DefinitelyTyped."])],
    [iq("junior", "ما ملف <code>.d.ts</code>؟", "What is a <code>.d.ts</code> file?",
        "ملف أنواع فقط يصف شيفرة JavaScript موجودة دون تنفيذ.",
        "A types-only file describing existing JavaScript code without implementation."),
      iq("mid", "لماذا تفضّل التصدير المسمّى على default؟", "Why prefer named exports over default?",
        "الاسم ثابت عند كل استيراد فيسهل البحث وإعادة التسمية الآلية والإكمال التلقائي، أما default فكل ملف يسمّيه كما يشاء.",
        "The name is fixed at every import which eases search, automated renaming and autocomplete, whereas with default every file names it as it likes."),
      iq("mid", "ما الفرق بين <code>import type</code> والاستيراد العادي؟", "What is the difference between <code>import type</code> and a regular import?",
        "<code>import type</code> يضمن أنه يُمحى من الناتج ولا يحمّل الوحدة وقت التشغيل، فيتجنب الاعتماديات الدائرية ويحسّن التجميع.",
        "<code>import type</code> is guaranteed to be erased from the output and not load the module at run time, avoiding circular dependencies and improving bundling."),
      iq("senior", "كيف توسّع نوع Request في Express لإضافة user؟", "How do you extend Express's Request type to add user?",
        "ملف <code>.d.ts</code> أو وحدة بها <code>declare module \"express-serve-static-core\" { interface Request { user?: User } }</code> مع <code>export {}</code>، فتُدمج الواجهة وتتاح <code>req.user</code> في كل مكان.",
        "A <code>.d.ts</code> file or a module with <code>declare module \"express-serve-static-core\" { interface Request { user?: User } }</code> plus <code>export {}</code>, so the interface merges and <code>req.user</code> is available everywhere.")],
    [ts("docs/handbook/2/modules.html", "الدليل: الوحدات", "TypeScript Handbook: Modules"),
      ts("docs/handbook/declaration-files/introduction.html", "الدليل: ملفات التعريف", "TypeScript Handbook: Declaration Files"),
      ts("docs/handbook/declaration-merging.html", "الدليل: دمج التعريفات", "TypeScript Handbook: Declaration Merging"),
      mdn("Web/JavaScript/Guide/Modules", "MDN: وحدات JavaScript", "MDN: JavaScript modules")]),
  "ts-18": E(
    [dp("إعدادان مختلفان: TypeScript للفحص ومُجمِّع للتحويل", "Two jobs: TypeScript for checking and a bundler for transforming",
      ["في معظم تطبيقات الويب الحديثة (Vite، Next، esbuild) لا يُحوِّل <code>tsc</code> الشيفرة؛ المُجمِّع يمحو الأنواع فقط ويفحص <code>tsc --noEmit</code> منفصلًا في CI والمحرر. لذلك تضبط <code>noEmit: true</code> وتفعّل <code>isolatedModules</code> كي لا تستخدم ميزات تحتاج فهم الملفات الأخرى (مثل <code>const enum</code> عبر الملفات). النتيجة سرعة بناء عالية مع أمان أنواع كامل.",
        pre(`// package.json scripts
"build": "vite build",
"typecheck": "tsc --noEmit",
"dev": "vite"`)],
      ["In most modern web apps (Vite, Next, esbuild) <code>tsc</code> does not transform the code; the bundler just erases types and <code>tsc --noEmit</code> checks separately in CI and the editor. So you set <code>noEmit: true</code> and enable <code>isolatedModules</code> so you do not use features that need to understand other files (such as <code>const enum</code> across files). The result is fast builds with full type safety.",
        pre(`// package.json scripts
"build": "vite build",
"typecheck": "tsc --noEmit",
"dev": "vite"`)]),
     dp("ترقية الصرامة تدريجيًا", "Raising strictness gradually",
      ["مشروع قائم لا يتحمل <code>strict</code> دفعة واحدة؟ فعّل الأعلام واحدًا واحدًا: ابدأ بـ <code>noImplicitAny</code> ثم <code>strictNullChecks</code> (الأكثر تأثيرًا) ثم الباقي، وأصلح بعدها كل علم في طلب دمج مستقل. ويمكن ملف tsconfig ثانٍ صارم للمجلدات الجديدة فقط عبر <code>references</code> أو <code>include</code>."],
      ["An existing project cannot take <code>strict</code> all at once? Enable the flags one by one: start with <code>noImplicitAny</code> then <code>strictNullChecks</code> (the most impactful) then the rest, fixing each flag in a separate pull request. A second strict tsconfig can cover new folders only via <code>references</code> or <code>include</code>."])],
    [iq("junior", "ما هو tsconfig.json؟", "What is tsconfig.json?",
        "ملف إعداد المشروع يحدد خيارات المترجم والملفات المشمولة.",
        "The project configuration file that sets compiler options and the included files."),
      iq("mid", "كيف تختار module وmoduleResolution؟", "How do you choose module and moduleResolution?",
        "لـ Node مباشرة <code>nodenext</code> لكليهما، ولتطبيق بمُجمِّع <code>esnext</code> مع <code>bundler</code>.",
        "For Node directly <code>nodenext</code> for both, and for an app with a bundler <code>esnext</code> with <code>bundler</code>."),
      iq("mid", "ما الفرق بين <code>include</code> و<code>files</code>؟", "What is the difference between <code>include</code> and <code>files</code>?",
        "<code>files</code> قائمة ملفات صريحة، أما <code>include</code> فأنماط glob تشمل مجلدات كاملة.",
        "<code>files</code> is an explicit list of files whereas <code>include</code> uses glob patterns covering whole folders."),
      iq("senior", "كيف تنظم tsconfig في monorepo؟", "How do you organize tsconfig in a monorepo?",
        "ملف أساسي <code>tsconfig.base.json</code> بالإعدادات المشتركة، ولكل حزمة ملف يرثه بـ extends، ومع <code>composite</code> و<code>references</code> تُبنى الحزم بالترتيب وتُخزَّن مخرجاتها مؤقتًا بـ <code>tsc -b</code>.",
        "A base file <code>tsconfig.base.json</code> with shared settings, each package has a file extending it, and with <code>composite</code> and <code>references</code> the packages build in order with outputs cached via <code>tsc -b</code>.")],
    [ts("tsconfig/", "مرجع tsconfig الكامل", "The full tsconfig reference"),
      ts("docs/handbook/tsconfig-json.html", "الدليل: tsconfig.json", "TypeScript Handbook: tsconfig.json"),
      ts("docs/handbook/project-references.html", "الدليل: Project References", "TypeScript Handbook: Project References"),
      w3s("typescript_config.php", "W3Schools: tsconfig", "W3Schools: TypeScript Configuration")]),
  "ts-19": E(
    [dp("using: try/finally أنظف", "using: a cleaner try/finally",
      ["<code>using</code> يربط تحرير المورد بنطاقه: عند الخروج (عاديًا أو باستثناء) تُستدعى <code>[Symbol.dispose]</code> بترتيب عكسي للتصريح. يغني عن كتل <code>try/finally</code> المتداخلة لملفات واتصالات وأقفال. تحتاج <code>lib: [\"esnext.disposable\"]</code> وبيئة تدعم الرمز. وهناك <code>DisposableStack</code> لتجميع عدة موارد. هذه الميزة مصممة لتبقى قابلة للحذف في الأنواع لكنها تحتاج تحويلًا من المترجم في الأهداف القديمة.",
        pre(`function open(name: string) {
  return { name, [Symbol.dispose]() { console.log("closed", name); } };
}
{
  using a = open("a");
  using b = open("b");
  console.log("working");
}  // closed b, then closed a`)],
      ["<code>using</code> ties releasing a resource to its scope: on exit (normal or by exception) <code>[Symbol.dispose]</code> is called in reverse order of declaration. It replaces nested <code>try/finally</code> blocks for files, connections and locks. It needs <code>lib: [\"esnext.disposable\"]</code> and a runtime supporting the symbol. There is a <code>DisposableStack</code> to gather several resources. The feature is designed so types remain erasable but it needs a compiler transform for old targets.",
        pre(`function open(name: string) {
  return { name, [Symbol.dispose]() { console.log("closed", name); } };
}
{
  using a = open("a");
  using b = open("b");
  console.log("working");
}  // closed b, then closed a`)]),
     dp("ماذا حدث لـ enum وnamespace؟", "What happened to enum and namespace?",
      ["لم يُحذفا حفاظًا على الشيفرة الموجودة، لكن اللغة تتجه لفصل «الأنواع» عن «الشيفرة»: تشغيل Node لملفات <code>.ts</code> مباشرة بإزالة الأنواع لا يدعم enum وnamespace (إلا بعلم تحويل). النمط الحديث: <code>as const</code> للثوابت، وعبارات وحدات ES للتنظيم، وخصائص كلاس صريحة بدل parameter properties."],
      ["They were not removed, to protect existing code, but the language is heading toward separating \"types\" from \"code\": Node running <code>.ts</code> files directly by stripping types does not support enum and namespace (except with a transform flag). The modern pattern: <code>as const</code> for constants, ES module statements for organization, and explicit class fields instead of parameter properties."])],
    [iq("junior", "ما الـ decorators؟", "What are decorators?",
        "دوال تُطبَّق على كلاس أو عضو بعلامة <code>@</code> لتعديل سلوكه أو إضافة بيانات عنه.",
        "Functions applied to a class or member with <code>@</code> to modify its behaviour or attach data to it."),
      iq("mid", "ما الفرق بين decorators في Angular القديمة والقياسية؟", "What is the difference between old Angular decorators and standard ones?",
        "Angular استخدمت <code>experimentalDecorators</code> مع <code>emitDecoratorMetadata</code>؛ والقياسية TC39 بلا metadata وبكائن context، وهما غير متوافقتين فتحتاج المكتبة دعم أحدهما.",
        "Angular used <code>experimentalDecorators</code> with <code>emitDecoratorMetadata</code>; the standard TC39 ones have no metadata and use a context object; they are incompatible so a library must support one or the other."),
      iq("mid", "متى تستخدم using؟", "When do you use using?",
        "حين يكون لديك مورد يجب تحريره (ملف، اتصال، قفل) وأريد ضمان تحريره عند الخروج مهما حدث دون try/finally.",
        "When I have a resource that must be released (file, connection, lock) and want to guarantee release on exit whatever happens, without try/finally."),
      iq("senior", "كيف تؤثر خطة TypeScript 7 على مشروعك؟", "How does the TypeScript 7 plan affect your project?",
        "المترجم الأصلي أسرع كثيرًا في الفحص والمحرر لكن واجهة JavaScript للأدوات المبنية على <code>typescript</code> تتغير، فأتحقق أن أدواتي (eslint وبناء الوثائق) متوافقة، وأبقي على 6.x حيث يلزم، وأستفيد من فصل الأنواع عن الشيفرة.",
        "The native compiler is much faster for checking and the editor, but the JavaScript API that tools built on <code>typescript</code> rely on changes, so I check my tools (eslint, docs builders) are compatible, stay on 6.x where needed, and benefit from separating types from code.")],
    [ts("docs/handbook/release-notes/typescript-5-0.html", "ملاحظات 5.0: decorators", "Release notes 5.0: decorators"),
      ts("docs/handbook/release-notes/typescript-5-2.html", "ملاحظات 5.2: using", "Release notes 5.2: using"),
      ts("docs/handbook/release-notes/typescript-5-4.html", "ملاحظات 5.4: NoInfer", "Release notes 5.4: NoInfer"),
      nd("typescript.html", "Node: تشغيل TypeScript", "Node: Running TypeScript")]),
  "ts-20": E(
    [dp("التسلسل مقابل التوازي", "Sequential versus parallel",
      ["<code>await a(); await b();</code> يُنفّذ بالتتابع ويجمع الزمنين. للعمليات المستقلة ابدأها معًا ثم انتظرها: <code>const [x, y] = await Promise.all([a(), b()])</code>. لكن التوازي غير المحدود على قائمة كبيرة قد يغرق الخادم أو الواجهة؛ استخدم حدًا للتزامن (مكتبة <code>p-limit</code> أو معالجة دفعات). والأخطاء: <code>Promise.all</code> يرفض عند أول فشل بينما تستمر بقية الوعود بالعمل في الخلفية.",
        pre(`const t0 = Date.now();
await Promise.all([wait(50), wait(50)]);  // ~50ms, not 100ms`)],
      ["<code>await a(); await b();</code> runs sequentially and adds both times. For independent operations start them together then await: <code>const [x, y] = await Promise.all([a(), b()])</code>. But unbounded parallelism over a big list can flood the server or the UI; use a concurrency limit (the <code>p-limit</code> library or batching). And errors: <code>Promise.all</code> rejects on the first failure while the rest of the promises keep running in the background.",
        pre(`const t0 = Date.now();
await Promise.all([wait(50), wait(50)]);  // ~50ms, not 100ms`)]),
     dp("الوعود العائمة (floating promises)", "Floating promises",
      ["استدعاء دالة async دون await أو catch يترك الخطأ بلا معالجة ويظهر كـ unhandled rejection قد يسقط عملية Node. قاعدة typescript-eslint <code>no-floating-promises</code> تكتشفها، وكذلك <code>no-misused-promises</code> لتمرير async في مكان ينتظر دالة عادية (مثل <code>forEach</code> أو معالج حدث). فعّلها في كل مشروع."],
      ["Calling an async function without await or catch leaves the error unhandled and it shows up as an unhandled rejection that may crash a Node process. The typescript-eslint rule <code>no-floating-promises</code> detects it, as does <code>no-misused-promises</code> for passing async where a plain function is expected (such as <code>forEach</code> or an event handler). Enable them in every project."])],
    [iq("junior", "ماذا ترجع دالة async؟", "What does an async function return?",
        "دائمًا <code>Promise</code> يحوي القيمة المُرجَعة، حتى لو أرجعت قيمة عادية. وإذا رمت خطأ فالـ Promise تُرفض به.",
        "Always a <code>Promise</code> holding the returned value, even when you return a plain value. If it throws, the promise rejects with that error."),
      iq("mid", "الفرق بين <code>Promise.all</code> و<code>allSettled</code>؟", "What is the difference between <code>Promise.all</code> and <code>allSettled</code>?",
        "<code>all</code> يرفض عند أول فشل ويعطي القيم، و<code>allSettled</code> ينتظر الجميع ويعطي حالة كل وعد.",
        "<code>all</code> rejects on the first failure and gives the values, <code>allSettled</code> waits for all and gives each promise's status."),
      iq("mid", "ما نوع الخطأ في catch ولماذا؟", "What is the error type in catch and why?",
        "<code>unknown</code> مع <code>useUnknownInCatchVariables</code> لأن أي قيمة يمكن أن تُرمى، فيجب فحصها قبل الاستخدام.",
        "<code>unknown</code> with <code>useUnknownInCatchVariables</code> because any value can be thrown, so it must be checked before use."),
      iq("senior", "كيف تحدّ التزامن عند معالجة ألف طلب؟", "How do you limit concurrency when processing a thousand requests?",
        "بمجمّع عمّال: أنشئ N عاملًا كلٌ يسحب من طابور مشترك حتى ينتهي، أو أعالج دفعات بحجم ثابت بـ <code>Promise.all</code>، أو مكتبة <code>p-limit</code>.",
        "With a worker pool: create N workers each pulling from a shared queue until it is empty, or process fixed-size batches with <code>Promise.all</code>, or the <code>p-limit</code> library.")],
    [ts("docs/handbook/release-notes/typescript-4-5.html#the-awaited-type-and-promise-improvements", "ملاحظات 4.5: Awaited", "Release notes 4.5: Awaited"),
      mdn("Web/JavaScript/Reference/Global_Objects/Promise", "MDN: Promise", "MDN: Promise"),
      mdn("Web/API/AbortController", "MDN: AbortController", "MDN: AbortController"),
      mdn("Web/JavaScript/Reference/Statements/async_function", "MDN: async function", "MDN: async function")]),
  "ts-21": E(
    [dp("Zod وبدائلها: مخطط واحد، نوع واحد", "Zod and alternatives: one schema, one type",
      ["مكتبات مثل Zod وValibot وArkType تعرّف مخططًا كقيمة وقت التشغيل ثم تشتق منه النوع، فلا ينحرف النوع عن الفحص. <code>safeParse</code> يرجع Result بدل رمي استثناء، وتضم رسائل أخطاء منظمة لكل حقل مناسبة للنماذج. استخدمها عند كل حد: استجابة API، متغيرات البيئة، ملف إعداد، محتوى localStorage، ومدخلات نموذج. وفي الخادم هي أيضًا خط دفاع أمني.",
        pre(`import { z } from "zod";
const User = z.object({ id: z.number(), name: z.string().min(1) });
type User = z.infer<typeof User>;
const r = User.safeParse(await res.json());
if (!r.success) console.log(r.error.issues);`)],
      ["Libraries such as Zod, Valibot and ArkType define a schema as a run-time value then derive the type from it, so the type cannot drift from the check. <code>safeParse</code> returns a Result instead of throwing and includes structured error messages per field suitable for forms. Use them at every boundary: API response, environment variables, a config file, localStorage content and form input. On a server they are also a security line of defence.",
        pre(`import { z } from "zod";
const User = z.object({ id: z.number(), name: z.string().min(1) });
type User = z.infer<typeof User>;
const r = User.safeParse(await res.json());
if (!r.success) console.log(r.error.issues);`)]),
     dp("هل نستخدم الاستثناءات أم Result؟", "Exceptions or Result?",
      ["لا إجابة واحدة. الاستثناءات تنتشر تلقائيًا عبر الطبقات وتناسب الأخطاء الاستثنائية التي لا تعالجها الدالة المباشرة. Result يناسب أخطاء متوقعة تعالجها الدالة المستدعية فورًا. المزج الجيد: طبقة النطاق ترجع Result، وحدود التطبيق (خادم HTTP، مكوّنات واجهة) تحوّل الاستثناءات غير المتوقعة إلى تسجيل ورسالة عامة. وتكلفة Result أنه يلزم فحصه في كل مكان."],
      ["There is no single answer. Exceptions propagate automatically across layers and suit exceptional errors the direct function does not handle. Result suits expected errors the calling function handles immediately. A good mix: the domain layer returns Result, and the app boundaries (HTTP server, UI components) turn unexpected exceptions into logging and a generic message. The cost of Result is that it must be checked everywhere."])],
    [iq("junior", "كيف تتعامل مع الخطأ في catch؟", "How do you handle the error in catch?",
        "أفحصه: <code>if (e instanceof Error)</code> قبل قراءة <code>message</code>، لأنه <code>unknown</code>.",
        "I check it: <code>if (e instanceof Error)</code> before reading <code>message</code>, since it is <code>unknown</code>."),
      iq("mid", "لماذا نتحقق من بيانات API رغم وجود الأنواع؟", "Why validate API data despite having types?",
        "لأن الأنواع تُمحى وقت التشغيل والخادم قد يغيّر الشكل أو يرسل بيانات فاسدة؛ التحقق يحوّل الخلل إلى خطأ واضح عند الحدود.",
        "Because types are erased at run time and the server may change shape or send bad data; validation turns the failure into a clear error at the boundary."),
      iq("mid", "ما فائدة <code>z.infer</code>؟", "What is <code>z.infer</code> for?",
        "يشتق نوع TypeScript من مخطط Zod فيبقى النوع والتحقق من مصدر واحد.",
        "It derives a TypeScript type from a Zod schema so the type and validation have one source."),
      iq("senior", "كيف تصمم طبقة أخطاء لتطبيق كبير؟", "How do you design an error layer for a large app?",
        "فئة أساسية <code>AppError</code> برمز ثابت وسياق (<code>cause</code>)، أخطاء فرعية للنطاق، محوّل عند الحدود إلى استجابة HTTP أو رسالة واجهة مترجمة، تسجيل مركزي، وResult للأخطاء المتوقعة.",
        "A base <code>AppError</code> class with a stable code and context (<code>cause</code>), domain subclasses, a converter at the boundary into an HTTP response or translated UI message, central logging, and Result for expected errors.")],
    [ts("docs/handbook/2/narrowing.html#using-type-predicates", "الدليل: type predicates", "TypeScript Handbook: Type Predicates"),
      mdn("Web/JavaScript/Reference/Global_Objects/Error/cause", "MDN: Error.cause", "MDN: Error cause"),
      mdn("Web/JavaScript/Guide/Control_flow_and_error_handling", "MDN: معالجة الأخطاء", "MDN: Error handling"),
      doc("https://zod.dev", "توثيق Zod", "Zod documentation")]),
};
