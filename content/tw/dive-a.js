// Deep-dive layer for the Tailwind CSS track, lessons 01-10 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const T = "https://tailwindcss.com/docs/";
const MDN = "https://developer.mozilla.org/en-US/docs/Web/CSS/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const A = (ar, en) => D(`<p>${ar}</p>`, `<p>${en}</p>`);

export const DEEP = {
  "tw-01": {
    deep: [
      { t: D("كيف يعرف Tailwind أي CSS يولّد: مسح المصدر كنص", "How Tailwind decides which CSS to generate: scanning source as plain text"),
        html: (() => {
          const c1 = `/* app.css */
@import "tailwindcss";
@source "../node_modules/@acme/ui";`;
          const c2 = `// broken: the scanner never sees a full class name
const bad = \`bg-\${color}-500\`;
// works: complete names exist in the source
const ok = { red: "bg-red-500", blue: "bg-blue-500" };`;
          return D(
            `<p>Tailwind ليس مكتبة CSS جاهزة بآلاف القواعد. هو <strong>مولّد</strong> يقرأ ملفات مشروعك كنصوص عادية، ويستخرج كل كلمة تشبه اسم فئة، ثم يكتب قواعد CSS للفئات الموجودة فقط. لذلك يبقى ملف الإخراج صغيرًا. في الإصدار 4 يتم الاكتشاف تلقائيًا ويتجاهل الملفات الموجودة في <code>.gitignore</code> والملفات الثنائية، وتضيف مصدرًا إضافيًا بالتوجيه <code>@source</code>.</p>${pre(c1)}<p>القيد الأهم: الماسح لا ينفّذ الكود ولا يفهم JavaScript، فهو يبحث عن اسم الفئة <strong>كاملًا</strong> في النص. لذلك لا يصح بناء الاسم بدمج نصوص.</p>${pre(c2)}`,
            `<p>Tailwind is not a prebuilt CSS library with thousands of rules. It is a <strong>generator</strong> that reads your project files as plain text, extracts every token that looks like a class name, then writes CSS only for the classes it found. That is why the output stays small. In version 4 detection is automatic and skips files listed in <code>.gitignore</code> and binary files, and you add extra sources with the <code>@source</code> directive.</p>${pre(c1)}<p>The key limitation: the scanner never runs your code and does not understand JavaScript; it looks for the <strong>complete</strong> class name in the text. So you cannot build a name by concatenating strings.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين Utility-First وكتابة فئات دلالية مثل <code>.card</code>؟", "What is the difference between utility-first and writing semantic classes like <code>.card</code>?"),
        a: A("في الأسلوب الدلالي تسمّي الفئة وتكتب CSS في ملف منفصل، وفي Utility-First تركّب الشكل من فئات صغيرة داخل HTML. الميزة: لا تخترع أسماء، ولا يتضخم CSS مع الوقت، وتغيير عنصر لا يكسر عنصرًا آخر لأن الفئات غير مشتركة. الثمن: HTML أطول، وتحتاج مكوّنات لإعادة الاستخدام.", "In the semantic approach you name a class and write its CSS in a separate file; in utility-first you compose the look from small classes inside HTML. Benefits: no naming, CSS does not keep growing, and changing one element cannot break another because classes are not shared. Cost: longer HTML, so you need components for reuse.") },
      { lv: "junior", q: D("لماذا لا نستخدم <code>style</code> المضمّنة بدل الفئات؟", "Why not just use inline <code>style</code> attributes instead of utilities?"),
        a: A("الأنماط المضمّنة لا تدعم <code>:hover</code> ولا media queries ولا الأوضاع الداكنة، وتسمح بأي قيمة عشوائية فتضيع الاتساق. فئات Tailwind تأتي من مقياس موحّد (مسافات وألوان وأحجام)، وتدعم الـ variants، وتُخزَّن في ملف CSS واحد يُخزَّن مؤقتًا.", "Inline styles cannot express <code>:hover</code>, media queries or dark mode, and they allow any arbitrary value so consistency is lost. Tailwind classes come from one shared scale (spacing, colors, sizes), support variants, and live in a single cacheable CSS file.") },
      { lv: "mid", q: D("ما هو Preflight وماذا يفعل؟", "What is Preflight and what does it do?"),
        a: A("هو طبقة إعادة ضبط تُضاف مع <code>@import &quot;tailwindcss&quot;</code>، مبنية فوق reset حديث: يزيل هوامش العناوين والفقرات، ويجعل <code>box-sizing: border-box</code>، ويجعل الصور <code>display: block</code>، ويجعل عناصر النماذج ترث الخط. لهذا تظهر العناوين بلا حجم مميز حتى تضيف <code>text-xl</code> بنفسك.", "It is a reset layer included with <code>@import &quot;tailwindcss&quot;</code>, built on a modern reset: it removes heading and paragraph margins, sets <code>box-sizing: border-box</code>, makes images <code>display: block</code>, and makes form controls inherit the font. That is why headings look unstyled until you add <code>text-xl</code> yourself.") },
      { lv: "senior", q: D("لماذا لا تعمل <code>text-${size}</code> ولو كانت القيم صحيحة؟ وما الحل؟", "Why does <code>text-${size}</code> fail even when the values are valid, and how do you fix it?"),
        a: A("لأن الماسح يقرأ النص دون تنفيذ، فلا يرى <code>text-lg</code> كاملة في أي مكان فلا يولّد قاعدتها. الحلول: خريطة كائن تحتوي الأسماء كاملة، أو تمرير الاسم الكامل من المصدر، أو إجبار التوليد بـ <code>@source inline(&quot;text-lg&quot;)</code>، أو استخدام متغير CSS (<code>style</code> مع <code>--x</code>) للقيم الديناميكية فعلًا.", "Because the scanner reads text without executing it, it never sees <code>text-lg</code> whole and so does not generate its rule. Fixes: an object map holding complete names, passing the full name from the source, forcing generation with <code>@source inline(&quot;text-lg&quot;)</code>, or using a CSS variable (via <code>style</code> with <code>--x</code>) for truly dynamic values.") },
      { lv: "senior", q: D("ما أبرز ما تغيّر في v4 عن v3 في طريقة الإعداد؟", "What are the biggest setup changes in v4 compared with v3?"),
        a: A("الإعداد صار CSS-first: <code>@import &quot;tailwindcss&quot;</code> بدل <code>@tailwind base/components/utilities</code>، والتخصيص عبر <code>@theme</code> بدل <code>tailwind.config.js</code> (ما زال متاحًا عبر <code>@config</code>)، واكتشاف المحتوى تلقائي بدل مصفوفة <code>content</code>، والمحرك أسرع، والألوان بصيغة oklch، وإضافة Vite رسمية <code>@tailwindcss/vite</code>.", "Setup became CSS-first: <code>@import &quot;tailwindcss&quot;</code> replaces <code>@tailwind base/components/utilities</code>, customization uses <code>@theme</code> instead of <code>tailwind.config.js</code> (still available through <code>@config</code>), content detection is automatic instead of a <code>content</code> array, the engine is faster, colors use oklch, and there is an official Vite plugin <code>@tailwindcss/vite</code>.") },
    ],
    refs: [
      { s: "DOCS", u: T + "styling-with-utility-classes", t: D("التنسيق بفئات الأدوات", "Styling with utility classes") },
      { s: "DOCS", u: T + "detecting-classes-in-source-files", t: D("اكتشاف الفئات في ملفات المصدر", "Detecting classes in source files") },
      { s: "DOCS", u: T + "preflight", t: D("Preflight", "Preflight") },
    ],
    quiz: [
      Q("تكتب في React: <code>className={`bg-${color}-500`}</code> وتمرّر <code>color=&quot;red&quot;</code>. الفئة لا تظهر في الإنتاج. لماذا؟", "In React you write <code>className={`bg-${color}-500`}</code> and pass <code>color=&quot;red&quot;</code>. The class is missing in production. Why?",
        [["الماسح يقرأ النص ولا يرى <code>bg-red-500</code> كاملة في المصدر", "The scanner reads text and never sees <code>bg-red-500</code> whole in the source"], ["لأن <code>red</code> غير موجود في اللوحة", "Because <code>red</code> is not in the palette"], ["لأن React يحذف الفئات الديناميكية عند البناء", "Because React strips dynamic classes at build time"], ["لأن الدرجة 500 ممنوعة في الإنتاج", "Because shade 500 is disabled in production"]], 0,
        "Tailwind لا ينفّذ الكود؛ يبحث عن أسماء كاملة في النص. استخدم خريطة بأسماء كاملة أو <code>@source inline()</code>.", "Tailwind never executes code; it searches for complete names in the text. Use a map of full names or <code>@source inline()</code>."),
    ],
  },

  "tw-02": {
    deep: [
      { t: D("مقياس المسافات مشتق من متغير واحد", "The spacing scale derives from a single variable"),
        html: (() => {
          const c1 = `@import "tailwindcss";
@theme {
  --spacing: 0.3rem; /* p-4 becomes 1.2rem everywhere */
}
/* generated: .p-4 { padding: calc(var(--spacing) * 4); } */`;
          const c2 = `<ul class="flex flex-wrap gap-3">
  <li>gap: the parent owns the space</li>
</ul>`;
          return D(
            `<p>في v4 لا توجد جدول مسافات مكتوب يدويًا. كل فئة مثل <code>p-4</code> أو <code>w-4</code> أو <code>gap-4</code> أو <code>top-4</code> تُولَّد بالصيغة <code>calc(var(--spacing) * 4)</code>. لذلك يعمل أي رقم صحيح (<code>p-13</code>) وأي كسر نصفي (<code>p-1.5</code>)، وتغيير <code>--spacing</code> مرة واحدة يعيد قياس الواجهة كلها.</p>${pre(c1)}<p>اختر <code>gap</code> بدل <code>space-x-*</code> عند وجود التفاف أو ترتيب معكوس: <code>space-*</code> يعتمد على هامش الأبناء فيُنتج مسافات غريبة عند <code>flex-wrap</code>. المبدأ: الأب يملك المسافة بين أبنائه، والابن لا يضع هامشًا خارجيًا على نفسه.</p>${pre(c2)}`,
            `<p>In v4 there is no hand-written spacing table. Every class such as <code>p-4</code>, <code>w-4</code>, <code>gap-4</code> or <code>top-4</code> is generated as <code>calc(var(--spacing) * 4)</code>. So any integer works (<code>p-13</code>) and so does any half step (<code>p-1.5</code>), and changing <code>--spacing</code> once rescales the whole interface.</p>${pre(c1)}<p>Prefer <code>gap</code> over <code>space-x-*</code> when items wrap or reverse: <code>space-*</code> relies on child margins and produces odd gaps with <code>flex-wrap</code>. The principle: the parent owns the space between its children, and a child does not put outer margin on itself.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>p-4</code> و<code>m-4</code>؟", "What is the difference between <code>p-4</code> and <code>m-4</code>?"),
        a: A("<code>p-4</code> حشوة داخل حدود العنصر وتظهر خلفيته فيها، و<code>m-4</code> هامش خارجه لا يحمل خلفية. الاثنان يساويان 1rem في المقياس الافتراضي.", "<code>p-4</code> is padding inside the element's border, so its background shows there; <code>m-4</code> is margin outside it with no background. Both equal 1rem on the default scale.") },
      { lv: "junior", q: D("لماذا يُنصح بـ <code>ms-4</code> و<code>pe-2</code> بدل <code>ml-4</code> و<code>pr-2</code>؟", "Why use <code>ms-4</code> and <code>pe-2</code> instead of <code>ml-4</code> and <code>pr-2</code>?"),
        a: A("لأنها خصائص منطقية (<code>margin-inline-start</code>) تتبع اتجاه الكتابة، فتنقلب تلقائيًا في الصفحات العربية RTL دون كتابة قواعد منفصلة لكل اتجاه.", "They map to logical properties (<code>margin-inline-start</code>) that follow writing direction, so they flip automatically on RTL Arabic pages without separate rules per direction.") },
      { lv: "mid", q: D("متى تفضّل <code>gap</code> على <code>space-y-*</code>؟", "When do you prefer <code>gap</code> over <code>space-y-*</code>?"),
        a: A("<code>gap</code> خاصية أصلية في flex وgrid لا تتأثر بالالتفاف ولا بعكس الاتجاه ولا بالعناصر المخفية. أما <code>space-y-*</code> فيضيف هامشًا لكل ابن عدا الأول ويتعثر مع <code>flex-wrap</code> أو <code>hidden</code> أو <code>flex-row-reverse</code>. استخدم <code>space-*</code> فقط في كتل عادية غير flex.", "<code>gap</code> is a native property in flex and grid and is unaffected by wrapping, reversal or hidden items. <code>space-y-*</code> adds a margin to every child but the first and breaks with <code>flex-wrap</code>, <code>hidden</code> or <code>flex-row-reverse</code>. Use <code>space-*</code> only in plain block flow.") },
      { lv: "mid", q: D("كيف تعطي الهامش السالب وتوسّط عنصرًا أفقيًا؟", "How do you apply a negative margin and center an element horizontally?"),
        a: A("الهامش السالب بإضافة شرطة: <code>-mt-2</code> أو <code>-ms-4</code>. وللتوسيط <code>mx-auto</code> على عنصر كتلة له عرض محدد (مثل <code>max-w-md</code>)، فالهوامش التلقائية توزّع المساحة الفارغة بالتساوي.", "Negative margin takes a leading dash: <code>-mt-2</code> or <code>-ms-4</code>. To center, use <code>mx-auto</code> on a block element with a defined width (such as <code>max-w-md</code>); automatic margins split the free space evenly.") },
      { lv: "senior", q: D("ما هو انهيار الهوامش (margin collapsing) وكيف يتجنبه Tailwind؟", "What is margin collapsing and how does Tailwind help avoid it?"),
        a: A("الهوامش الرأسية المتجاورة بين عناصر الكتل تندمج في أكبرها بدل أن تُجمع، ويحدث أيضًا بين الأب وأول ابن. لا يحدث داخل flex وgrid. لذلك يفضّل Tailwind <code>gap</code> وحشوة الأب، وهي تجعل المسافات متوقعة ولا تتداخل مع بعضها.", "Adjacent vertical margins between block elements merge into the larger one instead of adding, and this can also happen between a parent and its first child. It never happens inside flex or grid. That is why Tailwind favors <code>gap</code> and parent padding, which keep spacing predictable and non-overlapping.") },
    ],
    refs: [
      { s: "DOCS", u: T + "padding", t: D("الحشوة Padding", "Padding") },
      { s: "DOCS", u: T + "margin", t: D("الهامش Margin", "Margin") },
      { s: "MDN", u: MDN + "CSS_logical_properties_and_values", t: D("الخصائص المنطقية", "CSS logical properties and values") },
    ],
    quiz: [
      Q("غيّرت <code>--spacing</code> إلى <code>0.5rem</code> في <code>@theme</code>. كم يصبح <code>px-6</code>؟", "You set <code>--spacing</code> to <code>0.5rem</code> in <code>@theme</code>. What does <code>px-6</code> become?",
        [["3rem على كل جانب", "3rem on each side"], ["1.5rem على كل جانب", "1.5rem on each side"], ["6px على كل جانب", "6px on each side"], ["لا يتغير لأن الفئات ثابتة", "Unchanged, because classes are fixed"]], 0,
        "<code>px-6</code> = <code>calc(var(--spacing) * 6)</code> = 0.5rem × 6 = 3rem.", "<code>px-6</code> = <code>calc(var(--spacing) * 6)</code> = 0.5rem × 6 = 3rem."),
    ],
  },

  "tw-03": {
    deep: [
      { t: D("اللوحة بصيغة oklch ومعدّل الشفافية عبر color-mix", "The oklch palette and how the opacity modifier uses color-mix"),
        html: (() => {
          const c1 = `@theme {
  --color-brand-500: oklch(0.62 0.19 255);
  --color-brand-50: oklch(0.97 0.02 255);
}
/* usage: bg-brand-50 text-brand-500 border-brand-500/40 */
/* v4 output for /40 (simplified): */
/* border-color: color-mix(in oklab, var(--color-brand-500) 40%, transparent); */`;
          return D(
            `<p>ألوان v4 الافتراضية معرّفة بصيغة <strong>oklch</strong> وهي مساحة لونية إدراكية: تغيير الإضاءة (L) يعطي فرقًا بصريًا متسقًا بين الألوان، وتدعم نطاقًا أوسع من sRGB على الشاشات الحديثة. وكل لون تضيفه في <code>@theme</code> بالاسم <code>--color-*</code> يولّد تلقائيًا <code>bg-</code> و<code>text-</code> و<code>border-</code> و<code>ring-</code> و<code>fill-</code> وبقية العائلة.</p>${pre(c1)}<p>المعدّل <code>/40</code> لا يعتمد على قيمة ألفا مخزنة في اللون؛ يُترجم إلى <code>color-mix</code> مع الشفاف، لذلك يعمل على أي لون حتى لو كان متغير CSS. والفرق مع <code>opacity-40</code>: الأخيرة تُضعف العنصر وأبناءه كاملًا.</p>`,
            `<p>The default v4 colors are defined in <strong>oklch</strong>, a perceptual color space: changing lightness (L) gives a visually consistent difference across hues, and it supports a wider gamut than sRGB on modern screens. Every color you add in <code>@theme</code> as <code>--color-*</code> automatically generates <code>bg-</code>, <code>text-</code>, <code>border-</code>, <code>ring-</code>, <code>fill-</code> and the rest of the family.</p>${pre(c1)}<p>The <code>/40</code> modifier does not rely on an alpha stored in the color; it compiles to <code>color-mix</code> with transparent, so it works on any color, even a CSS variable. The difference from <code>opacity-40</code>: the latter fades the element and all its children.</p>`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما معنى الأرقام 50 إلى 950 في أسماء الألوان؟", "What do the numbers 50 to 950 mean in color names?"),
        a: A("هي درجات الإضاءة: 50 أفتح درجة و950 أغمقها. القاعدة العملية للخلفية الفاتحة: خلفية 50 أو 100 مع نص 800 أو 900، وللعكس في الوضع الداكن.", "They are lightness steps: 50 is the lightest and 950 the darkest. A practical rule for light surfaces: a 50 or 100 background with 800 or 900 text, reversed in dark mode.") },
      { lv: "junior", q: D("ما الفرق بين <code>bg-black/50</code> و<code>opacity-50</code>؟", "What is the difference between <code>bg-black/50</code> and <code>opacity-50</code>?"),
        a: A("الأولى تجعل لون الخلفية وحده نصف شفاف ويبقى النص والأبناء كاملي الوضوح. الثانية تُضعف العنصر كله مع محتواه وحدوده وظله.", "The first makes only the background color half transparent while text and children stay fully opaque. The second fades the whole element with its content, border and shadow.") },
      { lv: "mid", q: D("كيف تضيف لونًا خاصًا بالعلامة التجارية ويعمل مع كل الأدوات؟", "How do you add a brand color that works with every utility?"),
        a: A("تعرّف متغيرًا في <code>@theme</code> بالنمط <code>--color-brand: #...;</code> فتظهر <code>bg-brand</code> و<code>text-brand</code> و<code>border-brand/50</code> وغيرها. للدرجات عرّف <code>--color-brand-100</code> إلى <code>--color-brand-900</code>. ولقيمة لمرة واحدة استعمل <code>bg-[#7c3aed]</code>.", "Define a variable in <code>@theme</code> named <code>--color-brand: #...;</code> and <code>bg-brand</code>, <code>text-brand</code>, <code>border-brand/50</code> and so on appear. For shades define <code>--color-brand-100</code> through <code>--color-brand-900</code>. For a one-off use <code>bg-[#7c3aed]</code>.") },
      { lv: "mid", q: D("كيف تتحقق من التباين الكافي؟", "How do you check for sufficient contrast?"),
        a: A("معيار WCAG يطلب نسبة 4.5:1 للنص العادي و3:1 للنص الكبير والمكونات. استخدم أداة التباين في DevTools. درجات متباعدة مثل 50 مقابل 800 تنجح غالبًا، أما <code>text-gray-400</code> على <code>bg-gray-300</code> فتفشل.", "WCAG asks for 4.5:1 for normal text and 3:1 for large text and UI components. Use the DevTools contrast checker. Widely spaced steps like 50 against 800 usually pass, while <code>text-gray-400</code> on <code>bg-gray-300</code> fails.") },
      { lv: "senior", q: D("كيف تصمم ألوانًا دلالية تتبدل بين الفاتح والداكن دون تكرار <code>dark:</code> في كل عنصر؟", "How do you build semantic colors that switch between light and dark without repeating <code>dark:</code> everywhere?"),
        a: A("تعرّف رموزًا دلالية كمتغيرات CSS (<code>--surface</code> و<code>--ink</code>) تتغير قيمها تحت الوضع الداكن، ثم تربطها بـ <code>@theme inline</code> كألوان (<code>--color-surface: var(--surface)</code>). بعدها تكفي <code>bg-surface text-ink</code> في كل مكان، ويتركز تغيير الثيم في موضع واحد.", "Define semantic tokens as CSS variables (<code>--surface</code>, <code>--ink</code>) whose values change under dark mode, then expose them with <code>@theme inline</code> as colors (<code>--color-surface: var(--surface)</code>). After that <code>bg-surface text-ink</code> is enough everywhere, and theme changes live in one place.") },
    ],
    refs: [
      { s: "DOCS", u: T + "colors", t: D("الألوان", "Colors") },
      { s: "DOCS", u: T + "background-color", t: D("لون الخلفية", "Background color") },
      { s: "WEB", u: "https://web.dev/articles/color-and-contrast-accessibility", t: D("اللون والتباين وإمكانية الوصول", "Color and contrast accessibility") },
    ],
    quiz: [
      Q("بطاقة فيها <code>opacity-50</code> ونص داخلها. تريد خلفية شفافة والنص واضح تمامًا. ما الحل الصحيح؟", "A card has <code>opacity-50</code> and text inside. You want a translucent background with fully clear text. What is the right fix?",
        [["استبدالها بمعدّل الألوان مثل <code>bg-white/50</code>", "Replace it with a color modifier like <code>bg-white/50</code>"], ["رفع <code>z-index</code> للنص", "Raise the text <code>z-index</code>"], ["إضافة <code>opacity-100</code> للنص", "Add <code>opacity-100</code> to the text"], ["استخدام <code>text-white</code>", "Use <code>text-white</code>"]], 0,
        "<code>opacity</code> على الأب لا يمكن للابن إلغاؤه (<code>opacity-100</code> لا ترفع المحصلة). المعدّل <code>/50</code> يؤثر في لون الخلفية فقط.", "A parent's <code>opacity</code> cannot be undone by a child (<code>opacity-100</code> does not raise the result). The <code>/50</code> modifier affects only the background color."),
    ],
  },

  "tw-04": {
    deep: [
      { t: D("حجم الخط مع ارتفاع السطر، والعربية وتباعد الأحرف", "Font size with line height, and Arabic with letter spacing"),
        html: (() => {
          const c1 = `<h1 class="text-3xl font-bold">size 1.875rem + line-height 1.2</h1>
<p class="text-base/7">size 1rem, line-height 1.75rem</p>
<p class="line-clamp-2 text-pretty">clamped to two lines</p>`;
          const c2 = `<div class="flex items-center gap-2">
  <span class="min-w-0 truncate">very long file name .....</span>
  <button class="shrink-0">Open</button>
</div>`;
          return D(
            `<p>الفئة <code>text-lg</code> تضبط <code>font-size</code> وترفق به <code>line-height</code> مناسبًا من المتغير <code>--text-lg--line-height</code>. ويمكن تجاوز ارتفاع السطر بصيغة الشرطة المائلة <code>text-base/7</code>. الأحجام بوحدة rem فتحترم تفضيل المستخدم لحجم الخط، وهذا مهم لإمكانية الوصول.</p>${pre(c1)}<p>تنبيه خاص بالعربية: <code>tracking-*</code> يغيّر <code>letter-spacing</code>، وهذا يكسر اتصال الحروف العربية فيظهر النص مفكّكًا. استخدمه للّاتينية فقط (مثلًا مع <code>lang</code>)، وفي العربية اعتمد <code>leading-*</code>. وللقص: <code>truncate</code> يحتاج عرضًا محدودًا، وداخل flex يجب إضافة <code>min-w-0</code> على العنصر.</p>${pre(c2)}`,
            `<p>The class <code>text-lg</code> sets <code>font-size</code> and attaches a matching <code>line-height</code> from the variable <code>--text-lg--line-height</code>. You can override the line height with slash syntax <code>text-base/7</code>. Sizes use rem, so they respect the user's font-size preference, which matters for accessibility.</p>${pre(c1)}<p>A note for Arabic: <code>tracking-*</code> changes <code>letter-spacing</code>, which breaks the joining of Arabic letters and makes text look disconnected. Use it for Latin text only (for example with <code>lang</code>), and for Arabic rely on <code>leading-*</code>. For clipping: <code>truncate</code> needs a limited width, and inside flex you must add <code>min-w-0</code> to the item.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما الذي تفعله <code>truncate</code> تحديدًا؟", "What exactly does <code>truncate</code> do?"),
        a: A("هي اختصار لثلاث خصائص: <code>overflow: hidden</code> و<code>text-overflow: ellipsis</code> و<code>white-space: nowrap</code>. تقص السطر الواحد بنقاط، ولعدة أسطر استعمل <code>line-clamp-3</code>.", "It is shorthand for three properties: <code>overflow: hidden</code>, <code>text-overflow: ellipsis</code> and <code>white-space: nowrap</code>. It clips a single line with an ellipsis; for several lines use <code>line-clamp-3</code>.") },
      { lv: "junior", q: D("كيف تغيّر وزن الخط وحجمه؟", "How do you change font weight and size?"),
        a: A("الوزن بـ <code>font-medium</code> و<code>font-semibold</code> و<code>font-bold</code>، والحجم بسلسلة <code>text-sm</code> إلى <code>text-9xl</code>. تذكّر أن الخط نفسه يجب أن يدعم الوزن المطلوب وإلا يُحاكى بصريًا.", "Weight with <code>font-medium</code>, <code>font-semibold</code>, <code>font-bold</code>, size with the <code>text-sm</code> through <code>text-9xl</code> scale. Remember the font itself must support the requested weight or the browser fakes it.") },
      { lv: "mid", q: D("لماذا لا يعمل <code>truncate</code> على عنصر داخل flex، وكيف تصلحه؟", "Why does <code>truncate</code> fail on a flex item, and how do you fix it?"),
        a: A("لأن الحد الأدنى التلقائي لعرض عنصر flex هو حجم محتواه (<code>min-width: auto</code>)، فلا ينكمش دون النص. أضف <code>min-w-0</code> لكي يسمح له بالانكماش، فيصبح القص ممكنًا.", "Because a flex item's automatic minimum width is its content size (<code>min-width: auto</code>), so it never shrinks below the text. Add <code>min-w-0</code> to let it shrink, and clipping then works.") },
      { lv: "mid", q: D("ما الفرق بين <code>text-balance</code> و<code>text-pretty</code>؟", "What is the difference between <code>text-balance</code> and <code>text-pretty</code>?"),
        a: A("<code>text-balance</code> يوزّع الكلمات لتتساوى أطوال الأسطر تقريبًا وهو مناسب للعناوين القصيرة. <code>text-pretty</code> يتجنب ترك كلمة وحيدة في آخر الفقرة وهو مناسب للفقرات. كلاهما تحسين تدريجي يتجاهله المتصفح غير الداعم.", "<code>text-balance</code> spreads words so line lengths are roughly equal and suits short headings. <code>text-pretty</code> avoids a lone word on the last line and suits paragraphs. Both are progressive enhancements that unsupported browsers ignore.") },
      { lv: "senior", q: D("كيف تضيف خطًا مخصصًا وحجمًا جديدًا إلى النظام؟", "How do you add a custom font and a new size to the system?"),
        a: A("في <code>@theme</code>: <code>--font-display: &quot;Cairo&quot;, sans-serif;</code> فتظهر <code>font-display</code>، و<code>--text-huge: 4rem;</code> مع <code>--text-huge--line-height: 1;</code> فتظهر <code>text-huge</code>. وحمّل ملف الخط بـ <code>@font-face</code> أو رابط، مع <code>font-display: swap</code> لتقليل وميض النص.", "In <code>@theme</code>: <code>--font-display: &quot;Cairo&quot;, sans-serif;</code> gives <code>font-display</code>, and <code>--text-huge: 4rem;</code> with <code>--text-huge--line-height: 1;</code> gives <code>text-huge</code>. Load the font with <code>@font-face</code> or a link, using <code>font-display: swap</code> to reduce text flash.") },
    ],
    refs: [
      { s: "DOCS", u: T + "font-size", t: D("حجم الخط", "Font size") },
      { s: "DOCS", u: T + "line-clamp", t: D("Line Clamp", "Line clamp") },
      { s: "MDN", u: MDN + "letter-spacing", t: D("letter-spacing", "letter-spacing") },
    ],
    quiz: [
      Q("اسم ملف طويل داخل <code>div.flex</code> مع زر. وضعت <code>truncate</code> على النص ومازال يدفع الزر خارج الحاوية. ما الإضافة المطلوبة؟", "A long file name sits in a <code>div.flex</code> beside a button. You put <code>truncate</code> on the text and it still pushes the button out. What is missing?",
        [["<code>min-w-0</code> على عنصر النص", "<code>min-w-0</code> on the text item"], ["<code>w-screen</code> على الزر", "<code>w-screen</code> on the button"], ["<code>line-clamp-1</code> بدل <code>truncate</code>", "<code>line-clamp-1</code> instead of <code>truncate</code>"], ["<code>flex-wrap</code> على الأب", "<code>flex-wrap</code> on the parent"]], 0,
        "<code>min-width</code> التلقائي لعنصر flex يمنع الانكماش دون المحتوى، فيجب إلغاؤه بـ <code>min-w-0</code>.", "A flex item's automatic <code>min-width</code> prevents shrinking below its content, so cancel it with <code>min-w-0</code>."),
    ],
  },

  "tw-05": {
    deep: [
      { t: D("وحدات العرض والارتفاع: النسبة والنافذة وما يخفيه h-screen", "Width and height units: percentages, viewport units and the h-screen trap"),
        html: (() => {
          const c1 = `<div class="min-h-dvh bg-slate-50">
  <main class="mx-auto w-full max-w-prose px-4">...</main>
</div>
<div class="w-[calc(100%-2rem)]">...</div>`;
          return D(
            `<p>العرض والارتفاع يستخدمان مقياس المسافات نفسه، و<code>w-1/2</code> يساوي <code>50%</code> من الأب. المزالق: <code>h-full</code> لا يعمل إن لم يكن للأب ارتفاع محدد، لأن النسبة تُحسب من ارتفاع الأب. و<code>w-screen</code> يساوي <code>100vw</code> الذي يشمل عرض شريط التمرير فقد يسبب تمريرًا أفقيًا. و<code>h-screen</code> يساوي <code>100vh</code> الذي في الجوال يشمل شريط العنوان فيتجاوز المساحة المرئية.</p>${pre(c1)}<p>الحل الحديث: <code>min-h-dvh</code> (ارتفاع النافذة الديناميكي) أو <code>svh</code> و<code>lvh</code>. وللنص استخدم <code>max-w-prose</code> (65ch) بدل عرض ثابت، وللمقاسات المحسوبة <code>w-[calc(100%-2rem)]</code>. ولا تثبّت <code>w-96</code> على شاشة صغيرة، بل <code>w-full max-w-sm</code>.</p>`,
            `<p>Width and height use the same spacing scale, and <code>w-1/2</code> equals <code>50%</code> of the parent. The traps: <code>h-full</code> fails if the parent has no definite height, because the percentage resolves against the parent's height. <code>w-screen</code> is <code>100vw</code>, which includes the scrollbar width and can cause horizontal scrolling. <code>h-screen</code> is <code>100vh</code>, which on mobile includes the address bar and overshoots the visible area.</p>${pre(c1)}<p>The modern fix: <code>min-h-dvh</code> (dynamic viewport height) or <code>svh</code> and <code>lvh</code>. For text use <code>max-w-prose</code> (65ch) instead of a fixed width, and for computed sizes <code>w-[calc(100%-2rem)]</code>. Do not pin <code>w-96</code> on a small screen; use <code>w-full max-w-sm</code>.</p>`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>w-full</code> و<code>w-screen</code>؟", "What is the difference between <code>w-full</code> and <code>w-screen</code>?"),
        a: A("<code>w-full</code> يعني 100% من عرض الأب، و<code>w-screen</code> يعني 100vw أي عرض نافذة العرض بغض النظر عن الأب، وقد يتجاوز المساحة المتاحة بسبب شريط التمرير.", "<code>w-full</code> is 100% of the parent's width; <code>w-screen</code> is 100vw, the viewport width regardless of the parent, which can overshoot because of the scrollbar.") },
      { lv: "junior", q: D("متى تستخدم <code>size-*</code>؟", "When do you use <code>size-*</code>?"),
        a: A("عندما يكون العرض والارتفاع متساويين، مثل الأيقونات والصور الرمزية: <code>size-10</code> بدل <code>w-10 h-10</code>. يقلل الأسطر ويمنع نسيان أحدهما.", "When width and height are equal, such as icons and avatars: <code>size-10</code> instead of <code>w-10 h-10</code>. It is shorter and prevents forgetting one of them.") },
      { lv: "mid", q: D("لماذا لا يعمل <code>h-full</code> أحيانًا؟", "Why does <code>h-full</code> sometimes do nothing?"),
        a: A("لأن <code>height: 100%</code> تحتاج ارتفاعًا معلومًا للأب. إن كان ارتفاع الأب تلقائيًا (يتبع المحتوى) فالنسبة تُعامل كـ auto. الحلول: ارتفاع صريح للأب، أو <code>min-h-dvh</code> على الجذر، أو flex مع <code>flex-1</code> للتمدد.", "Because <code>height: 100%</code> needs a definite parent height. If the parent is auto (follows content), the percentage behaves like auto. Fixes: give the parent an explicit height, put <code>min-h-dvh</code> on the root, or use flex with <code>flex-1</code> to stretch.") },
      { lv: "mid", q: D("لماذا <code>max-w-*</code> أفضل من <code>w-*</code> الثابت؟", "Why is <code>max-w-*</code> better than a fixed <code>w-*</code>?"),
        a: A("لأنها تضع سقفًا فقط وتترك العنصر ينكمش على الشاشات الصغيرة، بينما العرض الثابت يسبب تمريرًا أفقيًا. القيم مثل <code>max-w-sm</code> مأخوذة من متغيرات <code>--container-*</code> وقابلة للتخصيص.", "It sets only a ceiling and lets the element shrink on small screens, whereas a fixed width causes horizontal scrolling. Values like <code>max-w-sm</code> come from <code>--container-*</code> variables and are customizable.") },
      { lv: "senior", q: D("كيف تحافظ على نسبة أبعاد ثابتة لفيديو أو صورة دون قفزة في التخطيط؟", "How do you keep a fixed aspect ratio for a video or image without layout shift?"),
        a: A("استخدم <code>aspect-video</code> أو <code>aspect-square</code> أو <code>aspect-[4/3]</code> على الحاوية، فيحجز المتصفح المساحة قبل التحميل ويقلل CLS. وللصور أضف <code>object-cover</code> وسمتي <code>width</code> و<code>height</code> على <code>img</code> ليحسب المتصفح النسبة مبكرًا.", "Use <code>aspect-video</code>, <code>aspect-square</code> or <code>aspect-[4/3]</code> on the container so the browser reserves space before loading, reducing CLS. For images add <code>object-cover</code> and <code>width</code> and <code>height</code> attributes on <code>img</code> so the ratio is known early.") },
    ],
    refs: [
      { s: "DOCS", u: T + "width", t: D("العرض", "Width") },
      { s: "DOCS", u: T + "height", t: D("الارتفاع", "Height") },
      { s: "WEB", u: "https://web.dev/blog/viewport-units", t: D("وحدات نافذة العرض الجديدة", "The large, small, and dynamic viewport units") },
    ],
    quiz: [
      Q("على iPhone، صفحة بـ <code>h-screen</code> يظهر فيها تمرير زائد وأسفلها مقطوع خلف شريط المتصفح. أي بديل أنسب؟", "On an iPhone a page using <code>h-screen</code> shows extra scroll and its bottom hides behind the browser bar. Which replacement fits best?",
        [["<code>min-h-dvh</code>", "<code>min-h-dvh</code>"], ["<code>h-[100vw]</code>", "<code>h-[100vw]</code>"], ["<code>h-full</code> على <code>body</code> فقط", "<code>h-full</code> on <code>body</code> only"], ["<code>h-svw</code>", "<code>h-svw</code>"]], 0,
        "<code>100vh</code> في الجوال يقيس النافذة الكبيرة (دون شريط العنوان). <code>dvh</code> يتبع الارتفاع المرئي الفعلي.", "On mobile <code>100vh</code> measures the large viewport (address bar retracted). <code>dvh</code> follows the actual visible height."),
    ],
  },

  "tw-06": {
    deep: [
      { t: D("flex-1 مقابل flex-auto وسبب min-w-0", "flex-1 versus flex-auto, and why min-w-0 matters"),
        html: (() => {
          const c1 = `<!-- flex-1 = flex: 1 1 0%  (start from 0, share equally) -->
<!-- flex-auto = flex: 1 1 auto (start from content size) -->
<div class="flex gap-2">
  <div class="flex-1">A</div>
  <div class="flex-1">B long long content</div>
</div>
<div class="flex items-center justify-between">
  <img class="size-8 shrink-0" src="a.png" alt="">
  <p class="min-w-0 truncate">...</p>
</div>`;
          return D(
            `<p>اختصار <code>flex-1</code> يساوي <code>flex: 1 1 0%</code>: يبدأ كل عنصر من أساس صفر ثم تُوزَّع المساحة بالتساوي، فتنتج أعمدة متساوية بغض النظر عن المحتوى. أما <code>flex-auto</code> فيساوي <code>1 1 auto</code>: يبدأ من حجم المحتوى ثم يتقاسم الباقي، فتتفاوت الأعمدة. و<code>flex-none</code> يمنع النمو والانكماش، و<code>shrink-0</code> يمنع الانكماش فقط (مناسب للأيقونات).</p>${pre(c1)}<p>المحور الرئيسي يتحدد باتجاه الصف أو العمود: <code>justify-*</code> على المحور الرئيسي و<code>items-*</code> على العرضي، و<code>flex-col</code> تبدّل المحورين. وفي صفحات RTL يعكس <code>flex</code> اتجاه الصف تلقائيًا، لذلك لا تحتاج لتغيير ترتيب العناصر يدويًا.</p>`,
            `<p>The shorthand <code>flex-1</code> equals <code>flex: 1 1 0%</code>: every item starts from a zero basis and free space is shared equally, producing equal columns regardless of content. <code>flex-auto</code> equals <code>1 1 auto</code>: items start at their content size and share the remainder, so columns differ. <code>flex-none</code> prevents growing and shrinking, and <code>shrink-0</code> prevents only shrinking (good for icons).</p>${pre(c1)}<p>The main axis follows the row or column direction: <code>justify-*</code> works on the main axis and <code>items-*</code> on the cross axis, and <code>flex-col</code> swaps them. On RTL pages <code>flex</code> reverses the row direction automatically, so you do not reorder items by hand.</p>`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>justify-center</code> و<code>items-center</code>؟", "What is the difference between <code>justify-center</code> and <code>items-center</code>?"),
        a: A("<code>justify-center</code> يوسّط على المحور الرئيسي (أفقيًا في الصف)، و<code>items-center</code> يوسّط على المحور العرضي (رأسيًا في الصف). لتوسيط تام استعمل الاثنين على حاوية <code>flex</code>.", "<code>justify-center</code> centers along the main axis (horizontal in a row) and <code>items-center</code> along the cross axis (vertical in a row). For perfect centering use both on a <code>flex</code> container.") },
      { lv: "junior", q: D("كيف تجعل العناصر تلتف على سطر جديد؟", "How do you make items wrap onto a new line?"),
        a: A("أضف <code>flex-wrap</code> إلى الحاوية، فالسلوك الافتراضي <code>nowrap</code> يضغط العناصر في سطر واحد. ويفضّل معه <code>gap-*</code> لضبط المسافات في الاتجاهين.", "Add <code>flex-wrap</code> to the container, since the default <code>nowrap</code> squeezes items onto one line. Pair it with <code>gap-*</code> to space both directions.") },
      { lv: "mid", q: D("ما الفرق بين <code>grow</code> و<code>flex-1</code>؟", "What is the difference between <code>grow</code> and <code>flex-1</code>?"),
        a: A("<code>grow</code> يضبط <code>flex-grow: 1</code> فقط ويترك الأساس كما هو (المحتوى)، أما <code>flex-1</code> فيضبط الثلاثة <code>1 1 0%</code> فيصفّر الأساس. لذا <code>grow</code> يعطي أحجامًا غير متساوية إن اختلف المحتوى.", "<code>grow</code> sets only <code>flex-grow: 1</code> and leaves the basis alone (content), while <code>flex-1</code> sets all three as <code>1 1 0%</code>, zeroing the basis. So <code>grow</code> yields unequal sizes when content differs.") },
      { lv: "mid", q: D("كيف تدفع عنصرًا واحدًا إلى النهاية داخل شريط flex؟", "How do you push a single item to the end of a flex bar?"),
        a: A("استخدم <code>ms-auto</code> (هامش تلقائي من البداية) على ذلك العنصر، فيمتص كل المساحة الفارغة قبله. هذا أبسط من <code>justify-between</code> عندما تكون العناصر أكثر من اثنين وتريد فصل واحد فقط.", "Use <code>ms-auto</code> (auto margin at the start) on that item so it absorbs all free space before it. It is simpler than <code>justify-between</code> when there are more than two items and you want to detach just one.") },
      { lv: "senior", q: D("متى تختار Flexbox ومتى Grid؟", "When do you choose Flexbox and when Grid?"),
        a: A("Flexbox أحادي البعد: يناسب شريطًا أو صفًا من الأزرار أو توزيع عناصر على محور واحد يقوده المحتوى. Grid ثنائي البعد: يناسب تخطيطًا بصفوف وأعمدة معًا تقوده الحاوية، كالشبكات والصفحات. وكثيرًا ما تُدمج: Grid للهيكل العام وflex داخل كل خلية.", "Flexbox is one-dimensional: suited to a bar, a row of buttons or distributing items along a single content-driven axis. Grid is two-dimensional: suited to layouts with rows and columns together, driven by the container, such as galleries and page shells. They are often combined: Grid for the shell and flex inside each cell.") },
    ],
    refs: [
      { s: "DOCS", u: T + "flex", t: D("flex", "flex") },
      { s: "DOCS", u: T + "justify-content", t: D("justify-content", "justify-content") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox", t: D("دليل Flexbox", "Flexbox guide") },
    ],
    quiz: [
      Q("ثلاثة عناصر داخل <code>flex</code> كلٌّ بـ <code>flex-auto</code>، محتواها قصير وطويل جدًا وقصير. ماذا تتوقع؟", "Three items in a <code>flex</code> container each use <code>flex-auto</code>, with short, very long and short content. What do you expect?",
        [["عرض غير متساوٍ لأن الأساس هو حجم المحتوى", "Unequal widths because the basis is content size"], ["ثلاثة أعمدة متساوية تمامًا", "Three perfectly equal columns"], ["العنصر الطويل يلتف على سطر جديد", "The long item wraps to a new line"], ["لا يتمدد أي عنصر", "No item grows"]], 0,
        "<code>flex-auto</code> = <code>1 1 auto</code>. للتساوي استخدم <code>flex-1</code> (الأساس 0%).", "<code>flex-auto</code> = <code>1 1 auto</code>. For equal columns use <code>flex-1</code> (basis 0%)."),
    ],
  },

  "tw-07": {
    deep: [
      { t: D("minmax(0, 1fr) وفرق auto-fill عن auto-fit", "minmax(0, 1fr) and auto-fill versus auto-fit"),
        html: (() => {
          const c1 = `/* grid-cols-3 generates: */
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }`;
          const c2 = `<div class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-4">
  <div>card</div><div>card</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3">
  <div class="md:col-span-2">wide</div><div>side</div>
</div>`;
          return D(
            `<p>الفئة <code>grid-cols-3</code> لا تولّد <code>1fr</code> وحدها بل <code>minmax(0, 1fr)</code>. السبب: <code>1fr</code> الصافية لها حد أدنى هو حجم المحتوى، فيدفع نص طويل أو صورة العمود لأن يتمدد خارج الشبكة. بالحد الأدنى صفر تبقى الأعمدة متساوية ويمكن للمحتوى أن يُقص أو يلتف.</p>${pre(c1)}<p>للشبكات المرنة دون نقاط توقف استعمل قيمة اعتباطية: مع <code>auto-fill</code> تبقى المسارات الفارغة محجوزة فلا تتمدد العناصر القليلة، ومع <code>auto-fit</code> تنهار المسارات الفارغة فتتمدد العناصر لتملأ الصف. ويمتد العنصر على عدة أعمدة بـ <code>col-span-2</code>.</p>${pre(c2)}`,
            `<p>The class <code>grid-cols-3</code> does not generate a bare <code>1fr</code> but <code>minmax(0, 1fr)</code>. The reason: a plain <code>1fr</code> has a minimum equal to content size, so long text or an image pushes the column wider than the grid. With a zero minimum, columns stay equal and content can clip or wrap.</p>${pre(c1)}<p>For flexible grids without breakpoints use an arbitrary value: with <code>auto-fill</code> empty tracks stay reserved so few items do not stretch, while with <code>auto-fit</code> empty tracks collapse and items stretch to fill the row. An item spans columns with <code>col-span-2</code>.</p>${pre(c2)}`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("كيف تنشئ شبكة بثلاثة أعمدة متساوية وتتحول لعمود واحد على الجوال؟", "How do you build a three-equal-column grid that becomes one column on mobile?"),
        a: A("اكتب <code>grid grid-cols-1 md:grid-cols-3 gap-4</code>. الأساس عمود واحد (mobile-first)، وعند 48rem فأكثر تصبح ثلاثة أعمدة.", "Write <code>grid grid-cols-1 md:grid-cols-3 gap-4</code>. The base is one column (mobile-first), and from 48rem up it becomes three.") },
      { lv: "junior", q: D("ما وظيفة <code>col-span-2</code>؟", "What does <code>col-span-2</code> do?"),
        a: A("تجعل العنصر يمتد على عمودين في الشبكة (<code>grid-column: span 2 / span 2</code>). وبالمثل <code>row-span-*</code> للصفوف و<code>col-span-full</code> لكل الأعمدة.", "It makes the item span two columns of the grid (<code>grid-column: span 2 / span 2</code>). Likewise <code>row-span-*</code> for rows and <code>col-span-full</code> for all columns.") },
      { lv: "mid", q: D("ما الفرق بين <code>auto-fill</code> و<code>auto-fit</code>؟", "What is the difference between <code>auto-fill</code> and <code>auto-fit</code>?"),
        a: A("كلاهما ينشئ أكبر عدد ممكن من المسارات. عندما تقل العناصر عن المسارات: <code>auto-fill</code> يُبقي المسارات الفارغة فتظل العناصر بحجمها، و<code>auto-fit</code> يطوي الفارغة فتتمدد العناصر (بسبب <code>1fr</code>) لملء الصف.", "Both create as many tracks as fit. When items are fewer than tracks, <code>auto-fill</code> keeps the empty tracks so items stay their size, and <code>auto-fit</code> collapses the empty ones so items stretch (because of <code>1fr</code>) to fill the row.") },
      { lv: "mid", q: D("ما الفرق بين <code>gap</code> و<code>place-items-center</code> و<code>items-center</code> في Grid؟", "What do <code>gap</code>, <code>place-items-center</code> and <code>items-center</code> do in Grid?"),
        a: A("<code>gap</code> مسافة بين المسارات. <code>items-center</code> يحاذي العناصر عموديًا داخل خلاياها، و<code>place-items-center</code> اختصار للمحاذاة الرأسية والأفقية معًا داخل الخلية. أما <code>content-*</code> فتحاذي الشبكة نفسها داخل الحاوية.", "<code>gap</code> is space between tracks. <code>items-center</code> aligns items vertically inside their cells, and <code>place-items-center</code> is shorthand for vertical and horizontal alignment within the cell. <code>content-*</code> aligns the grid itself inside the container.") },
      { lv: "senior", q: D("متى تفيد <code>grid-cols-subgrid</code>؟", "When is <code>grid-cols-subgrid</code> useful?"),
        a: A("عندما يحتاج عنصر داخلي لمحاذاة أبنائه مع مسارات الشبكة الأم، كبطاقات متجاورة يجب أن تتراصف عناوينها وأزرارها عبر البطاقات حتى لو اختلف طول النص. يرث الابن مسارات الأب بدل بناء مساراته، ويحتاج متصفحًا يدعم subgrid.", "When a nested element must align its children to the parent grid's tracks, such as neighbouring cards whose titles and buttons must line up across cards even with different text lengths. The child inherits the parent's tracks instead of building its own, and needs a browser that supports subgrid.") },
    ],
    refs: [
      { s: "DOCS", u: T + "grid-template-columns", t: D("grid-template-columns", "grid-template-columns") },
      { s: "DOCS", u: T + "grid-column", t: D("grid-column", "grid-column") },
      { s: "MDN", u: MDN + "repeat", t: D("الدالة repeat()", "The repeat() function") },
    ],
    quiz: [
      Q("شبكة <code>repeat(auto-fit, minmax(14rem, 1fr))</code> فيها عنصران فقط والحاوية عريضة. ماذا يحدث للعنصرين؟", "A <code>repeat(auto-fit, minmax(14rem, 1fr))</code> grid contains only two items in a wide container. What happens to them?",
        [["يتمددان ليملآ عرض الحاوية", "They stretch to fill the container width"], ["يبقيان بعرض 14rem ويتركان فراغًا", "They stay 14rem wide leaving empty space"], ["ينزلان على صفين", "They drop to two rows"], ["تتجاهل الشبكة <code>minmax</code>", "The grid ignores <code>minmax</code>"]], 0,
        "<code>auto-fit</code> يطوي المسارات الفارغة فيتمدد العنصران. مع <code>auto-fill</code> كانا سيبقيان بعرضهما.", "<code>auto-fit</code> collapses empty tracks so both items stretch. With <code>auto-fill</code> they would keep their width."),
    ],
  },

  "tw-08": {
    deep: [
      { t: D("سياقات التراص ولماذا لا يعلو z-50 أحيانًا", "Stacking contexts and why z-50 sometimes does not win"),
        html: (() => {
          const c1 = `<header class="sticky top-0 z-10">...</header>
<div class="relative">
  <span class="absolute start-3 top-3">badge</span>
</div>
<div class="isolate">
  <div class="relative z-50">stays inside this context</div>
</div>`;
          return D(
            `<p>العنصر <code>absolute</code> يتموضع نسبةً لأقرب سلف <strong>مُتموضع</strong> (أي غير <code>static</code>)، لذلك نضيف <code>relative</code> للأب ليكون مرجعًا. و<code>inset-0</code> تعني الحواف الأربع صفرًا. أما <code>sticky</code> فلا تعمل دون تحديد حافة مثل <code>top-0</code>، وتتعطل إذا كان لأحد الأسلاف <code>overflow</code> غير مرئي.</p>${pre(c1)}<p>القيمة <code>z-50</code> لا تقارن عالميًا. كل <strong>سياق تراص</strong> (Stacking Context) يرتّب أبناءه داخله فقط، ثم يُعامل ككتلة واحدة. ينشئ السياق عناصر مثل <code>opacity</code> أقل من 1 و<code>transform</code> و<code>filter</code> و<code>isolate</code> وعنصر <code>fixed/sticky</code>. فنافذة منبثقة داخل أب فيه <code>transform</code> قد تبقى تحت عنصر آخر مهما رفعت رقمها. استخدم <code>isolate</code> عمدًا لعزل المكوّنات، وأبقِ أرقام z في مقياس صغير.</p>`,
            `<p>An <code>absolute</code> element positions against its nearest <strong>positioned</strong> ancestor (not <code>static</code>), so add <code>relative</code> to the parent to make it the reference. <code>inset-0</code> sets all four edges to zero. <code>sticky</code> does nothing without an edge such as <code>top-0</code>, and breaks if any ancestor has a non-visible <code>overflow</code>.</p>${pre(c1)}<p>A value like <code>z-50</code> is not compared globally. Each <strong>stacking context</strong> orders its children only inside itself and is then treated as one block. Contexts are created by things like <code>opacity</code> below 1, <code>transform</code>, <code>filter</code>, <code>isolate</code> and <code>fixed/sticky</code> elements. So a modal inside a parent with <code>transform</code> may stay under another element however high you raise its number. Use <code>isolate</code> deliberately to contain components, and keep z numbers on a small scale.</p>`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نضيف <code>relative</code> للأب عند استخدام <code>absolute</code> للابن؟", "Why add <code>relative</code> to the parent when the child is <code>absolute</code>?"),
        a: A("لأن العنصر المطلق يتموضع نسبةً لأقرب سلف متموضع. دون <code>relative</code> سيرتبط بسلف أبعد أو بالصفحة كلها فيظهر في مكان غير متوقع.", "Because an absolute element positions against its nearest positioned ancestor. Without <code>relative</code> it attaches to a farther ancestor or the whole page and lands somewhere unexpected.") },
      { lv: "junior", q: D("ما سلوك فئة <code>container</code> في v4؟", "How does the <code>container</code> class behave in v4?"),
        a: A("تضبط <code>width: 100%</code> وتضع <code>max-width</code> يساوي نقطة التوقف الحالية (مثل 48rem عند md). لكنها <strong>لا توسّط</strong> ولا تضيف حشوة في v4، فاكتب <code>container mx-auto px-4</code>. ويمكنك تخصيصها بـ <code>@utility container</code>.", "It sets <code>width: 100%</code> and a <code>max-width</code> equal to the current breakpoint (such as 48rem at md). In v4 it does <strong>not center</strong> or add padding, so write <code>container mx-auto px-4</code>. You can customize it with <code>@utility container</code>.") },
      { lv: "mid", q: D("لماذا لا تعمل <code>sticky top-0</code>؟", "Why does <code>sticky top-0</code> not work?"),
        a: A("الأسباب الشائعة: أحد الأسلاف له <code>overflow: hidden|auto</code> فيصبح هو حاوية التمرير، أو الأب مساوٍ لارتفاع العنصر فلا مجال للالتصاق، أو لم تحدد الحافة. الحل: إزالة overflow من السلف أو استبداله بـ <code>overflow-clip</code>.", "Common causes: an ancestor has <code>overflow: hidden|auto</code> and becomes the scroll container, the parent is as tall as the element so there is no room to stick, or no edge was set. Fix: remove the overflow from the ancestor or use <code>overflow-clip</code>.") },
      { lv: "mid", q: D("ما وظيفة <code>isolate</code>؟", "What does <code>isolate</code> do?"),
        a: A("تطبّق <code>isolation: isolate</code> فتنشئ سياق تراص جديدًا دون أي أثر بصري. تحبس بها أرقام z الداخلية في المكوّن فلا تتسرب وتتصارع مع بقية الصفحة.", "It applies <code>isolation: isolate</code>, creating a new stacking context with no visual side effect. It traps inner z numbers inside the component so they do not leak and fight with the rest of the page.") },
      { lv: "senior", q: D("متى تفضّل container queries على breakpoints؟", "When do you prefer container queries over breakpoints?"),
        a: A("عندما يُعاد استخدام المكوّن في سياقات بعروض مختلفة (شريط جانبي وصفحة كاملة)، فنافذة العرض لا تخبرك بالمساحة المتاحة له. ضع <code>@container</code> على الحاوية واستعمل <code>@md:flex-row</code> على الأبناء، فيتجاوب المكوّن مع حاويته. v4 تدعمها دون إضافة.", "When a component is reused in contexts of different widths (sidebar versus full page), because the viewport does not tell you the space available to it. Put <code>@container</code> on the wrapper and use <code>@md:flex-row</code> on children, so the component responds to its container. v4 supports this without a plugin.") },
    ],
    refs: [
      { s: "DOCS", u: T + "position", t: D("التموضع Position", "Position") },
      { s: "DOCS", u: T + "z-index", t: D("z-index", "z-index") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context", t: D("سياق التراص", "Stacking context") },
    ],
    quiz: [
      Q("نافذة منبثقة <code>fixed z-50</code> تظهر تحت شريط جانبي <code>z-10</code>. النافذة داخل div فيه <code>transform</code>. ما السبب الأرجح؟", "A <code>fixed z-50</code> modal appears under a sidebar with <code>z-10</code>. The modal lives inside a div with <code>transform</code>. What is the most likely cause?",
        [["<code>transform</code> أنشأ سياق تراص حبس رقم z الخاص بالنافذة", "<code>transform</code> created a stacking context that trapped the modal's z number"], ["<code>z-50</code> أقل من <code>z-10</code>", "<code>z-50</code> is lower than <code>z-10</code>"], ["الفئة <code>fixed</code> تتجاهل z-index", "<code>fixed</code> ignores z-index"], ["Tailwind لا يولّد <code>z-50</code>", "Tailwind does not generate <code>z-50</code>"]], 0,
        "السياق يُقارن ككتلة واحدة مع إخوته بقيمة z الخاصة بأبيه. الحل: نقل النافذة خارج الأب أو عبر portal.", "The context is compared as one block against its siblings using the parent's own z value. Fix: move the modal out of that parent or use a portal."),
    ],
  },

  "tw-09": {
    deep: [
      { t: D("تغييرات v4 في الحدود والحلقات، والتركيز في وضع التباين العالي", "v4 changes to borders and rings, and focus in high-contrast mode"),
        html: (() => {
          const c1 = `<div class="border border-gray-200 shadow-xs">
  <input class="rounded-md outline-2 outline-offset-2 outline-transparent focus-visible:outline-sky-600">
  <button class="ring-3 ring-sky-500/40 focus-visible:outline-2">go</button>
</div>`;
          return D(
            `<p>في v4 صار اللون الافتراضي للحدود <code>currentColor</code> بعد أن كان رماديًا فاتحًا، فاكتب لونًا صراحة: <code>border border-gray-200</code>. وصار سمك <code>ring</code> الافتراضي 1px فاستعمل <code>ring-3</code> لما كان يعطيه <code>ring</code> في v3. وأُعيدت تسمية الظلال والزوايا الصغيرة: <code>shadow-sm</code> صارت <code>shadow-xs</code> وما كان <code>shadow</code> صار <code>shadow-sm</code>، والأمر ذاته لـ <code>rounded</code>.</p>${pre(c1)}<p>الحلقة <code>ring-*</code> مجرد <code>box-shadow</code>، لذلك تتركب مع <code>shadow-*</code> دون تعارض، لكنها تختفي في وضع الألوان القسري (Windows High Contrast). لذا للتركيز بالكيبورد فضّل <code>outline</code> مع <code>focus-visible:</code>، ولا تحذفه بـ <code>outline-none</code> بل بـ <code>outline-hidden</code> الذي يُبقي مخططًا شفافًا يظهر في ذلك الوضع.</p>`,
            `<p>In v4 the default border color is <code>currentColor</code> instead of light gray, so state a color explicitly: <code>border border-gray-200</code>. The default <code>ring</code> width is now 1px, so use <code>ring-3</code> for what <code>ring</code> gave in v3. Small shadows and radii were renamed: <code>shadow-sm</code> became <code>shadow-xs</code> and the old <code>shadow</code> became <code>shadow-sm</code>, and likewise for <code>rounded</code>.</p>${pre(c1)}<p>A <code>ring-*</code> is just a <code>box-shadow</code>, so it composes with <code>shadow-*</code> without conflict, but it disappears in forced-colors mode (Windows High Contrast). For keyboard focus prefer <code>outline</code> with <code>focus-visible:</code>, and do not remove it with <code>outline-none</code> but with <code>outline-hidden</code>, which keeps a transparent outline that shows in that mode.</p>`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("كيف تضع حدًا بلون وسمك محددين؟", "How do you add a border with a specific color and width?"),
        a: A("<code>border</code> لسمك 1px و<code>border-2</code> لـ 2px، وللون <code>border-slate-300</code>، وللجهة <code>border-b</code>. في v4 اللون الافتراضي هو لون النص الحالي، فاذكره دائمًا.", "<code>border</code> for 1px, <code>border-2</code> for 2px, color with <code>border-slate-300</code>, one side with <code>border-b</code>. In v4 the default color is the current text color, so always state it.") },
      { lv: "junior", q: D("كيف تدوّر الزوايا وتصنع دائرة؟", "How do you round corners and make a circle?"),
        a: A("<code>rounded-lg</code> لزوايا متوسطة، و<code>rounded-full</code> لقيمة كبيرة جدًا تعطي دائرة على عنصر مربع (<code>size-10</code>) أو شكل حبة دواء على عنصر مستطيل.", "<code>rounded-lg</code> for medium corners and <code>rounded-full</code> for a huge radius that makes a circle on a square element (<code>size-10</code>) or a pill on a rectangle.") },
      { lv: "mid", q: D("ما الفرق بين <code>ring</code> و<code>border</code> و<code>outline</code>؟", "What is the difference between <code>ring</code>, <code>border</code> and <code>outline</code>?"),
        a: A("<code>border</code> يشغل مساحة في التخطيط ويغيّر حجم الصندوق. <code>ring</code> هو <code>box-shadow</code> لا يغيّر التخطيط. <code>outline</code> لا يغيّر التخطيط أيضًا ويتبع الزوايا المدورة في المتصفحات الحديثة ويظهر في وضع التباين العالي، لذا هو الأنسب لمؤشر التركيز.", "<code>border</code> takes layout space and changes the box size. <code>ring</code> is a <code>box-shadow</code> that does not affect layout. <code>outline</code> also does not affect layout, follows rounded corners in modern browsers and shows in high-contrast mode, so it is best for focus indicators.") },
      { lv: "mid", q: D("كيف تفصل عناصر قائمة بخطوط رفيعة؟", "How do you separate list items with thin lines?"),
        a: A("على الحاوية: <code>divide-y divide-slate-200</code> تضيف حدًا علويًا لكل ابن عدا الأول دون الحاجة لإزالة آخر خط يدويًا. وأفقيًا <code>divide-x</code>.", "On the container: <code>divide-y divide-slate-200</code> adds a top border to each child except the first, with no need to remove the last line by hand. Horizontally use <code>divide-x</code>.") },
      { lv: "senior", q: D("كيف تتصرف الظلال في الوضع الداكن، وكيف تخصصها؟", "How do shadows behave in dark mode, and how do you customize them?"),
        a: A("الظلال السوداء شبه غير مرئية على خلفية داكنة، فيعتمد التصميم الداكن غالبًا على فروق السطح (درجات أفتح) وحدود رفيعة بدل الظل. للتخصيص عرّف <code>--shadow-card: 0 1px 3px rgb(0 0 0 / .2);</code> في <code>@theme</code> فتظهر <code>shadow-card</code>، ويمكن تلوين الظل بـ <code>shadow-sky-500/30</code>.", "Black shadows are nearly invisible on dark backgrounds, so dark designs usually rely on surface lightness steps and thin borders instead. To customize, define <code>--shadow-card: 0 1px 3px rgb(0 0 0 / .2);</code> in <code>@theme</code> to get <code>shadow-card</code>, and tint a shadow with <code>shadow-sky-500/30</code>.") },
    ],
    refs: [
      { s: "DOCS", u: T + "box-shadow", t: D("الظل Box shadow", "Box shadow") },
      { s: "DOCS", u: T + "border-width", t: D("سمك الحدود", "Border width") },
      { s: "DOCS", u: "https://tailwindcss.com/docs/upgrade-guide", t: D("دليل الترقية إلى v4", "Upgrade guide to v4") },
    ],
    quiz: [
      Q("ترقّيت من v3 إلى v4 فصارت حدود <code>border</code> سوداء بدل الرمادي الفاتح. ما التفسير والحل؟", "After upgrading from v3 to v4, your <code>border</code> edges turned black instead of light gray. What is the explanation and fix?",
        [["اللون الافتراضي صار <code>currentColor</code>؛ أضف <code>border-gray-200</code>", "The default color became <code>currentColor</code>; add <code>border-gray-200</code>"], ["الحدود صارت تُعكس في الوضع الداكن تلقائيًا", "Borders now invert automatically in dark mode"], ["<code>border</code> صارت 4px", "<code>border</code> is now 4px"], ["Preflight حُذف", "Preflight was removed"]], 0,
        "تغيّر الافتراضي في v4 إلى <code>currentColor</code>، وتُحدَّد الألوان صراحة (أو تعاد في <code>@layer base</code>).", "The v4 default changed to <code>currentColor</code>; set colors explicitly (or restore a default in <code>@layer base</code>)."),
    ],
  },

  "tw-10": {
    deep: [
      { t: D("التدرجات في v4: bg-linear وتمرير الاستيفاء وbg-clip-text", "Gradients in v4: bg-linear, interpolation and bg-clip-text"),
        html: (() => {
          const c1 = `<div class="bg-linear-to-r from-sky-500 via-indigo-500 to-fuchsia-500">...</div>
<div class="bg-linear-to-r/oklch from-sky-500 to-fuchsia-500">...</div>
<div class="bg-radial from-white to-slate-200">...</div>
<h1 class="bg-linear-45 from-amber-500 to-rose-500 bg-clip-text text-transparent">Title</h1>
<div class="bg-[url(/img/hero.jpg)] bg-cover bg-center">...</div>`;
          return D(
            `<p>في v4 تغيّر اسم <code>bg-gradient-to-r</code> إلى <code>bg-linear-to-r</code>، وأُضيفت <code>bg-radial</code> و<code>bg-conic</code> وزوايا مباشرة مثل <code>bg-linear-45</code>. تحدد المحطات بـ <code>from-*</code> و<code>via-*</code> و<code>to-*</code> ومواضعها <code>from-10%</code>. ويمكن اختيار فضاء الاستيفاء بلاحقة مثل <code>/oklch</code> أو <code>/srgb</code>؛ فالاستيفاء بين لونين بـ oklch يعطي مزجًا أنقى وأكثر إشراقًا من sRGB الذي قد يمر بدرجات رمادية.</p>${pre(c1)}<p>لتلوين النص بتدرج اجمع <code>bg-clip-text</code> مع <code>text-transparent</code>، فالأولى تقص الخلفية على شكل الحروف والثانية تكشفها. للصور: الخلفية <code>bg-[url(...)]</code> مناسبة للزخرفة، أما الصور ذات المعنى فاستعمل <code>img</code> مع <code>alt</code> و<code>object-cover</code> ليقرأها قارئ الشاشة ويؤجل تحميلها.</p>`,
            `<p>In v4 <code>bg-gradient-to-r</code> was renamed <code>bg-linear-to-r</code>, and <code>bg-radial</code>, <code>bg-conic</code> and direct angles like <code>bg-linear-45</code> were added. Stops use <code>from-*</code>, <code>via-*</code> and <code>to-*</code>, with positions such as <code>from-10%</code>. You can choose the interpolation space with a suffix like <code>/oklch</code> or <code>/srgb</code>; interpolating in oklch gives a cleaner, brighter blend than sRGB, which can pass through grayish tones.</p>${pre(c1)}<p>For gradient text combine <code>bg-clip-text</code> with <code>text-transparent</code>: the first clips the background to the glyph shapes and the second reveals it. For images: a <code>bg-[url(...)]</code> background suits decoration, but meaningful images should be an <code>img</code> with <code>alt</code> and <code>object-cover</code> so screen readers read them and loading can be deferred.</p>`);
        })() },
    ],
    interview: [
      { lv: "junior", q: D("كيف تصنع تدرجًا من اليسار إلى اليمين بثلاثة ألوان؟", "How do you make a left-to-right gradient with three colors?"),
        a: A("<code>bg-linear-to-r from-sky-500 via-indigo-500 to-fuchsia-500</code>. الاتجاهات <code>to-t</code> و<code>to-b</code> و<code>to-tr</code> وغيرها، والوسط <code>via</code> اختياري.", "<code>bg-linear-to-r from-sky-500 via-indigo-500 to-fuchsia-500</code>. Directions include <code>to-t</code>, <code>to-b</code>, <code>to-tr</code> and so on, and <code>via</code> is optional.") },
      { lv: "junior", q: D("ما وظيفة <code>bg-cover</code> و<code>bg-center</code>؟", "What do <code>bg-cover</code> and <code>bg-center</code> do?"),
        a: A("<code>bg-cover</code> يكبّر صورة الخلفية لتغطي العنصر كله مع قص الزائد، و<code>bg-center</code> يضع نقطة تركيزها في المنتصف. وبدائلها <code>bg-contain</code> و<code>bg-no-repeat</code>.", "<code>bg-cover</code> scales the background image to cover the whole element, cropping the excess, and <code>bg-center</code> anchors it at the center. Alternatives are <code>bg-contain</code> and <code>bg-no-repeat</code>.") },
      { lv: "mid", q: D("لماذا لا يظهر تدرج النص بعد <code>bg-clip-text</code>؟", "Why does the gradient text not show after <code>bg-clip-text</code>?"),
        a: A("لأن لون النص ما زال يغطي الخلفية المقصوصة. أضف <code>text-transparent</code> ليظهر التدرج من خلف الحروف، ويفضّل التأكد من التباين ومن أن النص لا يختفي إن فشل تحميل الخلفية.", "Because the text color still covers the clipped background. Add <code>text-transparent</code> so the gradient shows through the glyphs, and check contrast and that the text does not vanish if the background fails.") },
      { lv: "mid", q: D("ما أثر <code>bg-linear-to-r/oklch</code>؟", "What does <code>bg-linear-to-r/oklch</code> change?"),
        a: A("يحدد فضاء الألوان الذي يتم فيه حساب الألوان الوسيطة (<code>in oklch</code>). الاستيفاء في oklch يحافظ على الإشراق والتشبع أكثر، بينما sRGB قد يعطي منتصفًا باهتًا بين لونين متقابلين. الافتراضي في v4 هو oklab.", "It sets the color space in which intermediate colors are computed (<code>in oklch</code>). Interpolating in oklch keeps brightness and saturation better, whereas sRGB can produce a dull middle between opposite hues. The v4 default is oklab.") },
      { lv: "senior", q: D("كيف تضع نصًا فوق صورة بحيث يبقى مقروءًا؟", "How do you put text over an image so it stays readable?"),
        a: A("أضف طبقة تدرج بين الصورة والنص: <code>absolute inset-0 bg-linear-to-t from-black/70 to-transparent</code> مع <code>relative</code> للأب. ولا تعتمد على تباين الصورة وحدها لأنها تتغير. وللأداء استخدم <code>img</code> بأبعاد معروفة وحمّل الصورة الأولى بأولوية.", "Add a gradient layer between image and text: <code>absolute inset-0 bg-linear-to-t from-black/70 to-transparent</code> with <code>relative</code> on the parent. Do not rely on the image's own contrast since it varies. For performance use an <code>img</code> with known dimensions and load the hero image with priority.") },
    ],
    refs: [
      { s: "DOCS", u: T + "background-image", t: D("صورة الخلفية والتدرجات", "Background image and gradients") },
      { s: "DOCS", u: T + "background-clip", t: D("قص الخلفية", "Background clip") },
      { s: "MDN", u: MDN + "gradient/linear-gradient", t: D("الدالة linear-gradient()", "The linear-gradient() function") },
    ],
    quiz: [
      Q("كتبت <code>bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text</code> على عنوان ولا ترى تدرجًا بل لون النص العادي. ما المفقود؟", "You wrote <code>bg-linear-to-r from-pink-500 to-orange-500 bg-clip-text</code> on a heading and see the normal text color, not a gradient. What is missing?",
        [["<code>text-transparent</code>", "<code>text-transparent</code>"], ["<code>bg-cover</code>", "<code>bg-cover</code>"], ["<code>opacity-0</code>", "<code>opacity-0</code>"], ["<code>via-white</code>", "<code>via-white</code>"]], 0,
        "<code>bg-clip-text</code> تقص الخلفية على الحروف، لكن لون النص يحجبها حتى تجعله شفافًا.", "<code>bg-clip-text</code> clips the background to the glyphs, but the text color hides it until you make it transparent."),
    ],
  },
};
