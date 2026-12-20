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
];
