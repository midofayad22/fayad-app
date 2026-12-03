// Deep-dive layer for the Tailwind CSS track, lessons 11-20 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const T = "https://tailwindcss.com/docs/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const A = (ar, en) => D(`<p>${ar}</p>`, `<p>${en}</p>`);

export const DEEP = {
  "tw-11": {
    deep: [
      { t: D("Mobile-first بعمق: الفئة بلا بادئة هي الأساس", "Mobile-first in depth: the unprefixed class is the base"),
        html: (() => {
          const c1 = `<!-- 1 column, 2 from 768px, 4 from 1024px -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">...</div>

<!-- range: only between md and lg -->
<div class="md:max-lg:hidden">...</div>`;
          const c2 = `@import "tailwindcss";
@theme {
  --breakpoint-3xl: 120rem;
}
/* v3 equivalent: theme.extend.screens in tailwind.config.js */`;
          return D(
            `<p>الفئة بلا بادئة مثل <code>grid-cols-1</code> تنطبق على <strong>كل</strong> العروض، والبادئة <code>md:</code> تعني <code>min-width: 48rem</code> أي من هذا العرض فما فوق. لذلك تصمّم للهاتف أولًا ثم تضيف التعديلات للشاشات الأكبر، ولا تكتب <code>sm:</code> للهاتف أبدًا. ويمكنك تحديد مدى بين نقطتين بدمج البادئات.</p>${pre(c1)}<p>في الإصدار 4 النقاط الفاصلة متغيرات في <code>@theme</code> فتضيف نقطة جديدة بسطر واحد، أما في الإصدار 3 فكنت تعدّل <code>theme.extend.screens</code> داخل ملف الإعداد. القيم الافتراضية في الإصدارين متقاربة (640 و768 و1024 و1280 و1536 بكسل) لكن v4 يكتبها بوحدة rem.</p>${pre(c2)}`,
            `<p>An unprefixed class like <code>grid-cols-1</code> applies at <strong>every</strong> width, and a prefix like <code>md:</code> means <code>min-width: 48rem</code>, that width and up. So you design for the phone first and add overrides for larger screens; you never write <code>sm:</code> to target phones. You can target a range between two breakpoints by stacking prefixes.</p>${pre(c1)}<p>In version 4 breakpoints are variables in <code>@theme</code>, so adding one is a single line, while in version 3 you edited <code>theme.extend.screens</code> in the config file. Defaults are similar in both (640, 768, 1024, 1280, 1536 px) but v4 expresses them in rem.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ماذا تعني <code>md:flex</code> بالضبط؟", "What exactly does <code>md:flex</code> mean?"),
        a: A("تعني تطبيق <code>display: flex</code> داخل media query من نوع <code>min-width</code> عند العرض المتوسط فما فوق. تحت هذا العرض لا يتأثر العنصر بها، فيبقى على قيمته الأساسية مثل <code>block</code>.", "It applies <code>display: flex</code> inside a <code>min-width</code> media query at the medium width and above. Below that width the class has no effect, so the element keeps its base value such as <code>block</code>.") },
      { lv: "junior", q: D("لماذا لا نستخدم <code>sm:</code> لتنسيق الهاتف؟", "Why don't we use <code>sm:</code> to style phones?"),
        a: A("لأن <code>sm:</code> تبدأ من 640 بكسل، أي أنها تستهدف الشاشات الأكبر من الهاتف الصغير. تنسيق الهاتف هو الفئة بلا بادئة، وهذا هو معنى mobile-first: الأساس للأصغر ثم نضيف الزيادات.", "Because <code>sm:</code> starts at 640 px, so it targets screens larger than a small phone. Phone styling is the unprefixed class, which is what mobile-first means: base for the smallest, then additive overrides.") },
      { lv: "mid", q: D("كيف تطبّق تنسيقًا على الشاشات الصغيرة فقط؟", "How do you apply a style to small screens only?"),
        a: A("باستخدام variants الحد الأقصى مثل <code>max-md:hidden</code> التي تولّد <code>max-width</code>، أو بدمج مدى <code>sm:max-lg:flex</code>. الأفضل غالبًا إعادة التفكير بأسلوب mobile-first، لكن <code>max-*</code> مفيدة للاستثناءات الواضحة.", "Use max variants such as <code>max-md:hidden</code>, which generate <code>max-width</code>, or combine a range like <code>sm:max-lg:flex</code>. Rethinking in mobile-first terms is usually better, but <code>max-*</code> is handy for clear exceptions.") },
      { lv: "mid", q: D("ما الفرق بين media queries وcontainer queries في Tailwind؟", "What is the difference between media queries and container queries in Tailwind?"),
        a: A("البادئات مثل <code>md:</code> تقيس عرض نافذة المتصفح. أما container queries فتقيس عرض الأب: تضع <code>@container</code> على الحاوية وتستخدم <code>@md:</code> على الأبناء. هذا يجعل المكوّن متجاوبًا بحسب المساحة المتاحة له أينما وُضع. في v4 هي مدمجة، وفي v3 كانت تحتاج إضافة.", "Prefixes like <code>md:</code> measure the browser viewport. Container queries measure the parent: put <code>@container</code> on the wrapper and use <code>@md:</code> on children. That makes a component respond to the space it gets wherever it is placed. In v4 they are built in; in v3 they needed a plugin.") },
      { lv: "senior", q: D("كيف تتعامل مع نقطة فاصلة مخصصة وهل تؤثر في ترتيب CSS الناتج؟", "How do you handle a custom breakpoint, and does it affect the order of generated CSS?"),
        a: A("تعرّف <code>--breakpoint-3xl</code> في <code>@theme</code>. Tailwind يرتّب المتغيرات من الأصغر للأكبر حسب القيمة فتتغلب الأكبر عند التعارض كما نتوقع. تجنب خلط وحدات مختلفة (px مع rem) في النقاط لأن الترتيب قد يصبح غير متوقع.", "Define <code>--breakpoint-3xl</code> in <code>@theme</code>. Tailwind sorts the variants from smallest to largest by value so larger ones win on conflict as expected. Avoid mixing units (px with rem) across breakpoints because the ordering can become unpredictable.") },
    ],
    refs: [
      { s: "DOCS", u: T + "responsive-design", t: D("التصميم المتجاوب", "Responsive design") },
      { s: "DOCS", u: T + "theme", t: D("متغيرات السمة", "Theme variables") },
    ],
    quiz: [
      Q("تريد عمودًا واحدًا على الهاتف وعمودين من 768 بكسل. أي صياغة صحيحة؟", "You want one column on phones and two columns from 768px. Which is correct?",
        [["<code>grid-cols-1 md:grid-cols-2</code>", "<code>grid-cols-1 md:grid-cols-2</code>"], ["<code>sm:grid-cols-1 lg:grid-cols-2</code>", "<code>sm:grid-cols-1 lg:grid-cols-2</code>"], ["<code>md:grid-cols-1 grid-cols-2</code>", "<code>md:grid-cols-1 grid-cols-2</code>"], ["<code>max-md:grid-cols-2</code>", "<code>max-md:grid-cols-2</code>"]], 0,
        "الأساس بلا بادئة للهاتف و<code>md:</code> تبدأ من 768 بكسل فما فوق.", "The unprefixed class is the phone base and <code>md:</code> starts at 768px and up."),
    ],
  },
  "tw-12": {
    deep: [
      { t: D("الحالات كـ variants: كيف تُركَّب وما ترتيبها", "State variants: how they stack and what order they use"),
        html: (() => {
          const c1 = `<button class="bg-sky-600 hover:bg-sky-700 focus-visible:outline-2
  focus-visible:outline-offset-2 active:scale-95
  disabled:opacity-50 disabled:pointer-events-none">Save</button>

<!-- stacked: only when hovering AND in dark mode -->
<a class="text-slate-700 dark:hover:text-white">link</a>`;
          const c2 = `/* v3: hover applied on every device */
/* v4: hover is wrapped in @media (hover: hover) */
@custom-variant hover (&:hover);  /* restore the old behaviour */`;
          return D(
            `<p>كل حالة هي بادئة تلفّ الفئة بمحدد أو media query. تُركَّب البادئات من اليسار لليمين مثل <code>dark:hover:</code>. وللوصولية فضّل <code>focus-visible</code> على <code>focus</code> لأنها تظهر للوحة المفاتيح فقط ولا تزعج مستخدم الفأرة.</p>${pre(c1)}<p>فرق مهم بين الإصدارين: في v4 تعمل <code>hover:</code> فقط على الأجهزة التي تدعم التمرير فعلًا (<code>hover: hover</code>)، فلا يعلق الحالة على الهاتف بعد اللمس، أما في v3 فكانت تُطبَّق دائمًا. ويمكن إعادة السلوك القديم بتعريف variant مخصص.</p>${pre(c2)}`,
            `<p>Every state is a prefix that wraps the class in a selector or media query. Prefixes stack from left to right such as <code>dark:hover:</code>. For accessibility prefer <code>focus-visible</code> over <code>focus</code>, since it shows for keyboard users only and does not bother mouse users.</p>${pre(c1)}<p>An important difference between versions: in v4 <code>hover:</code> only applies on devices that truly support hover (<code>hover: hover</code>), so the state does not stick on phones after a tap, whereas v3 applied it everywhere. You can restore the old behaviour with a custom variant.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>focus</code> و<code>focus-visible</code>؟", "What is the difference between <code>focus</code> and <code>focus-visible</code>?"),
        a: A("<code>focus</code> تنطبق عند أي تركيز بما فيه النقر بالفأرة، أما <code>focus-visible</code> فتنطبق عندما يرى المتصفح أن المؤشر يجب أن يظهر، وعادة عند التنقل بالمفاتيح. للأزرار والروابط هي الخيار الأفضل، وللحقول النصية تبقى <code>focus</code> مناسبة لأن التركيز مرئي دائمًا.", "<code>focus</code> applies on any focus including a mouse click, while <code>focus-visible</code> applies when the browser decides a focus indicator should show, usually during keyboard navigation. It is best for buttons and links, whereas <code>focus</code> stays suitable for text inputs where focus is always meaningful.") },
      { lv: "junior", q: D("كيف تنسّق زرًا معطّلًا؟", "How do you style a disabled button?"),
        a: A("تستخدم <code>disabled:</code> مع صفات مثل <code>disabled:opacity-50</code> و<code>disabled:cursor-not-allowed</code>. وتذكّر أن الفئة تعمل فقط إذا كان للعنصر السمة <code>disabled</code> الحقيقية، لا فئة وهمية.", "Use <code>disabled:</code> with utilities such as <code>disabled:opacity-50</code> and <code>disabled:cursor-not-allowed</code>. Remember it only works when the element has the real <code>disabled</code> attribute, not a fake class.") },
      { lv: "mid", q: D("لماذا لا تتغير الخلفية عند <code>hover:bg-red-500</code> في v4 على الهاتف؟", "Why does <code>hover:bg-red-500</code> not change the background on a phone in v4?"),
        a: A("لأن v4 تغلّف <code>hover:</code> بـ <code>@media (hover: hover)</code> فلا تُطبَّق على شاشات اللمس التي لا تدعم التمرير. هذا مقصود لمنع بقاء الحالة بعد اللمس. إن احتجت السلوك القديم عرّف <code>@custom-variant hover</code> بنفسك.", "Because v4 wraps <code>hover:</code> in <code>@media (hover: hover)</code>, so it does not apply on touch screens that lack hover. This is intentional to avoid sticky states after a tap. If you need the old behaviour, define <code>@custom-variant hover</code> yourself.") },
      { lv: "mid", q: D("ما ترتيب تطبيق الـ variants عند التعارض بين <code>hover</code> و<code>active</code> و<code>disabled</code>؟", "What decides the winner between <code>hover</code>, <code>active</code> and <code>disabled</code> when they conflict?"),
        a: A("لهم نفس خصوصية المحدد تقريبًا، فيحسم الترتيب في ملف CSS الناتج، وTailwind يرتّب الـ variants بحيث تأتي <code>hover</code> ثم <code>focus</code> ثم <code>active</code> ثم <code>disabled</code> وهكذا الأحدث يغلب. لذلك <code>disabled:bg-gray-300</code> تغلب <code>hover:bg-sky-700</code> دون حيل.", "They have roughly equal selector specificity, so the order in the generated CSS decides, and Tailwind sorts variants so <code>hover</code> comes before <code>focus</code>, then <code>active</code>, then <code>disabled</code>; later wins. That is why <code>disabled:bg-gray-300</code> beats <code>hover:bg-sky-700</code> with no tricks.") },
      { lv: "senior", q: D("كيف تعرّف حالة مخصصة مثل <code>pointer-coarse</code> أو variant جديد في v4؟", "How do you define a custom state such as <code>pointer-coarse</code> or a new variant in v4?"),
        a: A("تستخدم <code>@custom-variant</code> في ملف CSS، مثل <code>@custom-variant theme-night (&amp;:where([data-theme=night] *))</code>. في v3 كانت تحتاج مكوّنًا إضافيًا بدالة <code>addVariant</code> داخل <code>tailwind.config.js</code>. الميزة في v4 أن التعريف يعيش بجانب CSS ولا يحتاج JavaScript.", "Use <code>@custom-variant</code> in your CSS, for example <code>@custom-variant theme-night (&amp;:where([data-theme=night] *))</code>. In v3 you needed a plugin that called <code>addVariant</code> inside <code>tailwind.config.js</code>. In v4 the definition lives next to your CSS and needs no JavaScript.") },
    ],
    refs: [
      { s: "DOCS", u: T + "hover-focus-and-other-states", t: D("Hover وfocus وبقية الحالات", "Hover, focus, and other states") },
      { s: "DOCS", u: T + "adding-custom-styles", t: D("إضافة أنماط مخصصة", "Adding custom styles") },
    ],
    quiz: [
      Q("بعد الترقية من v3 إلى v4 توقف تأثير <code>hover:</code> على جهاز لوحي يعمل باللمس. السبب الأرجح؟", "After upgrading from v3 to v4 the <code>hover:</code> effect stopped on a touch tablet. The likeliest reason?",
        [["v4 تغلّف hover بـ media query تتطلب جهازًا يدعم التمرير", "v4 wraps hover in a media query that requires a hover-capable device"], ["v4 أزالت variant اسمه hover نهائيًا", "v4 removed the hover variant entirely"], ["اللوحي لا يدعم CSS الحديث", "The tablet does not support modern CSS"], ["يجب تفعيل hover في ملف tailwind.config.js", "hover must be enabled in tailwind.config.js"]], 0,
        "في v4 تُطبَّق hover فقط حين يدعم الجهاز التمرير، ويمكن استعادة القديم بـ <code>@custom-variant</code>.", "In v4 hover applies only when the device supports hover; restore the old behaviour with <code>@custom-variant</code>."),
    ],
  },
  "tw-13": {
    deep: [
      { t: D("group وpeer وhas: ثلاث طرق لربط الحالات بين العناصر", "group, peer and has: three ways to link state between elements"),
        html: (() => {
          const c1 = `<a class="group flex gap-2 rounded p-3 hover:bg-slate-100">
  <span class="group-hover:translate-x-1 transition">Go</span>
  <span class="group/icon">
    <svg class="group-hover/icon:text-sky-600">...</svg>
  </span>
</a>

<input class="peer" type="checkbox" />
<label class="peer-checked:font-bold">Agree</label>

<div class="has-[:invalid]:border-red-500 border">
  <input required />
</div>`;
          return D(
            `<p><code>group</code> يضع علامة على الأب فتتأثر أبناؤه بحالته عبر <code>group-hover:</code>، ويمكنك تسمية المجموعات <code>group/icon</code> لتفادي التداخل عند التعشيش. أما <code>peer</code> فيعمل على <strong>الأخ التالي فقط</strong> لأن المحدد الذي يولّده هو <code>~</code>، ولذلك يجب أن يسبق عنصر peer العنصر المتأثر في HTML. وتتيح <code>has-[...]</code> تنسيق الأب بحسب أبنائه.</p>${pre(c1)}<p>ملاحظة للإصدارين: <code>group-*</code> و<code>peer-*</code> موجودتان في v3 وv4، لكن <code>has-*</code> وبقية variants الحديثة مثل <code>not-*</code> و<code>in-*</code> تعتمد على دعم المتصفح للمحدد <code>:has()</code>، وهي حاضرة في v3.4 لكن مفعّلة بشكل أوسع في v4.</p>`,
            `<p><code>group</code> marks a parent so its children react to its state via <code>group-hover:</code>, and you can name groups like <code>group/icon</code> to avoid clashes when nesting. <code>peer</code> works on <strong>following siblings only</strong> because the selector it generates uses <code>~</code>, so the peer element must come before the affected element in the HTML. And <code>has-[...]</code> styles a parent based on its children.</p>${pre(c1)}<p>A note on both versions: <code>group-*</code> and <code>peer-*</code> exist in v3 and v4, but <code>has-*</code> and newer variants such as <code>not-*</code> and <code>in-*</code> rely on browser support for the <code>:has()</code> selector; it arrived in v3.4 and the family is broader in v4.</p>`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("متى تستخدم <code>group</code> بدل <code>hover</code> العادية؟", "When do you use <code>group</code> instead of a plain <code>hover</code>?"),
        a: A("عندما تريد أن يتغير <strong>ابن</strong> عند تمرير الفأرة على <strong>الأب</strong>، مثل أيقونة تتحرك عند المرور على البطاقة كلها. <code>hover</code> العادية تستجيب فقط للعنصر نفسه.", "When you want a <strong>child</strong> to change when the <strong>parent</strong> is hovered, such as an icon that moves when you hover the whole card. A plain <code>hover</code> only reacts to the element itself.") },
      { lv: "junior", q: D("لماذا لا يعمل <code>peer-checked</code> أحيانًا؟", "Why does <code>peer-checked</code> sometimes not work?"),
        a: A("غالبًا لأن العنصر المتأثر يسبق عنصر <code>peer</code> في HTML، أو ليس أخًا مباشرًا له. يجب أن يكون peer قبله وفي نفس الأب لأن المحدد هو الأخ اللاحق <code>~</code>.", "Most often the affected element comes before the <code>peer</code> element in the HTML, or is not its sibling. The peer must come first and share the same parent because the selector is the subsequent-sibling combinator <code>~</code>.") },
      { lv: "mid", q: D("كيف تتفادى تعارض مجموعتين متداخلتين؟", "How do you avoid a clash between two nested groups?"),
        a: A("تسمّي كل مجموعة: <code>group/card</code> و<code>group/btn</code>، وتستخدم <code>group-hover/card:</code>. بدون أسماء يستجيب الابن لأقرب أب فيه <code>group</code> وقد يكون غير المقصود.", "Name each group: <code>group/card</code> and <code>group/btn</code>, then use <code>group-hover/card:</code>. Without names the child reacts to any ancestor with <code>group</code>, possibly the wrong one.") },
      { lv: "mid", q: D("ما الفرق بين variants الأبناء <code>*:</code> و<code>group</code>؟", "What is the difference between the child variant <code>*:</code> and <code>group</code>?"),
        a: A("<code>*:p-2</code> على الأب تنسّق كل أبنائه المباشرين دون أن تكتب على كل ابن. أما <code>group</code> فتنقل حالة الأب (hover وغيره) إلى الأبناء. الأولى لتنسيق ثابت، والثانية لتنسيق متفاعل. وانتبه أن <code>*:</code> لها خصوصية أعلى فقد تتغلب على فئة الابن نفسه.", "<code>*:p-2</code> on a parent styles all direct children without writing on each one. <code>group</code> passes the parent state (hover and so on) to descendants. The first is for static styling, the second for reactive styling. Note <code>*:</code> has higher specificity so it can override the child own class.") },
      { lv: "senior", q: D("متى تفضّل <code>has-[...]</code> على JavaScript لتنسيق الأب؟ وما المحاذير؟", "When do you prefer <code>has-[...]</code> over JavaScript to style a parent, and what are the caveats?"),
        a: A("عندما تكون الحالة موجودة في DOM أصلًا (حقل غير صالح، مربع محدد) فتوفر الكود وتتجنب تزامن الحالة. المحاذير: دعم المتصفحات القديمة، وكلفة الأداء إذا كان المحدد واسعًا على DOM كبير، وصعوبة قراءته إن تعقد. للحالات التي تأتي من منطق التطبيق استخدم سمات <code>data-*</code> وvariant من نوع <code>data-[state=open]:</code>.", "When the state already exists in the DOM (an invalid field, a checked box), which saves code and avoids state syncing. Caveats: older browser support, a performance cost if the selector is broad on a large DOM, and readability when it gets complex. For state coming from app logic use <code>data-*</code> attributes with a variant like <code>data-[state=open]:</code>.") },
    ],
    refs: [
      { s: "DOCS", u: T + "hover-focus-and-other-states", t: D("الحالات والتنسيق حسب العناصر المرتبطة", "States and styling based on related elements") },
      { s: "DOCS", u: T + "responsive-design", t: D("مرجع بادئات variants", "Variants prefix reference") },
    ],
    quiz: [
      Q("<code>&lt;label class=&quot;peer-checked:font-bold&quot;&gt;</code> يأتي <strong>قبل</strong> <code>&lt;input class=&quot;peer&quot; type=&quot;checkbox&quot;&gt;</code> في HTML ولا يتغير الخط. لماذا؟", "A <code>&lt;label class=&quot;peer-checked:font-bold&quot;&gt;</code> comes <strong>before</strong> an <code>&lt;input class=&quot;peer&quot; type=&quot;checkbox&quot;&gt;</code> in HTML and the font never changes. Why?",
        [["peer يعمل على الأخوة اللاحقة فقط بالمحدد ~", "peer works only on following siblings through the ~ selector"], ["لأن checkbox لا يدعم حالة checked", "Because checkbox cannot be checked"], ["لأن label لا يقبل font-bold", "Because label does not accept font-bold"], ["peer يحتاج تفعيلًا في ملف الإعداد", "peer must be enabled in the config file"]], 0,
        "المحدد الناتج يستهدف الأخ اللاحق، فيجب وضع peer أولًا.", "The generated selector targets the later sibling, so put the peer first."),
    ],
  },
  "tw-14": {
    deep: [
      { t: D("الوضع الداكن: media أم فئة أم سمة؟ وفرق v3 وv4", "Dark mode: media, class or attribute? And v3 versus v4"),
        html: (() => {
          const c1 = `/* v4: default = prefers-color-scheme. Switch to a manual toggle: */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));`;
          const c2 = `// v3 (tailwind.config.js)
module.exports = { darkMode: "class" };

// toggle without a flash: run before first paint
document.documentElement.classList.toggle(
  "dark",
  localStorage.theme === "dark" ||
    (!("theme" in localStorage) && matchMedia("(prefers-color-scheme: dark)").matches));`;
          return D(
            `<p>افتراضيًا <code>dark:</code> تتبع إعداد النظام عبر <code>prefers-color-scheme</code> في الإصدارين. لإضافة زر تبديل يدوي تحتاج استراتيجية الفئة أو السمة. في v4 تعيد تعريف variant بالأمر <code>@custom-variant</code> داخل CSS كما يلي.</p>${pre(c1)}<p>أما في v3 فكان الإعداد <code>darkMode: &quot;class&quot;</code> في ملف الإعداد، والنتيجة نفسها. لتفادي وميض الوضع الفاتح عند التحميل نفّذ سكربتًا صغيرًا في <code>&lt;head&gt;</code> قبل أول رسم يضيف الفئة <code>dark</code> إلى <code>&lt;html&gt;</code>.</p>${pre(c2)}`,
            `<p>By default <code>dark:</code> follows the system setting through <code>prefers-color-scheme</code> in both versions. For a manual toggle you need the class or attribute strategy. In v4 you redefine the variant with <code>@custom-variant</code> in CSS like this.</p>${pre(c1)}<p>In v3 the setting was <code>darkMode: &quot;class&quot;</code> in the config file, with the same result. To avoid a flash of light mode on load, run a tiny script in <code>&lt;head&gt;</code> before first paint that adds the <code>dark</code> class to <code>&lt;html&gt;</code>.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("كيف يعرف <code>dark:</code> أن المستخدم يفضّل الداكن؟", "How does <code>dark:</code> know the user prefers dark?"),
        a: A("افتراضيًا يولّد <code>@media (prefers-color-scheme: dark)</code> فيتبع إعداد نظام التشغيل أو المتصفح دون أي JavaScript. لا يوجد تخزين ولا زر في هذه الحالة.", "By default it generates <code>@media (prefers-color-scheme: dark)</code>, so it follows the OS or browser setting with no JavaScript. There is no storage or toggle in that mode.") },
      { lv: "junior", q: D("كيف تكتب مكوّنًا يتكيف مع الوضعين؟", "How do you write a component that adapts to both modes?"),
        a: A("تكتب اللون الفاتح كأساس وتضيف تجاوزات <code>dark:</code> مثل <code>bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100</code>. وراجع التباين في الوضعين، لأن عكس الألوان آليًا لا يكفي.", "Write the light color as the base and add <code>dark:</code> overrides like <code>bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100</code>. Check contrast in both modes, since mechanically inverting colors is not enough.") },
      { lv: "mid", q: D("كيف تنفّذ زر تبديل يدوي في v4؟", "How do you implement a manual toggle in v4?"),
        a: A("تعرّف <code>@custom-variant dark (&amp;:where(.dark, .dark *))</code> ثم تبدّل الفئة <code>dark</code> على <code>html</code> وتحفظ الاختيار في <code>localStorage</code>. يمكن استخدام سمة مثل <code>data-theme</code> بالطريقة نفسها. في v3 تضبط <code>darkMode: &quot;class&quot;</code> بدل ذلك.", "Define <code>@custom-variant dark (&amp;:where(.dark, .dark *))</code>, toggle the <code>dark</code> class on <code>html</code>, and save the choice in <code>localStorage</code>. A <code>data-theme</code> attribute works the same way. In v3 you set <code>darkMode: &quot;class&quot;</code> instead.") },
      { lv: "mid", q: D("لماذا يظهر وميض أبيض عند تحميل الصفحة في الوضع الداكن؟", "Why does a white flash appear on load in dark mode?"),
        a: A("لأن السكربت الذي يضيف الفئة يعمل بعد أول رسم أو داخل حزمة متأخرة. الحل سكربت مضمّن صغير في <code>head</code> يقرأ التفضيل ويضيف الفئة قبل الرسم، مع <code>color-scheme</code> لتتلاءم عناصر المتصفح الأصلية.", "Because the script adding the class runs after first paint or inside a late bundle. The fix is a small inline script in <code>head</code> that reads the preference and adds the class before paint, plus <code>color-scheme</code> so native browser controls match.") },
      { lv: "senior", q: D("كيف تصمّم نظام ألوان يتبدل دون تكرار <code>dark:</code> في كل عنصر؟", "How do you design a color system that switches without repeating <code>dark:</code> on every element?"),
        a: A("تعرّف متغيرات دلالية مثل <code>--color-surface</code> في <code>:root</code> وتعيد تعريفها تحت <code>.dark</code>، ثم تعرضها في <code>@theme inline</code> لتحصل على فئات مثل <code>bg-surface</code>. فيتغير المظهر كله من مكان واحد ويقل الكود في HTML، ويبقى <code>dark:</code> للاستثناءات فقط.", "Define semantic variables such as <code>--color-surface</code> in <code>:root</code>, redefine them under <code>.dark</code>, then expose them through <code>@theme inline</code> to get classes like <code>bg-surface</code>. The whole look switches from one place, HTML shrinks, and <code>dark:</code> stays for exceptions only.") },
    ],
    refs: [
      { s: "DOCS", u: T + "dark-mode", t: D("الوضع الداكن", "Dark mode") },
      { s: "DOCS", u: T + "theme", t: D("متغيرات السمة", "Theme variables") },
    ],
    quiz: [
      Q("وضعت زر تبديل يضيف الفئة <code>dark</code> إلى <code>html</code> في مشروع v4 ولا يحدث شيء عندما يكون النظام فاتحًا. ما الناقص؟", "You added a toggle that adds the <code>dark</code> class to <code>html</code> in a v4 project and nothing happens while the OS is light. What is missing?",
        [["تعريف @custom-variant dark ليعتمد على الفئة", "A @custom-variant dark definition that keys off the class"], ["تثبيت إضافة dark-mode من npm", "Installing a dark-mode package from npm"], ["كتابة dark: بحرف كبير", "Writing dark: in uppercase"], ["حذف Preflight", "Removing Preflight"]], 0,
        "الافتراضي هو media query، فلا يستجيب للفئة حتى تعيد تعريف variant.", "The default is a media query, so it ignores the class until you redefine the variant."),
    ],
  },
  "tw-15": {
    deep: [
      { t: D("الحركة الآمنة: ما الذي يُرسَم على GPU وكيف تحترم تفضيل تقليل الحركة", "Safe motion: what stays on the GPU and how to respect reduced motion"),
        html: (() => {
          const c1 = `<button class="transition duration-200 ease-out
  hover:-translate-y-0.5 hover:shadow-lg
  motion-reduce:transition-none motion-reduce:hover:translate-y-0">Buy</button>

<div class="size-3 animate-spin motion-reduce:animate-none"></div>`;
          const c2 = `/* v4: individual transform properties */
.card { translate: 0 -2px; rotate: 3deg; scale: 1.05; }
/* v3 compiled all of them into one transform: translate() rotate() scale() */`;
          return D(
            `<p>أرخص الخصائص للحركة هي <code>transform</code> و<code>opacity</code> لأنها لا تُعيد حساب التخطيط ويمكن للمتصفح ترحيلها إلى GPU. أما تحريك <code>width</code> أو <code>top</code> أو <code>margin</code> فيُعيد التخطيط في كل إطار. والفئة <code>transition</code> تحدد قائمة خصائص معقولة (ألوان وتحويلات وظل) وليس كل الخصائص. واحترم المستخدمين الحسّاسين للحركة عبر <code>motion-reduce:</code>.</p>${pre(c1)}<p>فرق الإصدارين: في v4 تتحول <code>translate-*</code> و<code>rotate-*</code> و<code>scale-*</code> إلى خصائص CSS مستقلة، فيمكن تحريك كل واحدة بمفردها، وصار <code>transform-none</code> لا يلغيها. أما في v3 فكانت كلها تُجمَّع في <code>transform</code> واحدة ويلزم <code>transform</code> للتفعيل في الإصدارات القديمة.</p>${pre(c2)}`,
            `<p>The cheapest properties to animate are <code>transform</code> and <code>opacity</code> because they do not recompute layout and the browser can hand them to the GPU. Animating <code>width</code>, <code>top</code> or <code>margin</code> triggers layout every frame. The <code>transition</code> class sets a sensible list of properties (colors, transforms, shadow), not every property. Respect motion-sensitive users with <code>motion-reduce:</code>.</p>${pre(c1)}<p>The version difference: in v4 <code>translate-*</code>, <code>rotate-*</code> and <code>scale-*</code> compile to independent CSS properties, so each can be animated alone, and <code>transform-none</code> no longer resets them. In v3 they were all combined into a single <code>transform</code> and old versions needed the <code>transform</code> class to enable them.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>transition</code> و<code>animate-*</code>؟", "What is the difference between <code>transition</code> and <code>animate-*</code>?"),
        a: A("<code>transition</code> تنقل العنصر بسلاسة بين حالتين عندما تتغير خاصية (مثل hover). أما <code>animate-*</code> فتشغّل @keyframes تلقائيًا ودون حدث، مثل <code>animate-spin</code> و<code>animate-pulse</code>، وقد تتكرر باستمرار.", "<code>transition</code> smoothly moves an element between two states when a property changes (such as on hover). <code>animate-*</code> plays @keyframes automatically with no trigger, such as <code>animate-spin</code> and <code>animate-pulse</code>, and may loop forever.") },
      { lv: "junior", q: D("لماذا لا تحدث الانتقالة عند hover رغم وجود <code>hover:scale-110</code>؟", "Why is there no smooth effect on hover despite <code>hover:scale-110</code>?"),
        a: A("لأنك لم تضف <code>transition</code> ومدتها. التغيير يحدث فورًا بدونها. أضف <code>transition duration-200</code> على العنصر الأساسي لا على حالة hover حتى تعمل الانتقالة عند الدخول والخروج.", "Because you did not add <code>transition</code> and a duration; without them the change is instant. Put <code>transition duration-200</code> on the base element, not on the hover state, so it animates both entering and leaving.") },
      { lv: "mid", q: D("لماذا يُفضَّل تحريك transform بدل الهامش؟", "Why animate transform rather than margin?"),
        a: A("لأن الهامش يغيّر التخطيط فيُعاد حساب مواضع العناصر المجاورة وإعادة الرسم في كل إطار. أما <code>transform</code> فتؤثر في طبقة التركيب فقط، فتكون الحركة أنعم وأرخص على المعالج، خصوصًا على الأجهزة الضعيفة.", "Because margin changes layout, so neighbouring elements are recomputed and repainted every frame. <code>transform</code> affects only the compositing layer, so motion is smoother and cheaper for the CPU, especially on weak devices.") },
      { lv: "mid", q: D("كيف تضيف keyframes مخصصة في v4 مقارنة بـ v3؟", "How do you add custom keyframes in v4 compared with v3?"),
        a: A("في v4 تعرّف داخل <code>@theme</code> المتغير <code>--animate-wiggle</code> وكتلة <code>@keyframes wiggle</code> فتحصل على <code>animate-wiggle</code>. في v3 كنت تضيفها في <code>theme.extend.keyframes</code> و<code>theme.extend.animation</code> داخل ملف الإعداد.", "In v4 you define <code>@theme</code> with the variable <code>--animate-wiggle</code> and a block <code>@keyframes wiggle</code>, and get <code>animate-wiggle</code>. In v3 you added them under <code>theme.extend.keyframes</code> and <code>theme.extend.animation</code> in the config file.") },
      { lv: "senior", q: D("كيف تتعامل مع الحركة ومستخدمي <code>prefers-reduced-motion</code> على مستوى المشروع؟", "How do you handle motion and <code>prefers-reduced-motion</code> project-wide?"),
        a: A("الحركة الزخرفية تُلغى بـ <code>motion-reduce:transition-none motion-reduce:animate-none</code>، وتُستبدل الحركة الضرورية (مثل مؤشر التحميل) بشكل ثابت أو تلاشٍ بسيط. يمكن تجميع ذلك في مكوّن أو variant مخصص حتى لا يُنسى. والأفضل جعل <code>motion-safe:</code> هو من يضيف الحركة، فتكون الحركة اختيارية افتراضيًا.", "Decorative motion is removed with <code>motion-reduce:transition-none motion-reduce:animate-none</code>, and essential motion (like a loading indicator) is replaced by a static shape or a simple fade. Bundle that in a component or custom variant so it is not forgotten. Better still, let <code>motion-safe:</code> add the motion so it is opt-in by default.") },
    ],
    refs: [
      { s: "DOCS", u: T + "transition-property", t: D("transition-property", "transition-property") },
      { s: "DOCS", u: T + "animation", t: D("الحركة animation", "Animation") },
    ],
    quiz: [
      Q("أي تحريك هو الأرخص أداءً لتحريك بطاقة إلى الأعلى عند hover؟", "Which is the cheapest way to lift a card on hover?",
        [["<code>hover:-translate-y-1</code> مع transition", "<code>hover:-translate-y-1</code> with a transition"], ["<code>hover:-mt-1</code> مع transition", "<code>hover:-mt-1</code> with a transition"], ["<code>hover:top-0</code> مع transition", "<code>hover:top-0</code> with a transition"], ["<code>hover:h-40</code> مع transition", "<code>hover:h-40</code> with a transition"]], 0,
        "transform لا يعيد التخطيط ويمكن ترحيله إلى GPU، بخلاف الهامش والارتفاع.", "transform does not trigger layout and can run on the GPU, unlike margin and height."),
    ],
  },
  "tw-16": {
    deep: [
      { t: D("القيم الاعتباطية: القواعد التقنية والفخاخ", "Arbitrary values: technical rules and traps"),
        html: (() => {
          const c1 = `<div class="w-[17rem] bg-[#0ea5e9] top-[calc(100%-2rem)]
  grid-cols-[1fr_auto_1fr] [mask-type:luminance]
  bg-[length:20px_20px] text-[length:var(--fs)]"></div>

<!-- v4 shorthand for var(--brand) -->
<div class="bg-(--brand)"></div>
<!-- longer form, works in v3 and v4 -->
<div class="bg-[var(--brand)]"></div>`;
          const c2 = `<!-- v3: one-off variant with a selector -->
<div class="[&>p]:mb-2 [@media(min-width:900px)]:flex">...</div>

<!-- dynamic value: pass through a CSS variable, not a class -->
<div style="--w: 340px" class="w-(--w)">...</div>`;
          return D(
            `<p>الأقواس المربعة تكتب قيمة أي خاصية مباشرة. المسافات تُكتب بشرطة سفلية لأن الفراغ يفصل الفئات، وTailwind يحوّلها إلى فراغ. وعندما تكون القيمة غامضة النوع تضيف تلميحًا مثل <code>length:</code> أو <code>color:</code>. في v4 اختصار <code>bg-(--brand)</code> يعني <code>var(--brand)</code>، وفي v3 تكتب <code>bg-[var(--brand)]</code> الأطول.</p>${pre(c1)}<p>وبما أن الماسح يقرأ النص فقط، فالقيمة الديناميكية القادمة من JavaScript لا تعمل داخل الاسم. مرّرها كمتغير CSS في <code>style</code>. كما يمكنك كتابة variant اعتباطي بمحدد كامل.</p>${pre(c2)}`,
            `<p>Square brackets write any property value directly. Spaces are written as underscores because a space would split the class, and Tailwind converts them back. When the value type is ambiguous you add a hint such as <code>length:</code> or <code>color:</code>. In v4 the shorthand <code>bg-(--brand)</code> means <code>var(--brand)</code>, while in v3 you write the longer <code>bg-[var(--brand)]</code>.</p>${pre(c1)}<p>Because the scanner only reads text, a dynamic value coming from JavaScript does not work inside the name. Pass it as a CSS variable in <code>style</code>. You can also write an arbitrary variant with a full selector.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("متى تستخدم <code>w-[300px]</code> بدل <code>w-72</code>؟", "When do you use <code>w-[300px]</code> instead of <code>w-72</code>?"),
        a: A("عندما تكون القيمة من تصميم محدد ولا توجد في المقياس. أما إن وُجدت قيمة قريبة فالأفضل استخدام المقياس للاتساق. وإن تكررت القيمة الاعتباطية في أكثر من مكان فهي مرشحة لتصبح قيمة في <code>@theme</code>.", "When the value comes from a specific design and does not exist on the scale. If a close scale value exists, the scale is better for consistency. If an arbitrary value repeats in several places, it is a candidate to become a value in <code>@theme</code>.") },
      { lv: "junior", q: D("كيف تكتب قيمة فيها فراغ مثل <code>grid-template-columns: 1fr auto</code>؟", "How do you write a value containing a space like <code>grid-template-columns: 1fr auto</code>?"),
        a: A("تستبدل الفراغ بشرطة سفلية: <code>grid-cols-[1fr_auto]</code>. الفراغ الحقيقي يقسم السلسلة إلى فئتين فلا يفهمها Tailwind.", "Replace the space with an underscore: <code>grid-cols-[1fr_auto]</code>. A literal space would split the string into two classes and Tailwind would not understand it.") },
      { lv: "mid", q: D("لماذا يفشل <code>w-[${width}px]</code> في الإنتاج؟ وما البديل؟", "Why does <code>w-[${width}px]</code> fail in production, and what is the alternative?"),
        a: A("لأن الاسم الكامل لا يظهر في المصدر والماسح لا ينفّذ JavaScript. البديل أن تمرّر القيمة كمتغير: <code>style={{ &quot;--w&quot;: width + &quot;px&quot; }}</code> وتكتب <code>w-(--w)</code> في v4 أو <code>w-[var(--w)]</code> في v3.", "Because the full name never appears in the source and the scanner does not run JavaScript. The alternative is to pass the value as a variable: <code>style={{ &quot;--w&quot;: width + &quot;px&quot; }}</code> and write <code>w-(--w)</code> in v4 or <code>w-[var(--w)]</code> in v3.") },
      { lv: "mid", q: D("ما الفرق بين <code>bg-[#fff]</code> و<code>bg-[color:var(--x)]</code>؟", "What is the difference between <code>bg-[#fff]</code> and <code>bg-[color:var(--x)]</code>?"),
        a: A("الأولى قيمة صريحة يتعرف Tailwind على نوعها كلونًا. الثانية متغير غامض النوع: قد يكون لونًا أو صورة أو حجمًا، فتحتاج تلميح النوع <code>color:</code> ليعرف أي خاصية يولّد (<code>background-color</code> أو <code>background-size</code>).", "The first is an explicit value Tailwind recognizes as a color. The second is a variable of ambiguous type, which could be a color, image or size, so the <code>color:</code> type hint tells it which property to generate (<code>background-color</code> or <code>background-size</code>).") },
      { lv: "senior", q: D("كيف تمنع الإفراط في القيم الاعتباطية داخل فريق؟", "How do you prevent overuse of arbitrary values on a team?"),
        a: A("تعتبرها استثناءً يحتاج مراجعة: ترقّي القيم المتكررة إلى رموز في <code>@theme</code> (مسافات وألوان وأحجام)، وتضيف قاعدة lint مثل <code>no-arbitrary-value</code> في إضافة eslint المخصصة إن لزم، وتراجع أي <code>[...]</code> في طلبات الدمج. الهدف الحفاظ على مقياس تصميم واحد قابل للتغيير من مكان واحد.", "Treat them as an exception that needs review: promote repeated values to tokens in <code>@theme</code> (spacing, colors, sizes), add a lint rule such as <code>no-arbitrary-value</code> with a custom ESLint plugin if needed, and review every <code>[...]</code> in pull requests. The goal is one design scale that can change from a single place.") },
    ],
    refs: [
      { s: "DOCS", u: T + "adding-custom-styles", t: D("القيم الاعتباطية", "Arbitrary values") },
      { s: "DOCS", u: T + "detecting-classes-in-source-files", t: D("اكتشاف الفئات في ملفات المصدر", "Detecting classes in source files") },
    ],
    quiz: [
      Q("تريد استخدام عرض يأتي من حالة React (<code>340px</code>). ما الأسلوب الصحيح في v4؟", "You need a width coming from React state (<code>340px</code>). What is the correct approach in v4?",
        [["تمرير <code>--w</code> في style واستخدام <code>w-(--w)</code>", "Pass <code>--w</code> in style and use <code>w-(--w)</code>"], ["كتابة <code>w-[${w}px]</code> داخل className", "Write <code>w-[${w}px]</code> inside className"], ["إضافة <code>safelist</code> في package.json", "Add a <code>safelist</code> in package.json"], ["استخدام <code>w-340</code> مباشرة", "Use <code>w-340</code> directly"]], 0,
        "الاسم الكامل لا يظهر في المصدر فلا يُولَّد، والمتغير يحمل القيمة وقت التشغيل.", "The full name never appears in the source so it is not generated; the variable carries the runtime value."),
    ],
  },
  "tw-17": {
    deep: [
      { t: D("@theme: كيف يتحول المتغير إلى فئة وماذا يحدث لمساحات الأسماء", "@theme: how a variable becomes a class and what namespaces do"),
        html: (() => {
          const c1 = `@import "tailwindcss";

@theme {
  --color-brand-500: oklch(0.62 0.19 255);
  --font-display: "Inter", sans-serif;
  --spacing: 0.25rem;
  --breakpoint-3xl: 120rem;
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
}
/* generates: bg-brand-500, font-display, 3xl:, ease-snappy */`;
          const c2 = `@theme {
  --color-*: initial;          /* wipe the default palette */
  --color-ink: #111;
}
@theme inline {
  --color-surface: var(--surface); /* inline the var, do not indirect */
}`;
          return D(
            `<p>أي متغير داخل <code>@theme</code> يبدأ بمساحة اسم معروفة يولّد فئات تلقائيًا: <code>--color-*</code> للألوان، و<code>--font-*</code> للخطوط، و<code>--breakpoint-*</code> للنقاط، و<code>--spacing</code> للمقياس. وهو أيضًا يُصدَّر كمتغير CSS حقيقي في <code>:root</code> فتستخدمه في CSS عادي بـ <code>var(--color-brand-500)</code>.</p>${pre(c1)}<p>يمكن حذف مساحة اسم كاملة بـ <code>initial</code> لتبدأ من لوحة خاصة بك. وعندما تشير إلى متغير آخر استخدم <code>@theme inline</code> حتى لا تتسلسل المراجع. هذا كله جديد في v4؛ في v3 كان الإعداد كائن JavaScript <code>theme.extend.colors</code> في <code>tailwind.config.js</code> ولا توجد متغيرات CSS تلقائية.</p>${pre(c2)}`,
            `<p>Any variable inside <code>@theme</code> that starts with a known namespace generates classes automatically: <code>--color-*</code> for colors, <code>--font-*</code> for fonts, <code>--breakpoint-*</code> for breakpoints, and <code>--spacing</code> for the scale. It is also exported as a real CSS variable on <code>:root</code>, so plain CSS can use <code>var(--color-brand-500)</code>.</p>${pre(c1)}<p>You can wipe an entire namespace with <code>initial</code> to start from your own palette. And when you reference another variable use <code>@theme inline</code> so references are not chained. All of this is new in v4; in v3 configuration was a JavaScript object <code>theme.extend.colors</code> in <code>tailwind.config.js</code> and there were no automatic CSS variables.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("كيف تضيف لونًا باسم <code>brand</code> إلى Tailwind v4؟", "How do you add a color named <code>brand</code> to Tailwind v4?"),
        a: A("داخل <code>@theme</code> تكتب <code>--color-brand: #0ea5e9;</code> فتحصل مباشرة على <code>bg-brand</code> و<code>text-brand</code> و<code>border-brand</code> وغيرها. في v3 كنت تضيفه في <code>theme.extend.colors</code> داخل ملف الإعداد.", "Inside <code>@theme</code> write <code>--color-brand: #0ea5e9;</code> and you immediately get <code>bg-brand</code>, <code>text-brand</code>, <code>border-brand</code> and so on. In v3 you added it under <code>theme.extend.colors</code> in the config file.") },
      { lv: "junior", q: D("ما الفرق بين <code>@theme</code> و<code>:root</code> لتعريف المتغيرات؟", "What is the difference between <code>@theme</code> and <code>:root</code> for defining variables?"),
        a: A("متغيرات <code>:root</code> عادية لا تنتج فئات. أما <code>@theme</code> فتخبر Tailwind بأن هذا رمز تصميم فيولّد له فئات ومتغيرات. استخدم <code>:root</code> للقيم التي لا تحتاج فئات.", "Variables in <code>:root</code> are plain and produce no classes. <code>@theme</code> tells Tailwind this is a design token, so it generates classes and variables. Use <code>:root</code> for values that need no utilities.") },
      { lv: "mid", q: D("كيف تستبدل لوحة الألوان الافتراضية بالكامل؟", "How do you replace the default palette entirely?"),
        a: A("تكتب <code>--color-*: initial;</code> داخل <code>@theme</code> ثم تعرّف ألوانك. هذا يمسح كل ألوان Tailwind فلا يبقى <code>bg-sky-500</code> مثلًا. يمكن فعل ذلك لأي مساحة اسم مثل الخطوط والظلال.", "Write <code>--color-*: initial;</code> inside <code>@theme</code> then define your own colors. That clears every Tailwind color so <code>bg-sky-500</code> no longer exists, for example. You can do the same for any namespace such as fonts and shadows.") },
      { lv: "mid", q: D("متى تحتاج <code>@theme inline</code>؟", "When do you need <code>@theme inline</code>?"),
        a: A("عندما تشير قيمة الرمز إلى متغير آخر، مثل <code>--color-surface: var(--surface)</code>. بدونها قد يُحسَب المتغير في موضع التعريف لا موضع الاستخدام فلا تتغير القيمة عند تبديل الوضع الداكن. مع <code>inline</code> تُدرج القيمة داخل الفئة نفسها.", "When a token value points to another variable, like <code>--color-surface: var(--surface)</code>. Without it the variable may resolve where it is defined rather than where it is used, so values do not change when you switch dark mode. With <code>inline</code> the value is inserted into the utility itself.") },
      { lv: "senior", q: D("كيف تنقل مشروع v3 مبنيًا على <code>tailwind.config.js</code> إلى v4؟", "How do you migrate a v3 project built on <code>tailwind.config.js</code> to v4?"),
        a: A("شغّل أداة الترقية الرسمية <code>npx @tailwindcss/upgrade</code> التي تنقل الإعداد إلى <code>@theme</code> وتحدّث <code>@tailwind</code> إلى <code>@import</code>. تُراجَع التغييرات الكاسرة يدويًا (مثل تغيير ألوان الحدود الافتراضية وإعادة تسمية <code>shadow-sm</code>). وإن لزم تدريجيًا يمكن إبقاء الملف القديم بـ <code>@config</code> لحين اكتمال النقل. والمتصفحات المستهدفة الأحدث شرط لـ v4.", "Run the official upgrade tool <code>npx @tailwindcss/upgrade</code>, which moves config into <code>@theme</code> and updates <code>@tailwind</code> to <code>@import</code>. Review breaking changes manually (such as the changed default border color and renamed <code>shadow-sm</code>). If needed, keep the old file temporarily with <code>@config</code> until the move completes. v4 also requires newer target browsers.") },
    ],
    refs: [
      { s: "DOCS", u: T + "theme", t: D("متغيرات السمة @theme", "Theme variables with @theme") },
      { s: "DOCS", u: "https://tailwindcss.com/docs/upgrade-guide", t: D("دليل الترقية إلى v4", "Upgrade guide to v4") },
    ],
    quiz: [
      Q("عرّفت <code>--color-surface: var(--surface)</code> داخل <code>@theme</code> ولا يتغير اللون عند تبديل الوضع الداكن. ما الحل؟", "You defined <code>--color-surface: var(--surface)</code> in <code>@theme</code> and the color does not change when dark mode switches. The fix?",
        [["استخدام <code>@theme inline</code> لهذا الرمز", "Use <code>@theme inline</code> for this token"], ["كتابة <code>!important</code> في المتغير", "Add <code>!important</code> to the variable"], ["نقله إلى tailwind.config.js", "Move it into tailwind.config.js"], ["إعادة تسمية الفئة بحرف كبير", "Rename the class with a capital letter"]], 0,
        "inline يضع القيمة داخل الفئة فتُحسب عند الاستخدام وتتبع الوضع.", "inline places the value inside the utility so it resolves at use-time and follows the mode."),
    ],
  },
  "tw-18": {
    deep: [
      { t: D("@apply و@layer: الطبقات والخصوصية وما الذي تغيّر في v4", "@apply and @layer: cascade layers, specificity and what changed in v4"),
        html: (() => {
          const c1 = `@import "tailwindcss";

@layer components {
  .btn {
    @apply inline-flex items-center rounded-lg px-4 py-2 font-medium
           bg-sky-600 text-white hover:bg-sky-700;
  }
}

@utility tab-4 {
  tab-size: 4;
}`;
          const c2 = `/* v3 */
@tailwind base;
@tailwind components;
@tailwind utilities;
@layer utilities { .tab-4 { tab-size: 4; } }

/* v4: real CSS cascade layers: theme, base, components, utilities */`;
          return D(
            `<p><code>@apply</code> تنسخ قواعد فئات Tailwind إلى فئتك الخاصة. وتضعها داخل <code>@layer components</code> لتأتي قبل الأدوات فيسهل على <code>px-8</code> في HTML أن تتغلب عليها. في v4 الطبقات هي <strong>طبقات CSS حقيقية</strong> (<code>@layer</code> الأصلية)، ولإنشاء أداة جديدة تدعم variants مثل <code>hover:</code> تستخدم <code>@utility</code> بدل <code>@layer utilities</code>.</p>${pre(c1)}<p>في v3 كانت <code>@layer</code> توجيهًا خاصًا بـ Tailwind مرتبطًا بالتوجيهات <code>@tailwind</code> الثلاثة ويحذف ما لا يُستخدم. والفرق العملي أن CSS الذي تكتبه خارج أي طبقة في v4 يتغلب على كل الأدوات.</p>${pre(c2)}`,
            `<p><code>@apply</code> copies the rules of Tailwind classes into your own class. Put it inside <code>@layer components</code> so it comes before utilities and a <code>px-8</code> in HTML can easily override it. In v4 layers are <strong>real CSS cascade layers</strong> (native <code>@layer</code>), and to create a new utility that supports variants like <code>hover:</code> you use <code>@utility</code> instead of <code>@layer utilities</code>.</p>${pre(c1)}<p>In v3 <code>@layer</code> was a Tailwind-specific directive tied to the three <code>@tailwind</code> directives and purged what you did not use. The practical difference is that CSS you write outside any layer in v4 beats all utilities.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("متى يكون <code>@apply</code> مناسبًا؟", "When is <code>@apply</code> appropriate?"),
        a: A("عندما تحتاج فئة واحدة لعناصر لا تتحكم في HTML الخاص بها (محتوى من CMS، أو مكتبة خارجية). وفي بقية الحالات الأفضل استخراج مكوّن (React أو Vue أو قالب) وإبقاء الفئات في HTML، لأن التكرار هناك لا يكلّف شيئًا.", "When you need one class for elements whose HTML you do not control (CMS content, a third-party library). In other cases extract a component (React, Vue or a template) and keep utilities in the HTML, because repetition there costs nothing.") },
      { lv: "junior", q: D("ما الفرق بين المكوّن والفئة المستخرجة بـ <code>@apply</code>؟", "What is the difference between a component and a class extracted with <code>@apply</code>?"),
        a: A("المكوّن يعيد استخدام الهيكل والمنطق معًا ويبقي الفئات مرئية، وتغيير واحد ينعكس في كل مكان. أما <code>@apply</code> فتعيد استخدام التنسيق فقط، وتخلق اسمًا جديدًا عليك صيانته، وتضيف CSS مخصصًا بدل الاعتماد على الأدوات.", "A component reuses structure and logic together and keeps utilities visible, so one change spreads everywhere. <code>@apply</code> reuses styling only, creates a new name you must maintain, and adds custom CSS instead of relying on utilities.") },
      { lv: "mid", q: D("لماذا لا يعمل <code>hover:</code> داخل فئة أنشأتها بـ <code>@layer utilities</code> في v4؟", "Why doesn't <code>hover:</code> work on a class created with <code>@layer utilities</code> in v4?"),
        a: A("لأن v4 لم تعد تعامل الفئات داخل <code>@layer utilities</code> كأدوات Tailwind حقيقية. الحل هو <code>@utility name { ... }</code> الذي يسجّلها كأداة فتعمل معها كل الـ variants مثل <code>hover:</code> و<code>md:</code> و<code>dark:</code>.", "Because v4 no longer treats classes in <code>@layer utilities</code> as real Tailwind utilities. The fix is <code>@utility name { ... }</code>, which registers it as a utility so all variants such as <code>hover:</code>, <code>md:</code> and <code>dark:</code> work with it.") },
      { lv: "mid", q: D("لماذا يفشل <code>@apply</code> في ملف CSS منفصل في v4؟", "Why does <code>@apply</code> fail in a separate CSS file in v4?"),
        a: A("لأن كل ملف CSS (أو وحدة Vue وSvelte) يُعالَج بمعزل ولا يعرف الإعداد والسمة. يجب أن يبدأ الملف بـ <code>@reference &quot;../app.css&quot;;</code> حتى يتعرّف على الأدوات والمتغيرات دون تكرار الإخراج. أو استخدم متغيرات CSS <code>var(--color-brand)</code> مباشرة.", "Because each CSS file (or Vue and Svelte module) is processed in isolation and does not know your config and theme. The file must begin with <code>@reference &quot;../app.css&quot;;</code> so it learns the utilities and variables without duplicating the output. Or use CSS variables <code>var(--color-brand)</code> directly.") },
      { lv: "senior", q: D("كيف تتحكم في الخصوصية بين CSS مخصص والأدوات في v4؟", "How do you control specificity between custom CSS and utilities in v4?"),
        a: A("الترتيب يحسمه نظام الطبقات: <code>theme</code> ثم <code>base</code> ثم <code>components</code> ثم <code>utilities</code>، والأحدث يغلب. لذلك CSS غير الموضوع في طبقة يغلب كل الأدوات حتى مع خصوصية أقل. ضع تنسيقات المكوّنات في <code>@layer components</code> حتى تستطيع الأدوات تجاوزها، ولا تلجأ إلى <code>!important</code> إلا للضرورة (ويُكتب في v4 في نهاية الفئة <code>p-4!</code>).", "The cascade-layer order decides: <code>theme</code>, then <code>base</code>, <code>components</code>, then <code>utilities</code>; later wins. So CSS outside any layer beats every utility even with lower specificity. Put component styles in <code>@layer components</code> so utilities can override them, and reach for <code>!important</code> only when necessary (written in v4 at the end of the class, <code>p-4!</code>).") },
    ],
    refs: [
      { s: "DOCS", u: T + "adding-custom-styles", t: D("إضافة أنماط مخصصة", "Adding custom styles") },
      { s: "DOCS", u: T + "functions-and-directives", t: D("الدوال والتوجيهات", "Functions and directives") },
    ],
    quiz: [
      Q("في v4 كتبت <code>@layer utilities { .tab-4 { tab-size: 4 } }</code> ولا تعمل <code>md:tab-4</code>. ما الصحيح؟", "In v4 you wrote <code>@layer utilities { .tab-4 { tab-size: 4 } }</code> and <code>md:tab-4</code> does nothing. What is correct?",
        [["استخدام <code>@utility tab-4 { tab-size: 4 }</code>", "Use <code>@utility tab-4 { tab-size: 4 }</code>"], ["إضافة <code>!important</code> للفئة", "Add <code>!important</code> to the class"], ["كتابتها في tailwind.config.js فقط", "Write it only in tailwind.config.js"], ["تغيير اسمها إلى tab4", "Rename it to tab4"]], 0,
        "<code>@utility</code> تسجّل الأداة فتدعم كل الـ variants.", "<code>@utility</code> registers the utility so it supports every variant."),
    ],
  },
  "tw-19": {
    deep: [
      { t: D("حقول النماذج: إعادة الضبط ثم تصميم الحالات بسمات HTML الحقيقية", "Form fields: the reset, then styling states with real HTML attributes"),
        html: (() => {
          const c1 = `<input type="email" required
  class="w-full rounded-lg border border-slate-300 px-3 py-2
  placeholder:text-slate-400
  focus:border-sky-500 focus:outline-2 focus:outline-sky-500/40
  user-invalid:border-red-500 disabled:bg-slate-100
  aria-[invalid=true]:border-red-500" />

<label class="flex items-center gap-2">
  <input type="checkbox" class="size-4 accent-sky-600" /> Remember me
</label>`;
          const c2 = `/* v3: opt in to base form styles */
/* plugins: [require("@tailwindcss/forms")] */

/* v4: plugin still works through the CSS directive */
@plugin "@tailwindcss/forms";`;
          return D(
            `<p>Preflight يجعل الحقول ترث الخط ويزيل مظهرها الافتراضي جزئيًا، لكنه لا يعطيها حدودًا ولا حشوة، فتبدو بلا تنسيق حتى تصمّمها. استخدم variants المبنية على حالات HTML الحقيقية: <code>invalid</code> و<code>user-invalid</code> و<code>required</code> و<code>disabled</code> و<code>placeholder-shown</code>. وبادئة <code>user-invalid</code> أفضل من <code>invalid</code> لأنها لا تظهر الخطأ قبل أن يتفاعل المستخدم.</p>${pre(c1)}<p>للمربعات ومفاتيح الاختيار يكفي <code>accent-*</code> لتلوين المظهر الأصلي. وللحصول على قاعدة موحدة تضيف الإضافة الرسمية <code>@tailwindcss/forms</code>. في v3 تُسجَّل في <code>plugins</code> داخل ملف الإعداد، وفي v4 تُحمَّل بالتوجيه <code>@plugin</code> داخل CSS.</p>${pre(c2)}`,
            `<p>Preflight makes fields inherit the font and strips some of their default look, but it gives them no border or padding, so they look unstyled until you design them. Use variants built on real HTML states: <code>invalid</code>, <code>user-invalid</code>, <code>required</code>, <code>disabled</code> and <code>placeholder-shown</code>. The <code>user-invalid</code> prefix beats <code>invalid</code> because it does not show an error before the user has interacted.</p>${pre(c1)}<p>For checkboxes and radios <code>accent-*</code> is enough to tint the native look. For a consistent baseline add the official <code>@tailwindcss/forms</code> plugin. In v3 it is registered under <code>plugins</code> in the config file, and in v4 it is loaded with the <code>@plugin</code> directive in CSS.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("لماذا تبدو حقول الإدخال بلا حدود بعد تثبيت Tailwind؟", "Why do inputs look borderless after installing Tailwind?"),
        a: A("لأن Preflight يزيل التنسيقات الافتراضية للمتصفح ولا يضيف بديلًا. عليك إضافة <code>border</code> و<code>px-3 py-2</code> و<code>rounded</code> بنفسك، أو استخدام إضافة <code>@tailwindcss/forms</code> كنقطة بداية.", "Because Preflight removes the browser default styles and adds none back. You add <code>border</code>, <code>px-3 py-2</code> and <code>rounded</code> yourself, or use the <code>@tailwindcss/forms</code> plugin as a starting point.") },
      { lv: "junior", q: D("كيف تلوّن مربع الاختيار؟", "How do you color a checkbox?"),
        a: A("باستخدام <code>accent-sky-600</code> التي تضبط <code>accent-color</code> وتحافظ على المظهر الأصلي وإمكانية الوصول. لتصميم كامل مخصص تخفي الأصلي بـ <code>appearance-none</code> وتبني المظهر بنفسك مع <code>checked:</code>.", "Use <code>accent-sky-600</code>, which sets <code>accent-color</code> and keeps the native look and accessibility. For a fully custom design hide the native one with <code>appearance-none</code> and build the look yourself with <code>checked:</code>.") },
      { lv: "mid", q: D("ما الفرق بين <code>invalid:</code> و<code>user-invalid:</code>؟", "What is the difference between <code>invalid:</code> and <code>user-invalid:</code>?"),
        a: A("<code>invalid:</code> تطابق <code>:invalid</code> فور تحميل الصفحة، فيظهر حقل فارغ مطلوب بحدود حمراء قبل أن يكتب المستخدم شيئًا. <code>user-invalid:</code> تطابق <code>:user-invalid</code> ولا تنطبق إلا بعد تفاعل المستخدم، فتعطي تجربة أهدأ. وهي متاحة في v4 وفي v3.4 وما بعدها مع دعم المتصفح الحديث.", "<code>invalid:</code> matches <code>:invalid</code> immediately on load, so an empty required field shows a red border before the user types anything. <code>user-invalid:</code> matches <code>:user-invalid</code> and applies only after user interaction, giving a calmer experience. It is available in v4 and needs modern browser support.") },
      { lv: "mid", q: D("كيف تنسق حقلًا يعتمد على حالة من مكتبة نماذج (React Hook Form مثلًا)؟", "How do you style a field driven by a form library's state (React Hook Form for example)?"),
        a: A("تمرّر الحالة كسمة: <code>aria-invalid</code> أو <code>data-invalid</code> ثم تنسق بـ <code>aria-invalid:border-red-500</code> أو <code>data-[invalid]:border-red-500</code>. هذا أنظف من بناء أسماء فئات ديناميكية، ويفيد قارئات الشاشة عند استخدام <code>aria-invalid</code>.", "Pass the state as an attribute: <code>aria-invalid</code> or <code>data-invalid</code>, then style with <code>aria-invalid:border-red-500</code> or <code>data-[invalid]:border-red-500</code>. This is cleaner than building dynamic class names and helps screen readers when you use <code>aria-invalid</code>.") },
      { lv: "senior", q: D("كيف تبني نظام حقول قابلًا لإعادة الاستخدام ومتسقًا؟", "How do you build a reusable, consistent field system?"),
        a: A("تغلّف الحقل في مكوّن واحد (label وinput ورسالة خطأ) يأخذ خصائص ويحمل كل الفئات، وتعتمد رموز <code>@theme</code> للألوان والمسافات ونصف القطر، وتستخدم <code>focus-visible</code> وحجم لمس لا يقل عن 44 بكسل، وتربط الخطأ بـ <code>aria-describedby</code>. وتختبر الحالات كلها: افتراضي، تركيز، خطأ، تعطيل، قراءة فقط، والوضع الداكن.", "Wrap the field in a single component (label, input, error message) that takes props and owns all the classes, rely on <code>@theme</code> tokens for color, spacing and radius, use <code>focus-visible</code> and a touch target of at least 44 px, and tie errors with <code>aria-describedby</code>. Test every state: default, focus, error, disabled, read-only and dark mode.") },
    ],
    refs: [
      { s: "DOCS", u: T + "hover-focus-and-other-states", t: D("حالات النماذج", "Form states") },
      { s: "DOCS", u: T + "accent-color", t: D("accent-color", "accent-color") },
    ],
    quiz: [
      Q("تريد إظهار حدود حمراء لحقل بريد غير صالح لكن فقط بعد أن يتفاعل المستخدم معه. أي variant؟", "You want a red border on an invalid email field, but only after the user has interacted with it. Which variant?",
        [["<code>user-invalid:border-red-500</code>", "<code>user-invalid:border-red-500</code>"], ["<code>invalid:border-red-500</code>", "<code>invalid:border-red-500</code>"], ["<code>required:border-red-500</code>", "<code>required:border-red-500</code>"], ["<code>checked:border-red-500</code>", "<code>checked:border-red-500</code>"]], 0,
        "<code>user-invalid</code> لا تنطبق قبل التفاعل، بينما <code>invalid</code> تنطبق عند التحميل.", "<code>user-invalid</code> waits for interaction while <code>invalid</code> applies on load."),
    ],
  },
  "tw-20": {
    deep: [
      { t: D("قائمة مراجعة لمشروع إنتاجي: من الأسماء الديناميكية إلى حجم CSS", "A production checklist: from dynamic class names to CSS size"),
        html: (() => {
          const c1 = `// Variant map: every full class name is present in source
const tone = {
  basic: "bg-slate-100 text-slate-900",
  pro:   "bg-sky-600 text-white ring-2 ring-sky-300",
};
export const Plan = ({ kind, children }) => (
  <article className={"rounded-2xl p-6 " + tone[kind]}>{children}</article>
);`;
          const c2 = `@import "tailwindcss";
@source "../node_modules/@acme/ui";      /* classes inside a package */
@source not "../legacy";                  /* skip a folder */
@source inline("{bg,text}-{red,blue}-500"); /* force-generate */`;
          return D(
            `<p>أكثر أخطاء المشاريع شيوعًا هو بناء أسماء الفئات بالدمج. الحل المضمون خريطة تحتوي الأسماء كاملة كما في المثال، فيراها الماسح ويولّد CSS لها. هذا ينطبق على v3 وv4 بالتساوي.</p>${pre(c1)}<p>في v4 تتحكم في مصادر المسح من CSS نفسه: <code>@source</code> لإضافة مجلد، و<code>@source not</code> لاستثنائه، و<code>@source inline()</code> لإجبار التوليد (ويحل محل <code>safelist</code> في ملف إعداد v3). وخلاصة الممارسات: استخدم المكوّنات لإعادة الاستخدام، وأبقِ المقياس في <code>@theme</code>، وقلّل القيم الاعتباطية، وراجع حجم CSS الناتج في الإنتاج.</p>${pre(c2)}`,
            `<p>The most common project mistake is building class names by concatenation. The reliable fix is a map holding complete names as shown, so the scanner sees them and generates CSS. This applies to v3 and v4 equally.</p>${pre(c1)}<p>In v4 you control scan sources from CSS itself: <code>@source</code> to add a folder, <code>@source not</code> to exclude one, and <code>@source inline()</code> to force generation (replacing <code>safelist</code> in a v3 config file). The practice summary: use components for reuse, keep the scale in <code>@theme</code>, limit arbitrary values, and review the produced CSS size in production.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("كيف تبني بطاقات تسعير متجاوبة بسرعة؟", "How do you build responsive pricing cards quickly?"),
        a: A("تستخدم شبكة <code>grid gap-6 md:grid-cols-3</code> للحاوية، وكل بطاقة <code>rounded-2xl p-6</code> وتميّز البطاقة المقترحة بحلقة أو لون مختلف. تصمّم للهاتف أولًا فتتراص البطاقات عموديًا، ثم تتوزع في ثلاثة أعمدة من الشاشة المتوسطة.", "Use a grid <code>grid gap-6 md:grid-cols-3</code> for the wrapper, each card <code>rounded-2xl p-6</code>, and distinguish the recommended card with a ring or a different color. Design mobile-first so cards stack vertically, then spread into three columns from the medium screen.") },
      { lv: "junior", q: D("لماذا يختفي تنسيق بطاقة <code>bg-${color}-600</code> بعد البناء؟", "Why does a <code>bg-${color}-600</code> card lose its style after the build?"),
        a: A("لأن الاسم الكامل غير موجود في المصدر فلا يولّد Tailwind قاعدته. استبدله بخريطة بأسماء كاملة أو استخدم <code>@source inline()</code> في v4 (أو <code>safelist</code> في v3).", "Because the full name is not in the source so Tailwind generates no rule for it. Replace it with a map of full names or use <code>@source inline()</code> in v4 (or <code>safelist</code> in v3).") },
      { lv: "mid", q: D("كيف تجعل التصميم قابلًا للصيانة عند ظهور تكرار كبير؟", "How do you keep the design maintainable when repetition grows?"),
        a: A("تستخرج مكوّنًا يملك الفئات ويعرض أنواعه عبر خصائص (variants)، وقد تستخدم مكتبة مثل <code>tailwind-variants</code> أو <code>cva</code>، وتدمج الفئات المتعارضة بـ <code>tailwind-merge</code>. وتبقي الرموز المشتركة في <code>@theme</code> لا في الملفات.", "Extract a component that owns the classes and exposes its types through props (variants), possibly with a library such as <code>tailwind-variants</code> or <code>cva</code>, and merge conflicting classes with <code>tailwind-merge</code>. Keep shared tokens in <code>@theme</code>, not scattered in files.") },
      { lv: "mid", q: D("كيف تقيس حجم CSS الناتج وتقلله؟", "How do you measure and reduce the produced CSS size?"),
        a: A("تفحص ملف الإخراج المصغّر وحجمه بعد gzip أو Brotli (عادة بضعة عشر كيلوبايت). لأن Tailwind يولّد المستخدم فقط، فالتضخم يأتي غالبًا من توسيع المسح لمجلدات كبيرة بالخطأ، أو إجبار توليد واسع، أو خطوط وصور مضمّنة. راجع <code>@source</code> واستثنِ ما لا يلزم.", "Inspect the minified output and its size after gzip or Brotli (usually a few dozen kilobytes at most). Because Tailwind generates only what is used, bloat typically comes from scanning huge folders by mistake, forcing broad generation, or embedded fonts and images. Review <code>@source</code> and exclude what is not needed.") },
      { lv: "senior", q: D("ما قائمة المراجعة قبل نشر مشروع Tailwind للإنتاج؟", "What is your checklist before shipping a Tailwind project to production?"),
        a: A("أولًا لا أسماء ديناميكية، وكل الفئات كاملة في المصدر. ثانيًا مصادر المسح صحيحة بما فيها الحزم الداخلية. ثالثًا التباين والتركيز المرئي (<code>focus-visible</code>) والوضع الداكن و<code>motion-reduce</code>. رابعًا الرموز في <code>@theme</code> والقيم الاعتباطية الاستثنائية موثقة. خامسًا اختبار المتصفحات المستهدفة، فـ v4 يحتاج متصفحات حديثة تدعم <code>@property</code> و<code>color-mix()</code>. سادسًا فحص حجم CSS واختبار بصري للنقاط الفاصلة.", "First, no dynamic names; every class is complete in the source. Second, scan sources are right, including internal packages. Third, contrast, visible focus (<code>focus-visible</code>), dark mode and <code>motion-reduce</code>. Fourth, tokens live in <code>@theme</code> and exceptional arbitrary values are documented. Fifth, test the target browsers, since v4 needs modern browsers supporting <code>@property</code> and <code>color-mix()</code>. Sixth, check CSS size and visually test the breakpoints.") },
    ],
    refs: [
      { s: "DOCS", u: T + "detecting-classes-in-source-files", t: D("اكتشاف الفئات في ملفات المصدر", "Detecting classes in source files") },
      { s: "DOCS", u: T + "compatibility", t: D("توافق المتصفحات", "Browser compatibility") },
    ],
    quiz: [
      Q("مكوّن <code>Plan</code> يبني <code>bg-${color}-600</code> ويعمل في التطوير لكن ليس في الإنتاج. أي حل يصلح فعلًا؟", "A <code>Plan</code> component builds <code>bg-${color}-600</code> and works in dev but not in production. Which fix actually works?",
        [["خريطة تحتوي <code>bg-sky-600</code> و<code>bg-rose-600</code> كاملة", "A map containing complete <code>bg-sky-600</code> and <code>bg-rose-600</code>"], ["رفع مدة cache للملف", "Raising the file cache duration"], ["إضافة <code>!important</code> في النهاية", "Adding <code>!important</code> at the end"], ["نقل المكوّن إلى ملف آخر", "Moving the component to another file"]], 0,
        "الماسح يحتاج الاسم كاملًا في النص، والخريطة تحقق ذلك.", "The scanner needs the complete name in text, and a map provides that."),
      Q("ما الذي يفعله <code>@source not &quot;../legacy&quot;</code> في v4؟", "What does <code>@source not &quot;../legacy&quot;</code> do in v4?",
        [["يستثني المجلد من مسح الفئات", "Excludes that folder from class scanning"], ["يحذف المجلد من المشروع", "Deletes that folder from the project"], ["يجبر توليد كل فئاته", "Forces generation of all its classes"], ["يحوّله إلى @layer components", "Turns it into @layer components"]], 0,
        "يمنع الماسح من قراءة المسار فلا تُولَّد فئاته.", "It stops the scanner from reading the path so its classes are not generated."),
    ],
  },
};
