// Deep-dive layer for the Vue track, lessons 01-11 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const V = "https://vuejs.org/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const p = (x) => `<p>${x}</p>`;
const k = (s) => `<code>${esc(s)}</code>`;
const vue = (path, ar, en) => ({ s: "DOCS", u: V + path, t: D(ar, en) });

const C01 = pre(`<div id="app">{{ count }}</div>
<script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
<script>
  const { createApp, ref } = Vue;
  createApp({ setup() { return { count: ref(0) }; } }).mount("#app");
</script>`);
const C02 = pre(`const app = createApp({ data: () => ({ msg: "hi" }) });
app.config.errorHandler = (err) => console.error(err);
app.component("BaseBtn", { template: "<button><slot /></button>" });
const vm = app.mount("#app");   // returns the root component instance
console.log(vm.msg);            // "hi"
// app.mount("#app") a second time -> warning: already mounted
const other = createApp({}).mount("#second"); // a separate, isolated app`);
const C03 = pre(`<p>{{ ok ? "yes" : "no" }} {{ list.map((n) => n * 2) }}</p>
<p>{{ if (ok) { 1 } }}</p>          <!-- error: a statement, not an expression -->
<p>{{ Math.max(1, 2) }} {{ window.x }}</p> <!-- Math works, window is undefined -->
<div v-html="raw"></div>            <!-- raw HTML: never use with user input -->
<span :[attr]="val" v-once>{{ val }}</span>`);
const C04 = pre(`const vm = createApp({
  data() { return { user: { name: "A" }, list: [1, 2] }; },
  mounted() {
    this.user.age = 30;       // new property is reactive in Vue 3
    this.list[5] = 9;         // index assignment is detected too
    const { name } = this.user; // plain string: copy, not reactive
    this.user.name = "B";
    console.log(this.$el.textContent); // still old: DOM updates are async
    this.$nextTick(() => console.log(this.$el.textContent)); // updated
  },
}).mount("#app");`);
const C05 = pre(`createApp({
  data: () => ({ n: 0 }),
  methods: {
    inc() { this.n++; },                 // OK: this is the component proxy
    // bad: () => { this.n++ }           // arrow: this is NOT the component
    stamp() { return Date.now(); },      // runs on EVERY re-render in a template
  },
}).mount("#app");
// <button @click="inc">  passes the event;  <button @click="inc()"> passes nothing`);
const C06 = pre(`createApp({
  data: () => ({ first: "Ada", last: "L", items: [3, 1, 2] }),
  computed: {
    sorted() { return [...this.items].sort(); },   // do not mutate: copy first
    full: {
      get() { return this.first + " " + this.last; },
      set(v) { [this.first, this.last] = v.split(" "); },
    },
  },
}).mount("#app");
// reading sorted twice runs the getter once until items changes`);
const C07 = pre(`<img :src="url" :alt="title" />
<button :disabled="busy">Save</button>      <!-- false/null/undefined removes the attribute -->
<input :value="text" :id />                 <!-- :id means :id="id" (3.4+) -->
<div v-bind="{ id: 'box', title: 'tip' }"></div>
<div class="a" :class="{ b: on }"></div>    <!-- class merges, not replaced -->
<input :[attrName]="v" />                   <!-- dynamic attribute name -->`);
const C08 = pre(`<p v-if="n > 0">positive</p>
<p v-else-if="n < 0">negative</p>
<p v-else>zero</p>

<template v-if="user"><h2>{{ user.name }}</h2><p>{{ user.bio }}</p></template>
<p v-show="open">kept in the DOM, toggles display:none</p>
<input v-if="mode === 'a'" key="a" placeholder="A" />
<input v-else key="b" placeholder="B" />   <!-- keys stop state reuse -->`);
const C09 = pre(`<li v-for="(item, i) in items" :key="item.id">{{ i }}: {{ item.name }}</li>
<li v-for="(v, key, idx) in obj" :key="key">{{ idx }} {{ key }}={{ v }}</li>
<span v-for="n in 5" :key="n">{{ n }}</span>   <!-- 1..5 -->
<template v-for="g in groups" :key="g.id">
  <dt>{{ g.title }}</dt><dd>{{ g.text }}</dd>
</template>
<!-- bad: :key="i" when the list is reordered, filtered or inserted into -->`);
const C10 = pre(`<form @submit.prevent="save">
  <a href="/x" @click.stop.prevent="go">go</a>
  <button @click.once="init">once</button>
  <input @keyup.enter="send" @keydown.ctrl.s.prevent="save" />
  <button @click="add(item, $event)">add</button>
  <div @scroll.passive="onScroll"></div>
</form>
<!-- @click.prevent.self  differs from  @click.self.prevent -->`);
const C11 = pre(`<input v-model.trim.lazy="name" />
<input v-model.number="age" type="number" />
<input type="checkbox" v-model="picked" value="a" /> <!-- picked is an array -->
<select v-model="sel" multiple></select>
<!-- v-model="text" on <input> is sugar for: -->
<input :value="text" @input="text = $event.target.value" />
<!-- on a component: -->
<Child :modelValue="text" @update:modelValue="(v) => (text = v)" />`);

export const DEEP = {
  "vue-01": {
    deep: [
      { t: D("Vue كإطار تدريجي: ما الذي يحدث تحت الغطاء", "Vue as a progressive framework: what happens under the hood"),
        html: D(
          p(`Vue إطار تدريجي: يمكنك إدراجه بوسم ${k("script")} لتحسين صفحة واحدة، أو بناء تطبيق كامل بأدوات البناء ومكونات الملف الواحد (${k(".vue")}). في الحالتين تكتب قالبًا تصريحيًا، والمترجم يحوّله إلى دالة عرض (render function) تنتج DOM افتراضيًا خفيفًا.`) +
          p(`يختلف Vue 3 عن المقاربات الأخرى بأن المترجم يعرف بنية القالب مسبقًا، فيضع علامات تحديث (patch flags) ويرفع الأجزاء الثابتة خارج دالة العرض، فلا يقارن الـ DOM الافتراضي إلا العقد الديناميكية فقط. وتتبع التفاعلية يتم بالاعتماد على ${k("Proxy")} لا على إعادة المقارنة الشاملة.`) + C01 +
          p(`النسخة العالمية (global build) تحمل المترجم ويمكنها قراءة القالب من الـ DOM، وهذا مناسب للتجريب والتعلم. أما في الإنتاج فالأفضل ترجمة القوالب وقت البناء وشحن وقت التشغيل فقط.`),
          p(`Vue is a progressive framework: you can drop it in with a ${k("script")} tag to enhance one page, or build a full app with build tooling and single-file components (${k(".vue")}). Either way you write a declarative template, and the compiler turns it into a render function that produces a lightweight virtual DOM.`) +
          p(`What sets Vue 3 apart is that the compiler knows the template structure ahead of time, so it adds patch flags and hoists static parts out of the render function, and the virtual DOM diff only visits dynamic nodes. Dependency tracking relies on ${k("Proxy")} rather than a full re-diff.`) + C01 +
          p(`The global build ships the compiler and can read a template from the DOM, which suits experiments and learning. In production it is better to compile templates at build time and ship only the runtime.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ما هو Vue.js ولماذا يوصف بأنه تدريجي؟", "What is Vue.js and why is it called progressive?"),
        a: D(p(`Vue مكتبة لبناء واجهات المستخدم تقوم على القوالب التصريحية والتفاعلية. يوصف بالتدريجي لأنك تتبناه بقدر حاجتك: وسم ${k("script")} لتحسين صفحة، ثم مكونات، ثم موجّه (Router) وإدارة حالة وأدوات بناء عند كبر المشروع، دون إعادة كتابة ما سبق.`),
          p(`Vue is a library for building user interfaces based on declarative templates and reactivity. It is called progressive because you adopt it as far as you need: a ${k("script")} tag to enhance a page, then components, then a router, state management and build tooling as the project grows, without rewriting what came before.`)) },
      { lv: "junior", q: D("ما الفرق بين الواجهة التصريحية والتعامل المباشر مع DOM؟", "What is the difference between declarative rendering and manipulating the DOM directly?"),
        a: D(p(`في التعامل المباشر تصف الخطوات: ابحث عن العنصر ثم غيّر ${k("textContent")}. في الأسلوب التصريحي تصف النتيجة كدالة للحالة، مثل ${k("{{ count }}")}، ويتولى Vue مزامنة الـ DOM عند تغير الحالة، فيقل الكود وتقل الأخطاء الناتجة عن نسيان تحديث جزء من الصفحة.`),
          p(`With direct DOM work you describe steps: find the element, then change ${k("textContent")}. In the declarative style you describe the result as a function of state, such as ${k("{{ count }}")}, and Vue syncs the DOM when state changes, so there is less code and fewer bugs from forgetting to update part of the page.`)) },
      { lv: "mid", q: D("ما الفرق بين Vue و React من حيث القوالب والتفاعلية؟", "How do Vue and React differ in templates and reactivity?"),
        a: D(p(`يستخدم Vue قوالب HTML مع توجيهات (${k("v-if")} و${k("v-for")}) يحللها المترجم، بينما يستخدم React بنية JSX داخل دوال JavaScript. وفي التفاعلية يتتبع Vue التبعيات تلقائيًا أثناء القراءة فيحدّث المكوّنات المتأثرة فقط، أما React فيعيد تنفيذ المكوّن ويعتمد على المقارنة وأدوات التحسين اليدوية مثل ${k("memo")}.`),
          p(`Vue uses HTML templates with directives (${k("v-if")} and ${k("v-for")}) analyzed by the compiler, while React uses JSX inside JavaScript functions. For reactivity, Vue tracks dependencies automatically while values are read and updates only the affected components, whereas React re-runs the component and relies on diffing plus manual optimization such as ${k("memo")}.`)) },
      { lv: "mid", q: D("متى تحتاج إلى أدوات بناء ومتى يكفي تحميل Vue من CDN؟", "When do you need build tooling and when is loading Vue from a CDN enough?"),
        a: D(p(`الـ CDN يكفي لتحسين صفحة موجودة أو لنماذج أولية ولا يحتاج خطوة بناء. لكنك تحتاج Vite ومكونات ${k(".vue")} عند وجود عدة مكونات وتوجيه وTypeScript وتقسيم الكود وتحسين الحجم، لأن القوالب تُترجم مسبقًا فلا يُشحن المترجم إلى المستخدم.`),
          p(`A CDN is enough for enhancing an existing page or for prototypes and needs no build step. You need Vite and ${k(".vue")} components once you have many components, routing, TypeScript, code splitting and size optimization, because templates are precompiled and the compiler is not shipped to users.`)) },
      { lv: "senior", q: D("كيف يحسّن مترجم Vue 3 الأداء مقارنة بالمقارنة الكاملة للـ DOM الافتراضي؟", "How does the Vue 3 compiler improve performance over a full virtual DOM diff?"),
        a: D(p(`القالب مقيّد وقابل للتحليل الساكن، فيعرف المترجم أي العقد ثابتة وأيها ديناميكي. يرفع الثوابت خارج دالة العرض فلا تُعاد إنشاؤها، ويضع patch flags تحدد ما يتغير في العقدة (النص أو الصنف فقط مثلًا)، ويجمع العقد الديناميكية في مصفوفة مسطحة داخل كتل (block tree) فيتجاوز التحديث الأشجار الثابتة كلها. الكلفة تتناسب مع حجم المحتوى الديناميكي لا حجم القالب.`),
          p(`The template is constrained and statically analyzable, so the compiler knows which nodes are static and which are dynamic. It hoists constants out of the render function so they are not recreated, adds patch flags saying what can change on a node (only text or only class, say), and gathers dynamic nodes into a flat array inside blocks (a block tree), so updates skip entire static subtrees. Cost scales with the amount of dynamic content, not template size.`)) },
    ],
    refs: [
      vue("guide/introduction.html", "مقدمة Vue الرسمية", "Vue official introduction"),
      vue("guide/extras/rendering-mechanism.html", "آلية العرض: DOM الافتراضي والمترجم", "Rendering mechanism: virtual DOM and the compiler"),
      vue("guide/extras/composition-api-faq.html", "أسئلة شائعة حول Composition API", "Composition API FAQ"),
    ],
    quiz: [
      Q(`لماذا يحتاج تطبيق إنتاجي عادة إلى ترجمة القوالب وقت البناء بدل استخدام النسخة العالمية؟`,
        `Why does a production app usually precompile templates at build time instead of using the global build?`,
        [[`لأن النسخة العالمية لا تدعم التفاعلية`, `Because the global build does not support reactivity`],
         [`لأن الترجمة المسبقة تُسقط المترجم من الحزمة وتجعل الأجزاء الثابتة وعلامات التحديث جاهزة`, `Because precompiling drops the compiler from the bundle and has hoisting and patch flags ready`],
         [`لأن Vue لا يعمل بدون Node.js في المتصفح`, `Because Vue cannot run in the browser without Node.js`],
         [`لأن القوالب النصية ممنوعة في Vue 3`, `Because string templates are forbidden in Vue 3`]], 1,
        `التفاعلية متوفرة في كل النسخ. الترجمة وقت البناء تزيل المترجم من الحزمة وتقلل زمن الإقلاع، وتنتج دوال عرض محسّنة جاهزة.`,
        `Reactivity exists in every build. Build-time compilation removes the compiler from the bundle, cuts startup time and yields optimized render functions up front.`),
    ],
  },
  "vue-02": {
    deep: [
      { t: D("دورة حياة التطبيق: createApp و mount والتطبيقات المتعددة", "App lifecycle: createApp, mount and multiple apps"),
        html: D(
          p(`${k("createApp")} تُنشئ كائن تطبيق مستقلًا لا يحمل أي حالة عامة مشتركة (على عكس Vue 2 حيث كان كائن ${k("Vue")} عامًا). كل ضبط مثل ${k("app.use")} و${k("app.component")} و${k("app.config")} يخص هذا التطبيق وحده، فيمكنك تشغيل أكثر من تطبيق في صفحة واحدة دون تداخل.`) +
          p(`${k("mount")} يُرجع نسخة المكوّن الجذر لا التطبيق، ويستبدل محتوى الحاوية. إذا لم يكن للمكوّن الجذر ${k("template")} ولا ${k("render")} يُستخدم ${k("innerHTML")} الحاوية قالبًا، وهذا يتطلب نسخة فيها المترجم. وتُنفّذ دوال ضبط التطبيق قبل ${k("mount")}.`) + C02 +
          p(`ينتج عن هذا أن الإضافات (plugins) يجب أن تُسجَّل قبل التركيب، وأن ${k("app.unmount()")} ينظف المراقبين ومستمعي الأحداث، وهو مهم في الاختبارات أو عند دمج Vue في صفحة تديرها مكتبة أخرى.`),
          p(`${k("createApp")} creates an independent app object with no shared global state (unlike Vue 2, where a global ${k("Vue")} object existed). Every setting such as ${k("app.use")}, ${k("app.component")} and ${k("app.config")} belongs to that app only, so you can run several apps on one page without interference.`) +
          p(`${k("mount")} returns the root component instance, not the app, and replaces the container's content. If the root component has neither ${k("template")} nor ${k("render")}, the container's ${k("innerHTML")} is used as the template, which needs a build that includes the compiler. App configuration must happen before ${k("mount")}.`) + C02 +
          p(`Consequently plugins must be registered before mounting, and ${k("app.unmount()")} cleans up watchers and event listeners, which matters in tests or when embedding Vue in a page managed by another library.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ماذا تفعل الدالة createApp وماذا يعيد mount؟", "What does createApp do and what does mount return?"),
        a: D(p(`${k("createApp")} تأخذ كائن المكوّن الجذر وتعيد نسخة التطبيق. ${k("mount")} تربط التطبيق بعنصر في الصفحة وتعيد نسخة المكوّن الجذر، وليس التطبيق، ولذلك يمكنك قراءة حالته مثل ${k("vm.msg")} للتجربة.`),
          p(`${k("createApp")} takes the root component object and returns the app instance. ${k("mount")} attaches the app to an element in the page and returns the root component instance, not the app, so you can read its state such as ${k("vm.msg")} while experimenting.`)) },
      { lv: "junior", q: D("لماذا يكون ملف index.html في Vue يحتوي غالبًا على div واحد؟", "Why does a Vue index.html usually contain a single div?"),
        a: D(p(`هذا الـ ${k("div")} هو نقطة التركيب (mount point). يبني Vue كل الواجهة داخله انطلاقًا من المكوّن الجذر، فلا حاجة لكتابة بقية الصفحة في HTML. هذا نمط التطبيق وحيد الصفحة (SPA).`),
          p(`That ${k("div")} is the mount point. Vue builds the whole interface inside it starting from the root component, so the rest of the page need not be written in HTML. This is the single-page application (SPA) pattern.`)) },
      { lv: "mid", q: D("هل يمكن تشغيل أكثر من تطبيق Vue في صفحة واحدة، ومتى يفيد ذلك؟", "Can you run more than one Vue app on a page, and when is that useful?"),
        a: D(p(`نعم، كل استدعاء ${k("createApp")} يعطي تطبيقًا معزولًا بإضافاته ومكوناته وحالته. يفيد عند تحسين أجزاء متفرقة من صفحة يولّدها الخادم، أو عند دمج أداة مصغّرة داخل موقع قائم. للتواصل بينها تستخدم حالة مشتركة خارجية مثل وحدة ${k("reactive")} مستوردة.`),
          p(`Yes, every ${k("createApp")} call gives an isolated app with its own plugins, components and state. It helps when enhancing separate parts of a server-rendered page or embedding a widget in an existing site. To communicate between them you use external shared state such as an imported ${k("reactive")} module.`)) },
      { lv: "mid", q: D("لماذا تفشل المكوّنات المسجّلة بعد استدعاء mount؟", "Why do components registered after calling mount fail?"),
        a: D(p(`عند التركيب يُنشأ الشجر ويُحلّ كل اسم مكوّن مقابل السجل الحالي. أي ${k("app.component")} لاحق لا يؤثر على ما رُسم بالفعل، وقد تظهر رسالة تحذير أن المكوّن لم يُحلّ. لذلك تُسجَّل كل الإضافات والمكونات العامة قبل ${k("mount")}.`),
          p(`At mount the tree is created and every component name is resolved against the current registry. A later ${k("app.component")} does not affect what has already rendered, and a warning that the component failed to resolve may appear. So register all plugins and global components before ${k("mount")}.`)) },
      { lv: "senior", q: D("كيف تتعامل مع الأخطاء غير الملتقطة على مستوى التطبيق؟", "How do you handle uncaught errors at the app level?"),
        a: D(p(`تعيّن ${k("app.config.errorHandler")} فتستقبل أخطاء العرض والمراقبين ومعالجات الأحداث ودورة الحياة مع نسخة المكوّن ومعلومة المصدر. وللتحذيرات ${k("app.config.warnHandler")} في التطوير. ولعزل جزء من الشجرة تستخدم ${k("onErrorCaptured")} في مكوّن أب، وتعيد ${k("false")} لمنع الانتشار. ومنها ترسل الأخطاء إلى خدمة مراقبة.`),
          p(`You set ${k("app.config.errorHandler")} and it receives errors from rendering, watchers, event handlers and lifecycle hooks along with the component instance and a source hint. ${k("app.config.warnHandler")} exists for development warnings. To contain part of the tree you use ${k("onErrorCaptured")} in a parent component, returning ${k("false")} to stop propagation. From there you forward errors to a monitoring service.`)) },
    ],
    refs: [
      vue("guide/essentials/application.html", "إنشاء تطبيق Vue", "Creating a Vue application"),
      vue("api/application.html", "مرجع واجهة التطبيق", "Application API reference"),
    ],
    quiz: [
      Q(`ما الذي يعيده الاستدعاء <code>createApp(Root).mount(&quot;#app&quot;)</code>؟`,
        `What does <code>createApp(Root).mount(&quot;#app&quot;)</code> return?`,
        [[`نسخة التطبيق لتسلسل استدعاء use`, `The app instance for chaining use`],
         [`نسخة المكوّن الجذر`, `The root component instance`],
         [`عنصر DOM الحاوية`, `The container DOM element`],
         [`وعد يكتمل عند أول عرض`, `A promise that resolves at first render`]], 1,
        `${k("mount")} يعيد نسخة المكوّن الجذر. أما سلسلة ${k("use")} و${k("component")} فتعيد التطبيق وتأتي قبل ${k("mount")}.`,
        `${k("mount")} returns the root component instance. The ${k("use")} and ${k("component")} chain returns the app and comes before ${k("mount")}.`),
    ],
  },
  "vue-03": {
    deep: [
      { t: D("التعابير في القالب: ما المسموح وما المحجوب", "Template expressions: what is allowed and what is sandboxed"),
        html: D(
          p(`كل قالب Vue هو HTML صالح يمكن للمتصفح تحليله، ثم يترجمه Vue إلى دالة عرض. داخل ${k("{{ }}")} وقيم التوجيهات يُسمح بتعبير JavaScript واحد فقط، أي ما يمكن وضعه بعد ${k("return")}، فلا تعمل العبارات مثل ${k("if")} أو التصريحات مثل ${k("let")}.`) +
          p(`يصل القالب إلى نسخة المكوّن وإلى قائمة بيضاء من الكائنات العامة (مثل ${k("Math")} و${k("Date")}). أما ${k("window")} فغير متاح من القالب، وهذا قصد بالتصميم لمنع التبعيات الخفية. ويحوّل Vue ${k("{{ }}")} إلى نص آمن (مُهرَّب) بينما ${k("v-html")} يُدخل HTML خامًا ويفتح بابًا لثغرة XSS إن جاء من مستخدم.`) + C03 +
          p(`الوسيط الديناميكي ${k(":[attr]")} يُقيَّم مرة عند كل عرض، لذلك يجب ألا يحتوي مسافات أو علامات اقتباس، ويُفضَّل أن يكون اسمًا بسيطًا. استخدم ${k("v-once")} للمحتوى الذي لن يتغير بعد أول عرض.`),
          p(`Every Vue template is valid HTML a browser can parse, which Vue then compiles into a render function. Inside ${k("{{ }}")} and directive values only a single JavaScript expression is allowed, meaning anything you could put after ${k("return")}, so statements such as ${k("if")} and declarations such as ${k("let")} do not work.`) +
          p(`The template can reach the component instance and a whitelist of globals (such as ${k("Math")} and ${k("Date")}). ${k("window")} is not available from the template, which is deliberate to prevent hidden dependencies. Vue turns ${k("{{ }}")} into safe (escaped) text, while ${k("v-html")} inserts raw HTML and opens an XSS hole if it comes from a user.`) + C03 +
          p(`A dynamic argument ${k(":[attr]")} is evaluated on each render, so it must not contain spaces or quotes, and a simple name is best. Use ${k("v-once")} for content that will not change after the first render.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين {{ }} و v-html؟", "What is the difference between {{ }} and v-html?"),
        a: D(p(`${k("{{ }}")} يعرض القيمة كنص بعد تهريب الرموز الخاصة، فلا تُفسَّر الوسوم. ${k("v-html")} يضع السلسلة كـ HTML خام داخل العنصر. استعمل الثاني فقط مع محتوى موثوق أو منقّى، لأن عرض مدخلات المستخدم به يسمح بحقن سكربتات.`),
          p(`${k("{{ }}")} renders the value as text after escaping special characters, so tags are not interpreted. ${k("v-html")} puts the string inside the element as raw HTML. Use the latter only with trusted or sanitized content, because rendering user input with it allows script injection.`)) },
      { lv: "junior", q: D("هل يمكنني كتابة if أو حلقة for داخل {{ }}؟", "Can I write an if statement or a for loop inside {{ }}?"),
        a: D(p(`لا. المسموح تعبير واحد فقط يرجع قيمة، مثل الشرط الثلاثي ${k("a ? b : c")} أو استدعاء دالة. للمنطق المعقد انقله إلى خاصية محسوبة أو دالة، وللتكرار والشرط استخدم التوجيهين ${k("v-for")} و${k("v-if")}.`),
          p(`No. Only a single expression that yields a value is allowed, such as the ternary ${k("a ? b : c")} or a function call. Move complex logic into a computed property or a method, and use the ${k("v-for")} and ${k("v-if")} directives for looping and conditions.`)) },
      { lv: "mid", q: D("ما الفرق بين v-once و v-memo؟", "What is the difference between v-once and v-memo?"),
        a: D(p(`${k("v-once")} يعرض العنصر ومحتواه مرة واحدة ثم يتجاهل أي تحديث لاحق. ${k("v-memo")} يأخذ مصفوفة تبعيات ويعيد استخدام الشجرة الفرعية ما دامت القيم بلا تغيير، وهو أنسب لقوائم ضخمة يتغير فيها عنصر واحد، مع بقاء التحديث ممكنًا حين تتغير التبعيات.`),
          p(`${k("v-once")} renders the element and its content once and ignores any later update. ${k("v-memo")} takes a dependency array and reuses the subtree while the values are unchanged, which suits huge lists where one item changes, while updates stay possible when dependencies change.`)) },
      { lv: "mid", q: D("لماذا لا يستطيع القالب الوصول إلى window أو document مباشرة؟", "Why can't a template access window or document directly?"),
        a: D(p(`الوصول إلى الكائنات العامة محدود بقائمة بيضاء من الكائنات الآمنة، ما يجعل القالب تصريحيًا ويسهّل الاختبار والعرض على الخادم حيث لا يوجد ${k("window")}. إن احتجت قيمة منه فضعها في الحالة أو في خاصية محسوبة داخل السكربت.`),
          p(`Access to globals is limited to a whitelist of safe objects, which keeps templates declarative and makes testing and server rendering easier, where ${k("window")} does not exist. If you need a value from it, put it in state or a computed property inside the script.`)) },
      { lv: "senior", q: D("كيف يتحول القالب إلى دالة عرض وما أثر ذلك على كتابة القوالب؟", "How does a template become a render function and how does that affect how you write templates?"),
        a: D(p(`يحلل المترجم القالب إلى شجرة AST ثم يحوّل التعابير إلى ${k("_ctx.name")} ويولّد استدعاءات ${k("createVNode")} مع العلامات الساكنة. بما أن كل تعبير يُنفَّذ عند كل عرض فيجب أن يكون رخيصًا وبلا آثار جانبية. تُنقل الحسابات الثقيلة إلى ${k("computed")}، وتُمنع التعديلات داخل القالب لأنها تسبب حلقات تحديث.`),
          p(`The compiler parses the template into an AST, rewrites expressions to ${k("_ctx.name")} and generates ${k("createVNode")} calls with static flags. Because every expression runs on each render, it must be cheap and free of side effects. Heavy computations move to ${k("computed")}, and mutations inside the template are avoided because they cause update loops.`)) },
    ],
    refs: [
      vue("guide/essentials/template-syntax.html", "صياغة القوالب", "Template syntax"),
      vue("guide/best-practices/security.html", "أفضل ممارسات الأمان: XSS", "Security best practices: XSS"),
    ],
    quiz: [
      Q(`أي هذه التعابير يفشل داخل <code>{{ }}</code>؟`, `Which of these fails inside <code>{{ }}</code>?`,
        [[`<code>ok ? 1 : 2</code>`, `<code>ok ? 1 : 2</code>`],
         [`<code>items.map((n) =&gt; n * 2)</code>`, `<code>items.map((n) =&gt; n * 2)</code>`],
         [`<code>let x = 1</code>`, `<code>let x = 1</code>`],
         [`<code>Math.max(a, b)</code>`, `<code>Math.max(a, b)</code>`]], 2,
        `التصريح ${k("let")} عبارة وليس تعبيرًا. الثلاثة الأخرى تعابير تعيد قيمة، و${k("Math")} ضمن القائمة البيضاء.`,
        `The ${k("let")} declaration is a statement, not an expression. The other three are expressions that return a value, and ${k("Math")} is whitelisted.`),
    ],
  },
  "vue-04": {
    deep: [
      { t: D("كيف تعمل التفاعلية في Vue 3: Proxy والتتبع والتحديث غير المتزامن", "How Vue 3 reactivity works: Proxy, tracking and async updates"),
        html: D(
          p(`يُغلّف Vue كائن ${k("data()")} بـ ${k("Proxy")}. عند القراءة داخل دالة عرض أو خاصية محسوبة يسجّل التتبع (track) أن هذا المؤثر يعتمد على الخاصية، وعند الكتابة يُطلق المحفّز (trigger) المؤثرات المعتمدة عليها. لا يوجد فحص ملوّث (dirty checking) ولا استطلاع دوري.`) +
          p(`لأن الاعتراض على مستوى الكائن كله، فإضافة خاصية جديدة أو تعديل فهرس في مصفوفة يُكتشف في Vue 3، ولا حاجة إلى ${k("Vue.set")}. لكن الاستخلاص ${k("const { name } = this.user")} ينسخ قيمة بدائية فتخرج من التتبع. والتحديثات تُجمَّع وتُنفَّذ مرة بعد انتهاء المهمة الحالية، لذا يعكس الـ DOM القيمة الجديدة بعد ${k("$nextTick")} فقط.`) + C04 +
          p(`النتيجة العملية: عدّل الحالة مباشرة ولا تقلق من التكرار، فعدة تعديلات متتالية تنتج عرضًا واحدًا. وإذا احتجت قراءة الـ DOM بعد التعديل فانتظر ${k("nextTick")}.`),
          p(`Vue wraps the ${k("data()")} object in a ${k("Proxy")}. When a property is read inside a render function or a computed property, tracking records that this effect depends on it, and on write the trigger runs the effects that depend on it. There is no dirty checking and no polling.`) +
          p(`Because interception is on the whole object, adding a new property or setting an array index is detected in Vue 3, and ${k("Vue.set")} is not needed. But destructuring ${k("const { name } = this.user")} copies a primitive, which leaves tracking. Updates are batched and run once after the current task, so the DOM shows the new value only after ${k("$nextTick")}.`) + C04 +
          p(`In practice: mutate state directly and do not worry about repetition, since several consecutive changes produce one render. If you need to read the DOM after a change, wait for ${k("nextTick")}.`)) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا يجب أن تكون data دالة تعيد كائنًا في المكوّنات؟", "Why must data be a function returning an object in components?"),
        a: D(p(`لأن المكوّن قد يُستخدم عدة مرات، ولكل نسخة حالتها الخاصة. لو كانت ${k("data")} كائنًا واحدًا لتشاركته كل النسخ وتأثرت ببعضها. الدالة تُنفَّذ لكل نسخة فتعيد كائنًا جديدًا. (في جذر ${k("createApp")} يسمح Vue 3 بكائن لأنه نسخة واحدة).`),
          p(`Because a component can be used many times and each instance needs its own state. If ${k("data")} were one object, all instances would share it and affect each other. The function runs per instance and returns a fresh object. (Vue 3 allows an object only at a ${k("createApp")} root, since there is a single instance.)`)) },
      { lv: "junior", q: D("لماذا لا يتحدّث الـ DOM فورًا بعد تغيير الحالة؟", "Why doesn't the DOM update immediately after changing state?"),
        a: D(p(`يجمّع Vue التغييرات ويطبّقها دفعة واحدة في المهمة الدقيقة التالية لتفادي إعادة العرض لكل تعديل. إذا أردت قراءة الـ DOM المحدّث استعمل ${k("await nextTick()")} أو ${k("this.$nextTick")}.`),
          p(`Vue batches changes and applies them together in the next microtask to avoid rendering for every single change. If you need to read the updated DOM, use ${k("await nextTick()")} or ${k("this.$nextTick")}.`)) },
      { lv: "mid", q: D("ما الذي تغيّر في التفاعلية بين Vue 2 و Vue 3؟", "What changed in reactivity between Vue 2 and Vue 3?"),
        a: D(p(`Vue 2 كان يستخدم ${k("Object.defineProperty")} على كل خاصية معروفة وقت الإنشاء، فلا يلتقط إضافة الخصائص أو الفهارس إلا عبر ${k("Vue.set")}. Vue 3 يستخدم ${k("Proxy")} فيلتقط الإضافة والحذف والفهارس و${k("Map")} و${k("Set")}، ويتتبع بالكسل عند الوصول بدل المرور على كل شيء مسبقًا.`),
          p(`Vue 2 used ${k("Object.defineProperty")} on every property known at creation time, so adding properties or indexes was only caught through ${k("Vue.set")}. Vue 3 uses ${k("Proxy")}, which catches addition, deletion, indexes, ${k("Map")} and ${k("Set")}, and tracks lazily on access instead of walking everything upfront.`)) },
      { lv: "mid", q: D("لماذا يُفقد التفاعل عند استخلاص خاصية من كائن تفاعلي؟", "Why is reactivity lost when you destructure a reactive object?"),
        a: D(p(`الاستخلاص يقرأ الخاصية مرة واحدة وينسخ قيمتها إلى متغير عادي، فلا يمر أي وصول لاحق عبر الـ Proxy ولا يُسجَّل تتبع. اقرأ من الكائن مباشرة داخل المؤثر، أو استخدم ${k("toRefs")} لتحصل على مراجع تحتفظ بالرابط.`),
          p(`Destructuring reads the property once and copies its value into a plain variable, so later access does not go through the Proxy and nothing is tracked. Read from the object directly inside the effect, or use ${k("toRefs")} to get refs that keep the link.`)) },
      { lv: "senior", q: D("ما حدود التفاعلية العميقة وكيف تتجنب كلفتها مع بيانات ضخمة؟", "What are the limits of deep reactivity and how do you avoid its cost with large data?"),
        a: D(p(`التفاعلية عميقة: كل كائن متداخل يُغلَّف عند الوصول إليه، وهذا يكلّف ذاكرة وزمنًا مع آلاف العناصر، كما أن كائنات خارجية (نسخ مكتبات، خرائط) تتعطل إذا مرّت عبر Proxy بسبب اختلاف الهوية. الحل: ${k("shallowRef")} أو ${k("shallowReactive")} للبيانات الكبيرة التي تُستبدل بالكامل، و${k("markRaw")} للكائنات التي لا تُتتبَّع، و${k("toRaw")} حين تحتاج الهوية الأصلية.`),
          p(`Reactivity is deep: every nested object is wrapped on access, which costs memory and time with thousands of items, and foreign objects (library instances, maps) can break when proxied because identity differs. The fix: ${k("shallowRef")} or ${k("shallowReactive")} for large data that is replaced wholesale, ${k("markRaw")} for objects that should not be tracked, and ${k("toRaw")} when you need the original identity.`)) },
    ],
    refs: [
      vue("guide/essentials/reactivity-fundamentals.html", "أساسيات التفاعلية", "Reactivity fundamentals"),
      vue("guide/extras/reactivity-in-depth.html", "التفاعلية بالتفصيل", "Reactivity in depth"),
      vue("api/general.html#nexttick", "مرجع nextTick", "nextTick API reference"),
    ],
    quiz: [
      Q(`بعد <code>this.n++</code> ثم السطر التالي مباشرة <code>console.log(this.$el.textContent)</code>، ماذا يظهر في العنصر المعروض؟`,
        `After <code>this.n++</code>, followed on the next line by <code>console.log(this.$el.textContent)</code>, what text does the rendered element show?`,
        [[`القيمة الجديدة لأن Vue متزامن`, `The new value because Vue is synchronous`],
         [`القيمة القديمة لأن التحديث مؤجل إلى ما بعد المهمة الحالية`, `The old value because the update is deferred until after the current task`],
         [`undefined`, `undefined`],
         [`خطأ لأن $el غير موجود`, `An error because $el does not exist`]], 1,
        `تُجمَّع التحديثات وتُنفَّذ بعد انتهاء الشيفرة المتزامنة. استخدم ${k("await this.$nextTick()")} قبل قراءة الـ DOM.`,
        `Updates are batched and run after the synchronous code finishes. Use ${k("await this.$nextTick()")} before reading the DOM.`),
      Q(`ما نتيجة <code>const { n } = this.user; this.user.n = 5</code> على عرض يعتمد على المتغير <code>n</code> المستخلص؟`,
        `After <code>const { n } = this.user; this.user.n = 5</code>, what happens to a view that depends on the destructured variable <code>n</code>?`,
        [[`يتحدث لأن user تفاعلي`, `It updates because user is reactive`],
         [`لا يتحدث لأن المتغير نسخة بدائية خارج التتبع`, `It does not update because the variable is a primitive copy outside tracking`],
         [`يتحدث بعد nextTick فقط`, `It updates only after nextTick`],
         [`يرمي Vue خطأ تفاعلية`, `Vue throws a reactivity error`]], 1,
        `الاستخلاص يقرأ القيمة مرة ويفصلها عن الـ Proxy، فلا يرتبط العرض بها.`,
        `Destructuring reads the value once and detaches it from the Proxy, so the view is not linked to it.`),
    ],
  },
  "vue-05": {
    deep: [
      { t: D("Methods: ربط this وفرق المنهج عن الخاصية المحسوبة", "Methods: this binding and how methods differ from computed"),
        html: D(
          p(`يربط Vue كل دالة في ${k("methods")} بنسخة المكوّن تلقائيًا، فيمكن تمريرها كمعالج حدث دون فقد ${k("this")}. لكن الدالة السهمية تلتقط ${k("this")} من النطاق الذي عُرّفت فيه لا من المكوّن، فيصبح ${k("this.n")} غير معرّف.`) +
          p(`الفرق بين التمرير ${k("@click=&quot;inc&quot;")} والاستدعاء ${k("@click=&quot;inc()&quot;")}: الأول يمرر الحدث كوسيط، والثاني لا يمرر شيئًا. وعلى عكس ${k("computed")}، تُنفَّذ الدالة المستدعاة في القالب عند كل عرض ولا تُخزَّن نتيجتها.`) + C05 +
          p(`وهناك فخ تصميمي: لا تضع ${k("debounce")} أو ${k("throttle")} في ${k("methods")} مباشرة، لأن الدالة المغلّفة تُنشأ مرة واحدة على النموذج الأولي فتتشاركها كل النسخ. أنشئها في ${k("created")} لتكون خاصة بكل نسخة.`),
          p(`Vue binds every function in ${k("methods")} to the component instance automatically, so you can pass one as an event handler without losing ${k("this")}. An arrow function, however, captures ${k("this")} from the scope where it was defined rather than from the component, so ${k("this.n")} becomes undefined.`) +
          p(`The difference between passing ${k("@click=&quot;inc&quot;")} and calling ${k("@click=&quot;inc()&quot;")}: the first passes the event as an argument, the second passes nothing. Unlike ${k("computed")}, a function called in the template runs on every render and its result is not cached.`) + C05 +
          p(`There is a design trap: do not put ${k("debounce")} or ${k("throttle")} directly in ${k("methods")}, because the wrapped function is created once on the prototype and shared by all instances. Create it in ${k("created")} so it is per instance.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين @click=\"fn\" و @click=\"fn()\"؟", "What is the difference between @click=\"fn\" and @click=\"fn()\"?"),
        a: D(p(`الأول يمرر مرجع الدالة فيستدعيها Vue ويعطيها كائن الحدث. الثاني تعبير يُنفَّذ عند النقر ويستدعي الدالة بوسائط تحددها أنت، مثل ${k("fn(id, $event)")}. الاثنان لا ينفذان عند العرض، بل عند وقوع الحدث.`),
          p(`The first passes the function reference, so Vue calls it and hands it the event object. The second is an expression run on click that calls the function with arguments you choose, such as ${k("fn(id, $event)")}. Neither runs at render time, only when the event occurs.`)) },
      { lv: "junior", q: D("لماذا لا نستخدم الدوال السهمية داخل methods؟", "Why shouldn't we use arrow functions inside methods?"),
        a: D(p(`لأن Vue يعتمد على ربط ${k("this")} بالنسخة عند استدعاء الدالة، أما السهمية فتثبّت ${k("this")} لحظة التعريف (غالبًا undefined في الوحدات)، فلا ترى ${k("this.n")}. استخدم صيغة الدالة العادية أو الاختصار ${k("inc() { }")}.`),
          p(`Because Vue relies on binding ${k("this")} to the instance when the function is called, while an arrow fixes ${k("this")} at definition time (often undefined in modules), so it cannot see ${k("this.n")}. Use the regular function form or the shorthand ${k("inc() { }")}.`)) },
      { lv: "mid", q: D("متى أختار method ومتى computed؟", "When do I choose a method and when a computed property?"),
        a: D(p(`الخاصية المحسوبة تستحق عندما تشتق قيمة من الحالة وتُقرأ في القالب مرات عدة، لأنها تُخزَّن وتتجدد عند تغير تبعياتها فقط. الدالة تستحق عندما تحتاج وسائط أو تنفّذ فعلًا (استجابة حدث، طلب شبكة) أو لا تريد التخزين المؤقت.`),
          p(`A computed property fits when you derive a value from state and read it several times in the template, because it is cached and re-evaluated only when its dependencies change. A method fits when you need arguments, perform an action (event response, network request) or do not want caching.`)) },
      { lv: "mid", q: D("لماذا يكون استدعاء دالة ثقيلة داخل القالب مشكلة أداء؟", "Why is calling a heavy function inside the template a performance problem?"),
        a: D(p(`القالب يُعاد تقييمه عند كل إعادة عرض للمكوّن، حتى لو لم تتغير مدخلات الدالة، فتنفَّذ الدالة مرارًا. انقل الحساب إلى ${k("computed")} إن لم يحتج وسائط، أو خزّن النتائج حسب الوسائط.`),
          p(`The template is re-evaluated on every re-render of the component, even if the function's inputs did not change, so the function runs repeatedly. Move the work to ${k("computed")} when no arguments are needed, or memoize results by argument.`)) },
      { lv: "senior", q: D("كيف تنفّذ debounce صحيحًا لمعالج حدث في مكوّن يُستخدم عدة مرات؟", "How do you implement a correct debounce for an event handler in a component used many times?"),
        a: D(p(`إنشاء ${k("debounce(fn)")} داخل ${k("methods")} يجعل المؤقت مشتركًا بين كل النسخ في Options API فيتداخل سلوكها. الحل أن تُنشأ الدالة لكل نسخة في ${k("created")} (${k("this.onInput = debounce(this.search, 300)")}) أو في ${k("setup")} داخل المكوّن، وأن تُلغى في ${k("beforeUnmount")} لتجنب التنفيذ بعد التفكيك.`),
          p(`Creating ${k("debounce(fn)")} inside ${k("methods")} makes the timer shared across all instances in the Options API, so their behavior interferes. The fix is to create the function per instance in ${k("created")} (${k("this.onInput = debounce(this.search, 300)")}) or inside ${k("setup")}, and to cancel it in ${k("beforeUnmount")} to avoid running after teardown.`)) },
    ],
    refs: [
      vue("guide/essentials/reactivity-fundamentals.html#declaring-methods", "تعريف الدوال (Methods)", "Declaring methods"),
      vue("guide/essentials/event-handling.html", "معالجة الأحداث", "Event handling"),
    ],
    quiz: [
      Q(`ما سبب فشل <code>methods: { inc: () =&gt; { this.n++ } }</code>؟`,
        `Why does <code>methods: { inc: () =&gt; { this.n++ } }</code> fail?`,
        [[`لأن الدوال يجب أن تكون async`, `Because functions must be async`],
         [`لأن السهمية لا ترتبط بنسخة المكوّن فلا ترى this.n`, `Because an arrow function is not bound to the component instance so it cannot see this.n`],
         [`لأن n محمية للقراءة فقط`, `Because n is read-only`],
         [`لأن ++ ممنوعة في Vue`, `Because ++ is forbidden in Vue`]], 1,
        `السهمية تأخذ ${k("this")} من محيط التعريف لا من الاستدعاء، فلا تطابق نسخة المكوّن.`,
        `An arrow takes ${k("this")} from its surrounding definition, not from the call, so it does not match the component instance.`),
    ],
  },
  "vue-06": {
    deep: [
      { t: D("Computed: التخزين المؤقت والكسل وتجنب الآثار الجانبية", "Computed: caching, laziness and avoiding side effects"),
        html: D(
          p(`الخاصية المحسوبة مؤثر كسول (lazy): لا تنفَّذ دالتها حتى تُقرأ، ثم تخزّن النتيجة وتعلّم نفسها قذرة (dirty) عند تغير أي تبعية قرأتها في التنفيذ الأخير. القراءة التالية بلا تغيير ترجع المخزَّن فورًا، وهذا ما يميزها عن الدالة.`) +
          p(`في Vue 3.4+ لا يُفعَّل المؤثرون المعتمدون عليها إذا أعاد الحساب القيمة نفسها (${k("Object.is")})، فتنتشر التحديثات أقل. ويجب أن تكون الدالة نقية: لا تعدّل الحالة ولا تطلب الشبكة ولا تُغيّر الـ DOM. ولا تُعدّل المصفوفة الأصلية داخلها فالترتيب يحتاج نسخة.`) + C06 +
          p(`الخاصية القابلة للكتابة تأخذ ${k("get")} و${k("set")}، والـ ${k("set")} هو المكان الصحيح لعكس الاشتقاق. أما القيمة التي تعتمد على شيء غير تفاعلي مثل ${k("Date.now()")} فلن تتجدد، لأن لا تبعية مسجلة.`),
          p(`A computed property is a lazy effect: its function does not run until it is read, then it caches the result and marks itself dirty when any dependency read in the last run changes. The next read without a change returns the cached value immediately, which is what distinguishes it from a method.`) +
          p(`In Vue 3.4+ effects depending on it are not triggered if the recomputation returns the same value (${k("Object.is")}), so fewer updates propagate. The function must be pure: no state changes, no network requests, no DOM mutation. And do not mutate the original array inside it, since sorting needs a copy.`) + C06 +
          p(`A writable computed takes ${k("get")} and ${k("set")}, and ${k("set")} is the right place to reverse the derivation. A value that depends on something non-reactive such as ${k("Date.now()")} will not refresh, because no dependency is registered.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ما فائدة الخاصية المحسوبة مقارنة بالتعبير في القالب؟", "What is the benefit of a computed property over an expression in the template?"),
        a: D(p(`تُبقي القالب نظيفًا وتعطي اسمًا للمنطق المشتق، وتخزّن النتيجة فلا تُعاد المعالجة إلا عند تغير مدخلاتها. وتُستخدم في أكثر من مكان دون تكرار الحساب.`),
          p(`It keeps the template clean, gives a name to derived logic, and caches the result so processing reruns only when its inputs change. It can be used in several places without repeating the calculation.`)) },
      { lv: "junior", q: D("هل يمكن تعديل خاصية محسوبة مباشرة؟", "Can you assign to a computed property directly?"),
        a: D(p(`افتراضيًا لا، فهي للقراءة فقط وتعطي تحذيرًا عند الإسناد. لجعلها قابلة للكتابة تعرّفها ككائن فيه ${k("get")} و${k("set")}، ويحوّل ${k("set")} القيمة الجديدة إلى تعديل على الحالة الأصلية.`),
          p(`By default no, it is read-only and warns on assignment. To make it writable you define it as an object with ${k("get")} and ${k("set")}, and ${k("set")} converts the new value into a change on the underlying state.`)) },
      { lv: "mid", q: D("لماذا لا تتحدث خاصية محسوبة تعتمد على Date.now()؟", "Why doesn't a computed property that depends on Date.now() update?"),
        a: D(p(`التخزين مبني على التبعيات التفاعلية فقط. ${k("Date.now()")} ليس تفاعليًا فلا يُسجَّل ويبقى الناتج قديمًا. الحل: حالة تفاعلية تُحدَّث بـ ${k("setInterval")} وتُقرأ داخل الدالة، أو دالة عادية تُستدعى عند الحاجة.`),
          p(`Caching is based only on reactive dependencies. ${k("Date.now()")} is not reactive, so it is not registered and the result stays stale. The fix: a reactive state updated with ${k("setInterval")} and read inside the getter, or a plain function called when needed.`)) },
      { lv: "mid", q: D("لماذا لا يجوز تعديل الحالة داخل خاصية محسوبة؟", "Why is mutating state inside a computed property wrong?"),
        a: D(p(`المحسوبة تُنفَّذ في توقيت يحدده Vue وقد تُقرأ أكثر من مرة أو لا تُقرأ. تعديل الحالة منها يسبب حلقات تحديث وترتيب غير متوقع، وقد يسبب عدم اتساق في الشاشة. أي أثر جانبي مكانه ${k("watch")} أو معالج حدث.`),
          p(`A computed runs at a time Vue decides and may be read several times or never. Mutating state from it causes update loops, unpredictable ordering and possible inconsistency on screen. Any side effect belongs in ${k("watch")} or an event handler.`)) },
      { lv: "senior", q: D("ما الفرق الدقيق بين computed و watch و watchEffect، ومتى تختار كلًا منها؟", "What exactly separates computed, watch and watchEffect, and when do you choose each?"),
        a: D(p(`${k("computed")} لاشتقاق قيمة نقية تُقرأ (تصريحي وبلا آثار). ${k("watch")} لتنفيذ أثر جانبي استجابة لتغير مصدر محدد، ويعطيك القيمة القديمة والجديدة. ${k("watchEffect")} ينفّذ أثرًا ويتتبع تبعياته تلقائيًا من القراءات داخله. القاعدة: إن أمكن التعبير عنها كاشتقاق فاستعمل computed، وإلا فاستعمل أحد المراقبين.`),
          p(`${k("computed")} derives a pure value that gets read (declarative, no effects). ${k("watch")} runs a side effect in response to a specific source changing, and gives you old and new values. ${k("watchEffect")} runs an effect and tracks its dependencies automatically from the reads inside. The rule: if it can be expressed as a derivation use computed, otherwise use one of the watchers.`)) },
    ],
    refs: [
      vue("guide/essentials/computed.html", "الخصائص المحسوبة", "Computed properties"),
      vue("api/reactivity-core.html#computed", "مرجع computed", "computed API reference"),
    ],
    quiz: [
      Q(`خاصية محسوبة <code>sorted() { return this.items.sort() }</code> تعرض قائمة مرتبة. ما العيب؟`,
        `A computed <code>sorted() { return this.items.sort() }</code> renders a sorted list. What is wrong with it?`,
        [[`لا عيب فيها`, `Nothing is wrong`],
         [`sort تعدّل المصفوفة الأصلية داخل getter فهي أثر جانبي`, `sort mutates the original array inside a getter, which is a side effect`],
         [`sort لا تعمل مع Proxy`, `sort does not work with Proxy`],
         [`computed لا تعيد مصفوفات`, `computed cannot return arrays`]], 1,
        `${k("sort")} تغيّر المصفوفة الأصلية فتسبب تحديثات إضافية. انسخ أولًا: ${k("[...this.items].sort()")}.`,
        `${k("sort")} mutates the source array and triggers extra updates. Copy first: ${k("[...this.items].sort()")}.`),
    ],
  },
  "vue-07": {
    deep: [
      { t: D("v-bind: السمات المنطقية والدمج والاختصارات", "v-bind: boolean attributes, merging and shorthands"),
        html: D(
          p(`${k("v-bind")} يربط سمة بقيمة تعبير. إذا كانت القيمة ${k("null")} أو ${k("undefined")} حُذفت السمة كلها، وللسمات المنطقية مثل ${k("disabled")} تُحذف عند ${k("false")} وتُضاف عند قيمة صادقة. لا تفعل ${k(":disabled=&quot;'false'&quot;")}: السلسلة صادقة فتبقى السمة.`) +
          p(`الصيغة ${k("v-bind=&quot;obj&quot;")} تنشر كل مفاتيح الكائن كسمات، وعند التعارض مع سمة مكتوبة يُحدد الترتيب أيها يفوز (الأحدث في القالب). والصنف والأسلوب يُدمجان مع الثابت ولا يستبدلانه. وفي 3.4 يختصر ${k(":id")} الصيغة ${k(":id=&quot;id&quot;")}.`) + C07 +
          p(`وللمكوّنات: السمات غير المُعلنة كخصائص (props) تنتقل تلقائيًا إلى العنصر الجذر (fallthrough)، وهذا ما يجعل ${k("v-bind=&quot;$attrs&quot;")} مفيدًا لتمريرها إلى عنصر داخلي بدل الجذر.`),
          p(`${k("v-bind")} binds an attribute to an expression value. If the value is ${k("null")} or ${k("undefined")} the whole attribute is removed, and for boolean attributes such as ${k("disabled")} it is removed on ${k("false")} and added on a truthy value. Do not write ${k(":disabled=&quot;'false'&quot;")}: the string is truthy so the attribute stays.`) +
          p(`The form ${k("v-bind=&quot;obj&quot;")} spreads every key of the object as attributes, and when it conflicts with a written attribute the order decides which wins (the later one in the template). Class and style merge with the static ones and do not replace them. In 3.4, ${k(":id")} shortens ${k(":id=&quot;id&quot;")}.`) + C07 +
          p(`For components: attributes not declared as props fall through to the root element automatically, which is why ${k("v-bind=&quot;$attrs&quot;")} is useful to forward them to an inner element instead of the root.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين وضع القيمة مباشرة وبين :attr؟", "What is the difference between writing a value directly and using :attr?"),
        a: D(p(`${k("title=&quot;x&quot;")} تعني النص الحرفي x. أما ${k(":title=&quot;x&quot;")} فتقيّم x كتعبير JavaScript من حالة المكوّن وتحدّث السمة عند تغيرها.`),
          p(`${k("title=&quot;x&quot;")} means the literal text x. ${k(":title=&quot;x&quot;")} evaluates x as a JavaScript expression from component state and updates the attribute when it changes.`)) },
      { lv: "junior", q: D("كيف تتعامل Vue مع السمات المنطقية مثل disabled؟", "How does Vue handle boolean attributes such as disabled?"),
        a: D(p(`إذا كانت القيمة صادقة تُضاف السمة، وإذا كانت ${k("false")} أو ${k("null")} أو ${k("undefined")} تُزال. السلسلة الفارغة تُضيف السمة، تمامًا كالسمة المكتوبة بلا قيمة في HTML.`),
          p(`If the value is truthy the attribute is added, and if it is ${k("false")}, ${k("null")} or ${k("undefined")} it is removed. An empty string adds the attribute, just like an attribute written without a value in HTML.`)) },
      { lv: "mid", q: D("ما الفرق بين السمة (attribute) والخاصية (property) وما دور .prop؟", "What is the difference between an attribute and a property, and what does .prop do?"),
        a: D(p(`السمة تُكتب في HTML، والخاصية تُخزَّن على كائن العنصر. يقرر Vue تلقائيًا الأنسب (مثل ${k("value")} كخاصية)، ويمكنك فرض الخاصية بـ ${k(".prop")} أو السمة بـ ${k(".attr")}. هذا يهم في العناصر المخصصة والخصائص التي لا تقابلها سمة.`),
          p(`An attribute is written in HTML, while a property is stored on the element object. Vue picks the appropriate one automatically (such as ${k("value")} as a property), and you can force a property with ${k(".prop")} or an attribute with ${k(".attr")}. This matters for custom elements and properties with no matching attribute.`)) },
      { lv: "mid", q: D("ماذا يحدث عند استخدام v-bind=\"obj\" مع سمات مكتوبة بجانبه؟", "What happens when you use v-bind=\"obj\" next to explicitly written attributes?"),
        a: D(p(`تُدمج المجموعتان وتفوز الأحدث ترتيبًا في القالب عند تكرار المفتاح (في Vue 3 الترتيب مهم، على عكس Vue 2). أما ${k("class")} و${k("style")} فيُدمجان بدل الاستبدال.`),
          p(`The two sets are merged and the later one in the template wins when a key repeats (in Vue 3 order matters, unlike Vue 2). ${k("class")} and ${k("style")} are merged instead of replaced.`)) },
      { lv: "senior", q: D("كيف تتحكم في تمرير السمات في مكوّن أعاد استخدامه (wrapper) مع بقاء الحماية من التعارض؟", "How do you control attribute forwarding in a wrapper component while avoiding conflicts?"),
        a: D(p(`تعطّل الوراثة التلقائية بـ ${k("inheritAttrs: false")} (أو ${k("defineOptions")}) وتمرر ${k("$attrs")} بنفسك إلى العنصر المقصود، وتفصل المعروف عن المجهول بتصفية المفاتيح. وبهذا تصل ${k("class")} و${k("id")} ومستمعو الأحداث (فهي جزء من ${k("$attrs")} في Vue 3) إلى العنصر الداخلي بدل الجذر.`),
          p(`You turn off automatic inheritance with ${k("inheritAttrs: false")} (or ${k("defineOptions")}) and forward ${k("$attrs")} yourself to the intended element, separating known from unknown by filtering keys. That way ${k("class")}, ${k("id")} and event listeners (part of ${k("$attrs")} in Vue 3) reach the inner element rather than the root.`)) },
    ],
    refs: [
      vue("guide/essentials/template-syntax.html#attribute-bindings", "ربط السمات", "Attribute bindings"),
      vue("guide/components/attrs.html", "السمات المتوارثة Fallthrough Attributes", "Fallthrough attributes"),
    ],
    quiz: [
      Q(`ماذا يُنتج <code>&lt;button :disabled=&quot;&#39;false&#39;&quot;&gt;</code>؟`,
        `What does <code>&lt;button :disabled=&quot;&#39;false&#39;&quot;&gt;</code> produce?`,
        [[`زرًا نشطًا لأن النص false`, `An enabled button because the text is false`],
         [`زرًا معطلًا لأن السلسلة صادقة`, `A disabled button because the string is truthy`],
         [`خطأ تجميع`, `A compile error`],
         [`زرًا بلا سمة disabled ويعرض تحذيرًا`, `A button without disabled and a warning`]], 1,
        `القيمة سلسلة غير فارغة، وهي صادقة، فتُضاف السمة. استخدم المنطقي ${k("false")} بلا علامات اقتباس.`,
        `The value is a non-empty string, which is truthy, so the attribute is added. Use the boolean ${k("false")} without quotes.`),
    ],
  },
  "vue-08": {
    deep: [
      { t: D("v-if أم v-show: كلفة الإنشاء والتبديل والمفاتيح", "v-if or v-show: creation cost, toggling and keys"),
        html: D(
          p(`${k("v-if")} شرطي حقيقي: الكتلة لا تُنشأ ولا يُرسم مكوّنها حتى يصدق الشرط، وعند الكذب تُفكَّك وتُدمَّر معها حالتها ومستمعوها. ${k("v-show")} يترك العنصر دائمًا في الـ DOM ويبدّل ${k("display: none")} فقط، ولا يعمل على ${k("template")} ولا مع ${k("v-else")}.`) +
          p(`القاعدة العملية: تبديل متكرر وكلفة إنشاء عالية يناسبه ${k("v-show")}، وتبديل نادر أو شرط غير محتمل يناسبه ${k("v-if")}. كما أن ${k("v-if")} كسول: لا يُقيَّم المكوّن الابن إن لم يتحقق الشرط.`) + C08 +
          p(`عند التبديل بين عنصرين من النوع نفسه يعيد Vue استخدام العنصر الموجود لتوفير العمل، وتبقى حالته مثل نص حقل الإدخال. أضف ${k("key")} مختلفًا لإجبار إعادة الإنشاء. وفي Vue 3 أولوية ${k("v-if")} أعلى من ${k("v-for")} على العنصر نفسه، لذلك لا تجمعهما بل صفِّ القائمة في خاصية محسوبة.`),
          p(`${k("v-if")} is truly conditional: the block is not created and its component is not rendered until the condition holds, and when it turns false the block is torn down along with its state and listeners. ${k("v-show")} always keeps the element in the DOM and only toggles ${k("display: none")}, and it does not work on ${k("template")} or with ${k("v-else")}.`) +
          p(`Rule of thumb: frequent toggling and expensive creation suit ${k("v-show")}, rare toggling or an unlikely condition suits ${k("v-if")}. Also ${k("v-if")} is lazy: a child component is not evaluated if the condition fails.`) + C08 +
          p(`When switching between two elements of the same type Vue reuses the existing element to save work, and its state such as input text stays. Add a different ${k("key")} to force re-creation. In Vue 3, ${k("v-if")} has higher priority than ${k("v-for")} on the same element, so do not combine them and filter the list in a computed property instead.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق الأساسي بين v-if و v-show؟", "What is the main difference between v-if and v-show?"),
        a: D(p(`${k("v-if")} يضيف العنصر إلى الـ DOM أو يزيله فعليًا، أما ${k("v-show")} فيبقيه ويبدّل ${k("display")} بالأسلوب. الأول أغلى عند التبديل وأرخص عند البداية إن كان الشرط كاذبًا، والثاني عكس ذلك.`),
          p(`${k("v-if")} actually adds the element to or removes it from the DOM, while ${k("v-show")} keeps it and toggles ${k("display")} through style. The first is costlier when toggling and cheaper at startup if the condition is false, and the second is the opposite.`)) },
      { lv: "junior", q: D("كيف تستخدم v-else و v-else-if؟", "How do you use v-else and v-else-if?"),
        a: D(p(`يجب أن يأتي العنصر مباشرة بعد عنصر ${k("v-if")} أو ${k("v-else-if")} دون عناصر بينهما، وإلا لا يتعرف عليه Vue. ويمكن لف عدة عناصر بـ ${k("template")} لتطبيق الشرط عليها بلا عنصر إضافي.`),
          p(`The element must come directly after a ${k("v-if")} or ${k("v-else-if")} element with nothing in between, otherwise Vue does not recognize it. You can wrap several elements in ${k("template")} to apply the condition to them without an extra element.`)) },
      { lv: "mid", q: D("لماذا يبقى نص حقل الإدخال عند التبديل بين عنصرين input بـ v-if/v-else؟", "Why does an input's text persist when switching between two input elements with v-if/v-else?"),
        a: D(p(`لأن Vue يعيد استخدام العنصر نفسه عند اختلاف الخصائص فقط، ويحدّث ما تغيّر، فتبقى قيمة الـ DOM. أضف ${k("key")} فريدًا لكل فرع لتُنشأ عقدة جديدة وتبدأ فارغة.`),
          p(`Because Vue reuses the same element when only attributes differ and patches what changed, so the DOM value stays. Add a unique ${k("key")} per branch so a new node is created and starts empty.`)) },
      { lv: "mid", q: D("لماذا يُنصح بعدم استخدام v-if و v-for على العنصر نفسه؟", "Why is it discouraged to use v-if and v-for on the same element?"),
        a: D(p(`في Vue 3 يُقيَّم ${k("v-if")} أولًا ولا يرى متغير الحلقة، وفي Vue 2 كان العكس، والغموض يسبب أخطاء. الأفضل تصفية البيانات بخاصية محسوبة قبل ${k("v-for")}، أو وضع ${k("v-if")} على ${k("template")} أعلى.`),
          p(`In Vue 3 ${k("v-if")} is evaluated first and cannot see the loop variable, while in Vue 2 it was the opposite, and the ambiguity causes bugs. It is better to filter the data with a computed property before ${k("v-for")}, or to put ${k("v-if")} on an outer ${k("template")}.`)) },
      { lv: "senior", q: D("كيف تقرر بين v-if و v-show و KeepAlive للحفاظ على حالة التبويبات؟", "How do you decide between v-if, v-show and KeepAlive to preserve tab state?"),
        a: D(p(`${k("v-show")} يحفظ الحالة لكنه يبقي كل التبويبات مركّبة من البداية وتعمل خطافاتها، فيرفع كلفة الإقلاع. ${k("v-if")} يوفر الذاكرة لكنه يفقد الحالة عند كل تبديل. ${k("KeepAlive")} حول المكوّن الديناميكي يخزّن النسخ المعطلة ويستدعي ${k("activated")} و${k("deactivated")} مع خيار ${k("max")} للحد من الذاكرة، وهو الأنسب للتبويبات الثقيلة.`),
          p(`${k("v-show")} preserves state but keeps every tab mounted from the start with its hooks running, raising startup cost. ${k("v-if")} saves memory but loses state on every switch. ${k("KeepAlive")} around a dynamic component caches inactive instances and calls ${k("activated")} and ${k("deactivated")}, with a ${k("max")} option to cap memory, and is the best fit for heavy tabs.`)) },
    ],
    refs: [
      vue("guide/essentials/conditional.html", "العرض الشرطي", "Conditional rendering"),
      vue("guide/built-ins/keep-alive.html", "KeepAlive", "KeepAlive"),
    ],
    quiz: [
      Q(`مكوّن ثقيل يُبدَّل إظهاره عشرات المرات في الثانية. ما الأنسب؟`,
        `A heavy component is toggled many times per second. What fits best?`,
        [[`v-if لأنه يوفر الذاكرة`, `v-if because it saves memory`],
         [`v-show لأنه لا يعيد الإنشاء والتفكيك`, `v-show because it avoids repeated creation and teardown`],
         [`v-for بمصفوفة من عنصر واحد`, `v-for over a single-item array`],
         [`إعادة تركيب التطبيق`, `Remounting the app`]], 1,
        `التبديل المتكرر يجعل كلفة الإنشاء والتفكيك في ${k("v-if")} هي الأغلى، بينما ${k("v-show")} يغيّر ${k("display")} فقط.`,
        `With frequent toggling the create/teardown cost of ${k("v-if")} dominates, whereas ${k("v-show")} only changes ${k("display")}.`),
    ],
  },
  "vue-09": {
    deep: [
      { t: D("v-for و key: خوارزمية التحديث وسبب أهمية المفتاح", "v-for and key: the patching algorithm and why keys matter"),
        html: D(
          p(`بدون ${k("key")} يستخدم Vue استراتيجية التحديث في المكان (in-place): يقارن العنصر ذا الموضع i بالعنصر الجديد ذي الموضع نفسه ويحدّث محتواه، وهذا سريع لكنه يخلط الحالة المحلية (نص حقل إدخال، حالة مكوّن ابن) عند إعادة الترتيب أو الإدراج. بوجود ${k("key")} فريد ومستقر يطابق Vue العناصر بالهوية فيحرّكها بدل إعادة كتابتها.`) +
          p(`لا تستخدم الفهرس مفتاحًا إذا تغيّر الترتيب أو أُدرج عنصر أو حُذف من الوسط، ولا تستخدم قيمًا غير ثابتة مثل ${k("Math.random()")} لأنها تدمّر العنصر وتعيد إنشاءه عند كل عرض. المفتاح يجب أن يكون قيمة بدائية (نص أو رقم).`) + C09 +
          p(`${k("v-for")} يعمل على المصفوفات والكائنات والأعداد (من 1) والمُكرِّرات. وعند استخدامه على ${k("template")} يوضع المفتاح على ${k("template")} نفسه. ولتجنب فقد التفاعل لا تعتمد على ترتيب خصائص الكائن في المتصفحات القديمة.`),
          p(`Without a ${k("key")} Vue uses an in-place patch strategy: it compares the item at position i with the new item at the same position and updates its content, which is fast but mixes up local state (input text, child component state) when reordering or inserting. With a unique, stable ${k("key")} Vue matches elements by identity and moves them instead of rewriting them.`) +
          p(`Do not use the index as key if the order changes or an item is inserted or removed in the middle, and do not use unstable values such as ${k("Math.random()")} because they destroy and recreate the element on every render. The key must be a primitive (string or number).`) + C09 +
          p(`${k("v-for")} works on arrays, objects, numbers (from 1) and iterables. When used on ${k("template")} the key goes on the ${k("template")} itself. And do not rely on object property order in older browsers.`)) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نضع key مع v-for؟", "Why do we add a key with v-for?"),
        a: D(p(`لإعطاء كل عنصر هوية ثابتة فيستطيع Vue تحريك العناصر وتحديثها بدقة عند تغيير القائمة بدل إعادة استخدام العناصر حسب الموضع. بدونها قد تظهر أخطاء مثل بقاء نص مدخل في العنصر الخطأ بعد الحذف.`),
          p(`To give each item a stable identity so Vue can move and update items precisely when the list changes instead of reusing elements by position. Without it, bugs appear such as an input's text staying on the wrong item after a deletion.`)) },
      { lv: "junior", q: D("كيف تكرر على كائن وعلى عدد؟", "How do you iterate over an object and over a number?"),
        a: D(p(`للكائن ${k("v-for=&quot;(value, key, index) in obj&quot;")} يعطيك القيمة ثم المفتاح ثم الفهرس. وللعدد ${k("v-for=&quot;n in 5&quot;")} يعدّ من 1 إلى 5. وفي المصفوفة ${k("(item, index) in items")}.`),
          p(`For an object ${k("v-for=&quot;(value, key, index) in obj&quot;")} gives the value, then the key, then the index. For a number ${k("v-for=&quot;n in 5&quot;")} counts from 1 to 5. For an array it is ${k("(item, index) in items")}.`)) },
      { lv: "mid", q: D("ما المشكلة في استخدام الفهرس كمفتاح؟", "What is the problem with using the index as a key?"),
        a: D(p(`الفهرس يتغير للعناصر عند الإدراج والحذف وإعادة الترتيب، فيطابق Vue عناصر خطأ ويحدّثها بدل تحريكها، فتتسرب الحالة المحلية بين العناصر ويقل الأداء. يصلح فقط للقوائم الثابتة التي لا تتغير بنيتها.`),
          p(`The index changes for items on insertion, deletion and reordering, so Vue matches the wrong elements and patches them instead of moving them, leaking local state between items and hurting performance. It is only fine for static lists whose structure never changes.`)) },
      { lv: "mid", q: D("هل يكتشف Vue تعديل عنصر بالفهرس أو تغيير الطول؟", "Does Vue detect setting an item by index or changing the length?"),
        a: D(p(`نعم في Vue 3 لأن الاعتراض يتم بـ Proxy: ${k("arr[5] = x")} و${k("arr.length = 0")} يُكتشفان. (في Vue 2 كان يلزم ${k("Vue.set")} أو ${k("splice")}). ما لا يُكتشف هو تعديل مصفوفة خام خارج الـ Proxy.`),
          p(`Yes in Vue 3 because interception is done with a Proxy: ${k("arr[5] = x")} and ${k("arr.length = 0")} are detected. (In Vue 2 you needed ${k("Vue.set")} or ${k("splice")}.) What is not detected is mutating a raw array outside the Proxy.`)) },
      { lv: "senior", q: D("كيف تحسّن عرض قائمة من عشرات الآلاف من العناصر؟", "How do you optimize rendering a list of tens of thousands of items?"),
        a: D(p(`أولًا قلّل ما يُرسم بالتمرير الافتراضي (virtual scrolling) أو الترقيم. ثانيًا استخدم ${k("shallowRef")} للمصفوفة الكبيرة التي تُستبدل بالكامل لتفادي تغليف كل عنصر بـ Proxy. ثالثًا أبقِ ${k("key")} مستقرًا، وفكّر في ${k("v-memo")} للعناصر التي نادرًا ما تتغير. رابعًا تجنب تمرير كائنات جديدة كخصائص لكل صف عند كل عرض.`),
          p(`First reduce what is drawn with virtual scrolling or pagination. Second use ${k("shallowRef")} for a large array that is replaced wholesale to avoid wrapping every item in a Proxy. Third keep ${k("key")} stable and consider ${k("v-memo")} for rarely changing rows. Fourth avoid passing fresh objects as props to each row on every render.`)) },
    ],
    refs: [
      vue("guide/essentials/list.html", "عرض القوائم", "List rendering"),
      vue("api/built-in-directives.html#v-memo", "مرجع v-memo", "v-memo reference"),
    ],
    quiz: [
      Q(`قائمة بـ <code>:key=&quot;i&quot;</code> (الفهرس) في كل صف حقل إدخال. تحذف الصف الأول. ما الغالب حدوثه؟`,
        `A list with <code>:key=&quot;i&quot;</code> (the index) has an input in each row. You delete the first row. What most likely happens?`,
        [[`تبقى النصوص المكتوبة في مواضعها فتبدو منسوبة لصفوف غير صفوفها`, `Typed text stays at its position so it appears attached to the wrong rows`],
         [`تُنقل النصوص مع صفوفها بدقة`, `Text moves with its rows exactly`],
         [`يرمي Vue خطأ`, `Vue throws an error`],
         [`تُمسح كل الحقول`, `All fields are cleared`]], 0,
        `مفتاح الفهرس لا يميز الصفوف، فيحدّث Vue العناصر في أماكنها وتبقى قيم الـ DOM في مواضعها. استخدم معرّفًا ثابتًا مثل ${k("item.id")}.`,
        `An index key does not identify rows, so Vue patches elements in place and the DOM values stay at their positions. Use a stable id such as ${k("item.id")}.`),
    ],
  },
  "vue-10": {
    deep: [
      { t: D("v-on: المعدِّلات والترتيب وكيف يُترجم المعالج", "v-on: modifiers, order and how a handler is compiled"),
        html: D(
          p(`المعدِّلات تُنفَّذ بالترتيب الذي تُكتب به، لذا ${k("@click.prevent.self")} يمنع السلوك الافتراضي لأي نقر ثم يتحقق من الهدف، بينما ${k("@click.self.prevent")} يمنعه عند نقر العنصر نفسه فقط. ${k(".stop")} يوقف الانتشار، ${k(".capture")} يستمع في مرحلة الالتقاط، ${k(".once")} ينفذ مرة، و${k(".passive")} يعد المتصفح بألا يستدعي ${k("preventDefault")} فيحسّن سلاسة التمرير.`) +
          p(`لا تجمع ${k(".passive")} مع ${k(".prevent")} فالأول يعد بعدم المنع. ولمعدّلات المفاتيح مثل ${k(".enter")} و${k(".ctrl")} و${k(".exact")} تحكم بالتركيبات، ويمكنك استخدام أسماء المفاتيح بصيغة kebab مثل ${k(".page-down")}.`) + C10 +
          p(`المعالج المضمَّن (inline) مثل ${k("count++")} يُحوَّل إلى دالة تُنشأ مع كل عرض، ومرجع الدالة يبقى ثابتًا. وللمكوّنات: الحدث المخصص المعلن بـ ${k("emits")} لا ينتشر كحدث DOM.`),
          p(`Modifiers run in the order you write them, so ${k("@click.prevent.self")} prevents the default for any click and then checks the target, while ${k("@click.self.prevent")} prevents it only for clicks on the element itself. ${k(".stop")} stops propagation, ${k(".capture")} listens in the capture phase, ${k(".once")} fires once, and ${k(".passive")} promises the browser not to call ${k("preventDefault")}, which improves scrolling smoothness.`) +
          p(`Do not combine ${k(".passive")} with ${k(".prevent")}, since the first promises not to prevent. Key modifiers such as ${k(".enter")}, ${k(".ctrl")} and ${k(".exact")} control combinations, and you can use kebab-case key names such as ${k(".page-down")}.`) + C10 +
          p(`An inline handler such as ${k("count++")} is compiled into a function created on each render, while a method reference stays stable. For components: a custom event declared with ${k("emits")} does not propagate like a DOM event.`)) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تمنع إرسال النموذج وإعادة تحميل الصفحة؟", "How do you stop a form from submitting and reloading the page?"),
        a: D(p(`استخدم ${k("@submit.prevent=&quot;save&quot;")} وهو اختصار لاستدعاء ${k("event.preventDefault()")} داخل المعالج. هكذا يبقى المعالج مركزًا على المنطق دون شيفرة تتعامل مع الحدث نفسه.`),
          p(`Use ${k("@submit.prevent=&quot;save&quot;")}, a shortcut for calling ${k("event.preventDefault()")} inside the handler. That way the handler stays focused on logic without code dealing with the event itself.`)) },
      { lv: "junior", q: D("كيف تصل إلى كائن الحدث في معالج مضمَّن؟", "How do you access the event object in an inline handler?"),
        a: D(p(`استخدم المتغير الخاص ${k("$event")} كوسيط: ${k("@click=&quot;add(item, $event)&quot;")}. أو اكتب دالة سهمية مضمنة ${k("(e) =&gt; add(item, e)")}. وعند تمرير اسم الدالة فقط يصلها الحدث تلقائيًا.`),
          p(`Use the special variable ${k("$event")} as an argument: ${k("@click=&quot;add(item, $event)&quot;")}. Or write an inline arrow ${k("(e) =&gt; add(item, e)")}. When you pass only the function name the event reaches it automatically.`)) },
      { lv: "mid", q: D("ما فائدة .passive وما خطأ جمعه مع .prevent؟", "What is .passive for and what is wrong with combining it with .prevent?"),
        a: D(p(`${k(".passive")} يخبر المتصفح بأن المعالج لن يمنع السلوك الافتراضي، فلا ينتظره قبل التمرير، وهذا يحسّن أداء ${k("scroll")} و${k("touchmove")}. جمعه مع ${k(".prevent")} تناقض: المتصفح يتجاهل المنع ويعرض تحذيرًا.`),
          p(`${k(".passive")} tells the browser the handler will not prevent the default behavior, so it does not wait for it before scrolling, which improves ${k("scroll")} and ${k("touchmove")} performance. Combining it with ${k(".prevent")} is contradictory: the browser ignores the prevention and shows a warning.`)) },
      { lv: "mid", q: D("متى يفيد .exact؟", "When is .exact useful?"),
        a: D(p(`عندما تريد تفعيل المعالج عند ضغط تركيبة محددة فقط. ${k("@click.ctrl")} ينفذ حتى لو ضُغط معه Shift، أما ${k("@click.ctrl.exact")} فلا ينفذ إلا والمفتاح ${k("ctrl")} وحده مضغوط، و${k("@click.exact")} عند غياب أي مفتاح معدِّل.`),
          p(`When you want the handler to fire for one specific combination only. ${k("@click.ctrl")} fires even if Shift is also pressed, while ${k("@click.ctrl.exact")} fires only when ${k("ctrl")} alone is pressed, and ${k("@click.exact")} when no modifier key is pressed.`)) },
      { lv: "senior", q: D("كيف تدير مستمعي الأحداث على window و document بلا تسريب في المكوّنات؟", "How do you manage window and document listeners in components without leaks?"),
        a: D(p(`القالب يسجل مستمعيه ويزيلهم تلقائيًا، لكن ${k("window.addEventListener")} يدوي لا يُزال تلقائيًا. سجّله في ${k("mounted")} (أو ${k("onMounted")}) وأزله في ${k("beforeUnmount")} بالمرجع نفسه، أو لُفّه في composable يستخدم ${k("onScopeDispose")}. وبالنسبة لتدفق الأحداث الكثيف خفِّض التكرار بـ throttle وفعّل ${k("passive")}.`),
          p(`The template registers and removes its own listeners automatically, but a manual ${k("window.addEventListener")} is not removed for you. Register it in ${k("mounted")} (or ${k("onMounted")}) and remove it in ${k("beforeUnmount")} with the same reference, or wrap it in a composable that uses ${k("onScopeDispose")}. For high-frequency events reduce the rate with throttle and enable ${k("passive")}.`)) },
    ],
    refs: [
      vue("guide/essentials/event-handling.html", "معالجة الأحداث", "Event handling"),
      vue("api/built-in-directives.html#v-on", "مرجع v-on", "v-on reference"),
    ],
    quiz: [
      Q(`أي ترتيب يمنع السلوك الافتراضي فقط عند النقر على الوسم نفسه لا على أبنائه؟`,
        `Which order prevents the default only when the element itself is clicked, not its children?`,
        [[`<code>@click.prevent.self</code>`, `<code>@click.prevent.self</code>`],
         [`<code>@click.self.prevent</code>`, `<code>@click.self.prevent</code>`],
         [`<code>@click.once.stop</code>`, `<code>@click.once.stop</code>`],
         [`<code>@click.capture</code>`, `<code>@click.capture</code>`]], 1,
        `المعدِّلات تُنفَّذ بالترتيب: ${k(".self")} يتحقق من الهدف أولًا، فلا يصل ${k(".prevent")} عند نقر ابن.`,
        `Modifiers run in order: ${k(".self")} checks the target first, so ${k(".prevent")} is not reached when a child is clicked.`),
    ],
  },
  "vue-11": {
    deep: [
      { t: D("v-model: السكر النحوي وسلوك أنواع الحقول", "v-model: the syntactic sugar and behavior per input type"),
        html: D(
          p(`${k("v-model")} على ${k("input")} نصي اختصار لـ ${k(":value")} مع ${k("@input")}. لكن Vue يختار الخاصية والحدث حسب نوع العنصر: ${k("value")} مع ${k("input")} للنص، و${k("checked")} مع ${k("change")} لمربع الاختيار، و${k("value")} مع ${k("change")} للقائمة المنسدلة. ولمربعات اختيار متعددة بنفس النموذج تصبح القيمة مصفوفة.`) +
          p(`المعدِّلات: ${k(".lazy")} يزامن عند ${k("change")} بدل ${k("input")}، و${k(".number")} يحوّل النص إلى رقم عند الإمكان، و${k(".trim")} يزيل المسافات. وv-model يتجاهل القيمة الابتدائية المكتوبة في السمة ${k("value")}، فالحالة هي مصدر الحقيقة. كما أنه لا يحدّث أثناء تركيب IME (الكتابة الصينية مثلًا) حتى يكتمل الإدخال.`) + C11 +
          p(`على المكوّنات يصبح ${k("v-model")} الخاصية ${k("modelValue")} والحدث ${k("update:modelValue")}، ومنذ 3.4 يوجد ${k("defineModel")} الذي يعلن الاثنين ويرجع ref قابلًا للكتابة.`),
          p(`${k("v-model")} on a text ${k("input")} is shorthand for ${k(":value")} plus ${k("@input")}. But Vue picks the property and event by element type: ${k("value")} with ${k("input")} for text, ${k("checked")} with ${k("change")} for a checkbox, and ${k("value")} with ${k("change")} for a select. For several checkboxes bound to the same model the value becomes an array.`) +
          p(`Modifiers: ${k(".lazy")} syncs on ${k("change")} instead of ${k("input")}, ${k(".number")} converts text to a number when possible, and ${k(".trim")} strips whitespace. v-model ignores the initial value written in the ${k("value")} attribute, since state is the source of truth. It also does not update during IME composition (Chinese input, for example) until the input is complete.`) + C11 +
          p(`On components ${k("v-model")} becomes the prop ${k("modelValue")} and the event ${k("update:modelValue")}, and since 3.4 ${k("defineModel")} declares both and returns a writable ref.`)) },
    ],
    interview: [
      { lv: "junior", q: D("ما هو v-model وماذا يختصر؟", "What is v-model and what does it shorten?"),
        a: D(p(`ربط ثنائي الاتجاه بين حقل نموذج وحالة. يختصر ربط القيمة (${k(":value")}) والاستماع للحدث (${k("@input")}) وتحديث الحالة منه. تغيير الحالة يحدّث الحقل، وكتابة المستخدم تحدّث الحالة.`),
          p(`Two-way binding between a form field and state. It shortens binding the value (${k(":value")}), listening for the event (${k("@input")}) and updating state from it. Changing state updates the field, and user typing updates state.`)) },
      { lv: "junior", q: D("متى أستخدم .lazy و .number و .trim؟", "When do I use .lazy, .number and .trim?"),
        a: D(p(`${k(".lazy")} لتقليل التحديث إلى لحظة مغادرة الحقل أو تأكيده، ${k(".number")} حين تريد رقمًا لا نصًا (يرجع النص الأصلي إن تعذر التحويل)، ${k(".trim")} لتنظيف المسافات الزائدة من الإدخال قبل الحفظ.`),
          p(`${k(".lazy")} to limit updates to when the field is left or confirmed, ${k(".number")} when you want a number rather than text (the original text is kept if conversion fails), ${k(".trim")} to clean extra whitespace from input before saving.`)) },
      { lv: "mid", q: D("كيف يعمل v-model مع مربعات اختيار متعددة وأزرار الاختيار؟", "How does v-model work with multiple checkboxes and radio buttons?"),
        a: D(p(`مربعات الاختيار المرتبطة بنفس متغير مصفوفة تضيف قيمة ${k("value")} أو تزيلها منه. أزرار الراديو المرتبطة بنفس المتغير تضبط قيمة واحدة. ومربع اختيار واحد يعمل بمنطقي، ويمكن استخدام ${k(":true-value")} و${k(":false-value")} لقيم مخصصة.`),
          p(`Checkboxes bound to the same array variable add or remove their ${k("value")} from it. Radio buttons bound to the same variable set a single value. A single checkbox works with a boolean, and ${k(":true-value")} and ${k(":false-value")} allow custom values.`)) },
      { lv: "mid", q: D("كيف تبني مكوّن إدخال يدعم v-model؟", "How do you build an input component that supports v-model?"),
        a: D(p(`تعلن خاصية ${k("modelValue")} وتطلق ${k("update:modelValue")} عند التغيير. في 3.4+ استخدم ${k("const model = defineModel()")} وربط ${k("v-model=&quot;model&quot;")} بالحقل الداخلي. ولأكثر من نموذج استخدم وسيطًا مسمى مثل ${k("v-model:title")}.`),
          p(`You declare a ${k("modelValue")} prop and emit ${k("update:modelValue")} on change. In 3.4+ use ${k("const model = defineModel()")} and bind ${k("v-model=&quot;model&quot;")} to the inner field. For more than one model use a named argument such as ${k("v-model:title")}.`)) },
      { lv: "senior", q: D("ما مشكلات v-model مع IME و عدد الأحداث وكيف تتعامل مع التحقق أثناء الكتابة؟", "What issues does v-model have with IME and event frequency, and how do you handle validation while typing?"),
        a: D(p(`أثناء IME لا يحدّث ${k("v-model")} الحالة حتى انتهاء التركيب، فإن احتجت تحديثًا لحظيًا فاستمع إلى ${k("@input")} مع ${k(":value")} يدويًا. كل ضغطة مفتاح تطلق تحديثًا، فللحقول المكلفة (بحث على الشبكة) أخّر الاستعلام بـ debounce على watcher أو استخدم ${k(".lazy")}. وللتحقق: لا تعرض الخطأ قبل أن يلمس المستخدم الحقل، وافصل القيمة الخام عن المنظَّفة بخاصية محسوبة.`),
          p(`During IME, ${k("v-model")} does not update state until composition ends, so if you need instant updates listen to ${k("@input")} with ${k(":value")} manually. Each keystroke fires an update, so for costly fields (network search) delay the query with a debounced watcher or use ${k(".lazy")}. For validation: do not show an error before the user touches the field, and separate the raw value from the sanitized one with a computed property.`)) },
    ],
    refs: [
      vue("guide/essentials/forms.html", "ربط مدخلات النماذج", "Form input bindings"),
      vue("guide/components/v-model.html", "v-model على المكوّنات", "Component v-model"),
    ],
    quiz: [
      Q(`نموذج فيه <code>&lt;input type=&quot;number&quot; v-model=&quot;age&quot;&gt;</code> وقيمة ابتدائية <code>age: 0</code>. بعد كتابة 12، ما نوع <code>age</code>؟`,
        `A form has <code>&lt;input type=&quot;number&quot; v-model=&quot;age&quot;&gt;</code> with initial <code>age: 0</code>. After typing 12, what is the type of <code>age</code>?`,
        [[`نص دائمًا`, `Always a string`],
         [`رقم لأن Vue يطبّق .number تلقائيًا على type=number`, `A number because Vue applies .number automatically on type=number`],
         [`undefined`, `undefined`],
         [`كائن Proxy`, `A Proxy object`]], 1,
        `عند ${k("type=&quot;number&quot;")} يحوّل Vue القيمة إلى رقم تلقائيًا كأنك كتبت ${k(".number")}. أما على حقل نصي عادي فتبقى سلسلة.`,
        `With ${k("type=&quot;number&quot;")} Vue converts the value to a number automatically as if you had written ${k(".number")}. On a plain text field it stays a string.`),
    ],
  },
};
