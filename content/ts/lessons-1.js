// TypeScript course, part 1: lessons (compact bilingual table, see docs/ts-authoring.md).
export const L = [
  {
    t: ["ما هو TypeScript ولماذا نستخدمه", "What TypeScript is and why we use it"],
    d: ["TypeScript هو JavaScript مع نظام أنواع ساكن يفحصه المترجم ثم يمحوه، فيبقى ناتج التشغيل JavaScript عاديًا.", "TypeScript is JavaScript plus a static type system that the compiler checks and then erases, so what runs is plain JavaScript."],
    s: [
      [["لغة فوق JavaScript", "A layer on top of JavaScript"], [
        "<p>TypeScript هو <strong>superset</strong> من JavaScript: كل كود JavaScript صحيح هو أيضًا كود TypeScript صحيح من ناحية الصياغة، وما تضيفه اللغة هو <strong>أنواع</strong> تكتبها بجانب القيم (<code>name: string</code>) لتصف شكل البيانات. هذه الأنواع تُفحص <em>قبل</em> التشغيل، أي وأنت تكتب في المحرر أو وقت البناء.</p><p>الفائدة العملية ثلاثة أشياء: اكتشاف الأخطاء مبكرًا (استدعاء دالة بوسيط خاطئ، قراءة خاصية غير موجودة)، إكمال تلقائي دقيق في المحرر، وتوثيق حي للكود لأن النوع يشرح ما تتوقعه الدالة وما ترجعه. في المشاريع الكبيرة والفرق يصبح إعادة التسمية والتعديل الآمن (refactoring) ممكنين لأن المترجم يدلك على كل مكان تأثر.</p>",
        "<p>TypeScript is a <strong>superset</strong> of JavaScript: every valid JavaScript program is also syntactically valid TypeScript, and what the language adds is <strong>types</strong> that you write next to your values (<code>name: string</code>) to describe the shape of data. Those types are checked <em>before</em> the program runs, while you type in the editor or at build time.</p><p>The practical payoff is threefold: mistakes are caught early (calling a function with the wrong argument, reading a property that does not exist), the editor gives precise autocomplete, and the code documents itself because a type says what a function expects and returns. On large projects and teams, safe renaming and refactoring become possible because the compiler points at every place that is affected.</p>"]],
      [["المحو (Type Erasure) و tsc", "Type erasure and tsc"], [
        "<p>المترجم <code>tsc</code> يفعل شيئين منفصلين: <strong>يفحص</strong> الأنواع ويبلغ عن الأخطاء، و<strong>يُخرج</strong> ملفات JavaScript بعد حذف كل ما هو نوع فقط (<code>interface</code> و<code>type</code> وتعليقات الأنواع). هذا هو <strong>type erasure</strong>: لا يوجد أي أثر للأنواع وقت التشغيل.</p><p>نتيجة مهمة: لا يمكنك كتابة <code>if (x instanceof Course)</code> حيث <code>Course</code> هو <code>interface</code>، لأنه اختفى. وأي بيانات تأتي من الخارج (استجابة شبكة، ملف، <code>JSON.parse</code>) لا يضمن المترجم شكلها مهما كتبت من أنواع، فتحتاج إلى فحص وقت التشغيل عند الحدود. والإخراج يحدث عادةً حتى مع وجود أخطاء أنواع (ما لم تفعّل <code>noEmitOnError</code>)، فالأخطاء تحذير بنيوي لا حاجز تشغيل.</p>",
        "<p>The compiler <code>tsc</code> does two separate jobs: it <strong>checks</strong> types and reports errors, and it <strong>emits</strong> JavaScript files after deleting everything that exists only as a type (<code>interface</code>, <code>type</code>, type annotations). This is <strong>type erasure</strong>: types leave no trace at run time.</p><p>An important consequence: you cannot write <code>if (x instanceof Course)</code> when <code>Course</code> is an <code>interface</code>, because it is gone. And any data that arrives from outside (a network response, a file, <code>JSON.parse</code>) has a shape the compiler cannot guarantee no matter which types you declare, so you need run-time checks at the boundaries. Emit normally happens even when there are type errors (unless you turn on <code>noEmitOnError</code>), so errors are a structural warning, not a run-time barrier.</p>"]],
      [["نظام تدريجي وليس صارمًا بالإجبار", "A gradual system you tighten over time"], [
        "<p>TypeScript <strong>تدريجي (gradual)</strong>: تستطيع إدخاله إلى مشروع JavaScript ملفًا بعد ملف. النوع <code>any</code> يطفئ الفحص عند نقطة معينة، و<code>unknown</code> بديل آمن يجبرك على التحقق قبل الاستخدام. خيار المترجم <code>strict</code> يفعّل مجموعة فحوص (مثل <code>strictNullChecks</code> و<code>noImplicitAny</code>) وهو الإعداد الموصى به في أي مشروع جديد، وكل أمثلة هذه الدورة تُفحص في وضع strict.</p><p>كما أن TypeScript <strong>بنيوي (structural)</strong>: يهمه شكل الكائن لا اسم النوع الذي أعلنته. كائن فيه الخصائص المطلوبة بالنوع الصحيح مقبول أينما طُلب ذلك الشكل، وسنتعمق في ذلك في الدرس السادس.</p>",
        "<p>TypeScript is <strong>gradual</strong>: you can introduce it into a JavaScript project one file at a time. The type <code>any</code> switches checking off at a given point, while <code>unknown</code> is the safe alternative that forces you to check before use. The compiler option <code>strict</code> turns on a family of checks (such as <code>strictNullChecks</code> and <code>noImplicitAny</code>) and is the recommended setting for any new project; every example in this course is checked in strict mode.</p><p>TypeScript is also <strong>structural</strong>: it cares about the shape of an object, not the name of the type you declared. An object that has the required properties with the right types is accepted wherever that shape is requested. We go deeper into this in lesson 6.</p>"]],
      [["TypeScript 6 و 7 في 2026", "TypeScript 6 and 7 in 2026"], [
        "<p>أطلق الفريق <strong>TypeScript 6.0</strong> بوصفه <strong>آخر إصدار مبني على قاعدة الكود القديمة المكتوبة بـ JavaScript</strong>، وفيه إزالة تحذيرية لخيارات قديمة وتهيئة للانتقال. ثم صدر <strong>TypeScript 7.0 في يوليو 2026</strong> وهو مترجم <strong>أصلي (native) مكتوب بلغة Go</strong>، يتحدث الفريق عن سرعة تقارب 10 أضعاف في البناء الكامل واستهلاك ذاكرة أقل، وتبعه 7.1 في ديسمبر 2026. تثبيته ما زال <code>npm i -D typescript</code> والأمر ما زال <code>tsc</code>.</p><p>في 7 أُزيلت خيارات قديمة بأخطاء صريحة (مثل <code>target: es5</code> و<code>baseUrl</code> و<code>moduleResolution: node10</code>)، وتغيرت قيم افتراضية (<code>strict</code> صار مفعّلًا). أما <strong>دلالات اللغة</strong> التي ندرسها (الأنواع، الـ generics، الـ narrowing) فلم تتغير، لذلك ما تتعلمه هنا صالح للإصدارين. محرر هذه الدورة يستخدم مترجم 6.0 الحقيقي داخل المتصفح.</p>",
        "<p>The team shipped <strong>TypeScript 6.0</strong> as <strong>the last release built on the original JavaScript codebase</strong>, with deprecations of old options to prepare the move. <strong>TypeScript 7.0 followed in July 2026</strong>: a <strong>native compiler written in Go</strong>, with the team reporting roughly 10x faster full builds and lower memory use, and 7.1 followed in December 2026. You still install it with <code>npm i -D typescript</code> and run it as <code>tsc</code>.</p><p>Version 7 removed legacy options with hard errors (such as <code>target: es5</code>, <code>baseUrl</code> and <code>moduleResolution: node10</code>) and changed some defaults (<code>strict</code> is now on). The <strong>language semantics</strong> we study (types, generics, narrowing) did not change, so what you learn here applies to both. The editor in this course runs the real 6.0 compiler inside your browser.</p>"]],
    ],
    key: ["TypeScript يفحص الأنواع وقت البناء ثم يمحوها: الناتج JavaScript عادي، ولذلك تبقى بيانات الخارج بحاجة إلى تحقق وقت التشغيل.", "TypeScript checks types at build time and then erases them: the output is plain JavaScript, so external data still needs run-time validation."],
    code: `interface Course {
  title: string;
  hours: number;
}

function describe(c: Course): string {
  return c.title.toUpperCase() + " (" + c.hours.toFixed(1) + "h)";
}

console.log(describe({ title: "typescript", hours: 12 }));

function tryDescribe(run: () => string): string {
  try {
    return run();
  } catch (e) {
    return e instanceof Error ? e.name : "unknown";
  }
}

// The compiler rejects this call, but the emitted JavaScript still runs it:
const wrong = tryDescribe(() =>
  // @ts-expect-error hours must be a number
  describe({ title: "oops", hours: "12" }),
);
console.log("wrong argument at runtime:", wrong);

// A cast is a promise to the compiler, not a check:
const parsed: unknown = JSON.parse('{"title":"cast","hours":"3"}');
const sneaky = parsed as Course;
console.log("cast hides the bug:", tryDescribe(() => describe(sneaky)));

// Only the function survives erasure; Course left no trace.
console.log("erased:", typeof describe, describe.length);`,
    out: "TYPESCRIPT (12.0h)\nwrong argument at runtime: TypeError\ncast hides the bug: TypeError\nerased: function 1",
    exp: [
      "<p>الاستدعاء الأول صحيح. في الثاني يرفض المترجم تمرير <code>\"12\"</code> مكان رقم (لذلك وضعنا <code>@ts-expect-error</code>، والاختبار يتأكد أن الخطأ حقيقي)، لكن JavaScript الناتج يُنفَّذ رغم ذلك ويرمي <code>TypeError</code> لأن النص ليس له <code>toFixed</code>. في الثالث يقول <code>as Course</code> للمترجم «صدّقني» فيسكت، والخطأ يظهر وقت التشغيل. السطر الأخير يثبت أن الدالة فقط بقيت بعد المحو.</p>",
      "<p>The first call is fine. In the second the compiler rejects passing <code>\"12\"</code> where a number is required (we mark it with <code>@ts-expect-error</code>, and the test proves the error is real), yet the emitted JavaScript still runs and throws a <code>TypeError</code> because a string has no <code>toFixed</code>. In the third, <code>as Course</code> tells the compiler \"trust me\" so it stays silent, and the bug shows up at run time. The last line proves that only the function survived erasure.</p>",
    ],
    prompt: ["عرّف <code>interface</code> باسم <code>Book</code> فيه <code>title</code> و<code>pages</code>، واكتب دالة <code>label</code> ترجع نصًا مثل <code>Dune (412 pages)</code>، ثم اطبع نتيجتها لكتاب واحد.", "Define an <code>interface</code> named <code>Book</code> with <code>title</code> and <code>pages</code>, write a function <code>label</code> that returns a string like <code>Dune (412 pages)</code>, and print its result for one book."],
    starter: `interface Book {
  title: string;
  pages: number;
}

function label(b: Book): string {
  return b.title;
}

console.log(label({ title: "Dune", pages: 412 }));`,
    q: [
      [["ماذا يحدث لـ <code>interface</code> عند تحويل الملف إلى JavaScript؟", "What happens to an <code>interface</code> when the file is compiled to JavaScript?"], [["يُحذف بالكامل ولا يوجد له أثر وقت التشغيل", "It is removed entirely and leaves no run-time trace"], ["يتحول إلى كلاس", "It becomes a class"], ["يتحول إلى كائن فارغ", "It becomes an empty object"], ["يُحفظ كتعليق يفحصه المتصفح", "It is kept as a comment the browser checks"]], 0],
      [["أي عبارة عن TypeScript صحيحة؟", "Which statement about TypeScript is correct?"], [["يفحص الأنواع وقت البناء ثم يخرج JavaScript عاديًا", "It checks types at build time and then emits plain JavaScript"], ["يفحص الأنواع أثناء تشغيل البرنامج في المتصفح", "It checks types while the program runs in the browser"], ["يستبدل JavaScript بلغة أخرى لا تعمل في المتصفح", "It replaces JavaScript with another language that browsers cannot run"], ["يجعل كل المتغيرات ثابتة النوع حتى في وقت التشغيل", "It makes every variable keep its type at run time"]], 0],
      [["لماذا لا يكفي نوع TypeScript لضمان شكل نتيجة <code>JSON.parse</code>؟", "Why is a TypeScript type not enough to guarantee the shape of a <code>JSON.parse</code> result?"], [["لأن الأنواع تُمحى وقت التشغيل والبيانات تأتي من الخارج", "Because types are erased at run time and the data comes from outside"], ["لأن JSON.parse لا يعمل مع TypeScript", "Because JSON.parse does not work with TypeScript"], ["لأن JSON يقبل الأرقام فقط", "Because JSON only accepts numbers"], ["لأن المترجم لا يقرأ ملفات JSON", "Because the compiler cannot read JSON files"]], 0],
    ],
  },
  {
    t: ["تجهيز بيئة العمل: Node وnpm وVS Code وtsc", "Setting up your environment: Node, npm, VS Code and tsc"],
    d: ["من تثبيت Node إلى أول ملف .ts يُترجم ويعمل: الأوامر والملفات والإعدادات التي ستستخدمها كل يوم.", "From installing Node to a first .ts file that compiles and runs: the commands, files and settings you will use every day."],
    s: [
      [["الأدوات الثلاث وفحص التثبيت", "The three tools and checking the install"], [
        "<p>تحتاج ثلاثة أشياء: <strong>Node.js</strong> (يشغّل JavaScript خارج المتصفح ويأتي معه <code>npm</code>)، ومحرر <strong>VS Code</strong>، ومترجم <strong>TypeScript</strong> نفسه. بعد تثبيت Node افتح الطرفية (Terminal) وتأكد:</p><pre><code>node -v    # e.g. v22.x or newer\nnpm -v</code></pre><p>VS Code يأتي مع دعم TypeScript مدمج: الإكمال التلقائي والأخطاء الحمراء وإعادة التسمية الآمنة (<kbd>F2</kbd>) والانتقال للتعريف (<kbd>F12</kbd>) بلا أي إضافة. الإضافات المفيدة لاحقًا: <strong>ESLint</strong> و<strong>Prettier</strong>.</p>",
        "<p>You need three things: <strong>Node.js</strong> (runs JavaScript outside the browser and ships with <code>npm</code>), the <strong>VS Code</strong> editor, and the <strong>TypeScript</strong> compiler itself. After installing Node open a terminal and check:</p><pre><code>node -v    # e.g. v22.x or newer\nnpm -v</code></pre><p>VS Code has TypeScript support built in: autocomplete, red squiggles, safe rename (<kbd>F2</kbd>) and go to definition (<kbd>F12</kbd>) with no extension. Useful extensions later: <strong>ESLint</strong> and <strong>Prettier</strong>.</p>"]],
      [["مشروع جديد خطوة بخطوة", "A new project, step by step"], [
        "<p>أنشئ مجلدًا وثبّت المترجم <strong>محليًا داخل المشروع</strong> (وليس عالميًا) حتى يستعمل كل مشروع الإصدار الذي يناسبه:</p><pre><code>mkdir ts-lab &amp;&amp; cd ts-lab\nnpm init -y\nnpm i -D typescript\nnpx tsc --init\nmkdir src\n# write src/index.ts, then:\nnpx tsc          # compile using tsconfig.json\nnpx tsc --watch  # recompile on every save\nnode dist/index.js</code></pre><p>الأمر <code>npx tsc --init</code> ينشئ <code>tsconfig.json</code>. الخيارات التي ستعدلها أولًا: <code>rootDir</code> (<code>src</code>) و<code>outDir</code> (<code>dist</code>) و<code>strict</code> (اتركه <code>true</code>). وفي <code>package.json</code> أضف سكربتات: <code>\"build\": \"tsc\"</code> و<code>\"typecheck\": \"tsc --noEmit\"</code>.</p>",
        "<p>Create a folder and install the compiler <strong>locally inside the project</strong> (not globally) so every project uses the version it needs:</p><pre><code>mkdir ts-lab &amp;&amp; cd ts-lab\nnpm init -y\nnpm i -D typescript\nnpx tsc --init\nmkdir src\n# write src/index.ts, then:\nnpx tsc          # compile using tsconfig.json\nnpx tsc --watch  # recompile on every save\nnode dist/index.js</code></pre><p><code>npx tsc --init</code> creates <code>tsconfig.json</code>. The options you edit first are <code>rootDir</code> (<code>src</code>), <code>outDir</code> (<code>dist</code>) and <code>strict</code> (leave it <code>true</code>). In <code>package.json</code> add scripts: <code>\"build\": \"tsc\"</code> and <code>\"typecheck\": \"tsc --noEmit\"</code>.</p>"]],
      [["تشغيل TypeScript مباشرة: tsx وNode", "Running TypeScript directly: tsx and Node"], [
        "<p>للتجارب السريعة لا تحتاج خطوة بناء. الأداة <code>tsx</code> تشغّل الملف مباشرة: <code>npx tsx src/index.ts</code> (ومع <code>--watch</code> تعيد التشغيل عند الحفظ). كما أن <strong>Node نفسه</strong> في الإصدارات الحديثة يشغّل ملفات <code>.ts</code> مباشرة عبر <strong>type stripping</strong>: <code>node src/index.ts</code>، لكنه يحذف الأنواع فقط ولا يفحصها، ولا يدعم الصياغة التي تحتاج توليد كود مثل <code>enum</code> و<code>namespace</code> و parameter properties (لذلك خيار <code>erasableSyntaxOnly</code> في tsconfig يمنعها).</p><p>القاعدة العملية: <code>tsx</code> أو Node للتشغيل السريع، و<code>tsc --noEmit</code> (أو المحرر) للفحص الحقيقي، وأداة بناء مثل Vite أو esbuild للتطبيقات.</p>",
        "<p>For quick experiments you do not need a build step. The <code>tsx</code> tool runs a file directly: <code>npx tsx src/index.ts</code> (with <code>--watch</code> it reruns on save). Modern <strong>Node itself</strong> can also run <code>.ts</code> files through <strong>type stripping</strong>: <code>node src/index.ts</code>, but it only deletes types and never checks them, and it does not support syntax that needs code generation such as <code>enum</code>, <code>namespace</code> and parameter properties (which is why the tsconfig option <code>erasableSyntaxOnly</code> forbids them).</p><p>The practical rule: <code>tsx</code> or Node for fast runs, <code>tsc --noEmit</code> (or your editor) for the real check, and a build tool such as Vite or esbuild for applications.</p>"]],
      [["هيكل المشروع وإعدادات VS Code", "Project layout and VS Code settings"], [
        "<p>هيكل بسيط ومعتاد: <code>src/</code> للكود، <code>dist/</code> للناتج (ضعه في <code>.gitignore</code>)، <code>tsconfig.json</code> و<code>package.json</code> في الجذر. في VS Code اختر <strong>Use Workspace Version</strong> للـ TypeScript (من الأمر <kbd>TypeScript: Select TypeScript Version</kbd>) كي يطابق المحرر الإصدار المثبت في المشروع، وفعّل <code>\"editor.formatOnSave\": true</code>. عند ظهور خطأ مبهم مرّر الفأرة فوقه لقراءة الرسالة كاملة، وجرّب <kbd>Ctrl</kbd>+<kbd>.</kbd> لاقتراحات الإصلاح السريع.</p>",
        "<p>A simple, common layout: <code>src/</code> for code, <code>dist/</code> for output (put it in <code>.gitignore</code>), and <code>tsconfig.json</code> plus <code>package.json</code> at the root. In VS Code choose <strong>Use Workspace Version</strong> for TypeScript (command <kbd>TypeScript: Select TypeScript Version</kbd>) so the editor matches the version pinned in the project, and enable <code>\"editor.formatOnSave\": true</code>. When an error is cryptic, hover over it to read the whole message, and try <kbd>Ctrl</kbd>+<kbd>.</kbd> for quick fixes.</p>"]],
    ],
    key: ["ثبّت TypeScript محليًا في كل مشروع، واستخدم tsc --noEmit للفحص وtsx أو Node للتشغيل السريع، وVS Code يفحص أثناء الكتابة.", "Install TypeScript locally per project, use tsc --noEmit for checking and tsx or Node for quick runs; VS Code checks as you type."],
    code: `// What \`npx tsc --init\` gives you, as a typed object. \`satisfies\` checks the shape
// without widening the literal types of the values.
type CompilerOptions = {
  target: "ES2022" | "ES2020" | "ESNext";
  module: "NodeNext" | "ESNext" | "CommonJS";
  strict: boolean;
  outDir: string;
  rootDir: string;
  noEmit?: boolean;
};

type TsConfig = { compilerOptions: CompilerOptions; include: string[] };

const config = {
  compilerOptions: { target: "ES2022", module: "NodeNext", strict: true, outDir: "dist", rootDir: "src" },
  include: ["src"],
} satisfies TsConfig;

// The literal "ES2022" is kept (not widened to string):
const target: "ES2022" = config.compilerOptions.target;

const scripts = {
  build: "tsc",
  typecheck: "tsc --noEmit",
  dev: "tsx --watch src/index.ts",
} as const;

console.log("target:", target);
console.log("strict:", config.compilerOptions.strict);
for (const [name, cmd] of Object.entries(scripts)) {
  console.log(\`npm run \${name} -> \${cmd}\`);
}
// A typo in an option value is caught at compile time:
const bad = {
  // @ts-expect-error "ES2099" is not a valid target
  compilerOptions: { target: "ES2099", module: "NodeNext", strict: true, outDir: "dist", rootDir: "src" },
  include: ["src"],
} satisfies TsConfig;
console.log("bad config still exists at runtime:", bad.include.length);`,
    out: "target: ES2022\nstrict: true\nnpm run build -> tsc\nnpm run typecheck -> tsc --noEmit\nnpm run dev -> tsx --watch src/index.ts\nbad config still exists at runtime: 1",
    exp: [
      "<p>هذا ما يشبه <code>tsconfig.json</code> الحقيقي لكن ككائن مكتوب الأنواع. <code>satisfies</code> يتحقق من الشكل دون تعريض القيم لتصبح <code>string</code>، فيبقى <code>\"ES2022\"</code> حرفيًا. <code>as const</code> يجعل كائن السكربتات للقراءة فقط بقيم حرفية. السطر الأخير يوضح فكرة الدرس الأول: الخطأ يظهر في المحرر وفي <code>tsc</code>، لكن JavaScript الناتج يعمل.</p>",
      "<p>This looks like a real <code>tsconfig.json</code> but as a typed object. <code>satisfies</code> checks the shape without widening values to <code>string</code>, so <code>\"ES2022\"</code> stays literal. <code>as const</code> makes the scripts object read-only with literal values. The last line repeats the idea of lesson one: the error shows in the editor and in <code>tsc</code>, yet the emitted JavaScript still runs.</p>",
    ],
    prompt: ["أضف سكربتًا اسمه <code>lint</code> بقيمة <code>eslint .</code> إلى كائن <code>scripts</code> ثم اطبع كل الأوامر كما في المثال.", "Add a script named <code>lint</code> with the value <code>eslint .</code> to the <code>scripts</code> object, then print every command as in the example."],
    starter: `const scripts = {
  build: "tsc",
  typecheck: "tsc --noEmit",
} as const;

for (const [name, cmd] of Object.entries(scripts)) {
  console.log(\`npm run \${name} -> \${cmd}\`);
}`,
    q: [
      [["أي أمر يفحص الأنواع دون إنتاج ملفات؟", "Which command checks types without producing files?"], [["<code>npx tsc --noEmit</code>", "<code>npx tsc --noEmit</code>"], ["<code>npx tsc --init</code>", "<code>npx tsc --init</code>"], ["<code>npm init -y</code>", "<code>npm init -y</code>"], ["<code>node -v</code>", "<code>node -v</code>"]], 0],
      [["ماذا يفعل <code>node file.ts</code> في Node الحديث؟", "What does <code>node file.ts</code> do in modern Node?"], [["يحذف الأنواع ويشغّل الملف دون فحصها", "It strips the types and runs the file without checking them"], ["يفحص الأنواع بصرامة ثم يشغل الملف", "It strictly type-checks then runs the file"], ["يرفض أي ملف ينتهي بـ ts", "It rejects any file ending in ts"], ["يحوّله إلى ملف <code>.d.ts</code>", "It converts it to a <code>.d.ts</code> file"]], 0],
      [["لماذا يُثبَّت TypeScript محليًا في المشروع بدل العالمي؟", "Why install TypeScript locally in the project instead of globally?"], [["ليستخدم كل مشروع الإصدار المناسب له ويتطابق مع الفريق وCI", "So each project uses the version it needs, matching the team and CI"], ["لأن التثبيت العالمي لا يعمل على Windows", "Because global install does not work on Windows"], ["لأن tsc لا يعمل إلا داخل node_modules", "Because tsc only works inside node_modules"], ["لتشغيل الأنواع وقت التنفيذ", "To run types at run time"]], 0],
    ],
  },
  {
    t: ["الأنواع الأساسية والاستنتاج", "Basic types and type inference"],
    d: ["string وnumber وboolean وbigint وsymbol وnull وundefined، ثم any وunknown وnever وvoid، وكيف يستنتج المترجم الأنواع فلا تكتبها دائمًا.", "string, number, boolean, bigint, symbol, null and undefined, then any, unknown, never and void, and how the compiler infers types so you do not always write them."],
    s: [
      [["الأنواع البدائية وكتابة النوع", "Primitive types and annotations"], [
        "<p>الأنواع البدائية هي <code>string</code> و<code>number</code> و<code>boolean</code> و<code>bigint</code> و<code>symbol</code> و<code>null</code> و<code>undefined</code>. تكتب النوع بعد اسم المتغير: <code>let age: number = 30</code>. الأسماء بحروف صغيرة دائمًا؛ الأنواع <code>String</code> و<code>Number</code> (بحرف كبير) هي كائنات التغليف ولا تُستخدم. في الوضع الصارم <code>null</code> و<code>undefined</code> لا يدخلان في أي نوع آخر إلا إذا كتبتهما صراحةً: <code>string | null</code>، وهذا يمنع أشهر خطأ في JavaScript: قراءة خاصية من <code>null</code>.</p>",
        "<p>The primitive types are <code>string</code>, <code>number</code>, <code>boolean</code>, <code>bigint</code>, <code>symbol</code>, <code>null</code> and <code>undefined</code>. You write the type after the variable name: <code>let age: number = 30</code>. The names are always lowercase; <code>String</code> and <code>Number</code> (capitalized) are wrapper object types and should not be used. In strict mode <code>null</code> and <code>undefined</code> do not belong to any other type unless you write them explicitly, <code>string | null</code>, which prevents the most famous JavaScript bug: reading a property of <code>null</code>.</p>"]],
      [["الاستنتاج: لا تكتب ما يعرفه المترجم", "Inference: do not write what the compiler already knows"], [
        "<p>عند التهيئة يستنتج المترجم النوع: <code>const n = 5</code> نوعه الحرفي <code>5</code> (لأن <code>const</code> لا يتغير)، و<code>let n = 5</code> نوعه <code>number</code> (يتوسع لأنه قابل للتغيير). الدوال: نوع الإرجاع يُستنتج من الجسم، لكن <strong>المعاملات</strong> يجب أن تُكتب أنواعها. نصيحة عملية: اكتب الأنواع عند حدود الدوال (المعاملات، وأحيانًا الإرجاع للدوال العامة) واترك المتغيرات المحلية للاستنتاج. ولا تحتاج إلى <code>const total: number = 0</code> بل <code>const total = 0</code> يكفي.</p>",
        "<p>On initialization the compiler infers the type: <code>const n = 5</code> has the literal type <code>5</code> (a <code>const</code> cannot change), while <code>let n = 5</code> is <code>number</code> (it widens because it can change). For functions the return type is inferred from the body, but <strong>parameters</strong> need written types. A practical tip: write types at function boundaries (parameters, and sometimes the return of public functions) and leave local variables to inference. You do not need <code>const total: number = 0</code>; <code>const total = 0</code> is enough.</p>"]],
      [["any وunknown وnever وvoid", "any, unknown, never and void"], [
        "<p><code>any</code> يطفئ الفحص لهذه القيمة، فاستخدامه يعيدك إلى JavaScript بلا حماية. <code>unknown</code> هو البديل الآمن: يقبل أي قيمة لكنك لا تستطيع استعمالها قبل أن تضيّق نوعها بفحص (<code>typeof</code> وغيره). <code>void</code> نوع إرجاع دالة لا ترجع شيئًا مفيدًا. <code>never</code> نوع القيمة التي لا يمكن أن تحدث: دالة ترمي دائمًا أو حلقة لا تنتهي، وهو أساس الفحص الشامل (exhaustiveness) الذي نراه لاحقًا. والخيار <code>noImplicitAny</code> (ضمن <code>strict</code>) يمنع أن يصبح أي معامل <code>any</code> بصمت.</p>",
        "<p><code>any</code> turns checking off for that value, so using it takes you back to JavaScript with no protection. <code>unknown</code> is the safe alternative: it accepts any value but you cannot use it until you narrow its type with a check (<code>typeof</code> and friends). <code>void</code> is the return type of a function that returns nothing useful. <code>never</code> is the type of a value that cannot happen: a function that always throws or a loop that never ends, and it underpins the exhaustiveness checking we see later. The option <code>noImplicitAny</code> (part of <code>strict</code>) stops a parameter from silently becoming <code>any</code>.</p>"]],
      [["أنواع حرفية وتوسيع النوع", "Literal types and widening"], [
        "<p>يمكن أن يكون النوع قيمة محددة: <code>let dir: \"left\" | \"right\"</code> لا يقبل غير هاتين القيمتين. الاستنتاج يوسّع الحرفيات في المتغيرات القابلة للتغيير، ويمكنك إيقاف التوسيع بـ <code>as const</code> أو بكتابة النوع. هذه الأنواع الحرفية هي بديل قوي للـ enums وتجعل المحرر يقترح القيم الصحيحة.</p>",
        "<p>A type can be one specific value: <code>let dir: \"left\" | \"right\"</code> accepts nothing else. Inference widens literals in mutable variables, and you can stop widening with <code>as const</code> or by writing the type. Literal types are a strong alternative to enums and make the editor suggest the valid values.</p>"]],
    ],
    key: ["اكتب الأنواع عند حدود الدوال ودع الاستنتاج للباقي، وفضّل unknown على any، واستخدم الأنواع الحرفية بدل النصوص الحرة.", "Write types at function boundaries and let inference do the rest, prefer unknown over any, and use literal types instead of free strings."],
    code: `const title = "TypeScript";       // literal type "TypeScript" (const)
let hours = 12;                   // widened to number (let)
const flags = { done: false };    // { done: boolean }

type Direction = "left" | "right";
function turn(from: Direction): Direction {
  return from === "left" ? "right" : "left";
}
console.log(turn("left"));
// @ts-expect-error "up" is not part of Direction
console.log(turn("up"));

// unknown forces a check before use; any would not.
function lengthOf(value: unknown): number {
  if (typeof value === "string") return value.length;
  if (Array.isArray(value)) return value.length;
  return -1;
}
console.log(lengthOf("abc"), lengthOf([1, 2]), lengthOf(42));

// never: a function that cannot return normally.
function fail(message: string): never {
  throw new Error(message);
}
function parsePort(text: string): number {
  const n = Number(text);
  return Number.isInteger(n) ? n : fail("bad port: " + text);
}
console.log(parsePort("8080"));
try {
  parsePort("abc");
} catch (e) {
  console.log(e instanceof Error ? e.message : "?");
}

hours = hours + 0.5;
console.log(title.length, hours, flags.done);
const big: bigint = 10n ** 20n;
console.log(big.toString(), typeof big);`,
    out: "right\nleft\n3 2 -1\n8080\nbad port: abc\n10 12.5 false\n100000000000000000000 bigint",
    exp: [
      "<p><code>turn(\"up\")</code> يُرفض وقت الترجمة (لذلك <code>@ts-expect-error</code>)، لكنه يعمل فعليًا ويطبع <code>left</code> لأن الأنواع تُمحى. <code>lengthOf</code> تقبل <code>unknown</code> وتضيّق النوع بفحوص. <code>fail</code> من النوع <code>never</code> فيستطيع الفرع الثاني من الشرط إرجاع <code>number</code> بسلام. وأخيرًا <code>bigint</code> يمثل أعدادًا أكبر من حد <code>number</code> الآمن.</p>",
      "<p><code>turn(\"up\")</code> is rejected at compile time (hence <code>@ts-expect-error</code>), yet it really runs and prints <code>left</code> because types are erased. <code>lengthOf</code> accepts <code>unknown</code> and narrows with checks. <code>fail</code> has type <code>never</code>, so the second branch of the conditional can still return a <code>number</code>. Finally <code>bigint</code> represents integers beyond the safe limit of <code>number</code>.</p>",
    ],
    prompt: ["عرّف النوع <code>Status</code> بالقيم <code>\"idle\"</code> و<code>\"busy\"</code> واكتب دالة <code>toggle</code> تبدّل بينهما، ثم اطبع <code>toggle(\"idle\")</code>.", "Define the type <code>Status</code> with the values <code>\"idle\"</code> and <code>\"busy\"</code> and write a function <code>toggle</code> that switches between them, then print <code>toggle(\"idle\")</code>."],
    starter: `type Status = "idle" | "busy";

function toggle(s: Status): Status {
  return s;
}

console.log(toggle("idle"));`,
    q: [
      [["ما نوع <code>const n = 5</code> المستنتج؟", "What is the inferred type of <code>const n = 5</code>?"], [["النوع الحرفي <code>5</code>", "The literal type <code>5</code>"], ["<code>string</code>", "<code>string</code>"], ["<code>any</code>", "<code>any</code>"], ["<code>never</code>", "<code>never</code>"]], 0],
      [["أيهما أكثر أمانًا لقيمة لا تعرف نوعها؟", "Which is safer for a value whose type you do not know?"], [["<code>unknown</code>", "<code>unknown</code>"], ["<code>any</code>", "<code>any</code>"], ["<code>void</code>", "<code>void</code>"], ["<code>Object</code>", "<code>Object</code>"]], 0],
      [["متى يكون نوع الإرجاع <code>never</code>؟", "When is a return type <code>never</code>?"], [["عندما لا تنتهي الدالة بشكل طبيعي (ترمي دائمًا)", "When the function never completes normally (always throws)"], ["عندما ترجع <code>undefined</code>", "When it returns <code>undefined</code>"], ["عندما لا يكون لها معاملات", "When it has no parameters"], ["عندما تكون async", "When it is async"]], 0],
    ],
  },
  {
    t: ["المصفوفات والـ tuples والـ enums", "Arrays, tuples and enums"],
    d: ["كتابة المصفوفات بنوعين، وtuples بأطوال وأنواع ثابتة، وreadonly، وenum مقابل union من نصوص و<code>as const</code>.", "Typing arrays two ways, tuples with fixed length and types, readonly, and enum versus a union of strings and <code>as const</code>."],
    s: [
      [["المصفوفات", "Arrays"], [
        "<p>تُكتب مصفوفة الأرقام <code>number[]</code> أو <code>Array&lt;number&gt;</code> وهما متطابقان. المصفوفة الفارغة <code>[]</code> المهيّأة بلا نوع تُستنتج <code>never[]</code> في الوضع الصارم ما لم تكتب النوع، فاكتب <code>const xs: number[] = []</code>. ولحماية المصفوفة من التعديل استخدم <code>readonly number[]</code> أو <code>ReadonlyArray&lt;number&gt;</code>؛ تختفي عندها <code>push</code> و<code>sort</code> من النوع. ومع <code>noUncheckedIndexedAccess</code> يصبح <code>xs[0]</code> من النوع <code>number | undefined</code> وهذا أصدق.</p>",
        "<p>An array of numbers is written <code>number[]</code> or <code>Array&lt;number&gt;</code>; they are identical. An empty <code>[]</code> initialized without a type is inferred as <code>never[]</code> in strict mode unless you write the type, so write <code>const xs: number[] = []</code>. To protect an array from mutation use <code>readonly number[]</code> or <code>ReadonlyArray&lt;number&gt;</code>; <code>push</code> and <code>sort</code> then disappear from the type. With <code>noUncheckedIndexedAccess</code> <code>xs[0]</code> becomes <code>number | undefined</code>, which is more honest.</p>"]],
      [["Tuples", "Tuples"], [
        "<p>الـ tuple مصفوفة بطول وأنواع مواضع ثابتة: <code>[string, number]</code>. تناسب إرجاع قيمتين من دالة، ويمكن تسميتها للتوثيق: <code>[name: string, age: number]</code>. تدعم عناصر اختيارية <code>[string, number?]</code> وعناصر rest <code>[string, ...number[]]</code>. الوصول خارج الطول يُرفض وقت الترجمة. يستخدمها React في <code>useState</code> مثلًا.</p>",
        "<p>A tuple is an array with a fixed length and a type per position: <code>[string, number]</code>. It suits returning two values from a function and can be labeled for documentation: <code>[name: string, age: number]</code>. It supports optional elements <code>[string, number?]</code> and rest elements <code>[string, ...number[]]</code>. Access beyond the length is rejected at compile time. React uses them in <code>useState</code>, for example.</p>"]],
      [["enum مقابل union من نصوص", "enum versus a union of strings"], [
        "<p>الـ <code>enum</code> يولّد كائنًا فعليًا وقت التشغيل: الرقمي يعطي أرقامًا تلقائية بالتسلسل ويدعم البحث العكسي، والنصي <code>enum Role { Admin = \"admin\" }</code> أوضح. المشكلة أن الـ enum ميزة ليست جزءًا من JavaScript، وبعض أدوات التحويل لا تدعم <code>const enum</code> وإعدادات مثل <code>erasableSyntaxOnly</code> تمنعه. البديل الحديث: كائن عادي مع <code>as const</code> ونوع مشتق منه، أو union من نصوص حرفية. وهو يعمل مع كل الأدوات ولا يضيف شيفرة غريبة.</p>",
        "<p>An <code>enum</code> generates a real object at run time: a numeric one assigns sequential numbers automatically and supports reverse lookup, and a string one <code>enum Role { Admin = \"admin\" }</code> is clearer. The catch is that enum is a feature that is not part of JavaScript, some transpilers do not support <code>const enum</code>, and settings like <code>erasableSyntaxOnly</code> forbid it. The modern alternative is a plain object with <code>as const</code> and a derived type, or a union of string literals. It works with every tool and adds no foreign code.</p>"]],
    ],
    key: ["tuple للقيم المتعددة ثابتة الشكل، وreadonly للحماية، و«كائن as const + نوع مشتق» بديل حديث عن enum.", "Use a tuple for fixed-shape multiple values, readonly for protection, and an \"as const object + derived type\" as the modern alternative to enum."],
    code: `const scores: number[] = [90, 72, 85];
const names: Array<string> = ["Sara", "Omar"];
const empty: string[] = [];
empty.push("first");

const frozen: readonly number[] = [1, 2, 3];
// @ts-expect-error readonly arrays have no push
frozen.push(4);

type Point = [x: number, y: number];
const origin: Point = [0, 0];
function move(p: Point, dx: number): Point {
  return [p[0] + dx, p[1]];
}
console.log(move(origin, 5));
// @ts-expect-error a Point has exactly two elements
const bad: Point = [1, 2, 3];

enum Level { Low, Mid, High }
console.log(Level.Mid, Level[2]);

const Role = { Admin: "admin", Guest: "guest" } as const;
type Role = (typeof Role)[keyof typeof Role];
function canEdit(r: Role): boolean {
  return r === Role.Admin;
}
console.log(canEdit("admin"), canEdit(Role.Guest));

const [first, ...rest] = scores;
console.log(first, rest, names.length, empty, frozen.length, bad.length);`,
    out: "[ 5, 0 ]\n1 High\ntrue false\n90 [ 72, 85 ] 2 [ 'first' ] 4 3",
    exp: [
      "<p>الـ tuple <code>Point</code> يرفض ثلاثة عناصر وقت الترجمة (والسطر يعمل مع ذلك لأن الأنواع تُمحى، فطول <code>bad.length</code> يظهر 3). الـ <code>enum Level</code> رقمي يبدأ من صفر فـ <code>Level.Mid</code> يساوي 1 و<code>Level[2]</code> بحث عكسي يعطي <code>High</code>. الكائن <code>Role</code> مع <code>as const</code> ونوعه المشتق يعطيان نفس الفائدة بلا enum، ولاحظ أن الاسم نفسه استُخدم لقيمة ولنوع.</p>",
      "<p>The <code>Point</code> tuple rejects three elements at compile time (the line still runs because types are erased, so <code>bad.length</code> shows 3). The numeric <code>enum Level</code> starts at zero so <code>Level.Mid</code> is 1 and <code>Level[2]</code> is a reverse lookup giving <code>High</code>. The <code>Role</code> object with <code>as const</code> and its derived type gives the same benefit without an enum; notice the same name is used for a value and for a type.</p>",
    ],
    prompt: ["عرّف tuple باسم <code>Range</code> من رقمين (بداية ونهاية) واكتب دالة <code>size</code> تُرجع الفرق بينهما، ثم اطبع <code>size([3, 10])</code>.", "Define a tuple named <code>Range</code> of two numbers (start and end) and write a function <code>size</code> that returns the difference, then print <code>size([3, 10])</code>."],
    starter: `type Range = [start: number, end: number];

function size(r: Range): number {
  return r[1] - r[0];
}

console.log(size([3, 10]));`,
    q: [
      [["ما الفرق بين <code>number[]</code> و<code>[number, number]</code>؟", "What is the difference between <code>number[]</code> and <code>[number, number]</code>?"], [["الثاني بطول ثابت يساوي اثنين", "The second has a fixed length of two"], ["الأول أسرع", "The first is faster"], ["لا فرق", "There is no difference"], ["الثاني لا يقبل أرقامًا", "The second does not accept numbers"]], 0],
      [["ماذا يمنع <code>readonly number[]</code>؟", "What does <code>readonly number[]</code> prevent?"], [["استخدام دوال التعديل مثل <code>push</code>", "Using mutating methods such as <code>push</code>"], ["قراءة العناصر", "Reading the elements"], ["استخدام <code>map</code>", "Using <code>map</code>"], ["حلقة <code>for</code>", "A <code>for</code> loop"]], 0],
      [["ما بديل <code>enum</code> الذي لا يضيف شيفرة خاصة بـ TypeScript؟", "What is an alternative to <code>enum</code> that adds no TypeScript-specific code?"], [["كائن <code>as const</code> ونوع مشتق", "An <code>as const</code> object and a derived type"], ["<code>any[]</code>", "<code>any[]</code>"], ["<code>void</code>", "<code>void</code>"], ["<code>namespace</code>", "<code>namespace</code>"]], 0],
    ],
  },
  {
    t: ["الدوال: المعاملات والإرجاع والتحميل الزائد", "Functions: parameters, returns and overloads"],
    d: ["أنواع المعاملات الاختيارية والافتراضية وrest، ونوع الدالة، وvoid، وthis، والـ overloads، وتضييق نوع callback.", "Optional, default and rest parameters, function types, void, this, overloads, and typing callbacks."],
    s: [
      [["معاملات اختيارية وافتراضية وrest", "Optional, default and rest parameters"], [
        "<p>المعامل الاختياري يأخذ علامة <code>?</code> ونوعه يصبح <code>T | undefined</code>: <code>(name?: string)</code>. المعامل الافتراضي <code>(n = 10)</code> يستنتج نوعه من القيمة. معامل rest نوعه مصفوفة: <code>(...nums: number[])</code>. الاختياري يجب أن يأتي بعد المطلوب. ولا تخلط بين <code>name?: string</code> و<code>name: string | undefined</code>؛ الأول يمكن حذفه عند الاستدعاء والثاني يجب تمريره صراحة.</p>",
        "<p>An optional parameter takes a <code>?</code> and its type becomes <code>T | undefined</code>: <code>(name?: string)</code>. A default parameter <code>(n = 10)</code> infers its type from the value. A rest parameter is an array type: <code>(...nums: number[])</code>. Optional parameters must come after required ones. Do not confuse <code>name?: string</code> with <code>name: string | undefined</code>; the first can be omitted in a call while the second must be passed explicitly.</p>"]],
      [["أنواع الدوال وcallbacks وvoid", "Function types, callbacks and void"], [
        "<p>نوع الدالة يُكتب <code>(a: number, b: number) =&gt; number</code>. يمكنك تسميته بـ <code>type</code> وتمريره كمعامل (callback). الأسماء في النوع للتوثيق فقط. وجود <code>void</code> كنوع إرجاع لـ callback يعني «تجاهل ما يرجع»: يمكن تمرير دالة ترجع قيمة إلى معامل نوعه <code>() =&gt; void</code> وهذا مقصود، فمثلًا <code>forEach</code> لا يهتم بإرجاع callback. أما الدالة المُعرّفة نفسها بـ <code>: void</code> فلا يجوز أن ترجع قيمة.</p>",
        "<p>A function type is written <code>(a: number, b: number) =&gt; number</code>. You can name it with <code>type</code> and pass it as a parameter (callback). The names inside the type are for documentation only. A <code>void</code> return type on a callback means \"ignore what is returned\": a function that returns a value can be passed where <code>() =&gt; void</code> is expected, which is intentional, for example <code>forEach</code> does not care what its callback returns. But a function declared with <code>: void</code> itself must not return a value.</p>"]],
      [["التحميل الزائد وthis", "Overloads and this"], [
        "<p>الـ overloads تعطي دالة واحدة أكثر من توقيع: تكتب التواقيع العامة أولًا ثم التنفيذ الذي لا يراه المستدعي. استخدمها عندما يرتبط نوع الإرجاع بنوع المدخل (نص يرجع مصفوفة، وأرقام ترجع رقمًا). لكن قبل ذلك جرّب union أو generics لأنها أبسط. وفي دوال تعتمد على <code>this</code> تعلن نوعه كمعامل وهمي أول <code>function f(this: Button)</code> ويُحذف عند الترجمة.</p>",
        "<p>Overloads give one function more than one signature: you write the public signatures first and then the implementation, which callers do not see. Use them when the return type depends on the input type (a string returns an array, numbers return a number). But try a union or generics first because they are simpler. For functions that rely on <code>this</code> you declare its type as a fake first parameter <code>function f(this: Button)</code>, which is erased on compilation.</p>"]],
    ],
    key: ["اكتب أنواع المعاملات صراحة، وفضّل المعاملات الافتراضية على الاختيارية، وlimit الـ overloads لحالات ارتباط الإرجاع بالمدخل.", "Write parameter types explicitly, prefer default over optional parameters, and limit overloads to cases where the return depends on the input."],
    code: `function greet(name: string, punctuation = "!", title?: string): string {
  const who = title ? title + " " + name : name;
  return "Hello " + who + punctuation;
}
console.log(greet("Sara"));
console.log(greet("Omar", "?", "Dr."));

function sum(...nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(), sum(1, 2, 3));

type Compare<T> = (a: T, b: T) => number;
const byLength: Compare<string> = (a, b) => a.length - b.length;
console.log(["ccc", "a", "bb"].sort(byLength));

const seen: number[] = [];
[1, 2, 3].forEach((n) => seen.push(n)); // returns number, still fine for void
console.log(seen);

function parse(input: string): string[];
function parse(input: number): number;
function parse(input: string | number): string[] | number {
  return typeof input === "string" ? input.split(",") : input * 2;
}
const a = parse("x,y");   // string[]
const b = parse(21);      // number
console.log(a, b);
// @ts-expect-error no overload accepts a boolean
parse(true);

interface Counter { count: number; inc(this: Counter): void }
const c: Counter = { count: 0, inc() { this.count++; } };
c.inc();
console.log(c.count);`,
    out: "Hello Sara!\nHello Dr. Omar?\n0 6\n[ 'a', 'bb', 'ccc' ]\n[ 1, 2, 3 ]\n[ 'x', 'y' ] 42\n1",
    exp: [
      "<p><code>punctuation</code> له قيمة افتراضية فنوعه <code>string</code> تلقائيًا، و<code>title?</code> اختياري. <code>sum</code> تستقبل أي عدد من الأرقام. <code>Compare&lt;T&gt;</code> نوع دالة عام نستخدمه في <code>sort</code>. <code>forEach</code> قبل callback يرجع رقمًا لأن نوعه <code>void</code> يتجاهل الإرجاع. أما <code>parse</code> فتوقيعان عامان وتنفيذ واحد؛ لذلك <code>parse(true)</code> مرفوض رغم أن التنفيذ نفسه يقبل union.</p>",
      "<p><code>punctuation</code> has a default so its type is <code>string</code> automatically, and <code>title?</code> is optional. <code>sum</code> accepts any number of numbers. <code>Compare&lt;T&gt;</code> is a generic function type used in <code>sort</code>. <code>forEach</code> accepts a callback that returns a number because its <code>void</code> type ignores the return. <code>parse</code> has two public signatures and one implementation; therefore <code>parse(true)</code> is rejected even though the implementation itself accepts a union.</p>",
    ],
    prompt: ["اكتب دالة <code>repeat</code> تأخذ نصًا وعددًا افتراضيه 2 وتُرجع النص مكررًا بفاصل شرطة، ثم اطبع <code>repeat(\"ab\")</code>.", "Write a function <code>repeat</code> that takes a string and a count defaulting to 2 and returns the string repeated with a dash separator, then print <code>repeat(\"ab\")</code>."],
    starter: `function repeat(text: string, times = 2): string {
  return Array(times).fill(text).join("-");
}

console.log(repeat("ab"));`,
    q: [
      [["ما نوع <code>n</code> في <code>function f(n = 10)</code>؟", "What is the type of <code>n</code> in <code>function f(n = 10)</code>?"], [["<code>number</code>", "<code>number</code>"], ["<code>any</code>", "<code>any</code>"], ["<code>10</code>", "<code>10</code>"], ["<code>unknown</code>", "<code>unknown</code>"]], 0],
      [["أين يجب أن يوضع المعامل الاختياري؟", "Where must an optional parameter be placed?"], [["بعد المعاملات المطلوبة", "After the required parameters"], ["قبل كل شيء", "Before everything"], ["بعد rest فقط", "Only after rest"], ["في أي مكان", "Anywhere"]], 0],
      [["لماذا يقبل <code>forEach</code> دالة ترجع قيمة؟", "Why does <code>forEach</code> accept a callback that returns a value?"], [["لأن <code>void</code> في نوع callback يعني تجاهل الإرجاع", "Because <code>void</code> in a callback type means ignore the return"], ["لأن TypeScript لا يفحص callbacks", "Because TypeScript does not check callbacks"], ["لأن القيمة تُحذف تلقائيًا", "Because the value is removed automatically"], ["لأنها تتحول إلى <code>any</code>", "Because it turns into <code>any</code>"]], 0],
    ],
  },
  {
    t: ["الكائنات: type مقابل interface", "Objects: type versus interface"],
    d: ["وصف شكل الكائن، والخصائص الاختيارية وreadonly وindex signatures، والفرق العملي بين type وinterface، والفحص الزائد للكائنات الحرفية.", "Describing object shapes, optional and readonly properties, index signatures, the practical difference between type and interface, and excess property checks."],
    s: [
      [["وصف شكل الكائن", "Describing an object shape"], [
        "<p>تصف الكائن بقائمة خصائص وأنواعها: <code>{ id: number; name: string }</code>. الخاصية الاختيارية <code>email?: string</code> والقراءة فقط <code>readonly id: number</code>. TypeScript بنيوي (structural): يكفي أن يملك الكائن الخصائص المطلوبة ليُقبل، ولا يهم اسم النوع، وهذا يسمى duck typing على مستوى الأنواع. فلا تحتاج إلى كلاس لتطابق نوعًا.</p>",
        "<p>You describe an object with a list of properties and their types: <code>{ id: number; name: string }</code>. An optional property is <code>email?: string</code> and a read-only one <code>readonly id: number</code>. TypeScript is structural: an object is accepted if it has the required properties, whatever the name of its type, which is duck typing at the type level. So you do not need a class to match a type.</p>"]],
      [["index signatures والفحص الزائد", "Index signatures and excess property checks"], [
        "<p>للقواميس بمفاتيح غير معروفة: <code>{ [key: string]: number }</code> أو الأفضل <code>Record&lt;string, number&gt;</code>. وعند تمرير <em>كائن حرفي</em> مباشرة تُفحص الخصائص الزائدة فيُرفض الخطأ الإملائي <code>nmae</code>؛ أما المتغير الوسيط فلا يُفحص بهذه الطريقة لأنه بنيوي. وتفعيل <code>noUncheckedIndexedAccess</code> يجعل قراءة المفتاح <code>T | undefined</code> وهذا صحيح للقواميس.</p>",
        "<p>For dictionaries with unknown keys: <code>{ [key: string]: number }</code> or better <code>Record&lt;string, number&gt;</code>. When you pass an <em>object literal</em> directly, excess properties are checked so a typo like <code>nmae</code> is rejected; an intermediate variable is not checked this way because typing is structural. Enabling <code>noUncheckedIndexedAccess</code> makes reading a key <code>T | undefined</code>, which is correct for dictionaries.</p>"]],
      [["type أم interface؟", "type or interface?"], [
        "<p>كلاهما يصف الكائنات. <code>interface</code> يمتد بـ <code>extends</code> ويمكن <em>دمجه</em> (declaration merging) بتكرار الاسم، وهذا مفيد لتوسيع مكتبات. <code>type</code> يصف أيضًا union وtuple وأنواعًا مشتقة ولا يُدمج. القاعدة العملية: استخدم <code>interface</code> لأشكال الكائنات والـ API العامة، و<code>type</code> لكل ما عدا ذلك، والأهم أن يتفق الفريق على قاعدة واحدة. لا فرق ملموس في الأداء في الاستخدام اليومي.</p>",
        "<p>Both describe objects. An <code>interface</code> extends with <code>extends</code> and can be <em>merged</em> (declaration merging) by repeating the name, which is useful for augmenting libraries. A <code>type</code> also describes unions, tuples and derived types and does not merge. A practical rule: use <code>interface</code> for object shapes and public APIs and <code>type</code> for everything else; above all, agree on one rule as a team. There is no noticeable performance difference in everyday use.</p>"]],
    ],
    key: ["الأنواع بنيوية: الشكل هو ما يهم. interface لأشكال الكائنات وقابل للدمج، وtype للاتحادات والمشتقات.", "Types are structural: shape is what matters. Interface for object shapes (mergeable), type for unions and derived types."],
    code: `interface User {
  readonly id: number;
  name: string;
  email?: string;
}

interface Admin extends User {
  permissions: string[];
}

const sara: User = { id: 1, name: "Sara" };
// @ts-expect-error id is readonly
sara.id = 2;

const root: Admin = { id: 0, name: "root", permissions: ["*"] };
function show(u: User): string {
  return u.id + ":" + u.name + (u.email ? " <" + u.email + ">" : "");
}
console.log(show(sara), show(root)); // an Admin is structurally a User

// @ts-expect-error excess property in an object literal
show({ id: 3, name: "Lina", nmae: "typo" });

const prices: Record<string, number> = { apple: 3, pear: 5 };
prices["kiwi"] = 7;
console.log(Object.keys(prices).length, prices.apple);

type Id = number | string;      // a type alias can name a union
interface Box { value: Id }
interface Box { label: string } // declaration merging
const box: Box = { value: "a1", label: "first" };
console.log(box);`,
    out: "2:Sara 0:root\n3 3\n{ value: 'a1', label: 'first' }",
    exp: [
      "<p><code>Admin</code> يرث <code>User</code> فيُقبل حيث يُتوقع <code>User</code> (بنيوي). تعديل <code>id</code> مرفوض لأنه <code>readonly</code>، والخاصية الزائدة <code>nmae</code> في الكائن الحرفي مرفوضة. <code>Record&lt;string, number&gt;</code> قاموس مفتوح. وأخيرًا <code>Box</code> معرّفة مرتين فتُدمج في نوع واحد يحمل الخاصيتين، وهذا ممكن مع <code>interface</code> فقط.</p>",
      "<p><code>Admin</code> extends <code>User</code>, so it is accepted wherever <code>User</code> is expected (structural). Changing <code>id</code> is rejected because it is <code>readonly</code>, and the excess <code>nmae</code> property in the object literal is rejected. <code>Record&lt;string, number&gt;</code> is an open dictionary. Finally <code>Box</code> is declared twice and merged into one type carrying both properties, which works with <code>interface</code> only.</p>",
    ],
    prompt: ["عرّف <code>interface Product</code> بالخصائص <code>title</code> نص و<code>price</code> رقم، واكتب دالة <code>label</code> تُرجع <code>title - price</code> ثم اطبع <code>label({ title: \"Pen\", price: 3 })</code>.", "Define <code>interface Product</code> with <code>title</code> (string) and <code>price</code> (number), write a function <code>label</code> that returns <code>title - price</code>, then print <code>label({ title: \"Pen\", price: 3 })</code>."],
    starter: `interface Product {
  title: string;
  price: number;
}

function label(p: Product): string {
  return p.title + " - " + p.price;
}

console.log(label({ title: "Pen", price: 3 }));`,
    q: [
      [["ماذا تعني «البنيوية» في TypeScript؟", "What does \"structural typing\" mean in TypeScript?"], [["يُقبل الكائن إذا طابق الشكل المطلوب ولو لم يعلن النوع", "An object is accepted if it matches the required shape even without declaring the type"], ["يجب أن يرث الكائن النوع بالاسم", "The object must inherit the type by name"], ["الأنواع تُفحص وقت التشغيل", "Types are checked at run time"], ["لا يُسمح بالخصائص الإضافية أبدًا", "Extra properties are never allowed"]], 0],
      [["أي بنية تدعم declaration merging؟", "Which construct supports declaration merging?"], [["<code>interface</code>", "<code>interface</code>"], ["<code>type</code>", "<code>type</code>"], ["tuple", "tuple"], ["<code>enum</code> فقط", "<code>enum</code> only"]], 0],
      [["ما الذي يلتقط الخطأ الإملائي في كائن حرفي مباشر؟", "What catches a typo in a direct object literal?"], [["فحص الخصائص الزائدة", "The excess property check"], ["فحص وقت التشغيل", "A run-time check"], ["الـ readonly", "readonly"], ["الـ any", "any"]], 0],
    ],
  },
  {
    t: ["الاتحادات والتقاطعات والاتحادات المميَّزة", "Unions, intersections and discriminated unions"],
    d: ["نوع يقبل عدة أشكال بـ <code>|</code>، ودمج الأنواع بـ <code>&</code>، والاتحاد المميَّز بحقل <code>kind</code> الذي يجعل الحالات آمنة بالكامل.", "A type accepting several shapes with <code>|</code>, combining types with <code>&</code>, and the discriminated union with a <code>kind</code> field that makes states fully safe."],
    s: [
      [["الاتحاد |", "Union |"], [
        "<p><code>string | number</code> يعني قيمة من أحد النوعين. لا تستطيع استخدام إلا ما هو مشترك بين الأنواع حتى تضيّق: <code>x.toFixed()</code> غير مسموح على <code>string | number</code>. الاتحاد الحرفي <code>\"get\" | \"post\"</code> يصف مجموعة قيم مسموحة. ويمكن أن يكون الاتحاد من كائنات مختلفة.</p>",
        "<p><code>string | number</code> means a value of one of the two types. You may only use what is common to the types until you narrow: <code>x.toFixed()</code> is not allowed on <code>string | number</code>. A literal union <code>\"get\" | \"post\"</code> describes a set of allowed values. A union can also be made of different objects.</p>"]],
      [["التقاطع &", "Intersection &"], [
        "<p><code>A &amp; B</code> نوع يملك كل خصائص A وB معًا. يُستخدم لدمج أشكال: <code>type Saved = Draft &amp; { id: number }</code>. حذار: تقاطع نوعين بخاصية واحدة متعارضة (<code>{a: string} &amp; {a: number}</code>) يجعل <code>a</code> من النوع <code>never</code> فلا يمكن إنشاء قيمة.</p>",
        "<p><code>A &amp; B</code> is a type that has all the properties of A and B together. It is used to combine shapes: <code>type Saved = Draft &amp; { id: number }</code>. Beware: intersecting two types with one conflicting property (<code>{a: string} &amp; {a: number}</code>) makes <code>a</code> of type <code>never</code> so no value can be created.</p>"]],
      [["الاتحاد المميَّز والفحص الشامل", "Discriminated unions and exhaustiveness"], [
        "<p>تعطي كل حالة حقلًا حرفيًا مشتركًا (عادةً <code>kind</code> أو <code>type</code>): <code>{ kind: \"circle\"; r: number } | { kind: \"rect\"; w: number; h: number }</code>. وفي <code>switch (s.kind)</code> يعرف المترجم الحالة داخل كل <code>case</code> ويتيح لك خصائصها فقط. وفي <code>default</code> إن أسندت القيمة إلى متغير من النوع <code>never</code> فسيفشل الترجمة إذا أضفت حالة جديدة ونسيت معالجتها، وهذا هو الفحص الشامل. هذا النمط أساس نمذجة الحالات (loading/success/error) في التطبيقات.</p>",
        "<p>Give each case a shared literal field (usually <code>kind</code> or <code>type</code>): <code>{ kind: \"circle\"; r: number } | { kind: \"rect\"; w: number; h: number }</code>. In <code>switch (s.kind)</code> the compiler knows the case inside each <code>case</code> and exposes only its properties. In <code>default</code>, if you assign the value to a variable of type <code>never</code>, compilation fails when you add a new case and forget to handle it; that is exhaustiveness checking. This pattern is the basis for modelling states (loading/success/error) in apps.</p>"]],
    ],
    key: ["الاتحاد المميَّز + switch + never = حالات لا يمكن نسيان أي منها.", "Discriminated union + switch + never = states where no case can be forgotten."],
    code: `type Shape =
  | { kind: "circle"; r: number }
  | { kind: "rect"; w: number; h: number };

function assertNever(x: never): never {
  throw new Error("unhandled: " + JSON.stringify(x));
}

function area(s: Shape): number {
  switch (s.kind) {
    case "circle": return Math.round(Math.PI * s.r ** 2);
    case "rect": return s.w * s.h;
    default: return assertNever(s);
  }
}
console.log(area({ kind: "circle", r: 2 }), area({ kind: "rect", w: 3, h: 4 }));

type Draft = { title: string };
type Saved = Draft & { id: number };
const post: Saved = { title: "Hi", id: 7 };
console.log(post);

function format(v: string | number): string {
  // v.toFixed(1) would not compile here: string has no toFixed
  return typeof v === "number" ? v.toFixed(1) : v.toUpperCase();
}
console.log(format(3), format("abc"));

type Fetch =
  | { state: "loading" }
  | { state: "ok"; data: string[] }
  | { state: "error"; message: string };
function describe(f: Fetch): string {
  if (f.state === "ok") return f.data.length + " items";
  if (f.state === "error") return "failed: " + f.message;
  return "loading...";
}
console.log(describe({ state: "ok", data: ["a", "b"] }), describe({ state: "loading" }));`,
    out: "13 12\n{ title: 'Hi', id: 7 }\n3.0 ABC\n2 items loading...",
    exp: [
      "<p>داخل <code>case \"circle\"</code> يعرف المترجم أن <code>s</code> دائرة فيسمح بـ <code>s.r</code> فقط. في <code>default</code> يصبح نوع <code>s</code> هو <code>never</code> لأن كل الحالات عولجت؛ ولو أضفت <code>triangle</code> إلى <code>Shape</code> دون معالجتها لظهر خطأ ترجمة في <code>assertNever(s)</code>. مثال <code>Fetch</code> يضيّق بـ <code>if</code> على الحقل <code>state</code> أيضًا.</p>",
      "<p>Inside <code>case \"circle\"</code> the compiler knows <code>s</code> is a circle so only <code>s.r</code> is allowed. In <code>default</code> the type of <code>s</code> is <code>never</code> because every case was handled; if you added <code>triangle</code> to <code>Shape</code> without handling it, <code>assertNever(s)</code> would raise a compile error. The <code>Fetch</code> example also narrows with <code>if</code> on the <code>state</code> field.</p>",
    ],
    prompt: ["أضف الحالة <code>{ kind: \"square\"; side: number }</code> إلى <code>Shape</code> وعالجها في <code>area</code>، ثم اطبع مساحة مربع ضلعه 5.", "Add the case <code>{ kind: \"square\"; side: number }</code> to <code>Shape</code>, handle it in <code>area</code>, then print the area of a square with side 5."],
    starter: `type Shape =
  | { kind: "rect"; w: number; h: number }
  | { kind: "square"; side: number };

function area(s: Shape): number {
  switch (s.kind) {
    case "rect": return s.w * s.h;
    case "square": return s.side ** 2;
  }
}

console.log(area({ kind: "square", side: 5 }));`,
    q: [
      [["ماذا تفعل <code>A &amp; B</code>؟", "What does <code>A &amp; B</code> do?"], [["تنتج نوعًا يملك خصائص النوعين", "Produces a type that has the properties of both"], ["تقبل أحد النوعين", "Accepts one of the two types"], ["تحذف الخصائص المشتركة", "Removes shared properties"], ["تنشئ مصفوفة", "Creates an array"]], 0],
      [["ما الذي يجعل الاتحاد «مميَّزًا»؟", "What makes a union \"discriminated\"?"], [["حقل حرفي مشترك يحدد الحالة", "A shared literal field identifying the case"], ["استخدام <code>any</code>", "Using <code>any</code>"], ["وجود أكثر من ثلاثة أعضاء", "Having more than three members"], ["كتابة <code>enum</code>", "Writing an <code>enum</code>"]], 0],
      [["لماذا نسند القيمة إلى <code>never</code> في <code>default</code>؟", "Why assign the value to <code>never</code> in <code>default</code>?"], [["ليفشل الترجمة عند نسيان حالة جديدة", "So compilation fails when a new case is forgotten"], ["لتسريع الدالة", "To speed up the function"], ["لإخفاء الأخطاء", "To hide errors"], ["لأن switch يتطلب ذلك", "Because switch requires it"]], 0],
    ],
  },
];
