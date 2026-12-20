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
];
