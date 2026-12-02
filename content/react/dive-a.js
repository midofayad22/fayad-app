// Deep-dive layer for the React track, lessons 01-15 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const R = "https://react.dev/";
const esc = (c) => c.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
/** Deep card: title pair, then paragraph(ar,en) + shared code + paragraph(ar,en). */
const dp = (ta, te, a1, e1, code, a2, e2) => ({ t: D(ta, te), html: D(`<p>${a1}</p>${pre(code)}<p>${a2}</p>`, `<p>${e1}</p>${pre(code)}<p>${e2}</p>`) });
const I = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(`<p>${aa}</p>`, `<p>${ae}</p>`) });
const L = (u, ta, te) => ({ s: "DOCS", u: u.startsWith("http") ? u : R + u, t: D(ta, te) });

export const DEEP = {
  "react-01": {
    deep: [
      dp(`الواجهة دالة في الحالة: مرحلتا العرض والتثبيت`, `UI as a function of state: render and commit`,
        `تفكّر React في الواجهة كمعادلة <strong>UI = f(state)</strong>: تكتب دالة تصف الشكل لأي حالة، وReact تتكفل بمطابقة الـ DOM معها. وكل تحديث يمر بثلاث مراحل: <strong>تشغيل</strong> (trigger)، ثم <strong>عرض</strong> (render) أي استدعاء مكوناتك لحساب الوصف الجديد، ثم <strong>تثبيت</strong> (commit) أي تطبيق الفروق الفعلية على الـ DOM. مرحلة العرض يجب أن تكون نقية وبلا آثار جانبية.`,
        `React thinks of the UI as the equation <strong>UI = f(state)</strong>: you write a function that describes the output for any state, and React makes the DOM match it. Every update has three steps: <strong>trigger</strong>, then <strong>render</strong> (calling your components to compute the new description), then <strong>commit</strong> (applying the real differences to the DOM). The render step must be pure and free of side effects.`,
        `function Counter({ n }) {
  console.log("render");      // may run more than once
  return <p>{n}</p>;          // description only, no DOM calls
}`,
        `استدعاء <code>render</code> لا يعني أن الـ DOM تغيّر: قد تستدعي React المكون ثم تتجاهل النتيجة (مثلًا في الوضع الصارم أو عند الإيقاف المؤقت)، ولا يُلمس الـ DOM إلا في التثبيت وفقط للجزء الذي اختلف.`,
        `A call to <code>render</code> does not mean the DOM changed: React may call the component and then discard the result (for example in Strict Mode or when a render is paused), and the DOM is touched only in the commit, and only where something differs.`),
    ],
    interview: [
      I("junior", `ما الفرق بين React ومكتبة تتعامل مع الـ DOM مباشرة؟`, `How does React differ from manipulating the DOM directly?`,
        `في الأسلوب المباشر (imperative) تكتب الخطوات: أنشئ عنصرًا، غيّر نصه، احذفه. في React تصف النتيجة المطلوبة لكل حالة (declarative) وهي تحسب الخطوات. هذا يقلل الأخطاء لأنك لا تتتبع الانتقالات بين الحالات يدويًا.`,
        `With direct DOM code you write the steps: create an element, change its text, remove it. In React you describe the desired result for each state (declarative) and it works out the steps. This cuts bugs because you no longer track every transition between states by hand.`),
      I("junior", `ما هو المكون Component؟`, `What is a Component?`,
        `دالة تعيد وصفًا للواجهة (JSX) وقد تستقبل props. يمكن تركيب المكونات داخل بعضها، فتُبنى الصفحة كشجرة من أجزاء صغيرة قابلة لإعادة الاستخدام.`,
        `A function that returns a description of UI (JSX) and may receive props. Components nest inside each other, so a page is built as a tree of small reusable pieces.`),
      I("mid", `ما المقصود بمرحلتي render وcommit ولماذا يهم الفصل بينهما؟`, `What are the render and commit phases and why does the split matter?`,
        `render يحسب شجرة العناصر الجديدة ويجب أن يكون نقيًا، وcommit يطبق الفروق على الـ DOM ثم يشغّل التأثيرات. الفصل يسمح لـ React بإيقاف العرض أو إعادته أو تجاهله (الـ concurrent rendering) دون أن يرى المستخدم واجهة نصف محدّثة.`,
        `Render computes the new element tree and must be pure; commit applies the differences to the DOM and then runs effects. The split lets React pause, restart or discard a render (concurrent rendering) without the user ever seeing a half-updated UI.`),
      I("senior", `لماذا تستدعي React المكون مرتين في الوضع الصارم Strict Mode؟`, `Why does React call a component twice in Strict Mode?`,
        `فقط في التطوير: تضاعف الاستدعاء (وتشغّل التأثيرات وتنظيفها) لتكشف الدوال غير النقية والتأثيرات التي تفتقد تنظيفًا. إن ظهر فرق بين الاستدعائين فالكود يعتمد على متغير خارجي أو يعدّله أثناء العرض. لا يؤثر ذلك على الإنتاج.`,
        `In development only: it doubles calls (and runs effects plus cleanup an extra time) to expose impure functions and effects missing a cleanup. If the two calls differ, your code reads or mutates something outside during render. Production is unaffected.`),
    ],
    refs: [L(`learn/thinking-in-react`, `التفكير بطريقة React`, `Thinking in React`), L(`learn/render-and-commit`, `العرض والتثبيت`, `Render and Commit`)],
    quiz: [
      Q(`مكون يزيد متغيرًا عامًا <code>count++</code> داخل جسمه ثم يعرضه. في الوضع الصارم تلاحظ أن العدّاد يقفز بمقدار 2 لكل عرض. ما التفسير؟`, `A component increments a module variable <code>count++</code> in its body and displays it. In Strict Mode the counter jumps by 2 per render. Why?`,
        [[`React تستدعي المكون مرتين عمدًا في التطوير لكشف عدم النقاء`, `React deliberately calls the component twice in development to expose impurity`], [`خطأ في JSX يضاعف العناصر`, `A JSX bug is duplicating elements`], [`المتصفح يشغّل السكربت مرتين`, `The browser runs the script twice`], [`الحالة تحدّث نفسها بشكل غير متزامن`, `State is updating itself asynchronously`]], 0,
        `تعديل متغير خارجي أثناء العرض ليس نقيًا؛ المضاعفة في التطوير تكشفه. الحل نقل التعديل إلى معالج حدث أو تأثير.`,
        `Mutating an outside variable during render is impure; the development doubling reveals it. Move the mutation to an event handler or an effect.`),
    ],
  },

  "react-02": {
    deep: [
      dp(`الـ Virtual DOM ليس سر السرعة: المطابقة Reconciliation`, `The Virtual DOM is not the speed secret: reconciliation`,
        `عند كل عرض تنتج React شجرة من كائنات JavaScript خفيفة (عناصر React) وتقارنها بالشجرة السابقة بخوارزمية <strong>reconciliation</strong> ذات قاعدتين مبسّطتين: عنصران من <em>نوعين مختلفين</em> يعنيان هدم الشجرة الفرعية وبناءها من جديد، ومن <em>النوع نفسه</em> يعني تحديث الخصائص المتغيرة فقط والنزول إلى الأبناء. المقارنة تُبقي حالة المكون ما دام موضعه ونوعه ثابتين.`,
        `On every render React produces a tree of light JavaScript objects (React elements) and diffs it against the previous one with a <strong>reconciliation</strong> algorithm built on two simple heuristics: elements of a <em>different type</em> mean tearing down the subtree and rebuilding it, while the <em>same type</em> means updating only the changed props and descending into the children. State survives as long as position and type stay the same.`,
        `// type changes: <input> is destroyed, its text is lost
{ editing ? <textarea /> : <input /> }

// same type, same position: DOM node and state are reused
{ editing ? <input className="a" /> : <input className="b" /> }`,
        `القول إن الـ Virtual DOM أسرع من DOM الحقيقي غير دقيق؛ فائدته أن تكتب واجهة وصفية ويتكفل المحرك بأقل عدد من التعديلات، والتكلفة الحقيقية هي عدد المكونات التي تُعاد عند كل تحديث.`,
        `Saying the Virtual DOM is faster than the real DOM is inaccurate; its value is that you write descriptive UI and the engine applies a minimal set of changes, while the real cost is how many components re-render per update.`),
    ],
    interview: [
      I("junior", `لماذا نستخدم React بدل JavaScript الصافية؟`, `Why use React instead of plain JavaScript?`,
        `لأنها تنظم الواجهة في مكونات قابلة لإعادة الاستخدام وتحدّث الـ DOM تلقائيًا عند تغير الحالة، فتقل الأخطاء ويسهل تتبع الكود في التطبيقات التفاعلية الكبيرة.`,
        `Because it organizes the UI into reusable components and updates the DOM automatically when state changes, which reduces bugs and keeps large interactive apps easier to follow.`),
      I("junior", `ما هي أحادية الاتجاه One-way data flow؟`, `What is one-way data flow?`,
        `تنتقل البيانات من الأب إلى الابن عبر props فقط، ويرسل الابن التغييرات للأعلى باستدعاء دوال يمررها الأب. هذا يجعل مصدر كل قيمة واضحًا.`,
        `Data moves from parent to child through props only, and the child sends changes upward by calling functions the parent passes down. That makes the source of every value clear.`),
      I("mid", `كيف تقرر React ما الذي يتغير بين عرضين؟`, `How does React decide what changed between two renders?`,
        `تقارن شجرتي العناصر موضعًا بموضع: نوع مختلف يعني إعادة بناء، ونوع متطابق يعني تحديث الخصائص. وفي القوائم يستخدم المفتاح key لتعرف أي عنصر هو نفسه. الخوارزمية تقريبية بتعقيد خطي وليست مقارنة شجرية كاملة.`,
        `It compares the two element trees position by position: a different type means rebuild, the same type means update props, and in lists the key tells it which item is which. The algorithm is a linear heuristic, not a full tree edit-distance diff.`),
      I("senior", `ما الذي يجعل تحديثًا بطيئًا في React رغم وجود الـ Virtual DOM؟`, `What makes an update slow in React despite the Virtual DOM?`,
        `غالبًا إعادة عرض شجرة كبيرة بسبب حالة موضوعة عاليًا، أو حسابات ثقيلة أثناء العرض، أو props جديدة الهوية تكسر memo، أو قوائم ضخمة بلا virtualization. الحل يبدأ بالقياس عبر Profiler ثم تقليل نطاق الحالة قبل اللجوء إلى memo.`,
        `Usually re-rendering a large tree because state lives too high, heavy work during render, new-identity props defeating memo, or huge lists without virtualization. The fix starts with measuring in the Profiler, then narrowing state scope before reaching for memo.`),
    ],
    refs: [L(`learn/preserving-and-resetting-state`, `الحفاظ على الحالة وإعادة ضبطها`, `Preserving and Resetting State`), L(`learn/understanding-your-ui-as-a-tree`, `فهم الواجهة كشجرة`, `Understanding Your UI as a Tree`)],
    quiz: [
      Q(`تعرض <code>{isA ? &lt;Form /&gt; : &lt;div&gt;&lt;Form /&gt;&lt;/div&gt;}</code> وتكتب في Form نصًا ثم يتبدل <code>isA</code>. ماذا يحدث لحالة Form؟`, `You render <code>{isA ? &lt;Form /&gt; : &lt;div&gt;&lt;Form /&gt;&lt;/div&gt;}</code>, type into Form, then <code>isA</code> flips. What happens to Form state?`,
        [[`تُفقد لأن موضع Form في الشجرة وأبيه تغيّرا`, `It is lost because Form's position and parent in the tree changed`], [`تبقى لأن النوع نفسه`, `It is kept because the type is the same`], [`تُنقل تلقائيًا إلى div`, `It is moved to the div automatically`], [`تُعاد إلى القيمة الأولية فقط عند تغيير key`, `It resets only when a key changes`]], 0,
        `الحفاظ على الحالة مشروط بالنوع والموضع في الشجرة؛ لف المكون بعنصر جديد يغيّر موضعه فيُنشأ من جديد.`,
        `State preservation depends on type and tree position; wrapping the component in a new element changes its position so it is created anew.`),
    ],
  },

  "react-03": {
    deep: [
      dp(`المكون دالة نقية، وخطأ تعريف المكون داخل مكون`, `Components as pure functions, and the nested-definition trap`,
        `يجب أن يعيد المكون النتيجة نفسها لنفس المدخلات (props وstate وcontext) وألا يعدّل شيئًا خارج نطاقه أثناء العرض. أما الخطأ الشائع فهو <strong>تعريف مكون داخل مكون آخر</strong>: في كل عرض تُنشأ دالة جديدة، فترى React نوعًا جديدًا في الموضع نفسه وتهدم الشجرة الفرعية وتعيد بناءها، فتضيع الحالة ويفقد الحقل تركيزه.`,
        `A component should return the same result for the same inputs (props, state, context) and must not modify anything outside its scope during render. The classic mistake is <strong>defining a component inside another component</strong>: every render creates a new function, so React sees a new type at the same position, tears the subtree down and rebuilds it, losing state and input focus.`,
        `function Page() {
  // wrong: a new Row identity on every render
  function Row({ text }) { return <input defaultValue={text} />; }
  return <Row text="hi" />;
}
// right: define Row at module level`,
        `الاسم يبدأ بحرف كبير لأن JSX يعامل الحرف الصغير كوسم HTML، ويجب ألا تستدعي المكون كدالة عادية <code>Row()</code> لأن ذلك يدمج hooks في المكون الأب.`,
        `The name starts with a capital because JSX treats lowercase as an HTML tag, and you should never call a component as a plain function <code>Row()</code> since that merges its hooks into the parent.`),
    ],
    interview: [
      I("junior", `لماذا يجب أن يبدأ اسم المكون بحرف كبير؟`, `Why must a component name start with a capital letter?`,
        `JSX يحوّل الاسم ذا الحرف الصغير إلى وسم HTML نصي، والكبير إلى مرجع لمتغير، لذا يُعامل المكون المسمى بحرف صغير كعنصر غير معروف.`,
        `JSX compiles a lowercase name to a string HTML tag and an uppercase one to a variable reference, so a lowercase component is treated as an unknown element.`),
      I("junior", `هل يمكن أن يعيد المكون عنصرين متجاورين؟`, `Can a component return two sibling elements?`,
        `لا مباشرة، فالدالة تعيد قيمة واحدة. تُلف العناصر بعنصر أب أو بـ Fragment <code>&lt;&gt;...&lt;/&gt;</code> الذي لا يضيف عقدة إلى الـ DOM.`,
        `Not directly, a function returns one value. Wrap them in a parent or in a Fragment <code>&lt;&gt;...&lt;/&gt;</code>, which adds no node to the DOM.`),
      I("mid", `لماذا لا يجوز تعريف مكون داخل مكون؟`, `Why shouldn't you define a component inside another component?`,
        `لأن هوية الدالة تتغير في كل عرض فتعدّها React نوعًا جديدًا وتعيد إنشاء الشجرة الفرعية، وتفقد الحالة وحقول الإدخال تركيزها، ويتضرر الأداء. الحل تعريفه خارجًا أو تمرير ما يتغير كـ props.`,
        `The function identity changes every render, so React treats it as a new type and recreates the subtree: state is lost, inputs lose focus and performance suffers. Define it outside or pass what varies as props.`),
      I("senior", `ما معنى أن المكون نقي، وما أمثلة كسر النقاء؟`, `What does it mean for a component to be pure, and how is purity broken?`,
        `النقاء يعني اعتماد الناتج على المدخلات فقط وعدم وجود آثار جانبية أثناء العرض. تكسره قراءة <code>Date.now()</code> أو <code>Math.random()</code> في العرض، وتعديل كائن props أو متغير عام، وطلب الشبكة المباشر. الآثار الجانبية مكانها معالجات الأحداث أو useEffect.`,
        `Purity means the output depends only on inputs and render has no side effects. It breaks by reading <code>Date.now()</code> or <code>Math.random()</code> during render, mutating props or globals, or fetching directly. Side effects belong in event handlers or useEffect.`),
    ],
    refs: [L(`learn/your-first-component`, `مكونك الأول`, `Your First Component`), L(`learn/keeping-components-pure`, `إبقاء المكونات نقية`, `Keeping Components Pure`)],
    quiz: [
      Q(`ما نتيجة تعريف <code>function Child()</code> داخل جسم <code>Parent</code> يحوي <code>useState</code> ثم تحديث حالة Parent؟`, `What is the result of defining <code>function Child()</code> inside the body of <code>Parent</code> and Child has <code>useState</code>, then Parent state updates?`,
        [[`تُعاد حالة Child إلى القيمة الأولية لأن النوع تغيّر`, `Child state resets because its type changed`], [`تبقى الحالة كما هي`, `State is kept as is`], [`يرمي React خطأً`, `React throws an error`], [`تُدمج الحالتان`, `The two states merge`]], 0,
        `الدالة الجديدة في كل عرض تعني نوعًا جديدًا في الموضع نفسه، فتُهدم الشجرة وتُبنى من جديد.`,
        `A new function each render means a new type at the same position, so the subtree is destroyed and rebuilt.`),
    ],
  },

  "react-04": {
    deep: [
      dp(`ماذا يصبح JSX فعلًا`, `What JSX actually becomes`,
        `JSX سكر نحوي: المترجم (Babel أو SWC) يحوّل كل وسم إلى استدعاء <code>jsx()</code> من وحدة وقت التشغيل الآلي ويعيد كائنًا بسيطًا <code>{ type, props, key }</code>، وهو ما نسميه عنصر React. لذلك يمكن تخزين العناصر في متغيرات ومصفوفات وتمريرها كقيم، ولهذا السبب لا يمكن استخدام جمل <code>if</code> داخل الأقواس المعقوصة، فهي تقبل تعبيرات فقط.`,
        `JSX is syntactic sugar: the compiler (Babel or SWC) turns every tag into a call to <code>jsx()</code> from the automatic runtime and returns a plain object <code>{ type, props, key }</code>, which is a React element. That is why elements can be stored in variables and arrays and passed around as values, and why the curly braces accept only expressions, never <code>if</code> statements.`,
        `const el = <h1 className="t">Hi {name}</h1>;
// compiles roughly to:
const el2 = jsx("h1", { className: "t", children: ["Hi ", name] });`,
        `انتبه لقاعدة العرض: <code>false</code> و<code>null</code> و<code>undefined</code> لا تُعرض، لكن الرقم <code>0</code> يُعرض نصًا، فـ <code>{count &amp;&amp; &lt;List /&gt;}</code> تطبع 0 عندما تكون القائمة فارغة.`,
        `Mind the rendering rule: <code>false</code>, <code>null</code> and <code>undefined</code> render nothing, but the number <code>0</code> renders as text, so <code>{count &amp;&amp; &lt;List /&gt;}</code> prints 0 when the list is empty.`),
    ],
    interview: [
      I("junior", `لماذا نكتب <code>className</code> بدل <code>class</code>؟`, `Why write <code>className</code> instead of <code>class</code>?`,
        `لأن JSX يتحول إلى كائنات JavaScript وخصائصها تتبع أسماء DOM، وclass كلمة محجوزة في اللغة. وبالمثل <code>htmlFor</code> بدل for.`,
        `Because JSX compiles to JavaScript objects whose props follow DOM property names, and class is a reserved word in the language. Likewise <code>htmlFor</code> replaces for.`),
      I("junior", `كيف تضع قيمة متغيرة داخل JSX؟`, `How do you embed a dynamic value in JSX?`,
        `بأقواس معقوصة <code>{value}</code> لأي تعبير JavaScript، سواء في المحتوى النصي أو في قيمة سمة، مثل <code>src={url}</code>.`,
        `With curly braces <code>{value}</code> around any JavaScript expression, either in text content or in an attribute value such as <code>src={url}</code>.`),
      I("mid", `لماذا قد تظهر 0 في الصفحة عند استخدام <code>&amp;&amp;</code>؟`, `Why can a stray 0 show up when using <code>&amp;&amp;</code>?`,
        `لأن <code>0 &amp;&amp; x</code> تعيد 0 وReact تعرض الأرقام. الحل تحويل الشرط إلى منطقي <code>items.length &gt; 0 &amp;&amp; ...</code> أو استخدام المعامل الثلاثي.`,
        `Because <code>0 &amp;&amp; x</code> evaluates to 0 and React renders numbers. Convert the condition to a boolean such as <code>items.length &gt; 0 &amp;&amp; ...</code> or use a ternary.`),
      I("senior", `هل JSX ضروري، وما فائدة runtime الآلي الجديد؟`, `Is JSX required, and what does the automatic runtime change?`,
        `ليس ضروريًا، فيمكن كتابة <code>createElement</code> أو <code>jsx</code> يدويًا. الـ runtime الآلي (منذ React 17) يستورد الدالة من وحدة خاصة فلا تحتاج لـ <code>import React</code> في كل ملف، ويحسّن شكل الأطفال والمفاتيح ويقلل حجم الناتج.`,
        `It is not required, you can call <code>createElement</code> or <code>jsx</code> by hand. The automatic runtime (since React 17) imports the function from a dedicated module, so you no longer need <code>import React</code> in every file, and it streamlines children and key handling and shrinks output.`),
    ],
    refs: [L(`learn/writing-markup-with-jsx`, `كتابة الترميز بـ JSX`, `Writing Markup with JSX`), L(`learn/javascript-in-jsx-with-curly-braces`, `JavaScript داخل JSX`, `JavaScript in JSX with Curly Braces`)],
    quiz: [
      Q(`ما الذي تعرضه <code>{list.length &amp;&amp; &lt;Items /&gt;}</code> عندما تكون المصفوفة فارغة؟`, `What does <code>{list.length &amp;&amp; &lt;Items /&gt;}</code> render when the array is empty?`,
        [[`الرقم 0`, `The number 0`], [`لا شيء`, `Nothing`], [`النص false`, `The text false`], [`خطأ أثناء العرض`, `A render error`]], 0,
        `0 قيمة خاطئة لكن React تعرض الأرقام، بعكس false وnull.`,
        `0 is falsy but React renders numbers, unlike false and null.`),
      Q(`أي مما يلي لا يعمل داخل أقواس JSX المعقوصة؟`, `Which of these does not work inside JSX curly braces?`,
        [[`جملة if ... else`, `An if ... else statement`], [`معامل ثلاثي`, `A ternary`], [`استدعاء دالة`, `A function call`], [`<code>arr.map(...)</code>`, `<code>arr.map(...)</code>`]], 0,
        `الأقواس تقبل تعبيرات تنتج قيمة، والجمل ليست تعبيرات.`,
        `The braces accept expressions that produce a value, and statements are not expressions.`),
    ],
  },

  "react-05": {
    deep: [
      dp(`props للقراءة فقط وهوية الكائنات`, `Read-only props and object identity`,
        `props تُمرَّر من الأب ولا يجوز تعديلها داخل الابن أبدًا؛ إن احتاج الابن قيمة قابلة للتغيير فيحتفظ بنسخة في state أو يطلب من الأب التعديل عبر دالة. والنقطة المتقدمة: <code>{{ a: 1 }}</code> أو <code>() =&gt; {}</code> المكتوبة في JSX تُنشأ من جديد في كل عرض، فتبدو props «متغيرة» لمقارنة <code>Object.is</code> حتى لو كان المحتوى واحدًا.`,
        `Props come from the parent and must never be modified inside the child; if the child needs a changeable value it keeps a copy in state or asks the parent to change it through a function. The advanced point: <code>{{ a: 1 }}</code> or <code>() =&gt; {}</code> written in JSX is recreated on every render, so props look "changed" to an <code>Object.is</code> comparison even when the contents are equal.`,
        `function Card({ title, onSelect, children, ...rest }) {
  return (
    <section {...rest} onClick={() => onSelect(title)}>
      <h2>{title}</h2>{children}
    </section>
  );
}`,
        `الخاصية <code>children</code> هي prop عادية تحمل ما بين الوسمين، وهي أساس التركيب. ويمنع التفكيك مع القيم الافتراضية <code>{ size = "md" }</code> تكرار الشرط، لكن القيمة الافتراضية تُطبق على <code>undefined</code> فقط لا على <code>null</code>.`,
        `The <code>children</code> prop is an ordinary prop carrying whatever sits between the tags, and it underpins composition. Destructuring defaults like <code>{ size = "md" }</code> save repeated checks, but a default applies to <code>undefined</code> only, not to <code>null</code>.`),
    ],
    interview: [
      I("junior", `هل يمكن لمكون ابن تعديل props؟`, `Can a child component modify its props?`,
        `لا، props للقراءة فقط. لتغيير قيمة يمرر الأب دالة (مثل <code>onChange</code>) يستدعيها الابن، والأب هو من يحدّث الحالة.`,
        `No, props are read-only. To change a value the parent passes a function (such as <code>onChange</code>) that the child calls, and the parent updates its own state.`),
      I("junior", `ما هي <code>children</code>؟`, `What is <code>children</code>?`,
        `prop خاصة تحوي كل ما كُتب بين وسمي فتح وإغلاق المكون، وتتيح بناء حاويات عامة مثل Card وModal دون معرفة محتواها.`,
        `A special prop holding everything written between the component's opening and closing tags, which lets you build generic containers like Card and Modal without knowing their content.`),
      I("mid", `ما مشكلة تمرير كائن أو دالة جديدة كـ prop في كل عرض؟`, `What is wrong with passing a fresh object or function as a prop each render?`,
        `الهوية تتغير فتفشل المقارنة السطحية، فيُعاد عرض الابن الملفوف بـ memo دون داعٍ، ويعاد تشغيل التأثيرات التي تعتمد عليها. تُثبَّت الهوية بـ useMemo أو useCallback أو بنقل الكائن خارج المكون إن كان ثابتًا.`,
        `Identity changes, so shallow comparison fails: a memo-wrapped child re-renders needlessly and effects depending on it re-run. Stabilize it with useMemo or useCallback, or hoist the value out of the component if it is constant.`),
      I("senior", `متى تفضّل التركيب بـ children على تمرير الكثير من props؟`, `When do you prefer composition with children over many props?`,
        `عندما تتكاثر props التي تصف الشكل (مثل <code>showIcon</code> و<code>iconPosition</code>)، فتمرير عناصر جاهزة أو children يعكس التحكم للمستهلك ويجنب «prop drilling» ويقلل تغييرات المكون عند كل حالة استخدام جديدة، كما يتيح تمرير المحتوى دون إعادة عرض الحاوية.`,
        `When props that describe appearance multiply (like <code>showIcon</code> and <code>iconPosition</code>), passing ready-made elements or children inverts control to the consumer, avoids prop drilling, and spares you edits for each new use case; it also lets content pass through without re-rendering the container.`),
    ],
    refs: [L(`learn/passing-props-to-a-component`, `تمرير props إلى مكون`, `Passing Props to a Component`), L(`reference/react/Children`, `مرجع Children`, `Children reference`)],
    quiz: [
      Q(`ما قيمة <code>size</code> في <code>function B({ size = "md" })</code> عند الاستدعاء <code>&lt;B size={null} /&gt;</code>؟`, `What is <code>size</code> in <code>function B({ size = "md" })</code> when called as <code>&lt;B size={null} /&gt;</code>?`,
        [[`null`, `null`], [`"md"`, `"md"`], [`undefined`, `undefined`], [`خطأ`, `An error`]], 0,
        `القيمة الافتراضية تُستخدم فقط عندما تكون القيمة undefined.`,
        `The default applies only when the value is undefined.`),
    ],
  },

  "react-06": {
    deep: [
      dp(`الحالة لقطة Snapshot والتحديث الوظيفي`, `State as a snapshot and functional updates`,
        `كل عرض يرى قيمًا ثابتة للحالة كأنها صورة فوتوغرافية: استدعاء <code>setCount(count + 1)</code> ثلاث مرات في المعالج نفسه يرسل القيمة نفسها ثلاث مرات لأن <code>count</code> لم تتغير داخل هذا الاستدعاء. تدمج React التحديثات في دفعة واحدة (batching) ثم تعيد العرض مرة. للبناء على القيمة السابقة مرر دالة تحديث.`,
        `Each render sees fixed state values like a photograph: calling <code>setCount(count + 1)</code> three times in the same handler sends the same value three times because <code>count</code> does not change inside that call. React batches the updates and re-renders once. To build on the previous value pass an updater function.`,
        `function onClick() {
  setCount(count + 1);          // 1 + 1
  setCount(count + 1);          // 1 + 1 again: total +1
  setCount((c) => c + 1);       // queue: +1
  setCount((c) => c + 1);       // queue: +1, total +3
}`,
        `الحالة غير قابلة للتعديل المباشر: <code>user.name = "x"</code> لا تُحدث عرضًا لأن المرجع لم يتغير. أنشئ نسخة جديدة <code>{ ...user, name: "x" }</code>، وللمصفوفات استخدم <code>map</code> و<code>filter</code> وعامل التوزيع.`,
        `State must not be mutated directly: <code>user.name = "x"</code> triggers no render because the reference did not change. Create a new copy <code>{ ...user, name: "x" }</code>, and for arrays use <code>map</code>, <code>filter</code> and spread.`),
    ],
    interview: [
      I("junior", `ما الفرق بين props وstate؟`, `What is the difference between props and state?`,
        `props تأتي من الخارج وللقراءة فقط، وstate ذاكرة المكون الخاصة التي يغيّرها بنفسه، وتغيّرها يعيد عرض المكون.`,
        `Props come from outside and are read-only; state is the component's own memory that it changes itself, and changing it re-renders the component.`),
      I("junior", `لماذا لا نغيّر state مباشرة؟`, `Why shouldn't we mutate state directly?`,
        `لأن React تعتمد على تغيّر المرجع لاكتشاف التحديث، والتعديل المباشر لا يطلق إعادة عرض ويكسر النقاء ويتعارض مع المقارنات والـ memo.`,
        `React relies on a changed reference to detect an update; direct mutation triggers no re-render, breaks purity, and conflicts with comparisons and memo.`),
      I("mid", `لماذا لا يظهر التحديث مباشرة بعد <code>setState</code> عند طباعة القيمة؟`, `Why does the value not change right after <code>setState</code> when you log it?`,
        `لأن الحالة لقطة تخص هذا العرض، و<code>setState</code> يضع طلب تحديث في الطابور فقط. القيمة الجديدة تظهر في العرض التالي. للعمل بالقيمة الجديدة احسبها في متغير محلي أو استخدم دالة التحديث.`,
        `Because state is a snapshot belonging to this render and <code>setState</code> only queues a request. The new value appears in the next render. To act on it, compute it into a local variable or use the updater function.`),
      I("senior", `كيف تصمّم بنية الحالة لتجنب التناقض؟`, `How do you structure state to avoid inconsistency?`,
        `خزّن أقل ما يمكن واشتق الباقي أثناء العرض، وتجنّب تكرار المعلومة في أكثر من مكان، وادمج القيم التي تتغير معًا في كائن أو reducer، وتجنب الحالات المتناقضة بتمثيلها بحقل حالة واحد (status) بدل عدة قيم منطقية، ووحّد الشكل المتداخل (normalize) عند الحاجة.`,
        `Store the minimum and derive the rest during render, avoid duplicating a fact in two places, group values that change together in an object or reducer, and rule out contradictory states by using one status field instead of several booleans, normalizing nested shapes when needed.`),
    ],
    refs: [L(`learn/state-a-components-memory`, `الحالة: ذاكرة المكون`, `State: A Component's Memory`), L(`learn/queueing-a-series-of-state-updates`, `طابور تحديثات الحالة`, `Queueing a Series of State Updates`)],
    quiz: [
      Q(`<code>count</code> قيمتها 0 ويستدعي المعالج <code>setCount(count + 5); setCount(c =&gt; c + 1);</code>. ما القيمة بعد العرض التالي؟`, `<code>count</code> is 0 and the handler calls <code>setCount(count + 5); setCount(c =&gt; c + 1);</code>. What is it after the next render?`,
        [[`6`, `6`], [`1`, `1`], [`5`, `5`], [`0`, `0`]], 0,
        `الأول يضع 5 ثم تضيف الدالة 1 على القيمة المنتظرة فتصبح 6.`,
        `The first queues 5, then the updater adds 1 to the pending value, giving 6.`),
      Q(`<code>setCount(count + 1)</code> مكررة ثلاث مرات في معالج واحد، وcount تساوي 2. ما القيمة بعدها؟`, `<code>setCount(count + 1)</code> is called three times in one handler and count is 2. What is it afterward?`,
        [[`3`, `3`], [`5`, `5`], [`2`, `2`], [`6`, `6`]], 0,
        `كل استدعاء يستخدم لقطة count نفسها (2) فيرسل 3 كل مرة.`,
        `Each call uses the same count snapshot (2) and sends 3 every time.`),
    ],
  },

  "react-07": {
    deep: [
      dp(`الأحداث الاصطناعية والتفويض والانتشار`, `Synthetic events, delegation and propagation`,
        `تضيف React مستمعًا واحدًا على جذر التطبيق وتوجّه الأحداث إلى المعالجات (event delegation)، وتمرر كائنًا موحّدًا <code>SyntheticEvent</code> يغلّف حدث المتصفح. ينتشر الحدث صعودًا (bubbling) من العنصر إلى أسلافه، ويوقف <code>e.stopPropagation()</code> ذلك، بينما يمنع <code>e.preventDefault()</code> السلوك الافتراضي مثل إرسال النموذج. ومرّر الدالة نفسها لا نتيجة استدعائها.`,
        `React attaches a single listener at the app root and dispatches events to your handlers (event delegation), passing a unified <code>SyntheticEvent</code> that wraps the browser event. The event bubbles from the element up through its ancestors, <code>e.stopPropagation()</code> halts that, and <code>e.preventDefault()</code> blocks the default behavior such as form submission. Pass the function itself, not the result of calling it.`,
        `<button onClick={handle}>ok</button>         // right
<button onClick={handle()}>bad</button>      // runs during render
<button onClick={() => handle(id)}>ok</button>
<form onSubmit={(e) => { e.preventDefault(); save(); }}>`,
        `أضف <code>onClickCapture</code> لمرحلة الالتقاط قبل الانتشار. ولاحظ أن المعالجات ليست أماكن للتأثيرات التي تتبع العرض: هي المكان الصحيح للآثار الجانبية الناتجة عن فعل المستخدم، مثل إرسال طلب أو تعديل خارجي.`,
        `Add <code>onClickCapture</code> to run in the capture phase before bubbling. Note that handlers are the right place for side effects caused by a user action, such as sending a request or changing something external.`),
    ],
    interview: [
      I("junior", `ما الخطأ في <code>onClick={handle()}</code>؟`, `What is wrong with <code>onClick={handle()}</code>?`,
        `يستدعي الدالة أثناء العرض ويمرر نتيجتها كمعالج. الصحيح <code>onClick={handle}</code> أو <code>onClick={() =&gt; handle(x)}</code> لتنفيذها عند النقر فقط.`,
        `It calls the function during render and passes its result as the handler. The correct form is <code>onClick={handle}</code> or <code>onClick={() =&gt; handle(x)}</code> so it runs only on click.`),
      I("junior", `كيف تمنع إعادة تحميل الصفحة عند إرسال نموذج؟`, `How do you stop a page reload on form submit?`,
        `باستدعاء <code>e.preventDefault()</code> داخل معالج <code>onSubmit</code>، ثم التعامل مع البيانات بنفسك.`,
        `Call <code>e.preventDefault()</code> inside the <code>onSubmit</code> handler and then handle the data yourself.`),
      I("mid", `كيف تعمل الأحداث الاصطناعية؟ وما التفويض؟`, `How do synthetic events work, and what is delegation?`,
        `تسجّل React مستمعًا واحدًا لكل نوع حدث على الجذر وتحدّد المعالج المناسب من الشجرة، فتوفر ذاكرة وتسهّل إضافة العناصر الديناميكية. الكائن الاصطناعي يوحّد السلوك بين المتصفحات ويوفّر واجهة مألوفة.`,
        `React registers one listener per event type at the root and finds the right handler from its tree, which saves memory and works with dynamic elements. The synthetic object normalizes behavior across browsers and offers a familiar API.`),
      I("senior", `ماذا يحدث عند خلط معالجات React مع <code>addEventListener</code> على document؟`, `What happens when mixing React handlers with native <code>addEventListener</code> on document?`,
        `منذ React 17 تُربط المعالجات بجذر التطبيق لا بـ document، لذا قد يصل الحدث الأصلي إلى مستمع document بعد معالج React ولا يعمل <code>stopPropagation</code> الاصطناعي عليه كما يُتوقع. الأفضل استخدام مستمعات أصلية داخل تأثير مع تنظيفها، ومعرفة ترتيب التنفيذ.`,
        `Since React 17 handlers attach to the app root rather than document, so the native event may reach a document listener after React's handler and synthetic <code>stopPropagation</code> does not behave as expected there. Prefer native listeners inside an effect with cleanup, and know the execution order.`),
    ],
    refs: [L(`learn/responding-to-events`, `الاستجابة للأحداث`, `Responding to Events`), L(`reference/react-dom/components/common`, `خصائص مشتركة للعناصر`, `Common component props`)],
    quiz: [
      Q(`زر داخل <code>div</code> لكل منهما <code>onClick</code>. عند النقر على الزر وفي معالجه <code>e.stopPropagation()</code>، ما الذي يُنفَّذ؟`, `A button inside a <code>div</code>, each with <code>onClick</code>. The button handler calls <code>e.stopPropagation()</code>. Which handlers run?`,
        [[`معالج الزر فقط`, `Only the button handler`], [`الاثنان بالترتيب`, `Both in order`], [`معالج الـ div فقط`, `Only the div handler`], [`لا شيء`, `Neither`]], 0,
        `إيقاف الانتشار يمنع وصول الحدث إلى الأسلاف.`,
        `Stopping propagation prevents the event from reaching ancestors.`),
    ],
  },

  "react-08": {
    deep: [
      dp(`العرض الشرطي والحالة المرتبطة بالموضع`, `Conditional rendering and position-bound state`,
        `تتعدد الصيغ: <code>if</code> مع إرجاع مبكر، والمعامل الثلاثي، و<code>&amp;&amp;</code>. لكن الأهم أن React تربط الحالة بـ <strong>الموضع</strong> في الشجرة؛ فإذا عرضت <code>&lt;Counter /&gt;</code> في فرعين شرطيين مختلفين في الموضع نفسه ونوعه نفسه، تحافظ على الحالة بينهما. ولإجبار إعادة الضبط استخدم <code>key</code> مختلفًا أو اعرضهما في موضعين مختلفين.`,
        `There are several forms: <code>if</code> with an early return, the ternary, and <code>&amp;&amp;</code>. More important, React ties state to <strong>position</strong> in the tree; if you render <code>&lt;Counter /&gt;</code> in two different conditional branches at the same position and type, state is preserved between them. To force a reset use a different <code>key</code> or render them at different positions.`,
        `{isA ? <Counter /> : <Counter />}              // state shared
{isA ? <Counter key="a" /> : <Counter key="b" />}  // resets on switch
if (loading) return <Spinner />;                 // early return`,
        `الإرجاع المبكر يبسّط المكونات المعقدة، لكن لا تضعه قبل استدعاء hooks لأنه يكسر قواعد Hooks ويغيّر ترتيب الاستدعاء بين العروض.`,
        `Early returns simplify complex components, but never place one before hook calls because it breaks the Rules of Hooks and changes the call order between renders.`),
    ],
    interview: [
      I("junior", `ما طرق العرض الشرطي في React؟`, `What are the ways to render conditionally in React?`,
        `جملة if وإرجاع مبكر، والمعامل الثلاثي لاختيار عنصرين، و<code>&amp;&amp;</code> لإظهار عنصر أو لا شيء، أو تخزين العنصر في متغير ثم عرضه.`,
        `An if statement with an early return, the ternary to choose between two elements, <code>&amp;&amp;</code> to show an element or nothing, or storing the element in a variable and rendering it.`),
      I("junior", `ما الفرق بين إخفاء عنصر بـ CSS وعدم عرضه؟`, `What is the difference between hiding with CSS and not rendering?`,
        `الإخفاء بـ CSS يبقي العنصر في الـ DOM وحالته حية، وعدم العرض يزيله وتُفقد حالته ويُنظَّف ما فيه من تأثيرات.`,
        `Hiding with CSS keeps the element in the DOM with its state alive; not rendering removes it, discards its state and runs its effect cleanups.`),
      I("mid", `لماذا تبقى حالة المكون بين فرعين شرطيين أحيانًا؟`, `Why does a component keep its state between two conditional branches?`,
        `لأن React تقارن النوع والموضع، وليس الشرط. إن ظهر المكون نفسه في الموضع نفسه يعتبره نفس النسخة. تُستخدم key مختلفة أو تغيير الموضع لإعادة التهيئة المقصودة.`,
        `React compares type and position, not the condition. If the same component appears at the same position it is treated as the same instance. Use a different key or change the position to reset on purpose.`),
      I("senior", `كيف تتجنب تداخل المعاملات الثلاثية وتعقيد الشروط؟`, `How do you avoid nested ternaries and condition sprawl?`,
        `بتحويل الشروط إلى مكونات صغيرة بأسماء واضحة، أو دالة تعيد العنصر حسب <code>status</code>، أو كائن يربط الحالة بالمكون. ويفيد تمثيل الحالة كاتحاد حالات (loading, error, ready) لتضمن معالجة كل حالة.`,
        `Extract conditions into small, well-named components, a function that returns the element per <code>status</code>, or a map from state to component. Modeling state as a union (loading, error, ready) helps ensure every case is handled.`),
    ],
    refs: [L(`learn/conditional-rendering`, `العرض الشرطي`, `Conditional Rendering`), L(`learn/preserving-and-resetting-state`, `الحفاظ على الحالة وإعادة ضبطها`, `Preserving and Resetting State`)],
    quiz: [
      Q(`تتبدل <code>{tab === "a" ? &lt;Editor /&gt; : &lt;Editor /&gt;}</code> بين قيمتين. ما مصير حالة Editor؟`, `<code>{tab === "a" ? &lt;Editor /&gt; : &lt;Editor /&gt;}</code> switches between two values. What happens to Editor state?`,
        [[`تبقى لأن النوع والموضع نفسهما`, `It stays because type and position are the same`], [`تُعاد ضبطها دائمًا`, `It always resets`], [`تُنسخ إلى نسخة ثانية`, `It is copied to a second instance`], [`يرمي React تحذيرًا ويتجاهلها`, `React warns and ignores it`]], 0,
        `لا يوجد فرق بنيوي بين الفرعين فتعاد استخدام النسخة نفسها.`,
        `There is no structural difference between the branches so the same instance is reused.`),
    ],
  },

  "react-09": {
    deep: [
      dp(`المفتاح key هوية لا ترتيب`, `A key is identity, not order`,
        `يخبر المفتاح React أي عنصر في القائمة هو نفسه بين العروض، فتحرّك العقد بدل إعادة بنائها وتحتفظ بحالتها. يجب أن يكون <strong>فريدًا بين الإخوة وثابتًا</strong> (معرّف من البيانات). استخدام الفهرس يعمل فقط للقوائم الثابتة، وعند الحذف أو الإدراج أو الترتيب ينتقل المفتاح إلى عنصر آخر فتختلط حالات الحقول.`,
        `The key tells React which list item is the same across renders, so it moves nodes instead of rebuilding them and keeps their state. It must be <strong>unique among siblings and stable</strong> (an id from the data). Using the index only works for static lists; on delete, insert or sort the key lands on a different item and field state gets mixed up.`,
        `{todos.map((t) => (
  <li key={t.id}>
    <input defaultValue={t.text} />
  </li>
))}
// <Profile key={userId} /> resets all state when userId changes`,
        `ولا تولّد المفتاح أثناء العرض بـ <code>Math.random()</code> لأنه يتغير كل مرة فيُعاد بناء كل شيء. وخدعة مفيدة: وضع <code>key</code> على مكون واحد (حتى خارج القوائم) يعيد ضبط حالته عند تغيّر القيمة.`,
        `And never generate keys during render with <code>Math.random()</code> since they change every time and everything is rebuilt. A useful trick: putting a <code>key</code> on a single component (even outside lists) resets its state when the value changes.`),
    ],
    interview: [
      I("junior", `لماذا تطلب React خاصية key في القوائم؟`, `Why does React want a key in lists?`,
        `لتتعرف على كل عنصر بين التحديثات فتحدّث أو تنقل أو تحذف العنصر الصحيح بدل إعادة بناء القائمة كلها.`,
        `To identify each item across updates so it updates, moves or removes the right one instead of rebuilding the whole list.`),
      I("junior", `هل يمكن استخدام index كمفتاح؟`, `Can the index be used as a key?`,
        `فقط إذا كانت القائمة ثابتة لا تُرتَّب ولا يُحذف منها أو يُدرج فيها. وإلا فالأفضل معرّف فريد من البيانات.`,
        `Only if the list is static and is never reordered, deleted from or inserted into. Otherwise use a unique id from the data.`),
      I("mid", `ما العَرَض الذي تراه عند استخدام الفهرس مفتاحًا خطأً؟`, `What symptom do you see when the index is wrongly used as a key?`,
        `بعد حذف أو ترتيب عنصر تنتقل قيم حقول الإدخال أو الحالة المحلية إلى عنصر آخر، لأن المفتاح الموجود الآن على موضع ما يخص عنصرًا مختلفًا، فتعيد React استخدام الحالة القديمة له.`,
        `After deleting or sorting an item, input values or local state jump to another item, because the key now sitting at a position belongs to a different item and React reuses the old state for it.`),
      I("senior", `كيف تستخدم key لإعادة ضبط مكون عند تغيّر معرّف؟`, `How do you use key to reset a component when an id changes?`,
        `بوضع <code>key={userId}</code> على المكون فيعتبره React نسخة جديدة كلما تغيرت القيمة، فتُهدم حالته وتُنظَّف تأثيراته. وهذا أبسط وأوضح من مزامنة الحالة يدويًا بـ useEffect عند تغيّر prop.`,
        `Put <code>key={userId}</code> on the component so React treats it as a new instance whenever the value changes, discarding its state and cleaning its effects. This is simpler and clearer than syncing state by hand with useEffect when a prop changes.`),
    ],
    refs: [L(`learn/rendering-lists`, `عرض القوائم`, `Rendering Lists`), L(`learn/preserving-and-resetting-state`, `الحفاظ على الحالة وإعادة ضبطها`, `Preserving and Resetting State`)],
    quiz: [
      Q(`قائمة حقول إدخال مفتاحها الفهرس، تحذف الأول وبقيت قيمة الأول مكتوبة في الحقل الذي صار أول. لماذا؟`, `A list of inputs uses the index as key; you delete the first item and the typed text of the first stays in the field that is now first. Why?`,
        [[`المفتاح 0 بقي فأعيد استخدام حالة الحقل القديم`, `Key 0 remained so the old field state was reused`], [`React لا تدعم الحذف`, `React does not support deletion`], [`القيمة محفوظة في الـ DOM الافتراضي`, `The value is stored in the Virtual DOM`], [`بسبب batching`, `Because of batching`]], 0,
        `المفتاح يربط الحالة والعقدة، وبعد الحذف يحمل أول عنصر جديد المفتاح 0.`,
        `The key binds state to a node, and after deletion the new first item carries key 0.`),
    ],
  },

  "react-10": {
    deep: [
      dp(`المتحكَّم به مقابل غير المتحكَّم به، ونماذج React 19`, `Controlled vs uncontrolled, and React 19 form actions`,
        `الحقل <strong>المتحكَّم به</strong> تأتي قيمته من state عبر <code>value</code> وتتغير بـ <code>onChange</code>، فيمنحك تحققًا فوريًا لكنه يعيد العرض مع كل ضغطة. أما <strong>غير المتحكَّم به</strong> فيحتفظ الـ DOM بقيمته وتقرؤها عند الإرسال بـ <code>FormData</code> أو ref. وفي React 19 يمكن تمرير دالة إلى <code>action</code> فتستقبل <code>FormData</code> وتُعاد تهيئة النموذج بعد النجاح.`,
        `A <strong>controlled</strong> field gets its value from state through <code>value</code> and changes through <code>onChange</code>, giving instant validation but re-rendering on every keystroke. An <strong>uncontrolled</strong> field lets the DOM hold the value and you read it on submit with <code>FormData</code> or a ref. In React 19 you can pass a function to <code>action</code>, which receives <code>FormData</code>, and the form resets after success.`,
        `function Login() {
  async function action(formData) {
    await signIn(formData.get("email"));
  }
  return <form action={action}>
    <input name="email" defaultValue="" />
    <button>Send</button>
  </form>;
}`,
        `لا تحوّل حقلًا من غير متحكَّم به إلى متحكَّم به أثناء الحياة (مثل <code>value={undefined}</code> ثم نص) وإلا حذّرت React. ويمكن مع <code>useFormStatus</code> و<code>useActionState</code> قراءة حالة الإرسال والأخطاء دون state يدوي.`,
        `Do not switch a field from uncontrolled to controlled during its life (such as <code>value={undefined}</code> then a string) or React warns. With <code>useFormStatus</code> and <code>useActionState</code> you can read pending state and errors without hand-written state.`),
    ],
    interview: [
      I("junior", `ما المكوّن المتحكَّم به Controlled Component؟`, `What is a controlled component?`,
        `حقل نموذج تُدار قيمته من state في React عبر <code>value</code> و<code>onChange</code>، فتصبح الحالة مصدر الحقيقة الوحيد.`,
        `A form field whose value is driven by React state through <code>value</code> and <code>onChange</code>, making state the single source of truth.`),
      I("junior", `لماذا يجب كتابة <code>onChange</code> مع <code>value</code>؟`, `Why must <code>onChange</code> accompany <code>value</code>?`,
        `لأن React تثبّت قيمة الحقل على الحالة، فبدون معالج لن يتغير النص عند الكتابة ويصبح الحقل للقراءة فقط.`,
        `React pins the field to the state value, so without a handler typing changes nothing and the field becomes read-only.`),
      I("mid", `متى تفضّل الحقول غير المتحكَّم بها؟`, `When do you prefer uncontrolled fields?`,
        `عندما لا تحتاج قيمة كل ضغطة: نماذج بسيطة تُقرأ عند الإرسال، أو حقول ملفات، أو تكامل مع مكتبات خارجية، أو نماذج ضخمة يضرّ فيها إعادة العرض عند كل حرف. تقرأ البيانات بـ <code>FormData</code>.`,
        `When you do not need every keystroke: simple forms read on submit, file inputs, third-party integrations, or huge forms where re-rendering per character hurts. Read the data with <code>FormData</code>.`),
      I("senior", `كيف تغيّر React 19 التعامل مع النماذج؟`, `How does React 19 change form handling?`,
        `تقبل <code>action</code> دالة (قد تكون غير متزامنة) فتديرها كانتقال Transition، وتعيد ضبط الحقول غير المتحكَّم بها بعد النجاح، ويقرأ <code>useFormStatus</code> حالة الانتظار في أي زر، وتجمع <code>useActionState</code> النتيجة والخطأ، مع <code>useOptimistic</code> للتحديث المتفائل. وهذا يقلل state يدويًا ويعمل مع Server Actions.`,
        `<code>action</code> accepts a (possibly async) function and runs it as a Transition, resets uncontrolled fields after success, <code>useFormStatus</code> reads pending state in any button, <code>useActionState</code> collects result and error, and <code>useOptimistic</code> handles optimistic updates. This removes hand-written state and works with Server Actions.`),
    ],
    refs: [L(`reference/react-dom/components/input`, `مرجع input`, `input reference`), L(`reference/react/useActionState`, `مرجع useActionState`, `useActionState reference`)],
    quiz: [
      Q(`حقل <code>&lt;input value={text} /&gt;</code> بلا <code>onChange</code> ولا <code>readOnly</code>. ماذا يحدث عند الكتابة؟`, `A field <code>&lt;input value={text} /&gt;</code> has no <code>onChange</code> and no <code>readOnly</code>. What happens when typing?`,
        [[`لا يتغير النص وتحذّر React`, `The text does not change and React warns`], [`يتغير النص طبيعيًا`, `The text changes normally`], [`تُحدَّث text تلقائيًا`, `text updates automatically`], [`يتحول الحقل إلى غير متحكَّم به`, `The field becomes uncontrolled`]], 0,
        `القيمة مثبّتة على الحالة ولا أحد يحدّثها.`,
        `The value is pinned to state and nothing updates it.`),
    ],
  },

  "react-11": {
    deep: [
      dp(`التركيب بدل الوراثة وقلب التحكم`, `Composition over inheritance and inversion of control`,
        `بدل تمرير بيانات عبر عدة مستويات (prop drilling) أو إنشاء أصناف مكونات موروثة، تركّب React المكونات: مكون عام يستقبل <code>children</code> أو «فتحات» slots كـ props تحمل عناصر. المستهلك يقرر المحتوى، والحاوية تقرر التخطيط فقط. وإذا بقي التمرير عبر طبقات كثيرة يبرز <strong>Context</strong> كحل لقيم عامة مثل السمة واللغة.`,
        `Instead of drilling data through many levels or building inherited component classes, React composes components: a generic component receives <code>children</code> or "slots" as props holding elements. The consumer decides the content and the container decides layout only. If drilling still spans many layers, <strong>Context</strong> fits global values like theme and locale.`,
        `function Layout({ header, sidebar, children }) {
  return <div><header>{header}</header>
    <aside>{sidebar}</aside><main>{children}</main></div>;
}
<Layout header={<Nav />} sidebar={<Menu user={user} />}>...</Layout>`,
        `المتغير الأعلى مستوى هو نقل العنصر نفسه: <code>user</code> يُمرَّر إلى <code>Menu</code> مباشرة من الصفحة فلا يحتاج Layout إلى معرفته، وهذا يسمى قلب التحكم ويقلل الاقتران.`,
        `The key move is passing the element itself: <code>user</code> goes to <code>Menu</code> directly from the page, so Layout never needs to know about it. This is inversion of control and it reduces coupling.`),
    ],
    interview: [
      I("junior", `ما هو prop drilling؟`, `What is prop drilling?`,
        `تمرير prop عبر مكونات وسيطة لا تستخدمها فقط لتصل إلى مكون عميق. يصبح الكود هشًّا عند تغيير الاسم أو الشكل.`,
        `Passing a prop through intermediate components that do not use it just to reach a deep one. The code becomes brittle when the name or shape changes.`),
      I("junior", `لماذا تفضّل React التركيب على الوراثة؟`, `Why does React prefer composition over inheritance?`,
        `لأن props وchildren تغطي كل أشكال إعادة الاستخدام بمرونة ودون سلاسل وراثة معقدة يصعب تتبعها.`,
        `Because props and children cover every reuse pattern flexibly, without inheritance chains that are hard to trace.`),
      I("mid", `كيف تتجنب prop drilling دون Context؟`, `How do you avoid prop drilling without Context?`,
        `بتمرير العنصر الجاهز أو children من المستوى الأعلى (قلب التحكم) فلا تمر البيانات عبر الوسطاء، أو بتقريب الحالة من مستهلكيها. Context للقيم التي يحتاجها عدد كبير من المكونات في مستويات مختلفة.`,
        `Pass the ready-made element or children from the top level (inversion of control) so data skips the middle layers, or move state closer to its consumers. Context is for values many components at different depths need.`),
      I("senior", `ما عيوب Context وكيف تخفّفها؟`, `What are the downsides of Context and how do you mitigate them?`,
        `كل مستهلك يُعاد عرضه عند تغيّر القيمة ولو لم يستخدم الجزء المتغير، لذا يُقسَّم السياق إلى عدة سياقات صغيرة، وتثبّت قيمة الـ Provider بـ useMemo، ويُفصل سياق الحالة عن سياق الإرسال dispatch، أو يُستخدم مخزن خارجي بمحدِّدات للحالات الكثيرة التحديث.`,
        `Every consumer re-renders when the value changes even if it uses an unrelated part, so split contexts into small ones, stabilize the provider value with useMemo, separate the state context from the dispatch context, or use an external store with selectors for frequently changing state.`),
    ],
    refs: [L(`learn/passing-data-deeply-with-context`, `تمرير البيانات بعمق بـ Context`, `Passing Data Deeply with Context`), L(`learn/passing-props-to-a-component`, `تمرير props إلى مكون`, `Passing Props to a Component`)],
    quiz: [
      Q(`أي حل يتجنب prop drilling دون إعادة عرض الوسطاء عند تغيّر القيمة؟`, `Which approach avoids prop drilling without making intermediates depend on the value?`,
        [[`تمرير عنصر جاهز كـ children أو slot`, `Passing a ready-made element as children or a slot`], [`تمرير المتغير عبر كل مستوى`, `Passing the variable through every level`], [`نسخ القيمة في state لكل مكون`, `Copying the value into each component's state`], [`استخدام متغير عام قابل للتعديل`, `Using a mutable global variable`]], 0,
        `العنصر الجاهز يُنشأ عند المالك ولا يحتاج الوسطاء لمعرفة بياناته.`,
        `The ready-made element is created by the owner and intermediates never need to know its data.`),
    ],
  },

  "react-12": {
    deep: [
      dp(`قواعد Hooks وكيف تعمل داخليًا`, `The Rules of Hooks and how they work inside`,
        `تخزّن React حالة كل hook في قائمة مرتبطة مرتبطة بالمكون، وتجد hook المطلوب بترتيب استدعائه في كل عرض، لا باسمه. لهذا قاعدتان: استدعِ hooks في <strong>المستوى الأعلى</strong> فقط (لا داخل شرط أو حلقة أو دالة متداخلة أو بعد إرجاع مبكر)، واستدعِها من مكونات دوال أو hooks مخصصة فقط. إخلال الترتيب بين عرضين يربط كل hook بحالة غيره.`,
        `React stores each hook's data in a linked list attached to the component and finds it by call order on every render, not by name. Hence two rules: call hooks only at the <strong>top level</strong> (never inside conditions, loops, nested functions or after an early return), and only from function components or custom hooks. Changing the order between renders pairs each hook with another one's state.`,
        `function Bad({ on }) {
  if (on) {
    const [a, setA] = useState(0);   // order changes
  }
  const [b, setB] = useState(1);     // may read a's slot
}`,
        `يلتقط ملحق <code>eslint-plugin-react-hooks</code> هذه الأخطاء مبكرًا، وقاعدة <code>exhaustive-deps</code> تنبّه إلى تبعيات ناقصة في التأثيرات. وإذا أردت شرطًا فضعه داخل الـ hook أو داخل مكون ابن منفصل.`,
        `The <code>eslint-plugin-react-hooks</code> plugin catches these mistakes early, and the <code>exhaustive-deps</code> rule flags missing effect dependencies. If you need a condition, put it inside the hook or in a separate child component.`),
    ],
    interview: [
      I("junior", `ما هي Hooks ولماذا ظهرت؟`, `What are Hooks and why were they introduced?`,
        `دوال خاصة تتيح استخدام الحالة والتأثيرات وغيرها داخل مكونات الدوال، وظهرت لتجنب تعقيد الأصناف ولإعادة استخدام المنطق عبر hooks مخصصة.`,
        `Special functions that let function components use state, effects and more; they were introduced to avoid class complexity and to reuse logic through custom hooks.`),
      I("junior", `هل يمكن وضع hook داخل <code>if</code>؟`, `Can a hook be placed inside an <code>if</code>?`,
        `لا. يجب استدعاء hooks في المستوى الأعلى وبالترتيب نفسه في كل عرض.`,
        `No. Hooks must be called at the top level and in the same order on every render.`),
      I("mid", `لماذا يهم ترتيب استدعاء Hooks؟`, `Why does the call order of Hooks matter?`,
        `لأن React تسترجع الحالة من قائمة بحسب الفهرس. تغيّر الترتيب يربط كل استدعاء بخانة خاطئة فتختلط القيم أو تحدث أخطاء مثل «Rendered fewer hooks than expected».`,
        `Because React retrieves state from a list by index. A changed order maps each call to the wrong slot so values mix or errors like "Rendered fewer hooks than expected" appear.`),
      I("senior", `كيف تطبّق منطقًا شرطيًا مع Hooks؟`, `How do you apply conditional logic with Hooks?`,
        `استدعِ الـ hook دائمًا وضع الشرط داخل جسمه أو معاملاته، أو أنشئ مكونًا ابنًا يُعرض شرطيًا ويستدعي الـ hook بداخله. ومع React 19 يمكن استخدام <code>use</code> داخل الشروط لقراءة promise أو context وهو الاستثناء الوحيد المسموح.`,
        `Always call the hook and put the condition inside its body or arguments, or create a child component rendered conditionally that calls the hook itself. With React 19, <code>use</code> may be called inside conditions to read a promise or context, the one allowed exception.`),
    ],
    refs: [L(`reference/rules/rules-of-hooks`, `قواعد Hooks`, `Rules of Hooks`), L(`reference/react/hooks`, `مرجع Hooks`, `Built-in Hooks reference`)],
    quiz: [
      Q(`مكون يستدعي <code>useState</code> بعد <code>if (!user) return null;</code>. ما المشكلة؟`, `A component calls <code>useState</code> after <code>if (!user) return null;</code>. What is the problem?`,
        [[`عدد الـ hooks يتغير بين العروض فيحدث خطأ`, `The number of hooks changes between renders and an error occurs`], [`لا مشكلة طالما الشرط بسيط`, `No problem as long as the condition is simple`], [`يصبح الأداء أبطأ فقط`, `It only slows performance`], [`يتحول الـ hook إلى متغير عادي`, `The hook becomes an ordinary variable`]], 0,
        `الإرجاع المبكر قبل hook يعني أن بعض العروض لا تصل إليه فيتغير الترتيب.`,
        `An early return before a hook means some renders never reach it, so the order changes.`),
    ],
  },

  "react-13": {
    deep: [
      dp(`التهيئة الكسولة وتجاهل التحديث المتطابق`, `Lazy initialization and bailing out on equal updates`,
        `الوسيط الذي تمرره إلى <code>useState</code> يُقيَّم في كل عرض وإن استُخدم مرة واحدة فقط. للحسابات الثقيلة مرّر <strong>دالة</strong> فتُنفَّذ في أول عرض فقط. وإن استدعيت <code>setState</code> بقيمة تساوي الحالية (بمقارنة <code>Object.is</code>) تتجاهل React التحديث عمومًا ولا تعيد عرض الأبناء، وهذا يفسر لماذا لا يعمل تعديل كائن بنفس المرجع.`,
        `The argument you give <code>useState</code> is evaluated on every render even though it is used once. For heavy work pass a <strong>function</strong> so it runs on the first render only. And if you call <code>setState</code> with a value equal to the current one (by <code>Object.is</code>), React generally skips the update and does not re-render children, which also explains why mutating an object in place does nothing.`,
        `const [rows] = useState(() => buildBigTable());  // runs once
const [obj, setObj] = useState({ n: 0 });
setObj(obj);                       // same reference: ignored
setObj({ ...obj, n: obj.n + 1 }); // new reference: renders`,
        `ولا تضع في الحالة ما يمكن اشتقاقه من props أو حالة أخرى؛ احسبه أثناء العرض. وكل <code>useState</code> مستقلة، فقسّم الحالة بحسب ما يتغير معًا بدل كائن ضخم واحد.`,
        `Do not put in state anything derivable from props or other state; compute it during render. Each <code>useState</code> is independent, so split state by what changes together instead of one huge object.`),
    ],
    interview: [
      I("junior", `ماذا يعيد <code>useState</code>؟`, `What does <code>useState</code> return?`,
        `مصفوفة من عنصرين: القيمة الحالية ودالة لتحديثها، وتُفكَّك عادة بصيغة <code>const [value, setValue] = useState(init)</code>.`,
        `An array of two items: the current value and a function to update it, usually destructured as <code>const [value, setValue] = useState(init)</code>.`),
      I("junior", `لماذا لا يتحدّث العرض عند تعديل مصفوفة الحالة بـ <code>push</code>؟`, `Why does the UI not update when you <code>push</code> into a state array?`,
        `لأن المرجع نفسه لم يتغير فتتجاهل React التحديث. أنشئ مصفوفة جديدة <code>[...items, x]</code>.`,
        `Because the reference is unchanged so React skips the update. Create a new array like <code>[...items, x]</code>.`),
      I("mid", `ما التهيئة الكسولة ومتى تلزم؟`, `What is lazy initialization and when is it needed?`,
        `تمرير دالة بدل قيمة إلى <code>useState</code> لتُنفَّذ مرة واحدة فقط. تلزم عند حساب باهظ للقيمة الأولية مثل قراءة localStorage أو بناء بنية كبيرة، وإلا يُعاد الحساب بلا فائدة في كل عرض.`,
        `Passing a function instead of a value to <code>useState</code> so it runs only once. It matters when the initial value is expensive to compute, like reading localStorage or building a big structure, otherwise the work repeats uselessly each render.`),
      I("senior", `متى تختار <code>useReducer</code> بدل <code>useState</code>؟`, `When do you choose <code>useReducer</code> over <code>useState</code>?`,
        `عندما تتشابك قيم الحالة وتتعدد الانتقالات، أو يعتمد التحديث على الحالة السابقة بقواعد معقدة، أو لتجميع منطق التحديث في مكان واحد قابل للاختبار كدالة نقية، أو لتمرير <code>dispatch</code> الثابت الهوية عبر Context بدل عدة دوال.`,
        `When state values are entangled and transitions numerous, updates depend on the previous state with complex rules, you want the update logic in one testable pure function, or you want to pass the stable-identity <code>dispatch</code> through Context instead of many setters.`),
    ],
    refs: [L(`reference/react/useState`, `مرجع useState`, `useState reference`), L(`learn/choosing-the-state-structure`, `اختيار بنية الحالة`, `Choosing the State Structure`)],
    quiz: [
      Q(`ما الفرق بين <code>useState(expensive())</code> و<code>useState(() =&gt; expensive())</code>؟`, `What is the difference between <code>useState(expensive())</code> and <code>useState(() =&gt; expensive())</code>?`,
        [[`الثاني يستدعيها مرة واحدة والأول في كل عرض`, `The second calls it once, the first on every render`], [`لا فرق`, `No difference`], [`الأول مرة واحدة والثاني في كل عرض`, `The first once, the second each render`], [`الثاني يخزّن النتيجة بين التحميلات`, `The second persists the result across page loads`]], 0,
        `الاستدعاء المباشر يُقيَّم قبل تمريره، والدالة تُنفَّذ في التهيئة فقط.`,
        `The direct call is evaluated before being passed; the function runs only at initialization.`),
    ],
  },

  "react-14": {
    deep: [
      dp(`التأثير مزامنة وليس دورة حياة`, `An effect is synchronization, not a lifecycle`,
        `<code>useEffect</code> يزامن المكون مع نظام خارجي (شبكة، اشتراك، DOM مباشر). فكّر: «ما الذي يجب أن يتزامن ومع أي قيم؟» لا «متى يُركَّب ويُفكَّك». تُنفَّذ الدالة بعد التثبيت، وتشغَّل دالة <strong>التنظيف</strong> قبل التنفيذ التالي وعند الإزالة. مصفوفة التبعيات تحدد متى تُعاد المزامنة، وتتضمن كل قيمة تفاعلية تقرؤها.`,
        `<code>useEffect</code> synchronizes the component with an external system (network, subscription, raw DOM). Ask "what must stay in sync, and with which values?" rather than "when does it mount or unmount". The function runs after commit, and the <strong>cleanup</strong> runs before the next run and on removal. The dependency array decides when to re-sync and must include every reactive value you read.`,
        `useEffect(() => {
  const ctrl = new AbortController();
  fetch("/api/u/" + id, { signal: ctrl.signal })
    .then((r) => r.json()).then(setUser);
  return () => ctrl.abort();   // ignore stale responses
}, [id]);`,
        `في الوضع الصارم يعمل التأثير ثم التنظيف ثم التأثير مجددًا في التطوير لاختبار سلامة التنظيف. والكثير مما يُكتب في تأثيرات غير لازم: الحسابات المشتقة تُحسب أثناء العرض، والاستجابة لحدث تتم في المعالج.`,
        `In Strict Mode development the effect runs, cleans up, and runs again to test your cleanup. Much of what people put in effects is unnecessary: derived values belong in render, and responses to an event belong in the handler.`),
    ],
    interview: [
      I("junior", `ما وظيفة مصفوفة التبعيات؟`, `What does the dependency array do?`,
        `تحدد متى يُعاد تشغيل التأثير: مصفوفة فارغة تعني مرة بعد أول تثبيت، ومع قيم تعني عند تغيّرها، وغيابها يعني بعد كل عرض.`,
        `It controls when the effect re-runs: an empty array means once after the first commit, with values it re-runs when they change, and omitting it means after every render.`),
      I("junior", `متى تحتاج دالة التنظيف؟`, `When do you need a cleanup function?`,
        `عند إنشاء اشتراك أو مؤقت أو مستمع أحداث أو اتصال، لإلغائه عند إزالة المكون أو قبل تشغيل التأثير مجددًا، وإلا حدثت تسريبات وسلوك مكرر.`,
        `When you create a subscription, timer, event listener or connection, to cancel it on unmount or before the effect re-runs, otherwise you get leaks and duplicated behavior.`),
      I("mid", `ما سبب حلقة لا نهائية شائعة في useEffect؟`, `What causes a common infinite loop in useEffect?`,
        `تحديث حالة داخل التأثير تدخل هي نفسها (أو كائن/دالة جديدة الهوية) في التبعيات، فيتكرر العرض والتأثير. يُحلّ بإزالة الاعتماد الزائد، أو استخدام تحديث وظيفي، أو تثبيت الهوية، أو نقل المنطق إلى معالج.`,
        `Updating state inside the effect where that state (or a fresh object or function) is also a dependency makes render and effect repeat. Fix it by removing the extra dependency, using a functional update, stabilizing identity, or moving the logic into a handler.`),
      I("senior", `كيف تتعامل مع سباق الطلبات Race Condition داخل التأثير؟`, `How do you handle a request race condition inside an effect?`,
        `ألغِ الطلب السابق في دالة التنظيف عبر <code>AbortController</code> أو استخدم علمًا <code>ignore</code> يتجاهل النتيجة المتأخرة. وللتطبيقات الجادة يفضَّل طبقة بيانات مثل TanStack Query أو <code>use</code> مع Suspense لتتولى الإلغاء والتخزين المؤقت.`,
        `Cancel the previous request in the cleanup via <code>AbortController</code> or use an <code>ignore</code> flag that discards a late result. For serious apps prefer a data layer such as TanStack Query, or <code>use</code> with Suspense, which handle cancellation and caching.`),
    ],
    refs: [L(`reference/react/useEffect`, `مرجع useEffect`, `useEffect reference`), L(`learn/you-might-not-need-an-effect`, `ربما لا تحتاج إلى تأثير`, `You Might Not Need an Effect`)],
    quiz: [
      Q(`تأثير يقرأ <code>query</code> ويرسل طلبًا لكنك كتبت <code>[]</code> كتبعيات. ما الخلل؟`, `An effect reads <code>query</code> and sends a request but you wrote <code>[]</code> as dependencies. What is wrong?`,
        [[`يستعمل قيمة query القديمة ولا يعيد الطلب عند تغيّرها`, `It uses the stale query and does not re-fetch when it changes`], [`يعمل بعد كل عرض`, `It runs after every render`], [`يرمي React خطأً`, `React throws an error`], [`يتجاهل التأثير الطلب كليًا`, `The effect skips the request entirely`]], 0,
        `القيمة التفاعلية المقروءة يجب أن تكون في التبعيات، وإلا يُغلق التأثير على قيمة قديمة.`,
        `A reactive value that is read must be in the dependencies, otherwise the effect closes over a stale value.`),
      Q(`ما الذي يحدث لدالة التنظيف عند تغيّر تبعية؟`, `What happens to the cleanup function when a dependency changes?`,
        [[`تُنفَّذ قبل التأثير الجديد`, `It runs before the new effect`], [`تُنفَّذ بعد التأثير الجديد`, `It runs after the new effect`], [`لا تُنفَّذ إلا عند الإزالة`, `It runs only on unmount`], [`تُنفَّذ مرة واحدة في البداية`, `It runs once at the start`]], 0,
        `ينظّف React التأثير السابق بقيمه القديمة ثم يشغّل الجديد.`,
        `React cleans up the previous effect with its old values, then runs the new one.`),
    ],
  },

  "react-15": {
    deep: [
      dp(`useRef صندوق قابل للتعديل لا يطلق عرضًا`, `useRef: a mutable box that never triggers a render`,
        `<code>useRef</code> تعيد كائنًا ثابت الهوية <code>{ current }</code> يعيش بين العروض، وتغيير <code>current</code> <strong>لا يعيد العرض</strong>. تُستخدم لأمرين: الوصول إلى عقدة DOM (التركيز، القياس، التمرير)، وتخزين قيم لا تؤثر على المخرجات مثل معرّف مؤقت أو القيمة السابقة. لا تقرأ أو تكتب <code>ref.current</code> أثناء العرض (إلا للتهيئة)، بل في المعالجات والتأثيرات.`,
        `<code>useRef</code> returns an identity-stable object <code>{ current }</code> that lives across renders, and changing <code>current</code> <strong>does not re-render</strong>. It serves two jobs: reaching a DOM node (focus, measure, scroll) and holding values that do not affect output, like a timer id or the previous value. Do not read or write <code>ref.current</code> during render (except initialization), only in handlers and effects.`,
        `const inputRef = useRef(null);
const timer = useRef(0);
function start() { timer.current = setTimeout(save, 500); }
return <input ref={inputRef} onBlur={() => inputRef.current.focus()} />;`,
        `في React 19 يمكن للمكون استقبال <code>ref</code> كـ prop عادية دون <code>forwardRef</code>، وتستطيع دالة ref إعادة دالة تنظيف. وللعرض المرتبط بقيمة متغيرة استعمل state، فالـ ref ليس مصدرًا للعرض.`,
        `In React 19 a component can receive <code>ref</code> as an ordinary prop without <code>forwardRef</code>, and a ref callback may return a cleanup function. For anything shown on screen use state, since a ref is not a render source.`),
    ],
    interview: [
      I("junior", `متى تستخدم useRef بدل useState؟`, `When do you use useRef instead of useState?`,
        `عندما تريد حفظ قيمة بين العروض دون أن يتغير الشكل عند تغيّرها، أو للوصول إلى عنصر DOM. إن كانت القيمة تظهر في الواجهة فاستخدم state.`,
        `When you need a value kept across renders without the UI changing when it changes, or to reach a DOM element. If the value shows in the UI, use state.`),
      I("junior", `كيف تركّز على حقل إدخال عند التحميل؟`, `How do you focus an input on load?`,
        `تربطه بـ ref ثم تستدعي <code>inputRef.current.focus()</code> داخل <code>useEffect</code> بعد التثبيت، أو تستخدم السمة <code>autoFocus</code> في الحالات البسيطة.`,
        `Attach a ref and call <code>inputRef.current.focus()</code> inside <code>useEffect</code> after commit, or use the <code>autoFocus</code> attribute for simple cases.`),
      I("mid", `لماذا لا يُعاد العرض عند تغيير <code>ref.current</code>؟`, `Why does changing <code>ref.current</code> not re-render?`,
        `لأن الـ ref كائن عادي قابل للتعديل خارج نظام الحالة ولا تراقبه React. هذا مقصود للقيم التي لا تؤثر في الناتج، ويعني أنه لا يصلح لتخزين ما تعرضه.`,
        `Because a ref is a plain mutable object outside the state system that React does not watch. That is intentional for values that do not affect output, and means it cannot hold anything you display.`),
      I("senior", `كيف تعرّض ref لمكون ابن وما الذي تغيّر في React 19؟`, `How do you expose a ref from a child and what changed in React 19?`,
        `قبل 19 كان يلزم <code>forwardRef</code>. الآن يُقرأ <code>ref</code> من props مباشرة ويُمرَّر للعنصر الداخلي. وللتحكم في ما يُكشف يُستخدم <code>useImperativeHandle</code> لعرض واجهة صغيرة مثل <code>focus()</code> بدل العقدة كاملة، حفاظًا على التغليف.`,
        `Before 19 you needed <code>forwardRef</code>. Now <code>ref</code> is read from props and passed to the inner element. To control what is exposed, use <code>useImperativeHandle</code> to offer a small API such as <code>focus()</code> instead of the whole node, preserving encapsulation.`),
    ],
    refs: [L(`reference/react/useRef`, `مرجع useRef`, `useRef reference`), L(`learn/manipulating-the-dom-with-refs`, `التعامل مع DOM بالـ refs`, `Manipulating the DOM with Refs`)],
    quiz: [
      Q(`تغيّر <code>countRef.current++</code> داخل معالج ثم تعرض <code>{countRef.current}</code>. ما الذي يحدث في الشاشة؟`, `You do <code>countRef.current++</code> in a handler and render <code>{countRef.current}</code>. What happens on screen?`,
        [[`لا يتغير شيء حتى يحدث عرض لسبب آخر`, `Nothing changes until some other render happens`], [`يتحدث العدد فورًا`, `The number updates immediately`], [`ترمي React خطأ`, `React throws an error`], [`يُعاد العرض بعد مهلة`, `A render happens after a delay`]], 0,
        `تغيير ref لا يطلق عرضًا، لذا تظهر القيمة الجديدة فقط عند العرض التالي.`,
        `Changing a ref triggers no render, so the new value only appears on the next render.`),
    ],
  },
};
