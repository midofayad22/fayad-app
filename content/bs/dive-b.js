// Deep-dive layer for the Bootstrap 5 track, lessons 11-20 (see content/_deep.js). Original explanations; references point to primary documentation (Bootstrap 5.3).
import { D, Q } from "../_deep.js";

const B = "https://getbootstrap.com/docs/5.3/";
const M = "https://developer.mozilla.org/en-US/docs/Web/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;

export const DEEP = {
  "bs-11": {
    deep: [
      { t: D("كيف يقرر Navbar متى يطوي نفسه", "How the navbar decides when to collapse"),
        html: D(
          `<p>الفئة <code>.navbar-expand-md</code> تولّد استعلام وسائط <code>min-width</code> يعرض الروابط أفقيًا ويخفي الزر من نقطة md فما فوق. وبدون أي فئة <code>navbar-expand-*</code> يبقى الشريط مطويًا دائمًا. الزر <code>.navbar-toggler</code> لا يحتوي منطقًا خاصًا، بل هو <code>Collapse</code> عادي يستهدف <code>.navbar-collapse</code>.</p>${pre(`<nav class="navbar navbar-expand-md bg-body-tertiary" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand" href="#">Brand</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="#">Home</a></li>
      </ul>
    </div>
  </div>
</nav>`)}<p>منذ 5.3 يُغيَّر لون الشريط بالسمة <code>data-bs-theme</code> على العنصر نفسه بدل <code>navbar-dark</code> القديمة، وتُضبط الألوان عبر متغيرات <code>--bs-navbar-*</code>. وللتثبيت استخدم <code>.sticky-top</code> أو <code>.fixed-top</code> مع تعويض ارتفاعه في المحتوى.</p>`,
          `<p>The <code>.navbar-expand-md</code> class generates a <code>min-width</code> media query that shows the links horizontally and hides the toggler from the md breakpoint up. With no <code>navbar-expand-*</code> class the bar stays collapsed at every width. The <code>.navbar-toggler</code> button has no special logic: it is an ordinary <code>Collapse</code> trigger aimed at <code>.navbar-collapse</code>.</p>${pre(`<nav class="navbar navbar-expand-md bg-body-tertiary" data-bs-theme="dark">
  <div class="container">
    <a class="navbar-brand" href="#">Brand</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="#">Home</a></li>
      </ul>
    </div>
  </div>
</nav>`)}<p>Since 5.3 the bar's color scheme is changed with the <code>data-bs-theme</code> attribute on the element itself instead of the old <code>navbar-dark</code>, and colors are driven by <code>--bs-navbar-*</code> variables. To pin it use <code>.sticky-top</code> or <code>.fixed-top</code> and compensate for its height in the content.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما وظيفة <code>.navbar-expand-lg</code>؟", "What does <code>.navbar-expand-lg</code> do?"),
        a: D("<p>تحدد النقطة التي يتحول عندها الشريط من الوضع المطوي إلى الأفقي المفتوح: تحت lg تُطوى الروابط خلف الزر، ومن lg فما فوق تظهر في صف واحد ويختفي الزر.</p>", "<p>It sets the breakpoint where the bar switches from collapsed to expanded: below lg the links hide behind the toggler, and from lg up they show in one row and the toggler disappears.</p>") },
      { lv: "junior", q: D("كيف تجعل الرابط الحالي مميزًا في <code>.nav</code>؟", "How do you mark the current link in a <code>.nav</code>?"),
        a: D("<p>أضف <code>.active</code> للمظهر و<code>aria-current=&quot;page&quot;</code> لقارئات الشاشة. الفئة وحدها تغيّر الشكل فقط ولا تنقل معنى للتقنيات المساعدة.</p>", "<p>Add <code>.active</code> for the look and <code>aria-current=&quot;page&quot;</code> for screen readers. The class alone only changes appearance and conveys no meaning to assistive technology.</p>") },
      { lv: "mid", q: D("كيف تبني تبويبات تعمل بلوحات المحتوى؟", "How do you build tabs wired to content panes?"),
        a: D("<p>استخدم <code>.nav-tabs</code> مع <code>role=&quot;tablist&quot;</code>، وعلى كل زر <code>data-bs-toggle=&quot;tab&quot;</code> و<code>data-bs-target</code> يشير إلى لوحة داخل <code>.tab-content</code> فيها <code>.tab-pane</code>. يتولى Bootstrap تبديل <code>.active</code> و<code>aria-selected</code> وإدارة الأسهم في لوحة المفاتيح.</p>", "<p>Use <code>.nav-tabs</code> with <code>role=&quot;tablist&quot;</code>, and give each button <code>data-bs-toggle=&quot;tab&quot;</code> and a <code>data-bs-target</code> pointing at a pane inside <code>.tab-content</code> that holds <code>.tab-pane</code>. Bootstrap swaps <code>.active</code> and <code>aria-selected</code> and handles arrow-key navigation.</p>") },
      { lv: "senior", q: D("ما مشاكل <code>.fixed-top</code> وكيف تعالجها؟", "What are the problems with <code>.fixed-top</code> and how do you handle them?"),
        a: D("<p>العنصر يخرج من التدفق فيغطي أعلى المحتوى، وكذلك أي مرساة مثل <code>#section</code>. الحل: إضافة <code>padding-top</code> للجسم بقدر الارتفاع، و<code>scroll-padding-top</code> على <code>html</code> للمراسي. ويفضَّل <code>.sticky-top</code> حين لا حاجة للتثبيت المطلق لأنه يبقى في التدفق.</p>", "<p>The element leaves the flow and covers the top of the content, including anchor targets like <code>#section</code>. Fix it with <code>padding-top</code> on the body equal to the bar height and <code>scroll-padding-top</code> on <code>html</code> for anchors. Prefer <code>.sticky-top</code> when you do not need absolute pinning, since it stays in the flow.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/navbar/", t: D("شريط التنقل", "Navbar") },
      { s: "DOCS", u: B + "components/navs-tabs/", t: D("التنقل والتبويبات", "Navs and tabs") },
      { s: "MDN", u: M + "CSS/scroll-padding-top", t: D("الخاصية scroll-padding-top", "scroll-padding-top") },
    ],
    quiz: [
      Q("شريطك <code>.navbar</code> بلا أي فئة <code>navbar-expand-*</code>. ماذا تشاهد على شاشة 1400px؟", "Your <code>.navbar</code> has no <code>navbar-expand-*</code> class. What do you see on a 1400px screen?",
        [["الروابط ظاهرة أفقيًا", "Links shown horizontally"], ["زر التبديل ظاهر والروابط مطوية", "The toggler visible and links collapsed"], ["الشريط مخفي بالكامل", "The bar fully hidden"], ["خطأ في JavaScript", "A JavaScript error"]], 1,
        "الوضع الافتراضي هو المطوي في كل العروض، ولا يظهر التوسع إلا بفئة expand صريحة.",
        "Collapsed is the default at all widths; expansion appears only with an explicit expand class."),
      Q("أضفت <code>.fixed-top</code> وتبيّن أن عنوان الصفحة مخفي خلف الشريط. ما أنسب حل؟", "You added <code>.fixed-top</code> and the page title is hidden behind the bar. What is the best fix?",
        [["حذف position من الشريط", "Remove position from the bar"], ["إضافة padding-top للجسم بقدر ارتفاع الشريط", "Add body padding-top equal to the bar height"], ["استخدام z-index سالب", "Use a negative z-index"], ["تغيير navbar-expand", "Change navbar-expand"]], 1,
        "العنصر الثابت لا يشغل مساحة في التدفق، فيلزم تعويضها يدويًا.",
        "A fixed element takes no space in the flow, so you must offset it manually."),
    ],
  },

  "bs-12": {
    deep: [
      { t: D("أصناف النماذج: من يربط التسمية بالحقل", "Form classes: what links a label to its control"),
        html: D(
          `<p><code>.form-control</code> تعطي الحقل عرضًا كاملًا وحدودًا وحالة تركيز، و<code>.form-select</code> تستبدل سهم القائمة بصورة خلفية، أما الخانات فتستخدم <code>.form-check-input</code> مع <code>.form-check-label</code>. وما يربط التسمية بالحقل هو <code>for</code> المطابق لـ <code>id</code> وليس Bootstrap، وهذا الربط يوسّع منطقة النقر ويجعل قارئ الشاشة ينطق التسمية.</p>${pre(`<form>
  <div class="mb-3">
    <label for="email" class="form-label">Email</label>
    <input type="email" class="form-control" id="email" aria-describedby="hint">
    <div id="hint" class="form-text">We never share it.</div>
  </div>
  <div class="form-check form-switch">
    <input class="form-check-input" type="checkbox" role="switch" id="news">
    <label class="form-check-label" for="news">Newsletter</label>
  </div>
</form>`)}<p>المفتاح <code>.form-switch</code> هو خانة اختيار منسّقة فقط، لذلك قيمتها تُرسل كأي <code>checkbox</code>. و<code>.form-text</code> يُربط بالحقل عبر <code>aria-describedby</code> ليُقرأ كوصف. ولتعطيل مجموعة كاملة ضع <code>disabled</code> على <code>fieldset</code>.</p>`,
          `<p><code>.form-control</code> gives a field full width, a border and a focus state, <code>.form-select</code> swaps the native arrow for a background image, and checks use <code>.form-check-input</code> with <code>.form-check-label</code>. What ties a label to its control is the <code>for</code> attribute matching an <code>id</code>, not Bootstrap, and that link enlarges the click target and makes screen readers announce the label.</p>${pre(`<form>
  <div class="mb-3">
    <label for="email" class="form-label">Email</label>
    <input type="email" class="form-control" id="email" aria-describedby="hint">
    <div id="hint" class="form-text">We never share it.</div>
  </div>
  <div class="form-check form-switch">
    <input class="form-check-input" type="checkbox" role="switch" id="news">
    <label class="form-check-label" for="news">Newsletter</label>
  </div>
</form>`)}<p><code>.form-switch</code> is only a styled checkbox, so its value submits like any <code>checkbox</code>. <code>.form-text</code> is tied to the field with <code>aria-describedby</code> so it is read as a description. To disable a whole group put <code>disabled</code> on a <code>fieldset</code>.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نستخدم <code>for</code> و <code>id</code> مع التسمية؟", "Why use <code>for</code> and <code>id</code> with a label?"),
        a: D("<p>لأنهما يربطان التسمية بالحقل برمجيًا: النقر على النص يركّز الحقل أو يبدّل الخانة، وقارئ الشاشة ينطق التسمية عند الوصول للحقل. التسمية المجاورة بصريًا فقط لا تحقق شيئًا من ذلك.</p>", "<p>They connect the label to the control programmatically: clicking the text focuses the field or toggles the check, and a screen reader announces the label on reaching the field. A label that is only visually adjacent achieves none of that.</p>") },
      { lv: "junior", q: D("كيف تعرض خانتين اختيار في سطر واحد؟", "How do you show two checkboxes on one line?"),
        a: D("<p>تضيف <code>.form-check-inline</code> إلى كل <code>.form-check</code>، فتصير <code>display: inline-block</code> مع هامش جانبي صغير بدل أن تأخذ كل واحدة سطرًا كاملًا.</p>", "<p>Add <code>.form-check-inline</code> to each <code>.form-check</code>, which makes it <code>display: inline-block</code> with a small side margin instead of taking a full line each.</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>.form-control</code> و <code>.form-control-plaintext</code>؟", "What is the difference between <code>.form-control</code> and <code>.form-control-plaintext</code>?"),
        a: D("<p>الثانية تُستخدم مع حقل <code>readonly</code> لعرض قيمة كنص عادي بلا حدود ولا خلفية مع الحفاظ على المحاذاة والحشو، وهي مفيدة في صفحات العرض التي تشارك قالب النموذج نفسه.</p>", "<p>The second is for a <code>readonly</code> input shown as plain text with no border or background while keeping alignment and padding, which is useful on read-only pages that share the same form template.</p>") },
      { lv: "senior", q: D("كيف تجعل النموذج في Bootstrap سهل الوصول فعلًا؟", "How do you make a Bootstrap form genuinely accessible?"),
        a: D("<p>لا تعتمد على <code>placeholder</code> بديلًا عن التسمية لأنه يختفي ولون تباينه ضعيف. اربط كل حقل بتسمية و<code>aria-describedby</code> للتلميحات والأخطاء، واستخدم النوع الصحيح لـ <code>type</code> و<code>autocomplete</code>، وجمّع الخيارات في <code>fieldset</code> مع <code>legend</code>.</p>", "<p>Do not use a <code>placeholder</code> as a substitute for a label, since it disappears and has weak contrast. Tie every field to a label and use <code>aria-describedby</code> for hints and errors, set the right <code>type</code> and <code>autocomplete</code>, and group options in a <code>fieldset</code> with a <code>legend</code>.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "forms/overview/", t: D("نظرة عامة على النماذج", "Forms overview") },
      { s: "DOCS", u: B + "forms/checks-radios/", t: D("الخانات والأزرار الدائرية", "Checks and radios") },
      { s: "MDN", u: M + "HTML/Element/label", t: D("العنصر label", "The label element") },
    ],
    quiz: [
      Q("نقر المستخدم على نص خانة الاختيار فلم تتغير الخانة. ما السبب الأرجح؟", "A user clicked a checkbox's text and the box did not toggle. What is the likely cause?",
        [["غياب form-switch", "form-switch is missing"], ["قيمة for في التسمية لا تطابق id الخانة", "The label's for value does not match the checkbox id"], ["الخانة داخل div", "The checkbox is inside a div"], ["غياب form-control", "form-control is missing"]], 1,
        "الربط يتم بتطابق for مع id، وأي اختلاف يقطعه بصرف النظر عن الفئات.",
        "The link works through for matching id, and any mismatch breaks it regardless of classes."),
      Q("أي عنصر يجب أن يحمل <code>disabled</code> لتعطيل ثلاثة حقول دفعة واحدة؟", "Which element should carry <code>disabled</code> to disable three fields at once?",
        [["div حول الحقول", "A div around the fields"], ["fieldset حول الحقول", "A fieldset around the fields"], ["form-group", "form-group"], ["ul حول الحقول", "A ul around the fields"]], 1,
        "السمة disabled على fieldset تُعطّل كل عناصر التحكم الأبناء، ولا تفعل ذلك على div.",
        "disabled on a fieldset disables all descendant controls, which a div does not do."),
    ],
  },

  "bs-13": {
    deep: [
      { t: D("آلية التحقق: المتصفح يقرر والـ CSS يعرض", "Validation: the browser decides, CSS displays"),
        html: D(
          `<p>Bootstrap لا يتحقق من شيء بنفسه، فهو يقرأ نتيجة واجهة التحقق الأصلية في المتصفح (<code>required</code> و<code>pattern</code> و<code>type</code>). النمط الشائع: ضع <code>novalidate</code> لتعطيل فقاعات المتصفح، وعند الإرسال استدعِ <code>checkValidity()</code> ثم أضف <code>.was-validated</code> إلى النموذج ليظهر التنسيق عبر <code>:valid</code> و<code>:invalid</code>.</p>${pre(`<form class="needs-validation" novalidate>
  <div class="form-floating mb-3">
    <input type="text" class="form-control" id="name" placeholder="Name" required>
    <label for="name">Name</label>
    <div class="invalid-feedback">Required.</div>
  </div>
  <div class="input-group has-validation">
    <span class="input-group-text">@</span>
    <input type="text" class="form-control" required>
    <div class="invalid-feedback">Pick a handle.</div>
  </div>
</form>
<script>
document.querySelector(".needs-validation").addEventListener("submit", (e) => {
  if (!e.target.checkValidity()) e.preventDefault();
  e.target.classList.add("was-validated");
});
</script>`)}<p>رسالة <code>.invalid-feedback</code> مخفية افتراضيًا وتظهر فقط حين تكون شقيقة تالية لعنصر <code>.is-invalid</code> أو داخل <code>.was-validated</code>. وفي <code>.form-floating</code> يجب أن يأتي <code>input</code> قبل <code>label</code> ويلزم <code>placeholder</code> لأن الحركة تعتمد على <code>:placeholder-shown</code>. أما <code>.has-validation</code> فتصحح زوايا المجموعة عند وجود رسالة.</p>`,
          `<p>Bootstrap validates nothing itself; it reads the result of the browser's native constraint validation (<code>required</code>, <code>pattern</code>, <code>type</code>). The common pattern: set <code>novalidate</code> to suppress browser bubbles, call <code>checkValidity()</code> on submit, then add <code>.was-validated</code> to the form so styling appears through <code>:valid</code> and <code>:invalid</code>.</p>${pre(`<form class="needs-validation" novalidate>
  <div class="form-floating mb-3">
    <input type="text" class="form-control" id="name" placeholder="Name" required>
    <label for="name">Name</label>
    <div class="invalid-feedback">Required.</div>
  </div>
  <div class="input-group has-validation">
    <span class="input-group-text">@</span>
    <input type="text" class="form-control" required>
    <div class="invalid-feedback">Pick a handle.</div>
  </div>
</form>
<script>
document.querySelector(".needs-validation").addEventListener("submit", (e) => {
  if (!e.target.checkValidity()) e.preventDefault();
  e.target.classList.add("was-validated");
});
</script>`)}<p>The <code>.invalid-feedback</code> message is hidden by default and shows only when it is a following sibling of an <code>.is-invalid</code> element or sits inside <code>.was-validated</code>. In <code>.form-floating</code> the <code>input</code> must come before the <code>label</code> and a <code>placeholder</code> is required because the animation relies on <code>:placeholder-shown</code>. <code>.has-validation</code> fixes the group's corners when a message is present.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما فائدة <code>novalidate</code> على النموذج؟", "What is <code>novalidate</code> on a form for?"),
        a: D("<p>تمنع المتصفح من عرض فقاعات الخطأ الافتراضية وتمنعه من حظر الإرسال تلقائيًا، فتتحكم أنت بالعرض عبر فئات Bootstrap ورسائل <code>.invalid-feedback</code> المخصصة.</p>", "<p>It stops the browser from showing its default error bubbles and from blocking the submit automatically, so you control the display with Bootstrap classes and your own <code>.invalid-feedback</code> messages.</p>") },
      { lv: "junior", q: D("كيف تضيف أيقونة أو نصًا قبل الحقل؟", "How do you put an icon or text before a field?"),
        a: D("<p>لف الحقل في <code>.input-group</code> وضع قبله <code>.input-group-text</code>. يمكن وضع أزرار أيضًا، ويمكن إضافة <code>.input-group-sm</code> أو <code>lg</code> لتغيير الحجم كله.</p>", "<p>Wrap the field in <code>.input-group</code> and put an <code>.input-group-text</code> before it. Buttons work too, and <code>.input-group-sm</code> or <code>lg</code> resizes the whole group.</p>") },
      { lv: "mid", q: D("لماذا لا تظهر رسالة <code>.invalid-feedback</code> رغم أن الحقل خاطئ؟", "Why does an <code>.invalid-feedback</code> message not show even though the field is wrong?"),
        a: D("<p>القاعدة تعتمد على المحدد الشقيق، فيجب أن تأتي الرسالة بعد الحقل مباشرة في الشجرة نفسها، ولا يصح أن يفصل بينهما عنصر ليس من الفئة المتوقعة. ويجب أيضًا أن تكون الحالة موجودة: <code>.is-invalid</code> على الحقل أو <code>.was-validated</code> على النموذج. ويمكن استخدام <code>d-block</code> كحل مؤقت.</p>", "<p>The rule relies on a sibling selector, so the message must follow the field in the same parent, and an unexpected element between them can break it. The state must also be present: <code>.is-invalid</code> on the field or <code>.was-validated</code> on the form. <code>d-block</code> is a stopgap.</p>") },
      { lv: "senior", q: D("كيف تدمج تحقق الخادم مع تحقق المتصفح؟", "How do you combine server-side validation with browser validation?"),
        a: D("<p>تحقق المتصفح مجرد تحسين للتجربة ولا يُعتمد عليه أمنيًا. عند رد الخادم بأخطاء، أضف <code>.is-invalid</code> للحقول المعنية وعبّئ <code>.invalid-feedback</code> من الرد، واستخدم <code>setCustomValidity()</code> حين تريد أن يتفق <code>checkValidity()</code> مع قرار الخادم، ثم امسحها عند التعديل.</p>", "<p>Browser validation is only a UX improvement and never a security control. When the server returns errors, add <code>.is-invalid</code> to the affected fields and fill <code>.invalid-feedback</code> from the response, and use <code>setCustomValidity()</code> when you want <code>checkValidity()</code> to agree with the server, clearing it on edit.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "forms/validation/", t: D("التحقق من النماذج", "Form validation") },
      { s: "DOCS", u: B + "forms/floating-labels/", t: D("التسميات العائمة", "Floating labels") },
      { s: "MDN", u: M + "HTML/Constraint_validation", t: D("التحقق من القيود", "Constraint validation") },
    ],
    quiz: [
      Q("في <code>.form-floating</code> وضعت <code>label</code> قبل <code>input</code> فلم تعمل الحركة. لماذا؟", "In a <code>.form-floating</code> you put the <code>label</code> before the <code>input</code> and the animation fails. Why?",
        [["لأن label لا يقبل for", "label does not accept for"], ["لأن المحدد يعتمد على الشقيق التالي للحقل، فيجب أن يأتي input أولًا", "The selector relies on the sibling after the field, so the input must come first"], ["لأن الحركة تحتاج JavaScript", "The animation needs JavaScript"], ["لأن form-floating تعمل مع textarea فقط", "form-floating works only with textarea"]], 1,
        "التنسيق يستخدم محددًا مثل input ~ label، ولا يوجد محدد يرجع للخلف.",
        "The styling uses a selector like input ~ label, and there is no backward selector."),
      Q("حقل بـ <code>required</code> وفارغ، والنموذج بلا <code>novalidate</code>. ما سلوك الإرسال؟", "A field has <code>required</code> and is empty, and the form has no <code>novalidate</code>. What happens on submit?",
        [["يُرسل النموذج ويلوّن Bootstrap الحقل", "The form submits and Bootstrap colors the field"], ["يمنع المتصفح الإرسال ويعرض فقاعته الخاصة", "The browser blocks submission and shows its own bubble"], ["يُرمى استثناء في JavaScript", "A JavaScript exception is thrown"], ["يُرسل فارغًا دون تنبيه", "It submits empty silently"]], 1,
        "التحقق الأصلي يعمل افتراضيًا، و novalidate فقط هو ما يعطّله.",
        "Native validation is on by default, and only novalidate turns it off."),
    ],
  },

  "bs-14": {
    deep: [
      { t: D("الجداول المتجاوبة وغلاف التمرير", "Responsive tables and the scroll wrapper"),
        html: D(
          `<p>الفئة <code>.table-responsive</code> تعمل فقط على <b>غلاف</b> حول الجدول، فهي تضيف <code>overflow-x: auto</code> للغلاف ليُمرَّر أفقيًا بدل أن يكسر الصفحة. وضعها على وسم <code>table</code> نفسه لا يعطي النتيجة المطلوبة. ويمكن تحديد نقطة بعينها بـ <code>.table-responsive-md</code>.</p>${pre(`<div class="table-responsive-md">
  <table class="table table-striped table-hover align-middle caption-top">
    <caption>Orders</caption>
    <thead class="table-light"><tr><th scope="col">#</th><th scope="col">Item</th></tr></thead>
    <tbody>
      <tr class="table-active"><th scope="row">1</th><td>Book</td></tr>
    </tbody>
  </table>
</div>`)}<p>الألوان تأتي من متغيرات مثل <code>--bs-table-bg</code> و<code>--bs-table-striped-bg</code> التي تُعاد حسابها لكل فئة سياقية، ولهذا لا تتعارض الخطوط والتمرير مع <code>.table-primary</code>. ولاحظ أن <code>overflow</code> على الغلاف يقصّ القوائم المنسدلة داخل الجدول. أما <code>list-group</code> فهي قائمة عناصر بإطار، و<code>list-group-item-action</code> تضيف حالات التمرير والتركيز للروابط والأزرار.</p>`,
          `<p>The <code>.table-responsive</code> class works only on a <b>wrapper</b> around the table: it adds <code>overflow-x: auto</code> to the wrapper so it scrolls horizontally instead of breaking the page. Putting it on the <code>table</code> tag itself does not give the intended result. A specific breakpoint is available with <code>.table-responsive-md</code>.</p>${pre(`<div class="table-responsive-md">
  <table class="table table-striped table-hover align-middle caption-top">
    <caption>Orders</caption>
    <thead class="table-light"><tr><th scope="col">#</th><th scope="col">Item</th></tr></thead>
    <tbody>
      <tr class="table-active"><th scope="row">1</th><td>Book</td></tr>
    </tbody>
  </table>
</div>`)}<p>Colors come from variables such as <code>--bs-table-bg</code> and <code>--bs-table-striped-bg</code> that are recomputed per contextual class, which is why stripes and hover do not clash with <code>.table-primary</code>. Note that <code>overflow</code> on the wrapper clips dropdowns inside the table. As for <code>list-group</code>, it is a bordered list of items, and <code>list-group-item-action</code> adds hover and focus states for links and buttons.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تجعل الجدول مخططًا بصفوف متبادلة الألوان؟", "How do you give a table zebra stripes?"),
        a: D("<p>أضف <code>.table-striped</code> إلى الجدول، ولصفوف الأعمدة <code>.table-striped-columns</code>. ويمكن دمجها مع <code>.table-hover</code> لتمييز الصف تحت المؤشر.</p>", "<p>Add <code>.table-striped</code> to the table, or <code>.table-striped-columns</code> for columns. It combines with <code>.table-hover</code> to highlight the row under the pointer.</p>") },
      { lv: "junior", q: D("متى نستخدم <code>.list-group-flush</code>؟", "When do you use <code>.list-group-flush</code>?"),
        a: D("<p>تزيل الحدود الخارجية والزوايا المدورة فتصبح القائمة ملتصقة بحاويتها، وهي مناسبة داخل <code>.card</code> حيث يوفر إطار البطاقة الحد الخارجي.</p>", "<p>It removes the outer borders and rounded corners so the list sits flush with its container, which fits inside a <code>.card</code> where the card frame provides the outer border.</p>") },
      { lv: "mid", q: D("لماذا لا تعمل <code>.table-responsive</code> عند وضعها على الجدول؟", "Why does <code>.table-responsive</code> not work when put on the table?"),
        a: D("<p>لأن الجدول يبقى <code>display: table</code> والتمرير يحتاج حاوية بكتلة <code>overflow-x: auto</code> تقيّد عرضها. الغلاف يأخذ عرض الأب ويمرّر المحتوى الأعرض منه. الحل: لف الجدول بـ <code>div</code> يحمل الفئة.</p>", "<p>Because the table stays <code>display: table</code> and scrolling needs a block container with <code>overflow-x: auto</code> that constrains the width. The wrapper takes the parent width and scrolls the wider content. The fix is to wrap the table in a <code>div</code> that carries the class.</p>") },
      { lv: "senior", q: D("ما بدائل الجدول العريض على الجوال غير التمرير؟", "What are alternatives to horizontal scrolling for a wide table on mobile?"),
        a: D("<p>يمكن إخفاء أعمدة ثانوية بفئات <code>d-none d-md-table-cell</code>، أو تحويل الصفوف إلى بطاقات بتغيير <code>display</code> الخلايا في استعلام وسائط مع <code>data-label</code>. كل خيار يوازن بين اكتمال البيانات وسهولة القراءة، ولا يجوز كسر دلالات الجدول لقارئات الشاشة.</p>", "<p>You can hide secondary columns with <code>d-none d-md-table-cell</code>, or turn rows into cards by changing the cells' <code>display</code> in a media query with <code>data-label</code>. Each option trades data completeness against readability, and table semantics for screen readers must not be broken.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "content/tables/", t: D("الجداول", "Tables") },
      { s: "DOCS", u: B + "components/list-group/", t: D("مجموعة القوائم", "List group") },
      { s: "MDN", u: M + "HTML/Element/table", t: D("العنصر table", "The table element") },
    ],
    quiz: [
      Q("وضعت <code>.table-responsive</code> على وسم <code>table</code> ولا يزال الجدول يكسر عرض الصفحة. ما الحل؟", "You put <code>.table-responsive</code> on the <code>table</code> tag and the table still breaks the page width. What is the fix?",
        [["إضافة table-striped", "Add table-striped"], ["نقل الفئة إلى div يلف الجدول", "Move the class to a div wrapping the table"], ["استخدام width: 100vw", "Use width: 100vw"], ["حذف thead", "Remove thead"]], 1,
        "التمرير الأفقي يحتاج حاوية overflow تحيط بالجدول.",
        "Horizontal scrolling needs an overflow container around the table."),
      Q("قائمة منسدلة داخل جدول ضمن <code>.table-responsive</code> تظهر مقصوصة. السبب؟", "A dropdown inside a table within <code>.table-responsive</code> appears clipped. Why?",
        [["Popper معطل", "Popper is disabled"], ["overflow على الغلاف يقص العناصر الخارجة عن حدوده", "overflow on the wrapper clips content extending beyond its box"], ["z-index منخفض فقط", "Only a low z-index"], ["الجدول لا يدعم dropdown", "Tables do not support dropdowns"]], 1,
        "أي overflow غير visible ينشئ حدود قص، ولا يكفي z-index لتجاوزها.",
        "Any non-visible overflow creates a clipping boundary that z-index cannot escape."),
    ],
  },

  "bs-15": {
    deep: [
      { t: D("مكوّنات الحالة وإمكانية الوصول", "Status components and accessibility"),
        html: D(
          `<p>التنبيه <code>.alert</code> يلزمه <code>role="alert"</code>، لكن قارئات الشاشة تعلن فقط التغييرات الحاصلة داخل منطقة حية موجودة مسبقًا في DOM، فإذا حقنت العنصر كاملًا بالـ JS قد لا يُقرأ. الأفضل وجود الحاوية فارغة ثم ملؤها. الزر <code>.btn-close</code> مع <code>data-bs-dismiss="alert"</code> يغلق التنبيه ويطلق أحداث <code>close.bs.alert</code>.</p>${pre(`<div class="alert alert-warning alert-dismissible fade show" role="alert">
  Saved with warnings. <a href="#" class="alert-link">Details</a>
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
<span class="badge text-bg-primary rounded-pill">4</span>
<div class="progress" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="height: 8px">
  <div class="progress-bar" style="width: 60%"></div>
</div>
<div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div>`)}<p>في <code>.progress</code> العرض المرئي يأتي من <code>width</code> على <code>.progress-bar</code>، بينما <code>aria-valuenow</code> للتقنيات المساعدة، وهما مستقلان فعليك تحديثهما معًا. والشارة تُلوَّن بـ <code>.text-bg-*</code> التي تضبط الخلفية واللون المتباين معًا.</p>`,
          `<p>An <code>.alert</code> needs <code>role="alert"</code>, but screen readers only announce changes inside a live region that already exists in the DOM, so injecting the whole element with JavaScript may go unannounced. It is better to keep the container present and empty, then fill it. The <code>.btn-close</code> button with <code>data-bs-dismiss="alert"</code> closes the alert and fires <code>close.bs.alert</code> events.</p>${pre(`<div class="alert alert-warning alert-dismissible fade show" role="alert">
  Saved with warnings. <a href="#" class="alert-link">Details</a>
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
<span class="badge text-bg-primary rounded-pill">4</span>
<div class="progress" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="height: 8px">
  <div class="progress-bar" style="width: 60%"></div>
</div>
<div class="spinner-border" role="status"><span class="visually-hidden">Loading...</span></div>`)}<p>In <code>.progress</code> the visual size comes from <code>width</code> on <code>.progress-bar</code>, while <code>aria-valuenow</code> serves assistive technology; they are independent, so you must update both. A badge is colored with <code>.text-bg-*</code>, which sets the background and a contrasting text color together.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تجعل التنبيه قابلًا للإغلاق؟", "How do you make an alert dismissible?"),
        a: D("<p>أضف <code>.alert-dismissible</code> وزر <code>.btn-close</code> يحمل <code>data-bs-dismiss=&quot;alert&quot;</code>. وإضافة <code>.fade .show</code> تعطي حركة تلاشٍ عند الإغلاق.</p>", "<p>Add <code>.alert-dismissible</code> and a <code>.btn-close</code> button carrying <code>data-bs-dismiss=&quot;alert&quot;</code>. Adding <code>.fade .show</code> gives a fade animation on close.</p>") },
      { lv: "junior", q: D("لماذا نضع نصًا داخل <code>.visually-hidden</code> في المؤشر الدوار؟", "Why put text in <code>.visually-hidden</code> inside a spinner?"),
        a: D("<p>المؤشر الدوار شكل بصري فقط بلا نص، فيضيف النص المخفي بصريًا وصفًا لقارئ الشاشة مثل «Loading» مع <code>role=&quot;status&quot;</code>، بينما يبقى مخفيًا للمبصرين دون إخراجه من شجرة الوصول.</p>", "<p>A spinner is purely visual with no text, so visually hidden text gives screen readers a description like &quot;Loading&quot; together with <code>role=&quot;status&quot;</code>, staying invisible to sighted users without removing it from the accessibility tree.</p>") },
      { lv: "mid", q: D("كيف تبني شريط تقدم متعدد الأجزاء؟", "How do you build a multi-segment progress bar?"),
        a: D("<p>في 5.3 تُغلَّف الأشرطة بـ <code>.progress-stacked</code> ويحمل كل جزء <code>.progress</code> خاصًا به بعرضه بالنسبة المئوية. قبلها كانت أشرطة <code>.progress-bar</code> تُوضع جنبًا إلى جنب داخل <code>.progress</code> واحد. ويلزم <code>role=&quot;progressbar&quot;</code> مع قيم aria لكل جزء.</p>", "<p>In 5.3 you wrap the bars in <code>.progress-stacked</code> and each segment gets its own <code>.progress</code> whose width is a percentage. Before that, several <code>.progress-bar</code> elements were placed side by side in a single <code>.progress</code>. Each segment needs <code>role=&quot;progressbar&quot;</code> with aria values.</p>") },
      { lv: "senior", q: D("كيف تضمن أن رسائل الحالة تُقرأ لمستخدمي قارئ الشاشة؟", "How do you ensure status messages are announced to screen reader users?"),
        a: D("<p>استخدم منطقة حية موجودة منذ تحميل الصفحة: <code>role=&quot;status&quot;</code> للمعلومات الهادئة (polite) و<code>role=&quot;alert&quot;</code> للعاجل (assertive)، ثم غيّر محتواها فقط. حقن العنصر مع الدور في الوقت نفسه غير موثوق عبر قارئات الشاشة، وكثرة الإعلانات المتتالية تربك المستخدم.</p>", "<p>Use a live region present since page load: <code>role=&quot;status&quot;</code> for polite information and <code>role=&quot;alert&quot;</code> for urgent (assertive) messages, then change only its content. Injecting the element and role at the same time is unreliable across screen readers, and too many consecutive announcements overwhelm the user.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/alerts/", t: D("التنبيهات", "Alerts") },
      { s: "DOCS", u: B + "components/progress/", t: D("شريط التقدم", "Progress") },
      { s: "MDN", u: M + "Accessibility/ARIA/Reference/Roles/alert_role", t: D("الدور alert", "The alert role") },
    ],
    quiz: [
      Q("شريط تقدم عرضه <code>style=&quot;width: 30%&quot;</code> بينما <code>aria-valuenow=&quot;80&quot;</code>. ماذا يحدث؟", "A progress bar has <code>style=&quot;width: 30%&quot;</code> while <code>aria-valuenow=&quot;80&quot;</code>. What happens?",
        [["يعرض Bootstrap 80% لأنه يقرأ aria", "Bootstrap shows 80% because it reads aria"], ["المظهر 30% وقارئ الشاشة يعلن 80%", "It looks 30% while a screen reader announces 80%"], ["يظهر خطأ", "An error appears"], ["يُتجاهل width", "width is ignored"]], 1,
        "المظهر من CSS والقيمة الدلالية من aria، ولا يربط Bootstrap بينهما.",
        "The look comes from CSS and the semantic value from aria, and Bootstrap does not link them."),
      Q("أي طريقة أوثق لإعلان رسالة نجاح بعد استدعاء AJAX؟", "Which is the most reliable way to announce a success message after an AJAX call?",
        [["حقن div جديد فيه role=alert", "Inject a new div that has role=alert"], ["كتابة النص في عنصر role=status موجود مسبقًا", "Write the text into a role=status element that already exists"], ["استخدام visibility hidden ثم إظهاره", "Use visibility hidden then show it"], ["تغيير لون الخلفية فقط", "Only change the background color"]], 1,
        "المناطق الحية تعلن التغييرات داخل عنصر كان موجودًا قبل التحديث.",
        "Live regions announce changes within an element that existed before the update."),
    ],
  },

  "bs-16": {
    deep: [
      { t: D("دورة حياة Modal وأحداثها", "The modal lifecycle and its events"),
        html: D(
          `<p>البنية: <code>.modal</code> ثم <code>.modal-dialog</code> ثم <code>.modal-content</code>. يضع Bootstrap خلفية <code>.modal-backdrop</code> بـ z-index 1050 والنافذة عند 1055، ويحبس التركيز داخل النافذة ويضيف <code>overflow: hidden</code> على الجسم. تنفَّذ أربعة أحداث بالترتيب: <code>show.bs.modal</code> ثم <code>shown.bs.modal</code> ثم <code>hide.bs.modal</code> ثم <code>hidden.bs.modal</code>، ويمكن إلغاء الأول والثالث بـ <code>preventDefault()</code>.</p>${pre(`<div class="modal fade" id="m" tabindex="-1" aria-labelledby="mt" aria-hidden="true" data-bs-backdrop="static">
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
    <div class="modal-content">
      <div class="modal-header"><h1 class="modal-title fs-5" id="mt">Title</h1></div>
      <div class="modal-body">...</div>
    </div>
  </div>
</div>
<script>
const el = document.getElementById("m");
const modal = bootstrap.Modal.getOrCreateInstance(el);
el.addEventListener("hide.bs.modal", (e) => { if (dirty) e.preventDefault(); });
modal.show();
</script>`)}<p>استدعاء <code>show()</code> أثناء حركة الانتقال يُتجاهل. والأفضل وضع النافذة مباشرة داخل <code>body</code> لأن أب بـ <code>transform</code> أو <code>z-index</code> يربك الطبقات. أما <code>Offcanvas</code> فيشبهها بأحداث <code>.bs.offcanvas</code> ويضيف اتجاهات <code>offcanvas-start</code> و<code>offcanvas-end</code> وخيار <code>data-bs-scroll</code>.</p>`,
          `<p>The structure is <code>.modal</code>, then <code>.modal-dialog</code>, then <code>.modal-content</code>. Bootstrap adds a <code>.modal-backdrop</code> at z-index 1050 with the dialog at 1055, traps focus inside, and adds <code>overflow: hidden</code> on the body. Four events fire in order: <code>show.bs.modal</code>, <code>shown.bs.modal</code>, <code>hide.bs.modal</code> then <code>hidden.bs.modal</code>, and the first and third can be canceled with <code>preventDefault()</code>.</p>${pre(`<div class="modal fade" id="m" tabindex="-1" aria-labelledby="mt" aria-hidden="true" data-bs-backdrop="static">
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
    <div class="modal-content">
      <div class="modal-header"><h1 class="modal-title fs-5" id="mt">Title</h1></div>
      <div class="modal-body">...</div>
    </div>
  </div>
</div>
<script>
const el = document.getElementById("m");
const modal = bootstrap.Modal.getOrCreateInstance(el);
el.addEventListener("hide.bs.modal", (e) => { if (dirty) e.preventDefault(); });
modal.show();
</script>`)}<p>Calling <code>show()</code> during the transition is ignored. Prefer placing the modal directly inside <code>body</code>, since an ancestor with a <code>transform</code> or <code>z-index</code> disturbs stacking. <code>Offcanvas</code> is similar with <code>.bs.offcanvas</code> events and adds the <code>offcanvas-start</code> and <code>offcanvas-end</code> placements and a <code>data-bs-scroll</code> option.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تفتح Modal بدون JavaScript؟", "How do you open a modal without JavaScript?"),
        a: D("<p>اجعل الزر يحمل <code>data-bs-toggle=&quot;modal&quot;</code> و<code>data-bs-target=&quot;#id&quot;</code> يطابق معرّف النافذة، ويغلقها زر داخلها بـ <code>data-bs-dismiss=&quot;modal&quot;</code>.</p>", "<p>Give the button <code>data-bs-toggle=&quot;modal&quot;</code> and a <code>data-bs-target=&quot;#id&quot;</code> matching the modal id, and close it with a button inside using <code>data-bs-dismiss=&quot;modal&quot;</code>.</p>") },
      { lv: "junior", q: D("كيف تمنع الإغلاق بالنقر على الخلفية؟", "How do you prevent closing by clicking the backdrop?"),
        a: D("<p>استخدم <code>data-bs-backdrop=&quot;static&quot;</code> وللمنع من زر Escape أضف <code>data-bs-keyboard=&quot;false&quot;</code>. النافذة تهتز قليلًا عند النقر على الخلفية لتنبيه المستخدم.</p>", "<p>Use <code>data-bs-backdrop=&quot;static&quot;</code>, and to block the Escape key add <code>data-bs-keyboard=&quot;false&quot;</code>. The dialog gives a small bounce when the backdrop is clicked to alert the user.</p>") },
      { lv: "mid", q: D("كيف تنقل بيانات من الزر إلى محتوى النافذة؟", "How do you pass data from the trigger button into the modal content?"),
        a: D("<p>استمع إلى <code>show.bs.modal</code> واقرأ <code>event.relatedTarget</code> وهو الزر الذي فتحها، ثم خذ منه سمات <code>data-*</code> وحدّث الحقول. هكذا تُستخدم نافذة واحدة لعدة عناصر بدل تكرارها.</p>", "<p>Listen to <code>show.bs.modal</code> and read <code>event.relatedTarget</code>, the button that opened it, then take its <code>data-*</code> attributes and update the fields. This way one modal serves many items instead of being duplicated.</p>") },
      { lv: "senior", q: D("ما اعتبارات إمكانية الوصول في Modal؟", "What are the accessibility considerations for a modal?"),
        a: D("<p>يحتاج <code>aria-labelledby</code> وعنوانًا واضحًا، وحبس التركيز وإعادته إلى الزر عند الإغلاق (يفعل Bootstrap ذلك)، و<code>tabindex=&quot;-1&quot;</code> على النافذة. لا تضع نافذة داخل أخرى، وتجنب فتح نافذة تلقائيًا عند التحميل لأنها تقطع المستخدم، وتأكد أن محتواها قابل للتمرير بلوحة المفاتيح.</p>", "<p>It needs <code>aria-labelledby</code> and a clear heading, focus trapping with focus returned to the trigger on close (Bootstrap does this), and <code>tabindex=&quot;-1&quot;</code> on the dialog. Avoid nesting modals, avoid auto-opening one on load since it interrupts users, and make sure its content scrolls with the keyboard.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/modal/", t: D("النوافذ Modal", "Modal") },
      { s: "DOCS", u: B + "components/offcanvas/", t: D("اللوحة الجانبية Offcanvas", "Offcanvas") },
      { s: "MDN", u: M + "HTML/Element/dialog", t: D("العنصر dialog", "The dialog element") },
    ],
    quiz: [
      Q("تريد منع إغلاق Modal إن كان النموذج بداخله غير محفوظ. أي حدث تستخدم؟", "You want to block closing a modal when the form inside is unsaved. Which event do you use?",
        [["shown.bs.modal مع preventDefault", "shown.bs.modal with preventDefault"], ["hide.bs.modal مع preventDefault", "hide.bs.modal with preventDefault"], ["hidden.bs.modal مع preventDefault", "hidden.bs.modal with preventDefault"], ["show.bs.modal مع stopPropagation", "show.bs.modal with stopPropagation"]], 1,
        "الأحداث بصيغة المضارع تسبق الفعل ويمكن إلغاؤها، أما الماضية فتأتي بعد وقوعه.",
        "The present-tense events fire before the action and are cancelable, while the past-tense ones fire after it."),
      Q("نافذة داخل div له <code>transform</code> تظهر خلف الخلفية. ما التفسير؟", "A modal inside a div with a <code>transform</code> appears behind the backdrop. What explains it?",
        [["الـ transform ينشئ سياق تراص ومرجع تموضع جديدًا يحصر z-index داخله", "The transform creates a new stacking context and containing block that traps the z-index inside"], ["Bootstrap يمنع النوافذ داخل div", "Bootstrap forbids modals in divs"], ["الخلفية بـ z-index سالب", "The backdrop has a negative z-index"], ["لم تُضف fade", "fade was not added"]], 0,
        "لذلك تُوضع النافذة كابن مباشر لـ body.",
        "That is why the modal is placed as a direct child of body."),
    ],
  },

  "bs-17": {
    deep: [
      { t: D("Collapse يحرّك الارتفاع، والأكورديون يضيف التنسيق", "Collapse animates height; the accordion adds the coordination"),
        html: D(
          `<p>Collapse يبدّل الفئات: <code>.collapse</code> (مخفي) ثم <code>.collapsing</code> أثناء الحركة حيث يضبط Bootstrap <code>height</code> صراحةً من 0 إلى ارتفاع المحتوى، ثم <code>.collapse.show</code>. ولأن الارتفاع هو الذي يتحرك، فإن <code>padding</code> أو <code>margin</code> على العنصر نفسه يسبب قفزة، فضع التنسيق على عنصر داخلي. الأكورديون يعتمد على <code>data-bs-parent</code> الموضوع على <b>لوحة الطي</b> لإغلاق الأشقاء.</p>${pre(`<div class="accordion" id="acc">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#c1" aria-expanded="true" aria-controls="c1">One</button>
    </h2>
    <div id="c1" class="accordion-collapse collapse show" data-bs-parent="#acc">
      <div class="accordion-body">...</div>
    </div>
  </div>
</div>
<div class="dropdown">
  <button class="btn dropdown-toggle" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">Menu</button>
  <ul class="dropdown-menu dropdown-menu-end"><li><a class="dropdown-item" href="#">Edit</a></li></ul>
</div>`)}<p>القائمة المنسدلة تستخدم Popper لحساب الموضع وتقلبه تلقائيًا عند ضيق المساحة، لكن Bootstrap يعطّل Popper داخل <code>.navbar</code>. والخيار <code>data-bs-auto-close</code> يقبل <code>true</code> و<code>inside</code> و<code>outside</code> و<code>false</code> للتحكم بما يغلق القائمة.</p>`,
          `<p>Collapse toggles classes: <code>.collapse</code> (hidden), then <code>.collapsing</code> during the animation where Bootstrap explicitly sets <code>height</code> from 0 to the content height, then <code>.collapse.show</code>. Because height is what animates, <code>padding</code> or <code>margin</code> on that same element causes a jump, so put spacing on an inner element. The accordion relies on <code>data-bs-parent</code> placed on the <b>collapse panel</b> to close siblings.</p>${pre(`<div class="accordion" id="acc">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#c1" aria-expanded="true" aria-controls="c1">One</button>
    </h2>
    <div id="c1" class="accordion-collapse collapse show" data-bs-parent="#acc">
      <div class="accordion-body">...</div>
    </div>
  </div>
</div>
<div class="dropdown">
  <button class="btn dropdown-toggle" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">Menu</button>
  <ul class="dropdown-menu dropdown-menu-end"><li><a class="dropdown-item" href="#">Edit</a></li></ul>
</div>`)}<p>The dropdown uses Popper to compute placement and flips automatically when space is tight, but Bootstrap disables Popper inside a <code>.navbar</code>. The <code>data-bs-auto-close</code> option accepts <code>true</code>, <code>inside</code>, <code>outside</code> and <code>false</code> to control what closes the menu.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تجعل الأكورديون يفتح عنصرًا واحدًا فقط؟", "How do you make an accordion open only one item at a time?"),
        a: D("<p>ضع <code>data-bs-parent=&quot;#accordion-id&quot;</code> على كل لوحة <code>.accordion-collapse</code>. وإذا حذفتها يمكن فتح عدة عناصر معًا.</p>", "<p>Put <code>data-bs-parent=&quot;#accordion-id&quot;</code> on every <code>.accordion-collapse</code> panel. If you remove it, several items can be open together.</p>") },
      { lv: "junior", q: D("كيف تحاذي القائمة المنسدلة إلى اليمين؟", "How do you align a dropdown menu to the right?"),
        a: D("<p>أضف <code>.dropdown-menu-end</code> للقائمة، أو <code>.dropdown-menu-lg-end</code> لتحاذى من نقطة معينة. في RTL تنعكس الجهات تلقائيًا لأنها منطقية start و end.</p>", "<p>Add <code>.dropdown-menu-end</code> to the menu, or <code>.dropdown-menu-lg-end</code> to align from a given breakpoint. In RTL the sides flip automatically because they are logical start and end.</p>") },
      { lv: "mid", q: D("كيف يتحكم <code>data-bs-auto-close</code> في القائمة؟", "How does <code>data-bs-auto-close</code> control a dropdown?"),
        a: D("<p>القيمة <code>true</code> تغلق عند النقر داخلها أو خارجها، و<code>inside</code> عند النقر داخل القائمة فقط، و<code>outside</code> عند النقر خارجها فقط (مفيدة لقوائم المرشحات التي تحوي خانات)، و<code>false</code> لا تغلق إلا بالزر.</p>", "<p>The value <code>true</code> closes on a click inside or outside, <code>inside</code> only on clicks inside the menu, <code>outside</code> only on clicks outside (useful for filter menus with checkboxes), and <code>false</code> closes only through the toggle.</p>") },
      { lv: "senior", q: D("لماذا تقفز حركة Collapse أحيانًا وكيف تعالجها؟", "Why does a Collapse animation sometimes jump and how do you fix it?"),
        a: D("<p>الحركة تضبط <code>height</code> على العنصر، فإذا كان له <code>padding</code> أو حدود أو <code>margin</code> فلا تدخل في الحساب وتظهر فجأة عند النهاية. الحل نقل التنسيق لعنصر داخلي (مثل <code>.card-body</code>). ويجب احترام <code>prefers-reduced-motion</code> الذي يعطله Bootstrap تلقائيًا.</p>", "<p>The animation sets <code>height</code> on the element, so any <code>padding</code>, border or <code>margin</code> on it is not part of the calculation and pops in at the end. Fix it by moving spacing to an inner element (such as <code>.card-body</code>). <code>prefers-reduced-motion</code> must be respected, which Bootstrap handles automatically.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/collapse/", t: D("الطي Collapse", "Collapse") },
      { s: "DOCS", u: B + "components/accordion/", t: D("الأكورديون", "Accordion") },
      { s: "DOCS", u: B + "components/dropdowns/", t: D("القوائم المنسدلة", "Dropdowns") },
    ],
    quiz: [
      Q("وضعت <code>data-bs-parent</code> على زر الأكورديون وليس على اللوحة. ما النتيجة؟", "You put <code>data-bs-parent</code> on the accordion button instead of the panel. What is the result?",
        [["يعمل بشكل عادي", "It works normally"], ["لا يُغلق الأشقاء لأن Bootstrap يقرأ الخيار من لوحة الطي", "Siblings do not close because Bootstrap reads the option from the collapse panel"], ["يغلق كل شيء", "Everything closes"], ["خطأ في وحدة التحكم", "A console error"]], 1,
        "الخيار خاص بعنصر collapse نفسه، لا بالمشغّل.",
        "The option belongs to the collapse element itself, not the trigger."),
      Q("قائمة منسدلة تحوي خانات اختيار وتُغلق عند أول نقرة. ما الإعداد المناسب؟", "A dropdown holds checkboxes and closes on the first click. Which setting fits?",
        [["data-bs-auto-close=\"outside\"", "data-bs-auto-close=\"outside\""], ["data-bs-auto-close=\"true\"", "data-bs-auto-close=\"true\""], ["data-bs-display=\"static\"", "data-bs-display=\"static\""], ["dropdown-menu-end", "dropdown-menu-end"]], 0,
        "outside يبقيها مفتوحة عند النقر داخلها ويغلقها عند النقر خارجها.",
        "outside keeps it open on inside clicks and closes it on outside clicks."),
    ],
  },

  "bs-18": {
    deep: [
      { t: D("لماذا Tooltip و Popover يحتاجان تفعيلًا يدويًا", "Why tooltips and popovers need manual initialization"),
        html: D(
          `<p>لأسباب الأداء تعمل مكونات <code>Tooltip</code> و<code>Popover</code> بالاشتراك الصريح، فلا يكفي <code>data-bs-toggle</code> وحده بل يلزم إنشاء نسخة لكل عنصر. وتعتمد كلاهما على Popper، وتنظّف المحتوى HTML بمعقّم مدمج عند <code>html: true</code>. أما <code>Toast</code> فمخفية أصلًا ولا تظهر حتى تستدعي <code>show()</code>.</p>${pre(`document.querySelectorAll('[data-bs-toggle="tooltip"]')
  .forEach((el) => new bootstrap.Tooltip(el));
document.querySelectorAll('[data-bs-toggle="popover"]')
  .forEach((el) => new bootstrap.Popover(el, { trigger: "focus" }));

const toastEl = document.getElementById("t");
bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 4000 }).show();
// <div class="toast" role="alert" aria-live="assertive" aria-atomic="true" id="t">...</div>`)}<p>العنصر المعطّل <code>disabled</code> لا يطلق أحداث الفأرة فلا يظهر تلميحه، ولهذا تُغلَّف الأزرار المعطلة بعنصر <code>span</code> قابل للتركيز. والتلميح لا يعمل بلوحة المفاتيح على عناصر غير قابلة للتركيز، وللـ popover بمشغّل <code>focus</code> يلزم <code>a</code> بـ <code>tabindex=&quot;0&quot;</code>. واستخدم <code>dispose()</code> قبل إزالة العنصر لمنع تسرب الذاكرة.</p>`,
          `<p>For performance reasons <code>Tooltip</code> and <code>Popover</code> are opt-in, so <code>data-bs-toggle</code> alone is not enough and an instance must be created per element. Both rely on Popper and sanitize HTML content with a built-in sanitizer when <code>html: true</code>. A <code>Toast</code> is hidden by default and does not appear until you call <code>show()</code>.</p>${pre(`document.querySelectorAll('[data-bs-toggle="tooltip"]')
  .forEach((el) => new bootstrap.Tooltip(el));
document.querySelectorAll('[data-bs-toggle="popover"]')
  .forEach((el) => new bootstrap.Popover(el, { trigger: "focus" }));

const toastEl = document.getElementById("t");
bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 4000 }).show();
// <div class="toast" role="alert" aria-live="assertive" aria-atomic="true" id="t">...</div>`)}<p>A <code>disabled</code> element fires no mouse events so its tooltip never appears, which is why disabled buttons are wrapped in a focusable <code>span</code>. A tooltip does not work from the keyboard on non-focusable elements, and a popover with a <code>focus</code> trigger needs an <code>a</code> with <code>tabindex=&quot;0&quot;</code>. Call <code>dispose()</code> before removing the element to avoid leaks.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا لا يظهر Tooltip رغم وجود <code>data-bs-toggle=&quot;tooltip&quot;</code>؟", "Why does a tooltip not show despite <code>data-bs-toggle=&quot;tooltip&quot;</code>?"),
        a: D("<p>لأن Tooltip يتطلب تفعيلًا بالـ JavaScript بإنشاء <code>new bootstrap.Tooltip(el)</code> لكل عنصر، وتفعيله في الصفحة هو الخطوة الناقصة. وتأكد من تحميل Popper عبر الحزمة bundle.</p>", "<p>Because a tooltip requires JavaScript activation by creating <code>new bootstrap.Tooltip(el)</code> for each element, and that initialization is the missing step. Also make sure Popper is loaded through the bundle.</p>") },
      { lv: "junior", q: D("كيف تعرض Toast وتخفيها تلقائيًا؟", "How do you show a toast and auto-hide it?"),
        a: D("<p>أنشئ نسخة <code>bootstrap.Toast</code> واستدعِ <code>show()</code>. الخيار <code>autohide</code> مفعّل افتراضيًا و<code>delay</code> يبلغ 5000 مللي ثانية، ويمكن تغييرهما بسمات <code>data-bs-delay</code> أو بخيارات المُنشئ.</p>", "<p>Create a <code>bootstrap.Toast</code> instance and call <code>show()</code>. The <code>autohide</code> option is on by default and <code>delay</code> is 5000 ms, both changeable via <code>data-bs-delay</code> attributes or constructor options.</p>") },
      { lv: "mid", q: D("ما الفرق بين Tooltip و Popover؟", "What is the difference between a tooltip and a popover?"),
        a: D("<p>Tooltip نص قصير يظهر عند المرور أو التركيز، وPopover يضيف عنوانًا وجسمًا ويُنقر عادة. Popover يبنى فعليًا على Tooltip ويحتاج <code>data-bs-content</code>. ولا يصح وضع محتوى تفاعلي أساسي في Tooltip لأنه يختفي بسرعة.</p>", "<p>A tooltip is short text shown on hover or focus, while a popover adds a title and body and is usually clicked. A popover is actually built on tooltip and needs <code>data-bs-content</code>. Essential interactive content does not belong in a tooltip because it vanishes quickly.</p>") },
      { lv: "senior", q: D("ما المخاطر الأمنية في <code>html: true</code>؟", "What are the security risks of <code>html: true</code>?"),
        a: D("<p>إدخال HTML ممكن يعني حقن سكربت (XSS) إن جاء من مستخدم. يعتمد Bootstrap على معقّم يزيل السمات والوسوم غير المسموحة، ويمكن توسيع القائمة المسموحة بـ <code>allowList</code> أو تعطيله بـ <code>sanitize: false</code>، وهذا الأخير خطر ولا يستعمل مع بيانات غير موثوقة. الأفضل <code>textContent</code> كلما أمكن.</p>", "<p>Allowing HTML means script injection (XSS) if it originates from a user. Bootstrap uses a sanitizer that strips disallowed tags and attributes; the allow list can be extended with <code>allowList</code> or sanitizing disabled with <code>sanitize: false</code>, the latter being dangerous and unsuitable for untrusted data. Prefer <code>textContent</code> whenever possible.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/tooltips/", t: D("التلميحات", "Tooltips") },
      { s: "DOCS", u: B + "components/popovers/", t: D("النوافذ المنبثقة Popovers", "Popovers") },
      { s: "DOCS", u: B + "components/toasts/", t: D("الإشعارات Toasts", "Toasts") },
    ],
    quiz: [
      Q("زر <code>disabled</code> عليه tooltip لا يظهر أبدًا. ما الحل المعتمد؟", "A <code>disabled</code> button with a tooltip never shows it. What is the standard fix?",
        [["إضافة z-index", "Add a z-index"], ["لفّ الزر بعنصر span قابل للتركيز ووضع التلميح عليه", "Wrap the button in a focusable span and put the tooltip on it"], ["استخدام trigger manual", "Use trigger manual"], ["تغيير الزر إلى div", "Change the button to a div"]], 1,
        "العناصر المعطلة لا تطلق أحداث الفأرة، فيُنقل المشغّل إلى غلاف.",
        "Disabled elements fire no mouse events, so the trigger moves to a wrapper."),
      Q("أضفت عنصر <code>.toast</code> للصفحة بلا أي JavaScript. ماذا تتوقع؟", "You added a <code>.toast</code> element to the page with no JavaScript. What do you expect?",
        [["يظهر خمس ثوانٍ", "It shows for five seconds"], ["يبقى مخفيًا حتى يُستدعى show", "It stays hidden until show is called"], ["يظهر دائمًا", "It is always shown"], ["يظهر عند المرور", "It shows on hover"]], 1,
        "الفئة toast تُخفي العنصر ما لم تُضف له show.",
        "The toast class hides the element unless show is added."),
    ],
  },

  "bs-19": {
    deep: [
      { t: D("متغيرات CSS ووضع اللون و RTL في 5.3", "CSS variables, color modes and RTL in 5.3"),
        html: D(
          `<p>الوضع الداكن يُفعَّل بالسمة <code>data-bs-theme="dark"</code> على <code>html</code> أو على أي عنصر لتطبيقها محليًا، فتعاد تعريف متغيرات مثل <code>--bs-body-bg</code> و<code>--bs-body-color</code>. أما ملف الاتجاه <code>bootstrap.rtl.css</code> فيحل <b>محل</b> <code>bootstrap.css</code> ولا يضاف إليه، مع <code>dir="rtl"</code> على <code>html</code>.</p>${pre(`<html lang="ar" dir="rtl" data-bs-theme="dark">
<style>
:root {
  --bs-primary: #7c3aed;
  --bs-primary-rgb: 124, 58, 237;
}
.btn-primary {
  --bs-btn-bg: #7c3aed;
  --bs-btn-border-color: #7c3aed;
  --bs-btn-hover-bg: #6d28d9;
}
</style>
<script>
const t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
document.documentElement.setAttribute("data-bs-theme", localStorage.getItem("theme") || t);
</script>`)}<p>تغيير <code>--bs-primary</code> وحده لا يغيّر <code>.btn-primary</code> لأن الزر يستخدم متغيراته الخاصة <code>--bs-btn-*</code> بقيم ثابتة، بينما أدوات مثل <code>.bg-primary</code> و<code>.text-primary</code> تقرأ <code>--bs-primary-rgb</code>. ولهذا يلزم تعديل المتغيرين معًا. واستعمل خصائص منطقية <code>ms-*</code> و<code>me-*</code> و<code>text-start</code> لتنقلب تلقائيًا في RTL.</p>`,
          `<p>Dark mode is enabled with the <code>data-bs-theme="dark"</code> attribute on <code>html</code> or on any element to apply it locally, which redefines variables such as <code>--bs-body-bg</code> and <code>--bs-body-color</code>. The direction file <code>bootstrap.rtl.css</code> <b>replaces</b> <code>bootstrap.css</code> and is not added to it, together with <code>dir="rtl"</code> on <code>html</code>.</p>${pre(`<html lang="ar" dir="rtl" data-bs-theme="dark">
<style>
:root {
  --bs-primary: #7c3aed;
  --bs-primary-rgb: 124, 58, 237;
}
.btn-primary {
  --bs-btn-bg: #7c3aed;
  --bs-btn-border-color: #7c3aed;
  --bs-btn-hover-bg: #6d28d9;
}
</style>
<script>
const t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
document.documentElement.setAttribute("data-bs-theme", localStorage.getItem("theme") || t);
</script>`)}<p>Changing <code>--bs-primary</code> alone does not change <code>.btn-primary</code> because the button uses its own <code>--bs-btn-*</code> variables with fixed values, while utilities like <code>.bg-primary</code> and <code>.text-primary</code> read <code>--bs-primary-rgb</code>. That is why both variables need changing. Use logical utilities <code>ms-*</code>, <code>me-*</code> and <code>text-start</code> so they flip automatically in RTL.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تفعّل الوضع الداكن في Bootstrap 5.3؟", "How do you enable dark mode in Bootstrap 5.3?"),
        a: D("<p>أضف <code>data-bs-theme=&quot;dark&quot;</code> على وسم <code>html</code> لتطبيقه على الصفحة كلها، أو على عنصر واحد لتطبيقه على فرعه فقط. لا تحتاج ملف CSS إضافيًا.</p>", "<p>Add <code>data-bs-theme=&quot;dark&quot;</code> to the <code>html</code> tag to apply it page-wide, or to a single element to affect only its subtree. No extra CSS file is needed.</p>") },
      { lv: "junior", q: D("ما فائدة <code>ms-auto</code> مقارنة بـ <code>ml-auto</code>؟", "What is the advantage of <code>ms-auto</code> over <code>ml-auto</code>?"),
        a: D("<p>لأن <code>ms</code> يعني margin-inline-start، فيتبع اتجاه الصفحة: يمين في RTL ويسار في LTR. الصيغة <code>ml</code> أُزيلت في الإصدار 5 لصالح start و end.</p>", "<p>Because <code>ms</code> means margin-inline-start, it follows the page direction: right in RTL and left in LTR. The <code>ml</code> form was dropped in version 5 in favor of start and end.</p>") },
      { lv: "mid", q: D("كيف تخصّص لون Bootstrap الأساسي بدون Sass؟", "How do you customize Bootstrap's primary color without Sass?"),
        a: D("<p>تعيد تعريف <code>--bs-primary</code> و<code>--bs-primary-rgb</code> على <code>:root</code> للأدوات، وتضبط متغيرات المكوّن مثل <code>--bs-btn-bg</code> على الفئة الخاصة بالزر. فالألوان المشتقة كالتمرير لا تُحسب تلقائيًا في هذا الأسلوب.</p>", "<p>Redefine <code>--bs-primary</code> and <code>--bs-primary-rgb</code> on <code>:root</code> for utilities, and set component variables such as <code>--bs-btn-bg</code> on the button's own class. Derived colors like hover are not computed automatically in this approach.</p>") },
      { lv: "senior", q: D("متى تفضّل Sass على متغيرات CSS للتخصيص؟", "When do you prefer Sass over CSS variables for customization?"),
        a: D("<p>حين تحتاج تغييرًا في ما يُولَّد: إزالة نقاط التوقف أو إضافة ألوان للخرائط <code>$theme-colors</code> لتنتج فئات جديدة، أو تقليل الحجم باستيراد أجزاء فقط، أو حسابات الألوان المشتقة. متغيرات CSS كافية للتغييرات وقت التشغيل والسمات، لكنها لا تنشئ فئات جديدة.</p>", "<p>When you need to change what is generated: removing breakpoints, adding colors to the <code>$theme-colors</code> map to produce new classes, shrinking size by importing only parts, or computing derived colors. CSS variables suit runtime changes and theming, but they do not create new classes.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "customize/color-modes/", t: D("أوضاع الألوان", "Color modes") },
      { s: "DOCS", u: B + "getting-started/rtl/", t: D("دعم RTL", "RTL support") },
      { s: "DOCS", u: B + "customize/css-variables/", t: D("متغيرات CSS", "CSS variables") },
    ],
    quiz: [
      Q("غيّرت <code>--bs-primary</code> على <code>:root</code> فتغير <code>.text-primary</code> ولم يتغير <code>.btn-primary</code>. لماذا؟", "You changed <code>--bs-primary</code> on <code>:root</code>; <code>.text-primary</code> changed but <code>.btn-primary</code> did not. Why?",
        [["الأزرار تتجاهل المتغيرات", "Buttons ignore variables"], ["الزر يستخدم متغيراته الخاصة --bs-btn-bg بقيم ثابتة", "The button uses its own --bs-btn-bg variables with fixed values"], ["الصفحة بحاجة إلى إعادة تحميل", "The page needs a reload"], ["ذاكرة المتصفح المؤقتة", "Browser cache"]], 1,
        "المكوّنات تعرّف متغيراتها محليًا، فلا تتبع المتغير العام.",
        "Components define their variables locally, so they do not follow the global variable."),
      Q("حمّلت <code>bootstrap.css</code> و<code>bootstrap.rtl.css</code> معًا في صفحة عربية. ما الخطأ؟", "You loaded both <code>bootstrap.css</code> and <code>bootstrap.rtl.css</code> on an Arabic page. What is wrong?",
        [["لا شيء فهذه هي الطريقة الصحيحة", "Nothing, this is the correct way"], ["يجب تحميل ملف RTL بدل الملف العادي وليس معه", "The RTL file must be loaded instead of the regular file, not together with it"], ["ملف RTL يعمل فقط بـ Sass", "The RTL file only works with Sass"], ["يجب حذف dir=rtl", "dir=rtl must be removed"]], 1,
        "الملفان يعرّفان القواعد نفسها بجهات متعاكسة فيتعارضان.",
        "Both define the same rules with opposite sides, so they conflict."),
    ],
  },

  "bs-20": {
    deep: [
      { t: D("هيكل صفحة هبوط متجاوبة وتفاصيل تتجاهلها الكثير من الصفحات", "Anatomy of a responsive landing page and details often missed"),
        html: D(
          `<p>الصفحة سلسلة أقسام <code>section</code> بمعرّفات تطابق روابط الشريط، وقسم البطل يأخذ <code>min-vh-100</code> مع <code>d-flex align-items-center</code>، والأقسام تفصلها <code>py-5</code>. الشريط الثابت يغطي بداية القسم عند الانتقال لمرساة، فيعالج بـ <code>scroll-padding-top</code>. ويعلّم <code>ScrollSpy</code> الرابط الحالي أثناء التمرير عبر <code>data-bs-spy</code>.</p>${pre(`<body data-bs-spy="scroll" data-bs-target="#nav" data-bs-root-margin="0px 0px -40%" tabindex="0">
  <nav id="nav" class="navbar fixed-top bg-body"><div class="container">
    <a class="nav-link" href="#features">Features</a>
  </div></nav>
  <header class="min-vh-100 d-flex align-items-center"><div class="container">
    <h1 class="display-4">Headline</h1>
  </div></header>
  <section id="features" class="py-5"><div class="container">
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col"><img class="img-fluid" src="a.jpg" width="400" height="300" loading="lazy" alt=""></div>
    </div>
  </div></section>
</body>
<style>html { scroll-padding-top: 4rem; scroll-behavior: smooth; }</style>`)}<p>للأداء حدّد <code>width</code> و<code>height</code> للصور لتجنب القفز في التخطيط، وفعّل <code>loading="lazy"</code> لما تحت الطية فقط. وتحقق من ترتيب العناوين <code>h1</code> ثم <code>h2</code>، ومن تباين الألوان، ومن أن <code>viewport</code> موجود وأن سكربت الحزمة في نهاية <code>body</code>. وأخيرًا اختبر الصفحة بلوحة المفاتيح وبعرض 320px.</p>`,
          `<p>The page is a series of <code>section</code> blocks with ids matching the navbar links, the hero takes <code>min-vh-100</code> with <code>d-flex align-items-center</code>, and sections are separated by <code>py-5</code>. A fixed navbar covers the start of a section when jumping to an anchor, which <code>scroll-padding-top</code> fixes. <code>ScrollSpy</code> marks the current link while scrolling through <code>data-bs-spy</code>.</p>${pre(`<body data-bs-spy="scroll" data-bs-target="#nav" data-bs-root-margin="0px 0px -40%" tabindex="0">
  <nav id="nav" class="navbar fixed-top bg-body"><div class="container">
    <a class="nav-link" href="#features">Features</a>
  </div></nav>
  <header class="min-vh-100 d-flex align-items-center"><div class="container">
    <h1 class="display-4">Headline</h1>
  </div></header>
  <section id="features" class="py-5"><div class="container">
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col"><img class="img-fluid" src="a.jpg" width="400" height="300" loading="lazy" alt=""></div>
    </div>
  </div></section>
</body>
<style>html { scroll-padding-top: 4rem; scroll-behavior: smooth; }</style>`)}<p>For performance set <code>width</code> and <code>height</code> on images to avoid layout shift, and use <code>loading="lazy"</code> only below the fold. Check the heading order <code>h1</code> then <code>h2</code>, color contrast, that the <code>viewport</code> tag exists and that the bundle script sits at the end of <code>body</code>. Finally test with the keyboard and at 320px width.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نضع <code>.container</code> داخل كل قسم؟", "Why put a <code>.container</code> inside each section?"),
        a: D("<p>القسم نفسه يمكن أن يمتد بعرض كامل بخلفية ملونة، بينما يحصر <code>.container</code> المحتوى بعرض مقروء ويحافظ على حشو جانبي موحّد. هذا النمط يفصل خلفية الشاشة عن عرض المحتوى.</p>", "<p>The section itself can span the full width with a colored background, while <code>.container</code> constrains the content to a readable width and keeps uniform side padding. This pattern separates the full-bleed background from the content width.</p>") },
      { lv: "junior", q: D("كيف تجعل الصورة متجاوبة؟", "How do you make an image responsive?"),
        a: D("<p>أضف <code>.img-fluid</code> التي تعطي <code>max-width: 100%; height: auto</code>. ولتجنب قفز التخطيط حدّد <code>width</code> و<code>height</code> الأصليين، فيحسب المتصفح النسبة قبل تحميلها.</p>", "<p>Add <code>.img-fluid</code>, which gives <code>max-width: 100%; height: auto</code>. To avoid layout shift set the intrinsic <code>width</code> and <code>height</code>, so the browser computes the aspect ratio before it loads.</p>") },
      { lv: "mid", q: D("كيف يعمل ScrollSpy وما شروط عمله؟", "How does ScrollSpy work and what does it require?"),
        a: D("<p>يستخدم <code>IntersectionObserver</code> لمراقبة الأقسام التي تشير إليها روابط الهدف، فيضيف <code>.active</code> للرابط المقابل. يلزم أن تطابق قيم <code>href</code> معرّفات حقيقية في الصفحة، وأن تكون الأقسام مرئية في التخطيط، ويُتحكم بالمنطقة المراقبة بـ <code>data-bs-root-margin</code>.</p>", "<p>It uses an <code>IntersectionObserver</code> to watch the sections the target links point to and adds <code>.active</code> to the matching link. The <code>href</code> values must match real ids on the page, the sections must be visible in the layout, and the watched zone is controlled with <code>data-bs-root-margin</code>.</p>") },
      { lv: "senior", q: D("كيف تضمن أداء صفحة الهبوط وجودتها قبل النشر؟", "How do you verify a landing page's performance and quality before shipping?"),
        a: D("<p>شغّل Lighthouse وراقب LCP و CLS، وقدّم الصورة الرئيسية مباشرة دون <code>loading=&quot;lazy&quot;</code>، واستخدم صيغًا حديثة وأحجامًا متعددة بـ <code>srcset</code>. استورد جزء Bootstrap اللازم فقط إن أمكن، واختبر لوحة المفاتيح وقارئ الشاشة وعرض 320px وتكبير الخط 200%.</p>", "<p>Run Lighthouse and watch LCP and CLS, load the hero image eagerly without <code>loading=&quot;lazy&quot;</code>, and use modern formats and multiple sizes via <code>srcset</code>. Import only the needed parts of Bootstrap where possible, and test the keyboard, a screen reader, 320px width and 200% text zoom.</p>") },
    ],
    refs: [
      { s: "DOCS", u: B + "components/scrollspy/", t: D("ScrollSpy", "Scrollspy") },
      { s: "DOCS", u: B + "layout/containers/", t: D("الحاويات", "Containers") },
      { s: "WEB", u: "https://web.dev/articles/cls", t: D("إزاحة التخطيط التراكمية CLS", "Cumulative Layout Shift") },
    ],
    quiz: [
      Q("بعد النقر على رابط <code>#features</code> يختفي عنوان القسم خلف شريط <code>.fixed-top</code>. ما الحل الأنسب؟", "After clicking a <code>#features</code> link the section heading hides behind a <code>.fixed-top</code> bar. What is the best fix?",
        [["إضافة scroll-padding-top على html بقدر ارتفاع الشريط", "Add scroll-padding-top on html equal to the bar height"], ["حذف المعرّف من القسم", "Remove the id from the section"], ["جعل الشريط position static", "Make the bar position static"], ["إضافة d-none للشريط", "Add d-none to the bar"]], 0,
        "scroll-padding يحجز مساحة أعلى منطقة التمرير فيتوقف العنوان تحت الشريط.",
        "scroll-padding reserves space at the top of the scrollport so the heading stops below the bar."),
      Q("ماذا يحدث لـ ScrollSpy إن لم تطابق قيمة <code>href</code> أي معرّف في الصفحة؟", "What happens to ScrollSpy if an <code>href</code> value matches no id on the page?",
        [["يعلّم أقرب قسم", "It marks the nearest section"], ["لا يُفعَّل ذلك الرابط أبدًا لأنه لا يجد عنصرًا يراقبه", "That link never activates because there is no element to observe"], ["يضيف المعرّف تلقائيًا", "It adds the id automatically"], ["يعطّل كل الروابط", "It disables all links"]], 1,
        "المراقبة تعتمد على العثور على العنصر الهدف في DOM.",
        "Observation depends on finding the target element in the DOM."),
    ],
  },
};
