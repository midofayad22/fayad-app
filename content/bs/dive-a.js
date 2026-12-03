// Deep-dive layer for the Bootstrap 5 track, lessons 01-10 (see content/_deep.js). Original explanations; references point to primary documentation (Bootstrap 5.3).
import { D, Q } from "../_deep.js";

const B = "https://getbootstrap.com/docs/5.3/";
const M = "https://developer.mozilla.org/en-US/docs/Web/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;

export const DEEP = {
  "bs-01": {
    deep: [
      { t: D("ماذا يفعل ملف Bootstrap فعلًا داخل الصفحة", "What the Bootstrap files actually do inside the page"),
        html: D(
          `<p>Bootstrap ملفان: CSS يحوي فئات المكوّنات والأدوات و«Reboot» (طبقة تطبيع تضبط <code>box-sizing: border-box</code> وهوامش العناوين)، وJS يحوي المكوّنات التفاعلية. الملف <code>bootstrap.bundle.min.js</code> يضم مكتبة Popper اللازمة للقوائم المنسدلة والتلميحات، أما <code>bootstrap.min.js</code> وحده فيحتاج أن تضيف Popper بنفسك.</p>${pre(`<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="bootstrap.min.css">
</head>
<body>
  <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#m">فتح</button>
  <script src="bootstrap.bundle.min.js"></script>
</body></html>`)}<p>الألوان والمسافات مخزّنة في متغيرات CSS على <code>:root</code> بالبادئة <code>--bs-</code>. أما واجهة <code>data-bs-*</code> فتعمل عبر مستمع أحداث واحد مفوَّض على <code>document</code>، لذلك تعمل أيضًا على عناصر تُضاف لاحقًا بالـ JS دون إعادة تهيئة.</p>`,
          `<p>Bootstrap ships as two files: a CSS file with component classes, utilities and "Reboot" (a normalizing layer that sets <code>box-sizing: border-box</code> and heading margins), and a JS file with the interactive components. <code>bootstrap.bundle.min.js</code> includes the Popper library needed by dropdowns and tooltips, while plain <code>bootstrap.min.js</code> expects you to load Popper yourself.</p>${pre(`<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="bootstrap.min.css">
</head>
<body>
  <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#m">Open</button>
  <script src="bootstrap.bundle.min.js"></script>
</body></html>`)}<p>Colors and spacing live in CSS variables on <code>:root</code> with the <code>--bs-</code> prefix. The <code>data-bs-*</code> API works through a single delegated event listener on <code>document</code>, so it also works for elements added later by JavaScript with no re-initialization.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نضيف وسم <code>viewport</code> عند استخدام Bootstrap؟", "Why add the <code>viewport</code> meta tag when using Bootstrap?"),
        a: D("<p>بدونه تعرض متصفحات الجوال الصفحة بعرض افتراضي يقارب 980px ثم تصغّرها، فلا تنطبق استعلامات الوسائط الصغيرة أبدًا ويفقد تصميم mobile-first معناه.</p>", "<p>Without it mobile browsers lay the page out at a default width of about 980px and then scale it down, so the small-screen media queries never apply and the mobile-first design loses its point.</p>") },
      { lv: "junior", q: D("ما الفرق بين <code>bootstrap.bundle.min.js</code> و <code>bootstrap.min.js</code>؟", "What is the difference between <code>bootstrap.bundle.min.js</code> and <code>bootstrap.min.js</code>?"),
        a: D("<p>الحزمة (bundle) تتضمن Popper المسؤول عن تموضع القوائم والتلميحات والـ popovers. الملف المنفرد لا يتضمنه، فتعمل مكوّنات مثل Modal و Collapse لكن Dropdown و Tooltip تحتاجان Popper منفصلة.</p>", "<p>The bundle includes Popper, which positions dropdowns, tooltips and popovers. The standalone file does not, so Modal and Collapse work but Dropdown and Tooltip need a separately loaded Popper.</p>") },
      { lv: "mid", q: D("كيف تعمل واجهة <code>data-bs-*</code> دون كتابة JavaScript؟", "How does the <code>data-bs-*</code> API work without writing JavaScript?"),
        a: D("<p>يسجّل Bootstrap مستمعات مفوَّضة على <code>document</code> لأحداث مثل <code>click.bs.collapse.data-api</code>. عند النقر يتحقق من وجود <code>data-bs-toggle</code> على الهدف أو أقرب أب، فيقرأ <code>data-bs-target</code> وينشئ النسخة عبر <code>getOrCreateInstance</code>. التفويض هو ما يجعلها تعمل على العناصر الديناميكية.</p>", "<p>Bootstrap registers delegated listeners on <code>document</code> for events like <code>click.bs.collapse.data-api</code>. On a click it checks for <code>data-bs-toggle</code> on the target or its closest ancestor, reads <code>data-bs-target</code> and creates the instance through <code>getOrCreateInstance</code>. Delegation is why it works on dynamic elements.</p>") },
      { lv: "senior", q: D("متى تنصح بعدم استخدام Bootstrap الجاهز كما هو؟", "When would you advise against using stock Bootstrap as is?"),
        a: D("<p>حين يكون للمشروع نظام تصميم خاص بقيم مختلفة، أو حين يهم حجم الحزمة. الحل ليس التخلي بالضرورة: يمكن استيراد Sass جزئيًا، وتجاوز متغيرات <code>$</code> قبل الاستيراد، أو استخدام متغيرات CSS في وقت التشغيل، بدل كتابة تجاوزات طويلة بـ <code>!important</code>.</p>", "<p>When the project has its own design system with different values, or bundle size matters. The answer is not always to drop it: import Sass partially, override <code>$</code> variables before the import, or use runtime CSS variables, instead of piling on long <code>!important</code> overrides.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "getting-started/introduction/", t: D("البدء مع Bootstrap", "Getting started with Bootstrap") },
      { s: "DOCS", u: B + "getting-started/javascript/", t: D("JavaScript في Bootstrap", "Bootstrap JavaScript") },
      { s: "MDN", u: M + "HTML/Viewport_meta_tag", t: D("وسم viewport", "Viewport meta tag") },
    ],
    quiz: [
      Q("صفحتك بلا وسم <code>viewport</code> وفيها <code>col-12 col-md-6</code>. على هاتف عرضه 400px، ماذا تتوقع؟", "Your page has no <code>viewport</code> meta tag and uses <code>col-12 col-md-6</code>. On a 400px phone, what do you expect?",
        [["عمودان بنصف العرض لأن الصفحة تُعرض بعرض تخطيط يقارب 980px", "Two half-width columns, because the layout width is about 980px"], ["عمود واحد بعرض كامل لأن الهاتف صغير", "One full-width column because the phone is small"], ["لا يُحمَّل Bootstrap على الجوال", "Bootstrap does not load on mobile"], ["تفشل الصفحة بخطأ JavaScript", "The page fails with a JavaScript error"]], 0,
        "نقطة md تُقاس على عرض نافذة التخطيط، وبلا وسم viewport يكون عرضها نحو 980px، فتنطبق md ويظهر عمودان مصغّران.",
        "The md breakpoint is measured against the layout viewport, which is about 980px without the meta tag, so md applies and two shrunken columns appear."),
      Q("حمّلت <code>bootstrap.min.js</code> فقط دون Popper. أي مكوّن سيتعطل؟", "You loaded only <code>bootstrap.min.js</code> with no Popper. Which component breaks?",
        [["Collapse", "Collapse"], ["Modal", "Modal"], ["Dropdown", "Dropdown"], ["Alert", "Alert"]], 2,
        "Dropdown يعتمد على Popper لحساب موضع القائمة، أما Collapse و Modal و Alert فلا تحتاجه.",
        "Dropdown depends on Popper to place its menu; Collapse, Modal and Alert do not need it."),
    ],
  },

  "bs-02": {
    deep: [
      { t: D("كيف يحسب Bootstrap عرض الحاوية ونقاط التوقف", "How Bootstrap computes container width and breakpoints"),
        html: D(
          `<p>نقاط التوقف مبنية على <code>min-width</code> (mobile-first): sm=576 وmd=768 وlg=992 وxl=1200 وxxl=1400 بكسل. الفئة <code>.container</code> تأخذ <code>width: 100%</code> ثم يُضاف لها <code>max-width</code> عند كل نقطة: 540 ثم 720 ثم 960 ثم 1140 ثم 1320. والحشوة الجانبية تأتي من <code>--bs-gutter-x</code> أي نصف 1.5rem لكل جانب.</p>${pre(`.container {
  width: 100%;
  padding-inline: calc(var(--bs-gutter-x) * .5);
  margin-inline: auto;
}
@media (min-width: 768px) { .container { max-width: 720px; } }`)}<p>الحاويات الجزئية مثل <code>.container-lg</code> تبقى بعرض 100% حتى تلك النقطة ثم تتصرف كحاوية عادية. وعند الحاجة إلى حد أعلى في <code>max-width</code> يستخدم Bootstrap قيمة تنقص <code>0.02px</code> (مثل 767.98px) لتفادي تداخل النقطتين عند أحجام شاشات كسرية.</p>`,
          `<p>Breakpoints are built on <code>min-width</code> (mobile-first): sm=576, md=768, lg=992, xl=1200 and xxl=1400 pixels. <code>.container</code> gets <code>width: 100%</code> and then a <code>max-width</code> at each breakpoint: 540, 720, 960, 1140, then 1320. Side padding comes from <code>--bs-gutter-x</code>, half of 1.5rem on each side.</p>${pre(`.container {
  width: 100%;
  padding-inline: calc(var(--bs-gutter-x) * .5);
  margin-inline: auto;
}
@media (min-width: 768px) { .container { max-width: 720px; } }`)}<p>Partial containers such as <code>.container-lg</code> stay 100% wide until that breakpoint and then behave like a normal container. When a <code>max-width</code> query is needed, Bootstrap subtracts <code>0.02px</code> (for example 767.98px) so two breakpoints never overlap on fractional screen sizes.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>.container</code> و <code>.container-fluid</code>؟", "What is the difference between <code>.container</code> and <code>.container-fluid</code>?"),
        a: D("<p>الأولى لها عرض أقصى ثابت يتغير عند كل نقطة توقف وتتمركز بهوامش تلقائية، والثانية بعرض 100% دائمًا في كل الأحجام.</p>", "<p>The first has a fixed maximum width that changes at each breakpoint and is centered with auto margins; the second is always 100% wide at every size.</p>") },
      { lv: "junior", q: D("ماذا تعني عبارة mobile-first في Bootstrap؟", "What does mobile-first mean in Bootstrap?"),
        a: D("<p>الأنماط الأساسية بلا لاحقة تستهدف أصغر شاشة، وتُضاف اللواحق <code>sm</code> و <code>md</code> وغيرها بـ <code>min-width</code> لتتراكم على ما قبلها صعودًا، فنكتب الأقل عند الأصغر ونضيف عند التوسع.</p>", "<p>The unprefixed styles target the smallest screen, and the <code>sm</code>, <code>md</code> and similar prefixes use <code>min-width</code> to layer on top of the previous ones going up, so you write the minimum for small screens and add as space grows.</p>") },
      { lv: "mid", q: D("لماذا لا يتجاوز <code>.container</code> عرض 720px عند شاشة 800px رغم أن الشاشة أوسع؟", "Why is <code>.container</code> capped at 720px on an 800px screen even though the screen is wider?"),
        a: D("<p>لأن الشاشة بين md (768) و lg (992) فتنطبق قاعدة <code>max-width: 720px</code>، والباقي هوامش تلقائية على الجانبين. العرض المحسوب يشمل الحشوة لأن <code>box-sizing: border-box</code>.</p>", "<p>Because the screen sits between md (768) and lg (992), so <code>max-width: 720px</code> applies and the rest becomes auto margins on both sides. The computed width includes padding because of <code>box-sizing: border-box</code>.</p>") },
      { lv: "senior", q: D("كيف تضيف نقطة توقف مخصصة أو تغيّر القيم الافتراضية؟", "How do you add a custom breakpoint or change the defaults?"),
        a: D("<p>في Sass تعيد تعريف الخريطة <code>$grid-breakpoints</code> قبل استيراد Bootstrap، وتعدّل <code>$container-max-widths</code> بما يتوافق معها، ثم يُنتج المترجم كل الفئات المتجاوبة تلقائيًا. لا يمكن تغييرها من CSS وقت التشغيل لأن استعلامات الوسائط لا تقبل <code>var()</code>.</p>", "<p>In Sass you redefine the <code>$grid-breakpoints</code> map before importing Bootstrap and adjust <code>$container-max-widths</code> to match, and the compiler generates every responsive class automatically. You cannot change them from runtime CSS because media queries do not accept <code>var()</code>.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "layout/containers/", t: D("الحاويات", "Containers") },
      { s: "DOCS", u: B + "layout/breakpoints/", t: D("نقاط التوقف", "Breakpoints") },
      { s: "MDN", u: M + "CSS/CSS_media_queries/Using_media_queries", t: D("استعلامات الوسائط", "Using media queries") },
    ],
    quiz: [
      Q("عرض النافذة 900px وأنت تستخدم <code>.container-lg</code>. ما عرض الحاوية؟", "The window is 900px wide and you use <code>.container-lg</code>. What is the container width?",
        [["960px", "960px"], ["720px", "720px"], ["100% من عرض النافذة", "100% of the window width"], ["1140px", "1140px"]], 2,
        "اللاحقة lg تبدأ عند 992px، وقبلها تبقى الحاوية بعرض 100%.",
        "The lg suffix starts at 992px; before that the container stays 100% wide."),
      Q("أي استعلام يمثل «أصغر من md» كما يولّده Bootstrap؟", "Which query represents \"below md\" as Bootstrap generates it?",
        [["(max-width: 768px)", "(max-width: 768px)"], ["(max-width: 767.98px)", "(max-width: 767.98px)"], ["(min-width: 767px)", "(min-width: 767px)"], ["(width < 576px)", "(width < 576px)"]], 1,
        "يطرح Bootstrap 0.02px من الحد الأعلى حتى لا تتداخل النقطتان عند عرض 768px بالضبط.",
        "Bootstrap subtracts 0.02px from the upper bound so the two ranges never overlap at exactly 768px."),
    ],
  },

  "bs-03": {
    deep: [
      { t: D("آلية الشبكة: flex وهوامش سالبة وحشوات", "How the grid works: flex, negative margins and padding"),
        html: D(
          `<p>الصف <code>.row</code> هو حاوية flex بخاصية <code>flex-wrap: wrap</code>، ويعطي هامشًا جانبيًا سالبًا بقدر نصف المجرى، بينما يأخذ كل ابن مباشر حشوة جانبية بنصف المجرى ليبقى المحتوى متراصفًا مع حافة الحاوية. العمود يُعرّف بـ <code>flex</code> و <code>width</code>:</p>${pre(`.row > * {
  flex-shrink: 0;
  width: 100%;
  max-width: 100%;
  padding-inline: calc(var(--bs-gutter-x) * .5);
}
.col    { flex: 1 0 0%; }
.col-6  { flex: 0 0 auto; width: 50%; }
.col-auto { flex: 0 0 auto; width: auto; }`)}<p>الأعمدة بلا رقم (<code>.col</code>) تقتسم المساحة المتبقية بالتساوي، والمجموع 12 وحدة. إذا تجاوز مجموع الأعمدة 12 في السطر فإن العمود الزائد يلتف كاملًا إلى السطر التالي بسبب <code>flex-wrap</code>، وليس هذا خطأ بل سلوك مقصود.</p>`,
          `<p><code>.row</code> is a flex container with <code>flex-wrap: wrap</code>. It gets a negative side margin of half a gutter, while every direct child gets side padding of half a gutter so the content lines up with the container edge. A column is defined through <code>flex</code> and <code>width</code>:</p>${pre(`.row > * {
  flex-shrink: 0;
  width: 100%;
  max-width: 100%;
  padding-inline: calc(var(--bs-gutter-x) * .5);
}
.col    { flex: 1 0 0%; }
.col-6  { flex: 0 0 auto; width: 50%; }
.col-auto { flex: 0 0 auto; width: auto; }`)}<p>Number-less columns (<code>.col</code>) share the remaining space equally, and the total is 12 units. If the columns in a line add up to more than 12, the extra column wraps whole to the next line because of <code>flex-wrap</code>; that is intended behavior, not a bug.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كم عمودًا في شبكة Bootstrap ولماذا الرقم 12؟", "How many columns does the Bootstrap grid have and why 12?"),
        a: D("<p>اثنا عشر، لأن العدد يقبل القسمة على 2 و3 و4 و6 فيسهل بناء تقسيمات متساوية كثيرة (نصفان وثلاثة أثلاث وأربعة أرباع).</p>", "<p>Twelve, because it divides evenly by 2, 3, 4 and 6, which makes many equal layouts easy: halves, thirds and quarters.</p>") },
      { lv: "junior", q: D("لماذا يجب أن يكون <code>.col</code> ابنًا مباشرًا لـ <code>.row</code>؟", "Why must <code>.col</code> be a direct child of <code>.row</code>?"),
        a: D("<p>لأن حشوة المجرى مُطبّقة بالمحدد <code>.row &gt; *</code> والهامش السالب على الصف يوازنها. وضع عنصر وسيط يكسر المحاذاة والعرض المتوقع.</p>", "<p>Because the gutter padding is applied by the <code>.row &gt; *</code> selector and the negative margin on the row balances it. Inserting a wrapper element breaks the alignment and expected widths.</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>.col-md-6</code> و <code>.col-6</code>؟", "What is the difference between <code>.col-md-6</code> and <code>.col-6</code>?"),
        a: D("<p><code>.col-6</code> يعطي 50% في كل الأحجام، أما <code>.col-md-6</code> فيطبق 50% من md فأكثر ويكون العمود بعرض كامل (100% بسبب القاعدة الأساسية) تحت md. ولذلك يُكتب <code>col-12 col-md-6</code> لتوضيح النية.</p>", "<p><code>.col-6</code> gives 50% at every size, while <code>.col-md-6</code> applies 50% from md up and the column is full width (100% from the base rule) below md. That is why people write <code>col-12 col-md-6</code> to make the intent explicit.</p>") },
      { lv: "senior", q: D("ما سبب ظهور شريط تمرير أفقي عند وضع <code>.row</code> مباشرة داخل <code>body</code>؟", "Why does a horizontal scrollbar appear when <code>.row</code> is placed directly inside <code>body</code>?"),
        a: D("<p>الصف له هامش جانبي سالب يخرجه نصف مجرى خارج الحاوية، والحاوية <code>.container</code> هي التي تعوّض بحشوتها. بدون حاوية يتجاوز الصف عرض النافذة فيظهر التمرير الأفقي.</p>", "<p>The row has a negative side margin that pushes it half a gutter outside its parent, and the <code>.container</code> compensates with its padding. Without a container the row overflows the viewport and a horizontal scrollbar appears.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "layout/grid/", t: D("نظام الشبكة", "Grid system") },
      { s: "DOCS", u: B + "layout/columns/", t: D("الأعمدة", "Columns") },
      { s: "MDN", u: M + "CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox", t: D("أساسيات Flexbox", "Basic concepts of flexbox") },
    ],
    quiz: [
      Q("صف فيه ثلاثة أعمدة <code>col-8</code> دون أي لاحقة. كيف تظهر؟", "A row contains three <code>col-8</code> columns with no suffix. How do they render?",
        [["ثلاثة أعمدة متجاورة تضغطها flex", "Three columns side by side squeezed by flex"], ["كل عمود في سطر مستقل لأن 8 + 8 تتجاوز 12", "Each column on its own line because 8 + 8 exceeds 12"], ["عمودان في سطر وواحد في الثاني", "Two on one line and one on the next"], ["يتجاهل Bootstrap العمود الثالث", "Bootstrap ignores the third column"]], 1,
        "العرض ثابت 66.67% وflex-shrink تساوي 0، فلا يتسع عمودان في سطر واحد ويلتف كل واحد بمفرده.",
        "Each is a fixed 66.67% wide with flex-shrink 0, so two never fit in one line and each wraps alone."),
      Q("ما تأثير <code>.col-auto</code> بجوار <code>.col</code> في الصف نفسه؟", "What does <code>.col-auto</code> do next to <code>.col</code> in the same row?",
        [["يأخذ عرض محتواه والباقي يملؤه <code>.col</code>", "It takes its content width and <code>.col</code> fills the rest"], ["يتقاسمان العرض بالتساوي", "They share the width equally"], ["يأخذ 8.33% دائمًا", "It always takes 8.33%"], ["يختفي العمود التلقائي", "The auto column disappears"]], 0,
        "col-auto يضبط flex إلى 0 0 auto وwidth auto، فيبقى حجمه بحجم المحتوى وتنمو col في المساحة المتبقية.",
        "col-auto sets flex to 0 0 auto and width auto, so it sizes to its content while col grows into the leftover space."),
    ],
  },

  "bs-04": {
    deep: [
      { t: D("المجاري والترتيب والإزاحة والتداخل", "Gutters, ordering, offsets and nesting under the hood"),
        html: D(
          `<p>فئات المجرى مثل <code>.g-3</code> و <code>.gx-5</code> و <code>.gy-2</code> لا تغيّر خصائص مباشرة، بل تضبط المتغيرين <code>--bs-gutter-x</code> و <code>--bs-gutter-y</code> على الصف، فتتحدث الحشوة والهامش السالب وهامش الأعلى معًا. لذلك يزيل <code>.g-0</code> المجرى والهامش السالب في آن واحد.</p>${pre(`<div class="row g-3 row-cols-2 row-cols-md-4">
  <div class="col order-2 order-md-1">ب</div>
  <div class="col order-1 order-md-2 offset-md-1">أ</div>
</div>
<div class="col-8"><div class="row"><div class="col-6">متداخل</div></div></div>`)}<p>الترتيب <code>.order-*</code> يغيّر خاصية <code>order</code> في flex فقط (0 إلى 5، مع first=-1 وlast=6) ولا يغيّر ترتيب القراءة في DOM، فيقرأ قارئ الشاشة بالترتيب الأصلي. أما <code>.offset-*</code> فهوامش جانبية بنسبة. وفي التداخل تُحسب الاثنا عشرة وحدة نسبةً إلى عرض العمود الأب لا إلى الصفحة.</p>`,
          `<p>Gutter classes such as <code>.g-3</code>, <code>.gx-5</code> and <code>.gy-2</code> do not set properties directly. They set the <code>--bs-gutter-x</code> and <code>--bs-gutter-y</code> variables on the row, so the padding, negative margin and top margin all update together. That is why <code>.g-0</code> removes the gutter and the negative margin at once.</p>${pre(`<div class="row g-3 row-cols-2 row-cols-md-4">
  <div class="col order-2 order-md-1">B</div>
  <div class="col order-1 order-md-2 offset-md-1">A</div>
</div>
<div class="col-8"><div class="row"><div class="col-6">nested</div></div></div>`)}<p><code>.order-*</code> only changes the flex <code>order</code> property (0 to 5, with first=-1 and last=6) and never changes DOM reading order, so screen readers still read the original order. <code>.offset-*</code> are percentage side margins. In nesting, the twelve units are computed against the parent column width, not the page.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تزيل المسافات بين الأعمدة؟", "How do you remove the spacing between columns?"),
        a: D("<p>تضيف <code>.g-0</code> على الصف. وهي تصفّر المجرى الأفقي والرأسي وتلغي الهامش السالب للصف بدل الاكتفاء بإزالة الحشوة.</p>", "<p>Add <code>.g-0</code> to the row. It zeroes both horizontal and vertical gutters and cancels the row's negative margin instead of only removing padding.</p>") },
      { lv: "junior", q: D("كيف تدفع عمودًا إلى اليمين أو اليسار؟", "How do you push a column to one side?"),
        a: D("<p>بالإزاحة <code>.offset-md-3</code> أو بهامش تلقائي <code>.ms-auto</code> على العمود. الأخيرة مفيدة لدفع عمود واحد إلى نهاية السطر دون حساب عدد الوحدات.</p>", "<p>With an offset such as <code>.offset-md-3</code> or an auto margin like <code>.ms-auto</code> on the column. The latter is handy to push one column to the end of the line without counting units.</p>") },
      { lv: "mid", q: D("هل تغيير <code>order</code> مناسب لإمكانية الوصول؟", "Is changing <code>order</code> safe for accessibility?"),
        a: D("<p>لا يغيّر ترتيب القراءة ولا ترتيب التنقل بلوحة المفاتيح، فقد يقفز التركيز بصريًا بشكل غير متوقع. يُستخدم لتعديل العرض فقط، وإن اختلف المعنى فالأفضل ترتيب الـ DOM نفسه.</p>", "<p>It does not change reading order or keyboard tab order, so focus can jump around visually in a confusing way. Use it for presentation only, and if meaning changes it is better to reorder the DOM itself.</p>") },
      { lv: "senior", q: D("كيف تكسر الأعمدة إلى سطر جديد دون تغيير العدد 12؟", "How do you force a column break without relying on the 12-unit total?"),
        a: D("<p>بعنصر عرضه كامل <code>&lt;div class=&quot;w-100&quot;&gt;&lt;/div&gt;</code> بين الأعمدة (ويمكن تقييده بـ <code>d-none d-md-block</code>)، أو باستعمال <code>row-cols-*</code> الذي يحدد عدد الأعمدة في كل سطر مباشرة.</p>", "<p>With a full-width element such as <code>&lt;div class=&quot;w-100&quot;&gt;&lt;/div&gt;</code> between the columns (optionally limited with <code>d-none d-md-block</code>), or by using <code>row-cols-*</code>, which sets how many columns fit per line directly.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "layout/gutters/", t: D("المجاري", "Gutters") },
      { s: "DOCS", u: B + "layout/columns/", t: D("الأعمدة: الترتيب والإزاحة والتداخل", "Columns: ordering, offsets and nesting") },
      { s: "MDN", u: M + "CSS/order", t: D("خاصية order", "The order property") },
    ],
    quiz: [
      Q("ما الذي يفعله <code>.g-0</code> على <code>.row</code> داخل <code>.container</code>؟", "What does <code>.g-0</code> on a <code>.row</code> inside a <code>.container</code> do?",
        [["يزيل حشوة الأعمدة فقط ويبقى الهامش السالب", "Removes column padding only, keeping the negative margin"], ["يصفّر المجرى ويلغي الهامش السالب معًا", "Zeroes the gutter and cancels the negative margin together"], ["يخفي الأعمدة", "Hides the columns"], ["يضاعف المجرى", "Doubles the gutter"]], 1,
        "كل القيم مشتقة من --bs-gutter-x و --bs-gutter-y، فتصفيرها يصفّر الثلاثة معًا.",
        "All values derive from --bs-gutter-x and --bs-gutter-y, so zeroing them zeroes all three together."),
      Q("<code>.order-last</code> على عنصر يعني أي قيمة للخاصية <code>order</code>؟", "<code>.order-last</code> on an element sets which value of the <code>order</code> property?",
        [["-1", "-1"], ["0", "0"], ["5", "5"], ["6", "6"]], 3,
        "أرقام order-0 إلى order-5 متاحة، وorder-last يساوي 6 وorder-first يساوي -1.",
        "order-0 to order-5 exist, order-last is 6 and order-first is -1."),
    ],
  },

  "bs-05": {
    deep: [
      { t: D("كيف تُبنى فئات الألوان والنص من متغيرات RGB", "How color and text classes are built from RGB variables"),
        html: D(
          `<p>كل فئة أداة مثل <code>.text-primary</code> مولَّدة من Utilities API وتحمل <code>!important</code>. قيمتها ليست لونًا ثابتًا بل <code>rgba(var(--bs-primary-rgb), var(--bs-text-opacity))</code>، لذلك يعمل <code>.text-opacity-50</code> بتغيير المتغير <code>--bs-text-opacity</code> فقط.</p>${pre(`.text-primary {
  --bs-text-opacity: 1;
  color: rgba(var(--bs-primary-rgb), var(--bs-text-opacity)) !important;
}
.text-opacity-50 { --bs-text-opacity: .5; }`)}<p>في 5.3 ظهرت ألوان تتكيف مع الوضع الداكن: <code>.text-primary-emphasis</code> و <code>.bg-primary-subtle</code> و <code>.border-primary-subtle</code> و <code>.text-body-secondary</code> (بديل <code>.text-muted</code> المهجور). أما <code>.text-bg-primary</code> فتضبط الخلفية واللون معًا بتباين صحيح، وبالتالي تغني عن الجمع اليدوي.</p>`,
          `<p>Every utility class like <code>.text-primary</code> is generated by the Utilities API and carries <code>!important</code>. Its value is not a fixed color but <code>rgba(var(--bs-primary-rgb), var(--bs-text-opacity))</code>, so <code>.text-opacity-50</code> works by changing only the <code>--bs-text-opacity</code> variable.</p>${pre(`.text-primary {
  --bs-text-opacity: 1;
  color: rgba(var(--bs-primary-rgb), var(--bs-text-opacity)) !important;
}
.text-opacity-50 { --bs-text-opacity: .5; }`)}<p>Version 5.3 added colors that adapt to dark mode: <code>.text-primary-emphasis</code>, <code>.bg-primary-subtle</code>, <code>.border-primary-subtle</code> and <code>.text-body-secondary</code> (the replacement for the deprecated <code>.text-muted</code>). <code>.text-bg-primary</code> sets background and text color together with correct contrast, so you no longer pair them by hand.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>.text-primary</code> و <code>.bg-primary</code>؟", "What is the difference between <code>.text-primary</code> and <code>.bg-primary</code>?"),
        a: D("<p>الأولى تلوّن النص، والثانية تلوّن الخلفية. وعند استخدام خلفية داكنة يجب اختيار لون نص مقروء، أو استخدام <code>.text-bg-primary</code> الذي يفعل ذلك تلقائيًا.</p>", "<p>The first colors the text, the second colors the background. With a dark background you must pick a readable text color, or use <code>.text-bg-primary</code> which does it automatically.</p>") },
      { lv: "junior", q: D("كيف تحاذي النص وتحوّله إلى أحرف كبيرة؟", "How do you align text and transform it to uppercase?"),
        a: D("<p>بفئات <code>.text-center</code> و <code>.text-md-end</code> للمحاذاة المتجاوبة، و <code>.text-uppercase</code> للتحويل. المحاذاة تستخدم <code>start</code> و <code>end</code> فتنعكس تلقائيًا في RTL.</p>", "<p>With <code>.text-center</code> and <code>.text-md-end</code> for responsive alignment and <code>.text-uppercase</code> for the transform. Alignment uses <code>start</code> and <code>end</code>, so it flips automatically in RTL.</p>") },
      { lv: "mid", q: D("لماذا لا يتأثر لون <code>.text-primary</code> بقاعدة CSS الخاصة بي رغم وجودها بعد Bootstrap؟", "Why does my own CSS rule not override <code>.text-primary</code> even though it comes after Bootstrap?"),
        a: D("<p>لأن فئات الأدوات تحمل <code>!important</code> عمدًا، والتصريح المهم يتفوق على العادي مهما كان الترتيب أو الخصوصية. الحل أن تغيّر المتغير <code>--bs-primary-rgb</code> أو تتجنب الفئة وتستخدم فئة مكوّنك الخاصة.</p>", "<p>Because utility classes carry <code>!important</code> on purpose, and an important declaration beats a normal one regardless of order or specificity. Change the <code>--bs-primary-rgb</code> variable or skip the utility and use your own component class.</p>") },
      { lv: "senior", q: D("كيف تضيف لونًا جديدًا مثل <code>brand</code> ليعمل مع <code>text-*</code> و <code>bg-*</code> و <code>btn-*</code>؟", "How do you add a new color such as <code>brand</code> so it works with <code>text-*</code>, <code>bg-*</code> and <code>btn-*</code>?"),
        a: D("<p>في Sass تدمج لونك في الخريطة <code>$theme-colors</code> بعد استيراد المتغيرات وقبل الباقي (<code>map-merge</code>)، فتولّد الخرائط المشتقة الأدوات والأزرار وغيرها. ويجب أيضًا تعريف <code>--bs-brand-rgb</code> إن أردت دعم الشفافية.</p>", "<p>In Sass you merge your color into the <code>$theme-colors</code> map after importing the variables and before the rest (<code>map-merge</code>), and the derived maps generate utilities, buttons and more. You also need <code>--bs-brand-rgb</code> if you want opacity support.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "utilities/colors/", t: D("ألوان النص", "Text colors") },
      { s: "DOCS", u: B + "utilities/background/", t: D("ألوان الخلفية", "Background utilities") },
      { s: "DOCS", u: B + "utilities/text/", t: D("أدوات النص", "Text utilities") },
    ],
    quiz: [
      Q("ما الذي تفعله <code>.text-primary.text-opacity-50</code> داخليًا؟", "What does <code>.text-primary.text-opacity-50</code> do internally?",
        [["تطبق <code>opacity: .5</code> على العنصر كله", "Applies <code>opacity: .5</code> to the whole element"], ["تضبط <code>--bs-text-opacity</code> إلى 0.5 فيصبح alpha اللون 0.5", "Sets <code>--bs-text-opacity</code> to 0.5 so the color alpha becomes 0.5"], ["تضيف لونًا رماديًا فوق النص", "Adds a gray layer over the text"], ["لا تؤثر لأن الفئة الأولى أقوى", "Has no effect because the first class is stronger"]], 1,
        "الشفافية هنا تخص اللون فقط وتأتي من المتغير، ولا تؤثر على الخلفية أو الحدود كما تفعل opacity.",
        "The transparency applies to the color only and comes from the variable; unlike opacity it does not affect the background or borders."),
      Q("أي فئة هي البديل الصحيح للمهجورة <code>.text-muted</code> في 5.3؟", "Which class replaces the deprecated <code>.text-muted</code> in 5.3?",
        [["<code>.text-secondary-light</code>", "<code>.text-secondary-light</code>"], ["<code>.text-body-secondary</code>", "<code>.text-body-secondary</code>"], ["<code>.text-black-50</code>", "<code>.text-black-50</code>"], ["<code>.link-muted</code>", "<code>.link-muted</code>"]], 1,
        "text-body-secondary يعتمد على --bs-secondary-color فيتكيف مع الوضع الداكن.",
        "text-body-secondary uses --bs-secondary-color, so it adapts to dark mode."),
    ],
  },

  "bs-06": {
    deep: [
      { t: D("سلّم المسافات والأحجام وطي الهوامش", "The spacing and sizing scale, and margin collapsing"),
        html: D(
          `<p>صيغة فئات المسافة <code>{property}{sides}-{breakpoint}-{size}</code>، فمثلًا <code>mt-md-3</code> هامش علوي من md. القيم مشتقة من <code>$spacer</code> وهو 1rem: الرقم 1 يساوي 0.25 والرقم 2 يساوي 0.5 والرقم 3 يساوي 1 والرقم 4 يساوي 1.5 والرقم 5 يساوي 3rem. وتوجد <code>auto</code> للهوامش فقط، أما الهوامش السالبة فمعطلة افتراضيًا.</p>${pre(`.mt-3 { margin-top: 1rem !important; }
.mx-auto { margin-inline: auto !important; }
.w-50 { width: 50% !important; }
.h-100 { height: 100% !important; }
.min-vh-100 { min-height: 100vh !important; }`)}<p>الأحجام <code>w-25</code> و <code>w-50</code> و <code>w-75</code> و <code>w-100</code> و <code>w-auto</code> نسب مئوية من الأب، لذلك لا تعمل <code>h-100</code> إذا لم يكن لارتفاع الأب قيمة محددة. وتذكّر أن الهوامش الرأسية بين الأشقاء من نوع block تنطوي (collapse) فيظهر الأكبر منهما فقط، بينما لا تنطوي داخل حاويات flex أو grid.</p>`,
          `<p>Spacing classes follow <code>{property}{sides}-{breakpoint}-{size}</code>, so <code>mt-md-3</code> is a top margin from md up. Values derive from <code>$spacer</code>, which is 1rem: 1 is 0.25, 2 is 0.5, 3 is 1, 4 is 1.5 and 5 is 3rem. <code>auto</code> exists for margins only, and negative margins are disabled by default.</p>${pre(`.mt-3 { margin-top: 1rem !important; }
.mx-auto { margin-inline: auto !important; }
.w-50 { width: 50% !important; }
.h-100 { height: 100% !important; }
.min-vh-100 { min-height: 100vh !important; }`)}<p>The sizes <code>w-25</code>, <code>w-50</code>, <code>w-75</code>, <code>w-100</code> and <code>w-auto</code> are percentages of the parent, so <code>h-100</code> does nothing if the parent has no definite height. Remember that vertical margins between block siblings collapse so only the larger shows, while they do not collapse inside flex or grid containers.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ماذا تعني <code>p-3</code> و <code>px-4</code> و <code>mb-0</code>؟", "What do <code>p-3</code>, <code>px-4</code> and <code>mb-0</code> mean?"),
        a: D("<p>الأولى حشوة 1rem من كل الجهات، والثانية حشوة أفقية بمقدار 1.5rem (يمين ويسار)، والثالثة تصفّر الهامش السفلي. الحرف الأول p للحشوة وm للهامش، والثاني الجهة.</p>", "<p>The first is 1rem padding on all sides, the second is horizontal padding of 1.5rem (left and right), and the third zeroes the bottom margin. The first letter is p for padding or m for margin, the second is the side.</p>") },
      { lv: "junior", q: D("كيف تمركز عنصرًا بعرض محدد أفقيًا؟", "How do you horizontally center an element with a set width?"),
        a: D("<p>تعطيه عرضًا (مثل <code>w-50</code>) و <code>mx-auto</code>، فيقتسم الهامش التلقائي المساحة المتبقية. هذا لا يعمل مع عنصر inline أو عنصر بلا عرض لأنه يملأ الأب أصلًا.</p>", "<p>Give it a width (such as <code>w-50</code>) plus <code>mx-auto</code> so the auto margins split the leftover space. It does not work on inline elements or on one without a width, since it already fills its parent.</p>") },
      { lv: "mid", q: D("لماذا لا يعمل <code>h-100</code> على عنصر داخل أب بلا ارتفاع محدد؟", "Why does <code>h-100</code> not work inside a parent without a set height?"),
        a: D("<p>النسبة المئوية للارتفاع تُحل على ارتفاع الأب فقط إن كان محددًا. ارتفاع الأب التلقائي يعتمد على المحتوى فتصبح النسبة دائرية فتُعامل كـ <code>auto</code>. الحل: ارتفاع صريح على السلسلة، أو <code>min-vh-100</code>، أو flex مع <code>flex-grow-1</code>.</p>", "<p>A percentage height resolves only against a definite parent height. An auto parent height depends on content, so the percentage is circular and is treated as <code>auto</code>. The fix: an explicit height up the chain, <code>min-vh-100</code>, or flex with <code>flex-grow-1</code>.</p>") },
      { lv: "senior", q: D("متى تفعّل الهوامش السالبة وما البدائل؟", "When would you enable negative margins and what are the alternatives?"),
        a: D("<p>بضبط <code>$enable-negative-margins: true</code> في Sass لتظهر فئات مثل <code>mt-n2</code>، لكنها تزيد حجم CSS كثيرًا. غالبًا الأفضل استخدام <code>gap</code> أو تموضعًا أو إعادة هيكلة التخطيط بدل سحب العناصر فوق بعضها.</p>", "<p>Set <code>$enable-negative-margins: true</code> in Sass to generate classes like <code>mt-n2</code>, but it increases CSS size a lot. Usually <code>gap</code>, positioning or restructuring the layout is better than pulling elements over each other.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "utilities/spacing/", t: D("المسافات", "Spacing") },
      { s: "DOCS", u: B + "utilities/sizing/", t: D("الأحجام", "Sizing") },
      { s: "MDN", u: M + "CSS/CSS_box_model/Mastering_margin_collapsing", t: D("طي الهوامش", "Mastering margin collapsing") },
    ],
    quiz: [
      Q("عنصران block متجاوران: الأول <code>mb-3</code> والثاني <code>mt-4</code> داخل div عادي. كم المسافة بينهما؟", "Two adjacent block elements: the first <code>mb-3</code>, the second <code>mt-4</code>, inside a plain div. What is the gap between them?",
        [["2.5rem لأنها تُجمع", "2.5rem because they add up"], ["1.5rem لأن الهوامش الرأسية تنطوي ويبقى الأكبر", "1.5rem because vertical margins collapse and the larger remains"], ["1rem لأن الأول يفوز", "1rem because the first wins"], ["0.5rem لأن الفرق بينهما", "0.5rem because it is the difference"]], 1,
        "طي الهوامش بين أشقاء block يُبقي القيمة الأكبر. لو كانا داخل حاوية d-flex flex-column لجُمعا ولصارت 2.5rem.",
        "Margin collapsing between block siblings keeps the larger value. Inside a d-flex flex-column container they would add up to 2.5rem."),
      Q("ما قيمة <code>p-5</code> افتراضيًا؟", "What is the default value of <code>p-5</code>?",
        [["2rem", "2rem"], ["5px", "5px"], ["3rem", "3rem"], ["1.5rem", "1.5rem"]], 2,
        "السلّم: 0 و0.25 و0.5 و1 و1.5 و3rem، فالرقم 5 يساوي ثلاثة أضعاف $spacer.",
        "The scale is 0, 0.25, 0.5, 1, 1.5 and 3rem, so 5 is three times $spacer."),
    ],
  },

  "bs-07": {
    deep: [
      { t: D("أدوات Flexbox: ما تولّده الفئات فعلًا", "Flexbox utilities: what the classes really generate"),
        html: D(
          `<p>الفئة <code>.d-flex</code> تعني <code>display: flex !important</code>، و <code>.flex-column</code> تعني <code>flex-direction: column</code>. المحور الرئيسي يتبع الاتجاه، لذلك <code>justify-content-*</code> يعمل على المحور الرئيسي و <code>align-items-*</code> على العمودي. في الاتجاه العمودي ينعكس الدوران: <code>align-items-center</code> يمركز أفقيًا.</p>${pre(`<div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
  <div>الشعار</div>
  <div class="ms-md-auto">روابط</div>
  <div class="flex-fill">يملأ الباقي</div>
</div>`)}<p>الهوامش التلقائية في flex تمتص المساحة الحرة، فـ <code>ms-auto</code> تدفع العنصر إلى النهاية. و <code>flex-fill</code> يعني <code>flex: 1 1 auto</code>. ومن مصائد flex أن الأبناء لا ينكمشون دون حجم محتواهم لأن <code>min-width: auto</code>، فيلزم <code>min-width: 0</code> مع <code>text-truncate</code> لقص نص طويل.</p>`,
          `<p><code>.d-flex</code> means <code>display: flex !important</code> and <code>.flex-column</code> means <code>flex-direction: column</code>. The main axis follows the direction, so <code>justify-content-*</code> works on the main axis and <code>align-items-*</code> on the cross axis. With a column direction the roles swap: <code>align-items-center</code> centers horizontally.</p>${pre(`<div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
  <div>Logo</div>
  <div class="ms-md-auto">Links</div>
  <div class="flex-fill">Fills the rest</div>
</div>`)}<p>Auto margins in flex absorb free space, so <code>ms-auto</code> pushes an item to the end. <code>flex-fill</code> means <code>flex: 1 1 auto</code>. A classic flex trap is that children will not shrink below their content size because of <code>min-width: auto</code>, so you need <code>min-width: 0</code> together with <code>text-truncate</code> to clip long text.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تمركز عنصرًا أفقيًا وعموديًا داخل حاوية بـ Bootstrap؟", "How do you center an element both ways inside a container with Bootstrap?"),
        a: D("<p>على الحاوية: <code>d-flex justify-content-center align-items-center</code> مع ارتفاع للحاوية (مثل <code>min-vh-100</code>) حتى يوجد فراغ عمودي للتمركز فيه.</p>", "<p>On the container: <code>d-flex justify-content-center align-items-center</code> plus a height (such as <code>min-vh-100</code>) so there is vertical space to center within.</p>") },
      { lv: "junior", q: D("ما الفرق بين <code>justify-content</code> و <code>align-items</code>؟", "What is the difference between <code>justify-content</code> and <code>align-items</code>?"),
        a: D("<p>الأول يوزّع العناصر على المحور الرئيسي (أفقي في الصف) والثاني يحاذيها على المحور المتقاطع. يتبدلان عند استخدام <code>flex-column</code>.</p>", "<p>The first distributes items along the main axis (horizontal in a row) and the second aligns them on the cross axis. They swap roles with <code>flex-column</code>.</p>") },
      { lv: "mid", q: D("كيف تجعل شريطًا يتحول من أعمدة إلى صف عند md؟", "How do you make a bar switch from stacked to a row at md?"),
        a: D("<p>تكتب <code>d-flex flex-column flex-md-row</code>. الاتجاه الأساسي عمودي للجوال، ومن md يصبح صفًا. نفس المبدأ ينطبق على <code>justify-content-md-*</code> و <code>d-md-flex</code>.</p>", "<p>Write <code>d-flex flex-column flex-md-row</code>. The base direction is column for phones and from md it becomes a row. The same principle applies to <code>justify-content-md-*</code> and <code>d-md-flex</code>.</p>") },
      { lv: "senior", q: D("لماذا لا يُقصّ النص بـ <code>text-truncate</code> داخل عنصر flex وكيف تحل ذلك؟", "Why does <code>text-truncate</code> fail inside a flex item and how do you fix it?"),
        a: D("<p>لأن الحد الأدنى للعرض لعنصر flex هو <code>auto</code> أي حجم المحتوى، فيتمدد العنصر ولا يحدث overflow ليُقصّ. الحل <code>min-width: 0</code> على العنصر (أو <code>overflow-hidden</code> عليه) ثم يعمل القص.</p>", "<p>Because a flex item's minimum width is <code>auto</code>, meaning its content size, so the item grows and there is no overflow to clip. Set <code>min-width: 0</code> on the item (or <code>overflow-hidden</code>) and the truncation then works.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "utilities/flex/", t: D("أدوات Flex", "Flex utilities") },
      { s: "MDN", u: M + "CSS/CSS_flexible_box_layout/Aligning_items_in_a_flex_container", t: D("محاذاة العناصر في flex", "Aligning items in a flex container") },
      { s: "WEB", u: "https://web.dev/learn/css/flexbox/", t: D("Flexbox على web.dev", "Flexbox on web.dev") },
    ],
    quiz: [
      Q("حاوية <code>d-flex flex-column align-items-center</code> فيها عنصران. كيف يُرتَّبان؟", "A container <code>d-flex flex-column align-items-center</code> holds two items. How are they arranged?",
        [["متجاوران أفقيًا في المنتصف", "Side by side horizontally, centered"], ["فوق بعض ومتمركزان أفقيًا", "Stacked and horizontally centered"], ["فوق بعض ومتمركزان عموديًا فقط", "Stacked and vertically centered only"], ["متراكبان في المنتصف", "Overlapping at the center"]], 1,
        "الاتجاه عمودي فالمحور المتقاطع أفقي، و align-items تمركز على المحور المتقاطع.",
        "The direction is column so the cross axis is horizontal, and align-items centers along the cross axis."),
      Q("ما الذي يفعله <code>ms-auto</code> على عنصر داخل <code>d-flex</code> في صفحة LTR؟", "What does <code>ms-auto</code> do on an item inside <code>d-flex</code> on an LTR page?",
        [["يدفعه إلى اليمين ويأخذ الهامش التلقائي المساحة الحرة", "Pushes it to the right, the auto margin absorbing the free space"], ["يمدّده ليملأ الصف", "Stretches it to fill the row"], ["يجعله في المنتصف", "Centers it"], ["لا أثر له داخل flex", "Has no effect inside flex"]], 0,
        "الهامش التلقائي في flex يمتص كل المساحة الفارغة قبل العنصر، فيذهب العنصر إلى النهاية (اليسار في RTL).",
        "An auto margin in flex absorbs all free space before the item, sending it to the end (the left in RTL)."),
    ],
  },

  "bs-08": {
    deep: [
      { t: D("الحدود والظلال والتموضع وسلّم z-index", "Borders, shadows, positioning and the z-index scale"),
        html: D(
          `<p>الفئة <code>.border</code> تعتمد على <code>--bs-border-width</code> و <code>--bs-border-color</code>، و <code>.rounded-*</code> على <code>--bs-border-radius</code> بأحجام sm وlg وpill. والظلال <code>.shadow-sm</code> و <code>.shadow</code> و <code>.shadow-lg</code> تستخدم متغيرات <code>--bs-box-shadow-*</code> فيمكن تخصيصها دون كتابة ظل جديد.</p>${pre(`<div class="position-relative">
  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">9</span>
</div>
<nav class="sticky-top" style="top:0">...</nav>`)}<p><code>.translate-middle</code> هي <code>transform: translate(-50%, -50%)</code> وتُستخدم مع <code>top-50 start-50</code> أو <code>top-0 start-100</code> للمركز. و <code>.sticky-top</code> تعني <code>position: sticky</code> مع <code>z-index: 1020</code>، ولا تعمل إذا كان أحد الآباء <code>overflow: hidden</code>. أما مستويات z-index فمرتبة: القوائم 1000، sticky 1020، fixed 1030، backdrop الـ offcanvas 1040، الـ modal 1055، popover 1070، tooltip 1080.</p>`,
          `<p><code>.border</code> relies on <code>--bs-border-width</code> and <code>--bs-border-color</code>, while <code>.rounded-*</code> relies on <code>--bs-border-radius</code> with sm, lg and pill sizes. The shadows <code>.shadow-sm</code>, <code>.shadow</code> and <code>.shadow-lg</code> use <code>--bs-box-shadow-*</code> variables, so you can customize them without writing a new shadow.</p>${pre(`<div class="position-relative">
  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">9</span>
</div>
<nav class="sticky-top" style="top:0">...</nav>`)}<p><code>.translate-middle</code> is <code>transform: translate(-50%, -50%)</code> and is used with <code>top-50 start-50</code> or <code>top-0 start-100</code> to center on a point. <code>.sticky-top</code> means <code>position: sticky</code> with <code>z-index: 1020</code>, and it does nothing if an ancestor has <code>overflow: hidden</code>. The z-index levels are ordered: dropdowns 1000, sticky 1020, fixed 1030, offcanvas backdrop 1040, modal 1055, popover 1070, tooltip 1080.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تجعل صورة دائرية بحد؟", "How do you make a bordered circular image?"),
        a: D("<p>تضيف <code>rounded-circle border</code> على الصورة، ويجب أن تكون الصورة مربعة (نفس العرض والارتفاع) حتى تصير دائرة وليست قطعًا ناقصًا.</p>", "<p>Add <code>rounded-circle border</code> to the image, and it must be square (equal width and height) to become a circle rather than an ellipse.</p>") },
      { lv: "junior", q: D("كيف تخفي عنصرًا على الجوال وتظهره من md؟", "How do you hide an element on phones and show it from md?"),
        a: D("<p><code>d-none d-md-block</code>. الأولى تخفيه في كل الأحجام والثانية تعيد عرضه من md فصاعدًا. وللعكس: <code>d-md-none</code>.</p>", "<p><code>d-none d-md-block</code>. The first hides it at all sizes and the second shows it again from md up. For the reverse use <code>d-md-none</code>.</p>") },
      { lv: "mid", q: D("لماذا لا يلتصق <code>.sticky-top</code> أعلى الصفحة؟", "Why does <code>.sticky-top</code> not stick to the top?"),
        a: D("<p>الأسباب الشائعة: أحد الأجداد له <code>overflow</code> غير visible فيصبح حاوية التمرير، أو أن الأب بارتفاع العنصر نفسه فلا يوجد مدى للتثبيت، أو أن قيمة <code>top</code> غير مضبوطة. يتحقق الفحص بالصعود في DOM.</p>", "<p>Common causes: an ancestor has a non-visible <code>overflow</code> and becomes the scroll container, the parent is as tall as the element so there is no range to stick over, or no <code>top</code> value is set. Check by walking up the DOM.</p>") },
      { lv: "senior", q: D("لماذا يظهر modal خلف backdrop عندما يكون داخل عنصر له <code>transform</code>؟", "Why does a modal appear behind the backdrop when inside an element with a <code>transform</code>?"),
        a: D("<p>العنصر ذو transform ينشئ سياق تراص (stacking context) وكتلة احتواء لعناصر fixed، فيصبح الـ modal مقيدًا داخله، بينما يُلحق Bootstrap الـ backdrop بالـ body. الحل نقل الـ modal إلى ابن مباشر لـ body.</p>", "<p>An element with a transform creates a stacking context and a containing block for fixed descendants, so the modal is trapped inside it while Bootstrap appends the backdrop to the body. The fix is to move the modal to be a direct child of the body.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "utilities/position/", t: D("أدوات التموضع", "Position utilities") },
      { s: "DOCS", u: B + "utilities/borders/", t: D("الحدود", "Borders") },
      { s: "DOCS", u: B + "layout/z-index/", t: D("مستويات z-index", "z-index scale") },
    ],
    quiz: [
      Q("وضعت شارة بـ <code>position-absolute top-0 start-100 translate-middle</code> لكنها لا تظهر عند زاوية الزر. ما السبب الأرجح؟", "You put a badge with <code>position-absolute top-0 start-100 translate-middle</code> but it does not sit on the button's corner. What is the likely cause?",
        [["لم تضف <code>position-relative</code> للأب فاحتسب المرجع الأقرب المتموضع", "The parent lacks <code>position-relative</code>, so the nearest positioned ancestor is used"], ["translate-middle لا تعمل مع الشارات", "translate-middle does not work with badges"], ["start-100 تعني ارتفاعًا", "start-100 means height"], ["يجب استخدام display none", "You must use display none"]], 0,
        "الموضع المطلق يُحسب نسبةً لأقرب أب متموضع، وبدونه يكون المرجع الصفحة.",
        "Absolute positioning is relative to the nearest positioned ancestor, and without one the reference is the page."),
      Q("أي مما يلي صحيح عن <code>.sticky-top</code>؟", "Which of these is true about <code>.sticky-top</code>?",
        [["تعمل حتى لو كان الأب <code>overflow: hidden</code>", "Works even if the parent is <code>overflow: hidden</code>"], ["هي <code>position: fixed</code> بمسمى آخر", "It is <code>position: fixed</code> under another name"], ["هي <code>position: sticky</code> مع <code>z-index: 1020</code>", "It is <code>position: sticky</code> with <code>z-index: 1020</code>"], ["تعمل بدون قيمة top ضمن أي ارتفاع", "Works without any top value in any layout"]], 2,
        "Sticky يحتاج مدى تمرير في أبيه ولا يعمل ضمن overflow hidden، وتأتي الفئة مع z-index قدره 1020.",
        "Sticky needs a scroll range in its parent and fails inside overflow hidden; the class comes with z-index 1020."),
    ],
  },

  "bs-09": {
    deep: [
      { t: D("الأزرار تُبنى بمتغيرات CSS محلية", "Buttons are built from local CSS variables"),
        html: D(
          `<p>منذ 5.2 تضبط <code>.btn</code> مجموعة متغيرات <code>--bs-btn-*</code> (اللون والخلفية والحدود والحشوة وحالات hover وactive وdisabled)، ثم تقرؤها قواعد الأزرار. وكل <code>.btn-primary</code> يعيد تعريف المتغيرات فقط. لذلك يمكنك تخصيص زر واحد بتجاوز المتغير دون إعادة كتابة القواعد.</p>${pre(`.btn-brand {
  --bs-btn-color: #fff;
  --bs-btn-bg: #6f42c1;
  --bs-btn-border-color: #6f42c1;
  --bs-btn-hover-bg: #59359a;
  --bs-btn-active-bg: #4c2e85;
}`)}<p>في مجموعة الأزرار <code>.btn-group</code> تُطوى الحدود بهامش سالب بمقدار عرض الحد ويُصفّر نصف قطر الزوايا الداخلية. أما أزرار الاختيار فتقوم على <code>.btn-check</code>: خانة اختيار مخفية بصريًا يليها <code>label.btn</code> مباشرةً، وتُنسَّق التسمية بالمحدد <code>.btn-check:checked + .btn</code>، لذلك لا بد أن تأتي التسمية بعد الخانة مباشرة.</p>`,
          `<p>Since 5.2, <code>.btn</code> sets a group of <code>--bs-btn-*</code> variables (color, background, border, padding, hover, active and disabled states) which the button rules then read. Each <code>.btn-primary</code> only redefines the variables. So you can customize one button by overriding variables without rewriting the rules.</p>${pre(`.btn-brand {
  --bs-btn-color: #fff;
  --bs-btn-bg: #6f42c1;
  --bs-btn-border-color: #6f42c1;
  --bs-btn-hover-bg: #59359a;
  --bs-btn-active-bg: #4c2e85;
}`)}<p>In a <code>.btn-group</code> borders overlap using a negative margin equal to the border width and the inner corner radii are zeroed. Choice buttons rely on <code>.btn-check</code>: a visually hidden checkbox followed immediately by a <code>label.btn</code>, styled by the selector <code>.btn-check:checked + .btn</code>, so the label must directly follow the input.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>.btn-primary</code> و <code>.btn-outline-primary</code>؟", "What is the difference between <code>.btn-primary</code> and <code>.btn-outline-primary</code>?"),
        a: D("<p>الأول خلفية ممتلئة بلون الثيم، والثاني خلفية شفافة وحد ونص بنفس اللون ويمتلئ عند التحويم. كلاهما يحتاج <code>.btn</code> الأساسية.</p>", "<p>The first has a filled theme-color background; the second has a transparent background with border and text in that color and fills on hover. Both need the base <code>.btn</code>.</p>") },
      { lv: "junior", q: D("كيف تعطّل زرًا وكيف تعطّل رابطًا بشكل الزر؟", "How do you disable a button and a link styled as a button?"),
        a: D("<p>الزر بالسمة <code>disabled</code>. أما الرابط فليس له disabled، فتضيف <code>.disabled</code> و <code>aria-disabled=&quot;true&quot;</code> و <code>tabindex=&quot;-1&quot;</code>.</p>", "<p>A button uses the <code>disabled</code> attribute. A link has no disabled state, so add <code>.disabled</code>, <code>aria-disabled=&quot;true&quot;</code> and <code>tabindex=&quot;-1&quot;</code>.</p>") },
      { lv: "mid", q: D("لماذا لا يكفي <code>.disabled</code> وحده على رابط؟", "Why is <code>.disabled</code> alone not enough on a link?"),
        a: D("<p>الفئة تضيف <code>pointer-events: none</code> فتمنع الفأرة فقط، ويبقى الرابط قابلًا للتركيز والتفعيل بلوحة المفاتيح. لذا نحتاج <code>tabindex=&quot;-1&quot;</code> وسمة ARIA، ويفضّل منع الحدث في JS إن كان السلوك حرجًا.</p>", "<p>The class adds <code>pointer-events: none</code>, which only blocks the mouse; the link stays focusable and activatable by keyboard. So you need <code>tabindex=&quot;-1&quot;</code> and the ARIA attribute, and ideally prevent the event in JS if the behavior is critical.</p>") },
      { lv: "senior", q: D("كيف تنشئ زر Toggle متاحًا لقارئ الشاشة؟", "How do you build an accessible toggle button?"),
        a: D("<p>إما <code>data-bs-toggle=&quot;button&quot;</code> الذي يبدّل <code>.active</code> و <code>aria-pressed</code>، أو الأفضل عناصر حقيقية: <code>&lt;input type=&quot;checkbox&quot; class=&quot;btn-check&quot;&gt;</code> مع label مرتبط، لأن الحالة هنا أصلية في المتصفح وتعمل دون JS.</p>", "<p>Either <code>data-bs-toggle=&quot;button&quot;</code>, which toggles <code>.active</code> and <code>aria-pressed</code>, or better, real controls: <code>&lt;input type=&quot;checkbox&quot; class=&quot;btn-check&quot;&gt;</code> with an associated label, because the state is native to the browser and works without JS.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/buttons/", t: D("الأزرار", "Buttons") },
      { s: "DOCS", u: B + "components/button-group/", t: D("مجموعات الأزرار", "Button group") },
      { s: "MDN", u: M + "Accessibility/ARIA/Reference/Attributes/aria-pressed", t: D("السمة aria-pressed", "aria-pressed") },
    ],
    quiz: [
      Q("وضعت <code>label.btn</code> قبل <code>input.btn-check</code> وعند الاختيار لا يتغير شكل الزر. لماذا؟", "You put <code>label.btn</code> before <code>input.btn-check</code> and the button does not change on selection. Why?",
        [["لأن label لا يدعم الفئة btn", "label does not support the btn class"], ["لأن المحدد <code>.btn-check:checked + .btn</code> يتطلب أن تأتي التسمية بعد الخانة مباشرة", "The selector <code>.btn-check:checked + .btn</code> requires the label to come right after the input"], ["لأن الخانة يجب أن تكون radio دائمًا", "The input must always be a radio"], ["لأن data-bs-toggle مفقودة", "data-bs-toggle is missing"]], 1,
        "المحدد المجاور + لا يطابق إلا الشقيق التالي، ولا يوجد محدد يتجه للخلف في CSS لهذا السلوك.",
        "The adjacent selector + only matches the next sibling, and this pattern has no backward selector."),
      Q("رابط <code>a.btn.disabled</code> بلا tabindex. ماذا يحدث عند الضغط Tab ثم Enter؟", "A link <code>a.btn.disabled</code> has no tabindex. What happens with Tab then Enter?",
        [["لا يستقبل التركيز أبدًا", "It never receives focus"], ["يمكن أن يستقبل التركيز ويُنفَّذ الرابط رغم الشكل المعطل", "It can receive focus and the link still activates despite looking disabled"], ["يتحول إلى زر عادي", "It turns into a normal button"], ["يرمي Bootstrap خطأ", "Bootstrap throws an error"]], 1,
        "pointer-events: none لا يؤثر على لوحة المفاتيح، فيلزم tabindex سالب.",
        "pointer-events: none does not affect the keyboard, so a negative tabindex is required."),
    ],
  },

  "bs-10": {
    deep: [
      { t: D("بنية البطاقة: flex عمودي و stretched-link", "Card anatomy: column flex and the stretched link"),
        html: D(
          `<p><code>.card</code> هي <code>display: flex; flex-direction: column; min-width: 0; position: relative</code> وتأخذ ألوانها من <code>--bs-card-*</code>. و <code>.card-body</code> لها <code>flex: 1 1 auto</code>، لذلك عند جعل البطاقات بالارتفاع نفسه بـ <code>.h-100</code> داخل <code>.row</code> يتمدد الجسم ويبقى التذييل في الأسفل.</p>${pre(`<div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col">
    <div class="card h-100">
      <img src="a.jpg" class="card-img-top" alt="">
      <div class="card-body">
        <h5 class="card-title">عنوان</h5>
        <a href="#" class="stretched-link">اقرأ</a>
      </div>
    </div>
  </div>
</div>`)}<p>الفئة <code>.stretched-link</code> تضيف عنصرًا زائفًا <code>::after</code> بموضع مطلق يغطي أقرب أب متموضع، وهو هنا <code>.card</code> لأنها <code>position: relative</code>. فتصير البطاقة كلها قابلة للنقر برابط واحد دون لف المحتوى بوسم <code>a</code>. وعليك رفع أي رابط آخر داخلها بـ <code>position-relative</code> و z-index ليبقى قابلًا للنقر.</p>`,
          `<p><code>.card</code> is <code>display: flex; flex-direction: column; min-width: 0; position: relative</code> and takes its colors from <code>--bs-card-*</code>. <code>.card-body</code> has <code>flex: 1 1 auto</code>, so when equal-height cards are made with <code>.h-100</code> inside a <code>.row</code> the body stretches and the footer stays at the bottom.</p>${pre(`<div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col">
    <div class="card h-100">
      <img src="a.jpg" class="card-img-top" alt="">
      <div class="card-body">
        <h5 class="card-title">Title</h5>
        <a href="#" class="stretched-link">Read</a>
      </div>
    </div>
  </div>
</div>`)}<p><code>.stretched-link</code> adds an absolutely positioned <code>::after</code> pseudo-element covering the nearest positioned ancestor, which here is <code>.card</code> because it is <code>position: relative</code>. The whole card becomes clickable with one link without wrapping the content in an <code>a</code> tag. Any other link inside needs <code>position-relative</code> and a z-index to remain clickable.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تجعل بطاقات الصف بالارتفاع نفسه؟", "How do you make cards in a row the same height?"),
        a: D("<p>تضيف <code>.h-100</code> على كل <code>.card</code> داخل أعمدة الشبكة، لأن العمود نفسه يمتد بارتفاع الصف في flex فتأخذ البطاقة 100% منه.</p>", "<p>Add <code>.h-100</code> to each <code>.card</code> inside grid columns, since the column itself stretches to the row height in flex and the card takes 100% of it.</p>") },
      { lv: "junior", q: D("ما الأجزاء الرئيسية للبطاقة؟", "What are the main parts of a card?"),
        a: D("<p><code>.card</code> الحاوية، ثم <code>.card-header</code> و <code>.card-body</code> و <code>.card-footer</code>، وداخل الجسم <code>.card-title</code> و <code>.card-text</code>، وصورة <code>.card-img-top</code> أو <code>.card-img-bottom</code>.</p>", "<p><code>.card</code> is the container, then <code>.card-header</code>, <code>.card-body</code> and <code>.card-footer</code>, with <code>.card-title</code> and <code>.card-text</code> inside the body, and an image with <code>.card-img-top</code> or <code>.card-img-bottom</code>.</p>") },
      { lv: "mid", q: D("كيف تعمل <code>.stretched-link</code> وما حدودها؟", "How does <code>.stretched-link</code> work and what are its limits?"),
        a: D("<p>تمدّد منطقة نقر الرابط عبر <code>::after</code> مطلق يملأ أقرب أب موضعه ليس static. حدودها: الأب لا يجب أن يكون له transform يغيّر السياق، ولا يمكن وجود رابطين بنفس الغرض لأن الأخير يغطي الأول، فيُرفع الثاني بـ <code>position-relative</code>.</p>", "<p>It extends the link's click area through an absolute <code>::after</code> that fills the nearest ancestor whose position is not static. Limits: the containing block can be altered by a transform, and two stretched links conflict because the later one covers the earlier, so lift the second with <code>position-relative</code>.</p>") },
      { lv: "senior", q: D("متى تفضّل <code>.card-group</code> أو الشبكة لعرض البطاقات؟", "When do you prefer <code>.card-group</code> over the grid for showing cards?"),
        a: D("<p><code>.card-group</code> تلصق البطاقات بعضها بحدود مشتركة وبارتفاع موحد دون مجرى، لكنها لا تلتف في الجوال إلا من sm بطريقة محددة. الشبكة مع <code>row-cols-*</code> أكثر مرونة في المسافات والتفاف الأسطر، فهي الخيار الافتراضي للشبكات المتجاوبة.</p>", "<p><code>.card-group</code> joins cards with shared borders and uniform height and no gutters, but its wrapping behavior is fixed (it stacks below sm). The grid with <code>row-cols-*</code> is more flexible for spacing and wrapping, so it is the default choice for responsive grids.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/card/", t: D("البطاقات", "Cards") },
      { s: "DOCS", u: B + "helpers/stretched-link/", t: D("الرابط الممتد", "Stretched link") },
      { s: "MDN", u: M + "CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context", t: D("سياق التراص", "Stacking context") },
    ],
    quiz: [
      Q("بطاقة فيها <code>.stretched-link</code> وزر آخر داخلها لا يستجيب للنقر. ما الحل؟", "A card has a <code>.stretched-link</code> and another button inside does not respond to clicks. What fixes it?",
        [["حذف position من البطاقة", "Remove position from the card"], ["إضافة <code>position-relative</code> للزر الآخر ليعلو طبقة الرابط الممتد", "Add <code>position-relative</code> to the other button so it sits above the stretched layer"], ["استخدام display none على ::after", "Use display none on ::after"], ["تغيير الزر إلى span", "Change the button to a span"]], 1,
        "الطبقة الزائفة تغطي البطاقة، والعنصر المتموضع الذي يأتي لاحقًا في الترتيب يعلوها فيبقى قابلًا للنقر.",
        "The pseudo-element covers the card, and a positioned element later in order sits above it and stays clickable."),
      Q("لماذا يبقى تذييل البطاقة في الأسفل عند استعمال <code>h-100</code> مع محتوى قصير؟", "Why does a card footer stay at the bottom with <code>h-100</code> and short content?",
        [["لأن card-body لها flex 1 1 auto فتمتص المساحة الفائضة", "Because card-body has flex 1 1 auto and absorbs the extra space"], ["لأن footer مطلق الموضع", "Because the footer is absolutely positioned"], ["لأن Bootstrap يحسب الارتفاع بـ JS", "Because Bootstrap computes height with JS"], ["لأن card-footer لها margin-top auto", "Because card-footer has margin-top auto"]], 0,
        "البطاقة flex عمودي، والعنصر الوحيد القابل للنمو هو الجسم، فيدفع التذييل لأسفل.",
        "The card is a column flexbox and the only growing item is the body, which pushes the footer down."),
    ],
  },
};
