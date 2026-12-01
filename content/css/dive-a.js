// Deep-dive layer for the CSS track, lessons 01-15 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const M = "https://developer.mozilla.org/en-US/docs/Web/CSS/";
const pre = (c) => `<pre><code>${c}</code></pre>`;

export const DEEP = {
  "css-01": {
    deep: [
      { t: D("ثلاث طرق لإرفاق CSS ولماذا يتأخر العرض", "Three ways to attach CSS, and why rendering waits for it"),
        html: D(
          `<p>توجد ثلاث طرق: ملف خارجي عبر <code>link</code>، أو عنصر <code>style</code> داخل الصفحة، أو سمة <code>style</code> على عنصر واحد. الملف الخارجي هو الأفضل للمواقع لأن المتصفح يخزّنه مؤقتًا ويستعمله بين الصفحات. والأنماط في <code>head</code> تحجب الرسم الأول: لا يعرض المتصفح الصفحة قبل أن يبني شجرة الأنماط، حتى لا تظهر الصفحة بلا تنسيق ثم تقفز.</p>${pre(`&lt;link rel=&quot;stylesheet&quot; href=&quot;site.css&quot;&gt;
&lt;style&gt; p { color: teal; } &lt;/style&gt;
&lt;p style=&quot;color: crimson&quot;&gt;...&lt;/p&gt;`)}<p>عند تعارض قاعدتين بنفس الأولوية يفوز <strong>الأخير في ترتيب المستند</strong>، أي أن ترتيب وسوم <code>link</code> يهم. وقاعدة المؤلف المعلَّمة بـ <code>!important</code> تتفوق على السمة <code>style</code> العادية.</p>`,
          `<p>There are three ways: an external file through <code>link</code>, a <code>style</code> element in the page, or a <code>style</code> attribute on one element. The external file is best for sites because the browser caches it and shares it across pages. Styles in the <code>head</code> block the first paint: the browser will not render before building the style tree, so the page never flashes unstyled and then jumps.</p>${pre(`&lt;link rel=&quot;stylesheet&quot; href=&quot;site.css&quot;&gt;
&lt;style&gt; p { color: teal; } &lt;/style&gt;
&lt;p style=&quot;color: crimson&quot;&gt;...&lt;/p&gt;`)}<p>When two rules have equal priority, the <strong>last one in document order</strong> wins, so the order of <code>link</code> tags matters. An author rule marked <code>!important</code> beats a normal <code>style</code> attribute.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما معنى «Cascading» في اسم CSS؟", "What does \"Cascading\" in CSS mean?"),
        a: D("<p>أي أن المتصفح يحسم التعارض بين عدة قواعد تستهدف العنصر نفسه بخوارزمية ترتيب: المصدر والأهمية ثم الخصوصية ثم ترتيب الظهور.</p>", "<p>It means the browser resolves conflicts between several rules targeting the same element with an ordering algorithm: origin and importance, then specificity, then order of appearance.</p>") },
      { lv: "junior", q: D("لماذا نفضّل ملف CSS خارجيًا على <code>style</code> داخل العناصر؟", "Why prefer an external CSS file over inline <code>style</code> attributes?"),
        a: D("<p>لأنه يُكتب مرة ويُخزَّن مؤقتًا ويُعاد استخدامه، ويفصل الشكل عن البنية، ولا يرفع الخصوصية بشكل يصعّب التجاوز لاحقًا.</p>", "<p>It is written once, cached and reused, separates look from structure, and does not raise specificity in a way that makes later overrides painful.</p>") },
      { lv: "mid", q: D("ماذا يحدث لو كتبت خاصية غير موجودة أو قيمة خاطئة؟", "What happens if you write an unknown property or an invalid value?"),
        a: D("<p>CSS متسامح: يتجاهل المتصفح هذا التصريح وحده ويكمل بقية القواعد دون رمي خطأ. لذلك يلزم فحص أدوات المطوّر لاكتشاف الأخطاء الصامتة.</p>", "<p>CSS is forgiving: the browser drops that single declaration and carries on with the rest, throwing no error. That is why you need DevTools to spot silent mistakes.</p>") },
      { lv: "senior", q: D("لماذا يُعدّ CSS في <code>head</code> حاجبًا للعرض، وكيف تخفف أثره؟", "Why is CSS in the <code>head</code> render-blocking, and how do you reduce the impact?"),
        a: D("<p>لأن الرسم دون الأنماط قد يعرض محتوى مشوهًا. لتخفيف الأثر: قلّل حجم CSS الحرج، وضمّن الأنماط الحرجة للجزء الأول من الصفحة، وحمّل الباقي لاحقًا، وتجنب سلاسل <code>@import</code> لأنها تؤخر الاكتشاف.</p>", "<p>Painting without styles could show a broken page. To reduce the impact: keep critical CSS small, inline the styles for above-the-fold content, load the rest later, and avoid <code>@import</code> chains because they delay discovery.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS", t: D("ما هو CSS", "What is CSS") },
      { s: "MDN", u: M + "CSS_cascade", t: D("التتالي في CSS", "The CSS cascade") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_howto.asp", t: D("كيف تضيف CSS", "How to add CSS") },
    ],
    quiz: [
      Q("ربطت <code>a.css</code> ثم <code>b.css</code>. الأول فيه <code>.btn { color: red }</code> والثاني <code>.btn { color: blue }</code>. بنفس الخصوصية. بأي لون يظهر النص، وماذا لو بدّلت ترتيب الوسمين؟", "You linked <code>a.css</code> then <code>b.css</code>. The first has <code>.btn { color: red }</code>, the second <code>.btn { color: blue }</code>, same specificity. What color shows, and what if you swap the two link tags?",
        [["أزرق، ثم يصبح أحمر بعد التبديل", "Blue, then red after the swap"], ["أحمر دائمًا لأن a يسبق b أبجديًا", "Always red because a precedes b alphabetically"], ["أزرق دائمًا لأن اسم الملف لا يهم", "Always blue because file names are irrelevant"], ["لا يظهر لون لأن المتصفح يرى تعارضًا", "No color, the browser sees a conflict"]], 0,
        "مع تساوي الأولوية يفوز آخر تصريح في ترتيب المستند، والترتيب هو ترتيب وسوم الربط لا اسم الملف.",
        "With equal priority the last declaration in document order wins, and that order is the link-tag order, not the file name."),
      Q("القاعدة <code>p { color: red !important; }</code> في ملف خارجي، والعنصر <code>&lt;p style=&quot;color: blue&quot;&gt;</code>. ما لون النص؟", "An external file has <code>p { color: red !important; }</code> and the element is <code>&lt;p style=&quot;color: blue&quot;&gt;</code>. What color is the text?",
        [["أزرق لأن الأنماط المضمنة تفوز دائمًا", "Blue, inline styles always win"], ["أحمر لأن التصريح المهم يتفوق على المضمَّن العادي", "Red, an important declaration beats a normal inline one"], ["أسود لأن الاثنين يلغيان بعضهما", "Black, they cancel each other"], ["يعتمد على ترتيب تحميل الملف", "Depends on file load order"]], 1,
        "الأهمية تُقيَّم قبل الخصوصية؛ المضمَّن يفوز على القواعد العادية فقط.",
        "Importance is evaluated before specificity; inline only beats normal rules."),
    ],
  },

  "css-02": {
    deep: [
      { t: D("تشريح القاعدة وكيف يتعامل المتصفح مع الأخطاء", "Anatomy of a rule and how errors are handled"),
        html: D(
          `<p>القاعدة = <strong>محدِّد</strong> + كتلة بين أقواس معقوصة تحوي <strong>تصريحات</strong> بصيغة <code>property: value;</code>. الفاصلة المنقوطة الأخيرة اختيارية لكن اكتبها دائمًا. التصريح الخاطئ يسقط وحده، أما <strong>قائمة المحدّدات</strong> فسلوكها أقسى: لو احتوت محدِّدًا غير صالح تسقط القاعدة كلها.</p>${pre(`h1, h2:not-real { color: red; }   /* dropped */
p { color: blue; size: 3; margin: 1em; }`)}<p>في المثال الثاني يُتجاهل <code>size</code> فقط ويعمل الباقي. والتعليق الوحيد في CSS هو <code>/* ... */</code>؛ الصيغة <code>//</code> ليست تعليقًا وتفسد المحدِّد الذي يليها.</p>`,
          `<p>A rule = a <strong>selector</strong> + a block in curly braces holding <strong>declarations</strong> written as <code>property: value;</code>. The last semicolon is optional but always write it. A bad declaration is dropped alone, but a <strong>selector list</strong> is harsher: if it contains one invalid selector, the whole rule is dropped.</p>${pre(`h1, h2:not-real { color: red; }   /* dropped */
p { color: blue; size: 3; margin: 1em; }`)}<p>In the second example only <code>size</code> is ignored and the rest works. The only comment syntax in CSS is <code>/* ... */</code>; <code>//</code> is not a comment and corrupts the selector that follows it.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("سمِّ أجزاء قاعدة CSS.", "Name the parts of a CSS rule."),
        a: D("<p>المحدِّد، ثم كتلة التصريحات؛ وكل تصريح يتكون من خاصية وقيمة يفصل بينهما نقطتان وتنتهي بفاصلة منقوطة.</p>", "<p>The selector, then the declaration block; each declaration is a property and a value separated by a colon and ended with a semicolon.</p>") },
      { lv: "junior", q: D("كيف تكتب تعليقًا في CSS؟", "How do you write a comment in CSS?"),
        a: D("<p>بالصيغة <code>/* ... */</code> وقد يمتد على عدة أسطر. لا توجد تعليقات سطرية بـ <code>//</code> في CSS العادي.</p>", "<p>With <code>/* ... */</code>, which can span several lines. Plain CSS has no <code>//</code> line comments.</p>") },
      { lv: "mid", q: D("لماذا تسقط قاعدة كاملة عند وجود محدِّد خاطئ في قائمة مفصولة بفواصل؟", "Why does a whole rule fail when one selector in a comma list is invalid?"),
        a: D("<p>لأن القائمة تُحلَّل كوحدة واحدة؛ أي جزء غير مفهوم يجعل المحلل يتجاهل القاعدة بالكامل. هذا يهم عند استخدام محدِّدات حديثة قد لا يدعمها متصفح قديم، فافصلها في قاعدة مستقلة.</p>", "<p>The list is parsed as a unit, so any part the parser does not understand makes it discard the entire rule. This matters with modern selectors an older browser may not support, so put them in their own rule.</p>") },
      { lv: "senior", q: D("ما الفرق بين الخاصية القياسية والمخصصة <code>--x</code> من ناحية الصياغة؟", "How does a custom property <code>--x</code> differ syntactically from a standard one?"),
        a: D("<p>المخصصة تبدأ بشرطتين، وحساسة لحالة الأحرف، وتقبل تقريبًا أي قيمة لأن المتصفح لا يتحقق منها وقت التحليل، بل عند استخدامها عبر <code>var()</code>. فالقيمة غير الصالحة تظهر أثرها عند الاستعمال لا عند الإعلان.</p>", "<p>It starts with two dashes, is case-sensitive, and accepts almost any value because the browser does not validate it at parse time but when it is used via <code>var()</code>. So an invalid value shows its effect at use, not at declaration.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started", t: D("البدء مع CSS: القواعد والتصريحات", "Getting started: rules and declarations") },
      { s: "MDN", u: M + "Syntax", t: D("صياغة CSS", "CSS syntax") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_syntax.asp", t: D("صياغة CSS", "CSS syntax") },
    ],
    quiz: [
      Q("كتبت <code>h1, h2:fake-state { color: red; }</code> فلم يتغير لون العناوين h1 رغم أنها صحيحة. لماذا؟", "You wrote <code>h1, h2:fake-state { color: red; }</code> and h1 headings did not change although h1 is valid. Why?",
        [["h1 يحتاج فاصلة منقوطة", "h1 needs a semicolon"], ["المحدِّد غير الصالح أسقط القاعدة كلها", "The invalid selector dropped the entire rule"], ["الخاصية color لا تعمل على العناوين", "color does not work on headings"], ["الفاصلة تعني «و ليس»", "The comma means \"and not\""]], 1,
        "قائمة المحدّدات تُحلَّل كوحدة؛ أي جزء غير صالح يسقط القاعدة. الحل: قاعدتان منفصلتان.",
        "A selector list is parsed as a unit; one invalid part drops the rule. Fix: two separate rules."),
      Q("ماذا يحدث لقاعدة <code>p { color: red; }</code> إذا سبقها سطر <code>// ...</code> في الملف ذاته؟", "What happens to <code>p { color: red; }</code> when a line <code>// ...</code> precedes it in the same file?",
        [["تعمل لأن // تعليق", "It works, // is a comment"], ["تعمل لكن الملاحظة تظهر في الصفحة", "It works but the note appears on the page"], ["تسقط لأن // يفسد المحدِّد الذي يتبعه", "It is dropped because // corrupts the selector that follows"], ["يتوقف الملف كله عن العمل", "The whole file stops working"]], 2,
        "// ليست تعليقًا؛ تُقرأ مع p كمحدِّد غير صالح فتسقط تلك القاعدة فقط وتستمر القواعد اللاحقة.",
        "// is not a comment; it is read with p as an invalid selector, so only that rule is dropped and later rules still work."),
    ],
  },

  "css-03": {
    deep: [
      { t: D("حساب الخصوصية بدقة", "Calculating specificity precisely"),
        html: D(
          `<p>الخصوصية ثلاثة أعمدة تُقارَن من اليسار: (المعرّفات، الفئات والسمات والفئات الزائفة، العناصر والعناصر الزائفة). لا «تتجاوز» عشر فئات معرّفًا واحدًا لأن الأعمدة لا تُجمع معًا. والمحدِّد العام <code>*</code> والمُركِّبات (<code>&gt;</code> و<code>+</code>) لا تضيف شيئًا.</p>${pre(`#nav a          /* (1,0,1) */
.menu .item a:hover /* (0,3,1) */
:where(.a .b) p /* (0,0,1) */
:is(#x, .y) p   /* (1,0,1) highest argument */`)}<p>الدالة <code>:where()</code> خصوصيتها صفر دائمًا فمناسبة لأنماط المكتبات، و<code>:is()</code> و<code>:not()</code> تأخذان خصوصية أعلى وسيط فيهما.</p>`,
          `<p>Specificity has three columns compared from the left: (ids, classes/attributes/pseudo-classes, elements/pseudo-elements). Ten classes never beat one id because the columns are not added together. The universal selector <code>*</code> and combinators (<code>&gt;</code>, <code>+</code>) add nothing.</p>${pre(`#nav a          /* (1,0,1) */
.menu .item a:hover /* (0,3,1) */
:where(.a .b) p /* (0,0,1) */
:is(#x, .y) p   /* (1,0,1) highest argument */`)}<p>The <code>:where()</code> function always has zero specificity, which suits library defaults, while <code>:is()</code> and <code>:not()</code> take the specificity of their most specific argument.</p>`) },
      { t: D("nth-child مقابل nth-of-type والمُركِّبات", "nth-child vs nth-of-type, and combinators"),
        html: D(
          `<p><code>:nth-child(n)</code> يعدّ كل الأشقاء ثم يتحقق أن العنصر المطلوب من النوع المذكور في الموضع n. أما <code>:nth-of-type(n)</code> فيعدّ الأشقاء من النوع نفسه فقط. والمُركِّبات: <code>a b</code> (أي سليل)، <code>a &gt; b</code> (ابن مباشر)، <code>a + b</code> (الشقيق التالي مباشرة)، <code>a ~ b</code> (كل الأشقاء اللاحقين).</p>${pre(`&lt;div&gt;&lt;h2&gt;&lt;/h2&gt;&lt;p&gt;1&lt;/p&gt;&lt;p&gt;2&lt;/p&gt;&lt;/div&gt;
p:nth-child(2)    /* the first p */
p:nth-of-type(2)  /* the second p */`)}`,
          `<p><code>:nth-child(n)</code> counts all siblings and then checks that the element at position n is of the type named. <code>:nth-of-type(n)</code> counts only siblings of the same type. Combinators: <code>a b</code> (descendant), <code>a &gt; b</code> (direct child), <code>a + b</code> (next sibling immediately), <code>a ~ b</code> (all later siblings).</p>${pre(`&lt;div&gt;&lt;h2&gt;&lt;/h2&gt;&lt;p&gt;1&lt;/p&gt;&lt;p&gt;2&lt;/p&gt;&lt;/div&gt;
p:nth-child(2)    /* the first p */
p:nth-of-type(2)  /* the second p */`)}`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>.a.b</code> و<code>.a .b</code>؟", "What is the difference between <code>.a.b</code> and <code>.a .b</code>?"),
        a: D("<p>الأول عنصر واحد يحمل الفئتين معًا. الثاني عنصر بفئة b موجود داخل عنصر بفئة a (مسافة = سليل).</p>", "<p>The first is one element carrying both classes. The second is an element with class b inside an element with class a (a space means descendant).</p>") },
      { lv: "mid", q: D("متى تتغلب قاعدة ذات خصوصية أقل؟", "When can a lower-specificity rule win?"),
        a: D("<p>عندما يكون تصريحها <code>!important</code> والآخر عاديًا، أو عندما تكون في طبقة أعلى (<code>@layer</code>)، أو عندما تتعادل الخصوصية فيفوز الأحدث ترتيبًا. الخصوصية تُقارَن فقط داخل المرحلة نفسها.</p>", "<p>When its declaration is <code>!important</code> and the other is normal, when it lives in a stronger layer (<code>@layer</code>), or when specificity ties and it comes later. Specificity is only compared within the same stage.</p>") },
      { lv: "mid", q: D("لماذا يُنصح بتجنب محدِّدات المعرّف في التنسيق؟", "Why is it advised to avoid id selectors for styling?"),
        a: D("<p>لأن خصوصيتها عالية جدًا فلا يتجاوزها إلا معرّف آخر أو <code>!important</code>، فتصعب إعادة الاستخدام والتخصيص. الفئات أخف وقابلة للتكرار.</p>", "<p>Their specificity is so high that only another id or <code>!important</code> overrides them, which hurts reuse and customization. Classes are lighter and repeatable.</p>") },
      { lv: "senior", q: D("كيف يختلف <code>:is()</code> عن <code>:where()</code> وما فائدة كل منهما؟", "How do <code>:is()</code> and <code>:where()</code> differ, and what is each for?"),
        a: D("<p>كلاهما يقبل قائمة متسامحة (المحدِّد غير الصالح داخلها لا يُسقط القاعدة). <code>:is()</code> يرث خصوصية أعلى وسيط، و<code>:where()</code> صفر. لذا استعمل <code>:where()</code> للقيم الافتراضية القابلة للتجاوز بسهولة.</p>", "<p>Both take a forgiving list (an invalid selector inside does not drop the rule). <code>:is()</code> takes the highest argument's specificity while <code>:where()</code> is zero. Use <code>:where()</code> for easily overridable defaults.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "CSS_cascade/Specificity", t: D("الخصوصية", "Specificity") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors", t: D("المحدِّدات", "CSS selectors") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_selectors.asp", t: D("محدِّدات CSS", "CSS selectors") },
    ],
    quiz: [
      Q("تستهدف <code>#nav a</code> وأخرى <code>.menu .item a:hover</code> الرابط نفسه بلون مختلف. أيهما يفوز؟", "<code>#nav a</code> and <code>.menu .item a:hover</code> target the same link with different colors. Which wins?",
        [["الثانية لأن فيها ثلاث فئات", "The second, it has three classes"], ["الأولى لأن عمود المعرّفات يُقارَن أولًا", "The first, the id column is compared first"], ["الأطول نصًا", "The longer selector text"], ["تتعادلان ويفوز الأحدث ترتيبًا", "They tie and the later one wins"]], 1,
        "الأولى (1,0,1) والثانية (0,3,1)؛ المقارنة من اليسار فأي معرّف يتفوق على أي عدد من الفئات.",
        "The first is (1,0,1) and the second (0,3,1); comparison starts at the left so one id beats any number of classes."),
      Q("داخل <code>&lt;div&gt;</code> توجد <code>h2</code> ثم <code>p</code> ثم <code>p</code>. أي عنصر يطابقه <code>p:nth-child(2)</code>؟", "Inside a <code>&lt;div&gt;</code> are an <code>h2</code>, then a <code>p</code>, then another <code>p</code>. Which element does <code>p:nth-child(2)</code> match?",
        [["الفقرة الثانية", "The second p"], ["لا شيء لأن h2 هو الثاني", "Nothing, h2 is second"], ["الفقرة الأولى لأنها الابن الثاني فعليًا", "The first p, because it is actually the second child"], ["الفقرتان معًا", "Both paragraphs"]], 2,
        "nth-child يعدّ كل الأشقاء: h2 رقم 1 والفقرة الأولى رقم 2. للعدّ ضمن الفقرات فقط استعمل nth-of-type.",
        "nth-child counts all siblings: h2 is 1 and the first p is 2. To count only paragraphs use nth-of-type."),
    ],
  },

  "css-04": {
    deep: [
      { t: D("صيغ الألوان والشفافية", "Color formats and transparency"),
        html: D(
          `<p>الصيغة السداسية تأتي بـ 3 أو 4 أو 6 أو 8 خانات؛ الخانتان أو الخانة الأخيرة تمثل قناة الشفافية. وتقبل <code>rgb()</code> و<code>hsl()</code> قناة ألفا أيضًا. ‏HSL أسهل للتعديل لأنك تغيّر الإضاءة دون المساس بالدرجة.</p>${pre(`color: #f008;                 /* red, alpha ≈ 53% */
color: rgb(255 0 0 / 50%);
color: hsl(174 80% 30%);
border: 2px solid;            /* color = currentColor */`)}<p>انتبه: <code>opacity</code> على الأب تُضعف العنصر <em>وكل أبنائه</em> معًا ولا يمكن لابن أن «يستعيد» ظهوره، بينما لون بقناة ألفا يؤثر على ذلك اللون فقط. أما <code>currentColor</code> فهو لون النص الحالي، وهو القيمة الافتراضية للحدود.</p>`,
          `<p>Hex comes in 3, 4, 6 or 8 digits; the last one or two digits are the alpha channel. <code>rgb()</code> and <code>hsl()</code> accept alpha too. HSL is easier to adjust because you change lightness without touching the hue.</p>${pre(`color: #f008;                 /* red, alpha ≈ 53% */
color: rgb(255 0 0 / 50%);
color: hsl(174 80% 30%);
border: 2px solid;            /* color = currentColor */`)}<p>Careful: <code>opacity</code> on a parent fades the element <em>and all its children</em> together and no child can "recover" its visibility, while a color with alpha affects only that color. <code>currentColor</code> is the current text color, and it is the default border color.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>#fff</code> و<code>#ffffff</code>؟", "What is the difference between <code>#fff</code> and <code>#ffffff</code>?"),
        a: D("<p>لا فرق؛ الصيغة المختصرة تضاعف كل خانة، فتساوي <code>#ffffff</code>. تعمل فقط حين تتكرر كل خانتين.</p>", "<p>None; the short form doubles each digit so it equals <code>#ffffff</code>. It only works when each pair repeats.</p>") },
      { lv: "junior", q: D("متى أفضّل HSL على RGB؟", "When would you prefer HSL over RGB?"),
        a: D("<p>عند بناء درجات للون واحد أو أنماط داكنة؛ تغيّر الإضاءة أو التشبع بقيمة واحدة بينما يتطلب RGB تعديل ثلاث قنوات.</p>", "<p>When building shades of one color or dark themes: you change lightness or saturation with one value, while RGB needs three channels adjusted.</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>opacity</code> و<code>rgba()</code>؟", "What is the difference between <code>opacity</code> and <code>rgba()</code>?"),
        a: D("<p><code>opacity</code> تؤثر على العنصر بالكامل ومحتواه وأبنائه كمجموعة واحدة وتنشئ سياق تكديس. <code>rgba()</code> تغيّر شفافية اللون المحدد فقط، فيمكن خلفية نصف شفافة بنص مصمت.</p>", "<p><code>opacity</code> affects the whole element, its content and children as one group, and creates a stacking context. <code>rgba()</code> changes only that specific color, so you can have a half-transparent background with solid text.</p>") },
      { lv: "senior", q: D("ما نسب التباين المطلوبة في WCAG للنص العادي؟", "What contrast ratios does WCAG require for normal text?"),
        a: D("<p>مستوى AA يتطلب 4.5:1 للنص العادي و3:1 للنص الكبير (حجم كبير أو عريض كبير) ومكوّنات الواجهة. مستوى AAA يرفعها إلى 7:1 للعادي. افحصها بأدوات التباين ولا تعتمد على العين.</p>", "<p>Level AA requires 4.5:1 for normal text and 3:1 for large text and UI components. AAA raises normal text to 7:1. Check with contrast tools rather than trusting your eyes.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "color_value", t: D("قيم الألوان", "Color values") },
      { s: "MDN", u: M + "opacity", t: D("الخاصية opacity", "The opacity property") },
      { s: "W3C", u: "https://www.w3.org/TR/WCAG22/#contrast-minimum", t: D("WCAG: الحد الأدنى للتباين", "WCAG: contrast minimum") },
    ],
    quiz: [
      Q("أي قيمة تعطي أحمر <strong>شبه شفاف</strong> وليس معتمًا؟", "Which value gives a <strong>semi-transparent</strong> red rather than an opaque one?",
        [["#f00", "#f00"], ["#f008", "#f008"], ["#ff8000", "#ff8000"], ["rgb(255 0 0)", "rgb(255 0 0)"]], 1,
        "الصيغة ذات الأربع خانات تعني #ff000088 أي ألفا ≈ 53%. #ff8000 برتقالي معتم.",
        "The four-digit form means #ff000088, alpha ≈ 53%. #ff8000 is an opaque orange."),
      Q("بطاقة <code>opacity: .5</code> بداخلها زر نصه <code>color: white; opacity: 1</code>. ماذا تتوقع للزر؟", "A card has <code>opacity: .5</code> and contains a button with <code>color: white; opacity: 1</code>. What do you expect for the button?",
        [["الزر معتم تمامًا لأنه حدد opacity: 1", "The button is fully opaque since it set opacity: 1"], ["يبقى نصف شفاف لأن شفافية الأب تُطبَّق على المجموعة كلها", "It stays half-faded because the parent's opacity applies to the group"], ["يختفي الزر تمامًا", "The button disappears"], ["تُضرب القيمتان فيصبح 0.25", "The values multiply to 0.25"]], 1,
        "opacity الأب تُطبَّق على نتيجة رسم الشجرة الفرعية كلها؛ لا يستطيع الابن رفعها. استعمل ألفا في اللون إن أردت عزل التأثير.",
        "The parent's opacity applies to the composited subtree; a child cannot raise it. Use alpha in the color to isolate the effect."),
    ],
  },

  "css-05": {
    deep: [
      { t: D("الاختصار background يمحو ما قبله", "The background shorthand resets earlier longhands"),
        html: D(
          `<p>الاختصار <code>background</code> يضبط <em>كل</em> الخصائص الفرعية: ما لم تذكره يعود لقيمته الابتدائية. لذلك سطر <code>background: #222</code> يأتي بعد <code>background-size: cover</code> يلغي الحجم والصورة معًا. ويمكن تعدد الطبقات بفاصلة: الأولى فوق، واللون يُكتب في الطبقة الأخيرة فقط.</p>${pre(`.hero {
  background:
    url(&quot;logo.png&quot;) no-repeat center / 80px,
    url(&quot;photo.jpg&quot;) center / cover,
    #123;
}`)}<p>الموضع والحجم يُكتبان <code>position / size</code> بشرطة مائلة. والخلفية تمتد افتراضيًا تحت الحدود (<code>background-clip: border-box</code>) لذا تظهر في فراغات الحد المتقطع، وبدايتها (<code>origin</code>) من حافة الحشو.</p>`,
          `<p>The <code>background</code> shorthand sets <em>every</em> sub-property: anything you omit returns to its initial value. So <code>background: #222</code> coming after <code>background-size: cover</code> wipes out both the size and the image. Layers are comma-separated: the first sits on top, and the color is written only in the last layer.</p>${pre(`.hero {
  background:
    url(&quot;logo.png&quot;) no-repeat center / 80px,
    url(&quot;photo.jpg&quot;) center / cover,
    #123;
}`)}<p>Position and size are written <code>position / size</code> with a slash. The background by default extends under the border (<code>background-clip: border-box</code>), so it shows in the gaps of a dashed border, and it starts (<code>origin</code>) at the padding edge.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>cover</code> و<code>contain</code>؟", "What is the difference between <code>cover</code> and <code>contain</code>?"),
        a: D("<p><code>cover</code> يكبّر الصورة لتملأ العنصر كله وقد يقص جزءًا منها. <code>contain</code> يُظهرها كاملة داخل العنصر وقد يترك فراغًا.</p>", "<p><code>cover</code> scales the image to fill the whole element and may crop part of it. <code>contain</code> shows it fully inside the element and may leave empty space.</p>") },
      { lv: "junior", q: D("كيف تمنع تكرار صورة الخلفية؟", "How do you stop a background image from repeating?"),
        a: D("<p>بالقيمة <code>background-repeat: no-repeat</code>، أو بكتابة <code>no-repeat</code> داخل الاختصار. الافتراضي هو التكرار في الاتجاهين.</p>", "<p>With <code>background-repeat: no-repeat</code>, or by writing <code>no-repeat</code> inside the shorthand. The default repeats in both directions.</p>") },
      { lv: "mid", q: D("متى تستخدم <code>background-image</code> ومتى <code>&lt;img&gt;</code>؟", "When use <code>background-image</code> versus <code>&lt;img&gt;</code>?"),
        a: D("<p>الصورة المحتوى (لها معنى) تكون <code>img</code> مع <code>alt</code> لأن الخلفيات لا تُقرأ لقارئ الشاشة ولا تُطبع افتراضيًا. الخلفية للزخرفة والأنسجة والتدرجات.</p>", "<p>Content images (that carry meaning) should be <code>img</code> with <code>alt</code> because backgrounds are not exposed to screen readers and usually not printed. Backgrounds are for decoration, textures and gradients.</p>") },
      { lv: "senior", q: D("ما مشكلة <code>background-attachment: fixed</code> على الجوال؟", "What is the problem with <code>background-attachment: fixed</code> on mobile?"),
        a: D("<p>كثير من متصفحات الجوال لا تدعمه أو تعطّله لأسباب الأداء فيعمل كـ scroll، كما قد يسبب إعادة رسم مكلفة. البديل: عنصر بموضع <code>fixed</code> خلف المحتوى.</p>", "<p>Many mobile browsers do not support it or disable it for performance, so it behaves like scroll, and it can cause costly repaints. An alternative is a <code>fixed</code>-positioned element behind the content.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "background", t: D("الاختصار background", "The background shorthand") },
      { s: "MDN", u: M + "background-size", t: D("background-size", "background-size") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_background.asp", t: D("خلفيات CSS", "CSS backgrounds") },
    ],
    quiz: [
      Q("عندك <code>.hero { background-image: url(a.jpg); background-size: cover; }</code> ثم أضاف زميلك لاحقًا في الملف <code>.hero { background: #222; }</code>. ما النتيجة؟", "You have <code>.hero { background-image: url(a.jpg); background-size: cover; }</code> and later in the file a teammate adds <code>.hero { background: #222; }</code>. What results?",
        [["الصورة تبقى والون يظهر تحتها", "The image stays and the color shows under it"], ["تختفي الصورة ويصبح الحجم الافتراضي لأن الاختصار يعيد كل الخصائص الفرعية", "The image disappears and size resets because the shorthand resets every sub-property"], ["تُدمج القاعدتان وتبقى cover فقط", "The rules merge and only cover remains"], ["تتجاهل المتصفحات القاعدة الثانية", "Browsers ignore the second rule"]], 1,
        "الاختصار يضبط image وsize وrepeat وغيرها إلى الابتدائي عدا ما كتبته، والقاعدة الأحدث تفوز.",
        "The shorthand sets image, size, repeat and others to initial except what you wrote, and the later rule wins."),
      Q("في <code>background: url(logo.png), url(bg.png), #fff</code> أي عنصر يُرسم فوق الآخر، وأين يجب أن يُكتب اللون؟", "In <code>background: url(logo.png), url(bg.png), #fff</code> which layer paints on top, and where must the color go?",
        [["logo.png في الأعلى، واللون يُكتب في آخر طبقة", "logo.png on top, and the color goes in the last layer"], ["bg.png في الأعلى، واللون في أول طبقة", "bg.png on top, and the color goes in the first layer"], ["الأخيرة في الأعلى كما في z-index", "The last on top like z-index"], ["اللون يوضع في أي طبقة", "The color can go in any layer"]], 0,
        "الطبقة الأولى فوق البقية، وlون الخلفية يخص الطبقة النهائية فقط وإلا اعتُبر التصريح خاطئًا.",
        "The first layer is on top, and the background color belongs to the final layer only, otherwise the declaration is invalid."),
    ],
  },

  "css-06": {
    deep: [
      { t: D("لماذا لا تظهر حدودك: النمط أولًا", "Why your border is invisible: style comes first"),
        html: D(
          `<p>القيمة الابتدائية لـ <code>border-style</code> هي <code>none</code>، وعندها يصبح عرض الحد صفرًا فعليًا مهما كتبت في <code>border-width</code>. لذا لا يظهر شيء من <code>border: 4px red</code>. اكتب النمط دائمًا: <code>border: 4px solid red</code>. العرض الافتراضي <code>medium</code> يساوي 3px، واللون الافتراضي هو <code>currentColor</code>.</p>${pre(`.a { border: 4px red; }          /* nothing */
.b { border: 4px solid red; }    /* visible */
.c { border-radius: 50%; }       /* an ellipse if not square */`)}<p>و<code>border-radius</code> بالنسبة المئوية تُحسب من العرض والارتفاع كلٌّ على حدة، فتعطي دائرة فقط للمربع. للحصول على أطراف مستديرة كاملة (حبّة) استعمل قيمة كبيرة مثل <code>9999px</code>. والـ <code>outline</code> بخلاف الحد لا يشغل مساحة ولا يغيّر التخطيط.</p>`,
          `<p>The initial value of <code>border-style</code> is <code>none</code>, which makes the border width effectively zero no matter what <code>border-width</code> says. So <code>border: 4px red</code> shows nothing. Always write the style: <code>border: 4px solid red</code>. The default width <code>medium</code> equals 3px and the default color is <code>currentColor</code>.</p>${pre(`.a { border: 4px red; }          /* nothing */
.b { border: 4px solid red; }    /* visible */
.c { border-radius: 50%; }       /* an ellipse if not square */`)}<p><code>border-radius</code> in percent is computed from width and height separately, so you get a circle only for a square. For fully rounded ends (a pill) use a large value like <code>9999px</code>. Unlike a border, <code>outline</code> takes no space and does not change layout.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما أنماط الحدود الشائعة؟", "Which common border styles exist?"),
        a: D("<p><code>solid</code> و<code>dashed</code> و<code>dotted</code> و<code>double</code> و<code>none</code> و<code>hidden</code> وغيرها. لا ظهور بدون نمط غير <code>none</code>.</p>", "<p><code>solid</code>, <code>dashed</code>, <code>dotted</code>, <code>double</code>, <code>none</code>, <code>hidden</code> and more. Nothing shows unless the style is not <code>none</code>.</p>") },
      { lv: "junior", q: D("كيف تضع حدًا على جانب واحد فقط؟", "How do you add a border on one side only?"),
        a: D("<p>بخصائص مثل <code>border-bottom</code> أو الخصائص المنطقية <code>border-inline-start</code> التي تتبع اتجاه الكتابة (مفيدة للعربية).</p>", "<p>With properties like <code>border-bottom</code> or the logical <code>border-inline-start</code>, which follows writing direction (useful for Arabic).</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>border</code> و<code>outline</code>؟", "What is the difference between <code>border</code> and <code>outline</code>?"),
        a: D("<p>الحد جزء من صندوق العنصر ويحسب في حجمه ويتأثر بـ <code>border-radius</code> بشكل صريح. الـ outline يُرسم خارج الصندوق بلا مساحة ولا تغيّر في التخطيط وهو مناسب لمؤشر التركيز.</p>", "<p>A border is part of the element's box, counts toward its size and follows <code>border-radius</code>. An outline is drawn outside the box with no space and no layout change, which suits focus indicators.</p>") },
      { lv: "senior", q: D("لماذا لا يجوز حذف مؤشر التركيز <code>outline: none</code> دون بديل؟", "Why must you not remove the focus indicator with <code>outline: none</code> without a replacement?"),
        a: D("<p>مستخدمو لوحة المفاتيح يعتمدون عليه ليعرفوا موضعهم، وحذفه يخالف معايير الوصول (WCAG). استبدله بأسلوب واضح عبر <code>:focus-visible</code> بتباين كافٍ.</p>", "<p>Keyboard users rely on it to know where they are, and removing it violates accessibility standards (WCAG). Replace it with a clear style via <code>:focus-visible</code> with enough contrast.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "border", t: D("الاختصار border", "The border shorthand") },
      { s: "MDN", u: M + "border-radius", t: D("border-radius", "border-radius") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_border.asp", t: D("حدود CSS", "CSS borders") },
    ],
    quiz: [
      Q("كتبت <code>border-width: 5px; border-color: red;</code> فقط ولم يظهر أي حد، وبقي حجم العنصر كما هو. لماذا؟", "You wrote only <code>border-width: 5px; border-color: red;</code> and no border appears, and the element's size is unchanged. Why?",
        [["border-color لا يعمل بدون border-radius", "border-color needs border-radius"], ["border-style الابتدائية none تجعل العرض الفعلي صفرًا", "The initial border-style none makes the used width zero"], ["العرض يجب أن يكون بوحدة em", "The width must be in em"], ["لأن العنصر inline", "Because the element is inline"]], 1,
        "مع none يُحسب العرض صفرًا فلا يظهر الحد ولا يغيّر المقاس. أضف border-style: solid.",
        "With none the used width is zero so nothing shows and size does not change. Add border-style: solid."),
      Q("زر يضيف عند hover حدًا <code>border: 3px solid</code> فتقفز العناصر التالية. ما أفضل علاج؟", "A button adds <code>border: 3px solid</code> on hover and neighbors jump. What is the best fix?",
        [["استخدام outline أو حد شفاف ثابت من البداية", "Use outline or a transparent border from the start"], ["زيادة margin عند hover", "Increase margin on hover"], ["حذف الانتقال transition", "Remove the transition"], ["استخدام display: inline", "Use display: inline"]], 0,
        "الحد يغيّر حجم الصندوق فيعيد التخطيط. حد شفاف دائم أو outline لا يغيّر المساحة.",
        "A border changes box size and reflows. A permanent transparent border or an outline does not change the space."),
    ],
  },

  "css-07": {
    deep: [
      { t: D("قواعد width وheight وحدودهما", "Rules of width, height and their limits"),
        html: D(
          `<p>العنصر الكتلي بـ <code>width: auto</code> يملأ حاويه تلقائيًا، بينما <code>width: 100%</code> مع حشو وحد يتجاوزها (في <code>content-box</code>). العناصر السطرية العادية <strong>تتجاهل</strong> width وheight. وعند التضارب: <code>max-width</code> يغلب <code>width</code>، و<code>min-width</code> يغلب <code>max-width</code>.</p>${pre(`.box { width: 300px; max-width: 200px; }   /* 200px */
.box { min-width: 400px; max-width: 200px; } /* 400px */`)}<p>النسبة المئوية في <code>height</code> تحتاج أن يكون ارتفاع الأب <strong>محددًا</strong>؛ إن كان <code>auto</code> تُعامل النسبة كـ <code>auto</code>. استعمل <code>min-height</code> بدل <code>height</code> للمحتوى المتغير، و<code>max-width: 100%</code> مع <code>height: auto</code> لصور متجاوبة.</p>`,
          `<p>A block with <code>width: auto</code> fills its container automatically, while <code>width: 100%</code> with padding and border overflows it (in <code>content-box</code>). Ordinary inline elements <strong>ignore</strong> width and height. On conflicts: <code>max-width</code> beats <code>width</code>, and <code>min-width</code> beats <code>max-width</code>.</p>${pre(`.box { width: 300px; max-width: 200px; }   /* 200px */
.box { min-width: 400px; max-width: 200px; } /* 400px */`)}<p>A percentage <code>height</code> needs the parent's height to be <strong>definite</strong>; if it is <code>auto</code> the percentage behaves as <code>auto</code>. Use <code>min-height</code> instead of <code>height</code> for variable content, and <code>max-width: 100%</code> with <code>height: auto</code> for responsive images.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا لا يتأثر <code>span</code> بـ <code>width</code>؟", "Why is a <code>span</code> unaffected by <code>width</code>?"),
        a: D("<p>لأنه عنصر سطري (inline) وحجمه يتبع محتواه. حوّله إلى <code>inline-block</code> أو <code>block</code> لتعمل الأبعاد.</p>", "<p>Because it is inline and its size follows its content. Make it <code>inline-block</code> or <code>block</code> for dimensions to apply.</p>") },
      { lv: "junior", q: D("ما الفرق بين <code>width</code> و<code>max-width</code>؟", "What is the difference between <code>width</code> and <code>max-width</code>?"),
        a: D("<p><code>width</code> تحدد المقاس المطلوب، و<code>max-width</code> سقف لا يتجاوزه حتى لو اتسعت الشاشة، فيتقلص العنصر على الشاشات الضيقة بدل أن يفيض.</p>", "<p><code>width</code> sets the requested size, while <code>max-width</code> is a ceiling it never exceeds, so the element shrinks on narrow screens instead of overflowing.</p>") },
      { lv: "mid", q: D("لماذا لا تعمل <code>height: 100%</code> أحيانًا؟", "Why does <code>height: 100%</code> sometimes do nothing?"),
        a: D("<p>لأن ارتفاع الأب غير محدد (auto)، فلا مرجع للنسبة. حدد ارتفاع الأب أو استعمل <code>vh</code> أو تخطيط flex/grid الذي يوزع الارتفاع.</p>", "<p>Because the parent's height is not definite (auto), so there is no reference for the percentage. Set the parent height, use <code>vh</code>, or use flex/grid which distributes height.</p>") },
      { lv: "senior", q: D("ما قيم <code>min-content</code> و<code>max-content</code> و<code>fit-content</code>؟", "What are <code>min-content</code>, <code>max-content</code> and <code>fit-content</code>?"),
        a: D("<p><code>min-content</code> أضيق عرض دون فيض (أطول كلمة)، و<code>max-content</code> عرض المحتوى دون التفاف، و<code>fit-content</code> يأخذ max-content لكن لا يتجاوز المساحة المتاحة.</p>", "<p><code>min-content</code> is the narrowest width without overflow (longest word), <code>max-content</code> is the content width with no wrapping, and <code>fit-content</code> takes max-content but never exceeds the available space.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "width", t: D("الخاصية width", "The width property") },
      { s: "MDN", u: M + "max-width", t: D("max-width", "max-width") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_dimension.asp", t: D("أبعاد CSS", "CSS dimension") },
    ],
    quiz: [
      Q("عنصر <code>min-width: 400px; max-width: 200px;</code> في حاوية عرضها 1000px. ما عرضه؟", "An element has <code>min-width: 400px; max-width: 200px;</code> in a 1000px container. What is its width?",
        [["200px", "200px"], ["400px", "400px"], ["1000px", "1000px"], ["300px", "300px"]], 1,
        "في خوارزمية الحساب يُطبَّق max ثم يُطبَّق min بعده فيتغلب min.",
        "In the used-value algorithm max is applied and then min, so min wins."),
      Q("داخل <code>div</code> بلا ارتفاع محدد وضعت ابنًا <code>height: 50%</code>. ماذا يحصل؟", "Inside a <code>div</code> with no explicit height you put a child with <code>height: 50%</code>. What happens?",
        [["نصف ارتفاع الشاشة", "Half the viewport height"], ["نصف ارتفاع محتوى الأب", "Half the parent's content height"], ["تعامَل النسبة كـ auto لأن ارتفاع الأب غير محدد", "The percentage behaves as auto because the parent height is not definite"], ["يختفي الابن", "The child disappears"]], 2,
        "الارتفاع المئوي يحتاج مرجعًا محددًا؛ ارتفاع الأب ناتج من أبنائه فلا يصلح مرجعًا.",
        "A percentage height needs a definite reference; the parent's height comes from its children so it cannot be one."),
    ],
  },

  "css-08": {
    deep: [
      { t: D("انهيار الهوامش: القواعد الفعلية", "Margin collapsing: the actual rules"),
        html: D(
          `<p>الهوامش <strong>الرأسية</strong> المتجاورة لعنصرين كتليين تنهار إلى واحد: الأكبر بينهما لا مجموعهما. إذا كان أحدهما سالبًا تُجمع أكبر قيمة موجبة مع أصغر قيمة سالبة. الهوامش الأفقية لا تنهار أبدًا. وكذلك لا تنهار هوامش عناصر flex أو grid.</p>${pre(`.a { margin-bottom: 30px; }
.b { margin-top: 20px; }     /* gap is 30 */
.c { margin-bottom: 30px; }
.d { margin-top: -10px; }    /* gap is 20 */`)}<p>ويحدث الانهيار أيضًا بين الأب وأول أو آخر ابن إن لم يفصل بينهما حد أو حشو أو سياق تنسيق جديد، فيبدو أن الأب نفسه تحرك. الحل: <code>padding</code> أو <code>border</code> أو <code>display: flow-root</code> على الأب. وتذكّر أن النسب في الهامش، حتى العلوي والسفلي، تُحسب من <em>عرض</em> الحاوية.</p>`,
          `<p>Adjacent <strong>vertical</strong> margins of two block elements collapse into one: the larger of the two, not their sum. If one is negative, the largest positive is added to the most negative. Horizontal margins never collapse. Margins of flex or grid items do not collapse either.</p>${pre(`.a { margin-bottom: 30px; }
.b { margin-top: 20px; }     /* gap is 30 */
.c { margin-bottom: 30px; }
.d { margin-top: -10px; }    /* gap is 20 */`)}<p>Collapsing also happens between a parent and its first or last child if no border, padding or new formatting context separates them, so it looks as if the parent itself moved. The fix: <code>padding</code>, <code>border</code> or <code>display: flow-root</code> on the parent. Also remember that percentages in margins, even top and bottom, are computed from the container's <em>width</em>.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تُوسِّط كتلة أفقيًا بالهوامش؟", "How do you center a block horizontally with margins?"),
        a: D("<p>أعطها عرضًا محددًا (أو <code>max-width</code>) ثم <code>margin-inline: auto</code> أو <code>margin: 0 auto</code>. الهوامش التلقائية توزع المساحة الفارغة بالتساوي.</p>", "<p>Give it a defined width (or <code>max-width</code>) then <code>margin-inline: auto</code> or <code>margin: 0 auto</code>. Auto margins split the free space equally.</p>") },
      { lv: "junior", q: D("كيف تُقرأ <code>margin: 10px 20px 30px</code>؟", "How is <code>margin: 10px 20px 30px</code> read?"),
        a: D("<p>العلوي 10، الأيمن والأيسر 20، السفلي 30. أربع قيم تدور مع عقارب الساعة: علوي، يمين، سفلي، يسار.</p>", "<p>Top 10, left and right 20, bottom 30. Four values go clockwise: top, right, bottom, left.</p>") },
      { lv: "mid", q: D("لماذا يتحرك الأب كله عندما أضيف <code>margin-top</code> لأول ابن؟", "Why does the whole parent move when I add <code>margin-top</code> to its first child?"),
        a: D("<p>انهيار الهامش بين الأب والابن الأول: الهامش «يتسرب» خارج الأب. امنعه بحشو أو حد على الأب أو <code>display: flow-root</code> أو <code>overflow</code> غير visible.</p>", "<p>Margin collapsing between parent and first child: the margin leaks out of the parent. Prevent it with padding or a border on the parent, <code>display: flow-root</code> or a non-visible <code>overflow</code>.</p>") },
      { lv: "senior", q: D("لماذا تُفضَّل الهوامش في اتجاه واحد (مثل <code>margin-block-end</code>) أو <code>gap</code>؟", "Why prefer one-directional margins (like <code>margin-block-end</code>) or <code>gap</code>?"),
        a: D("<p>تجنب التضارب والانهيار غير المتوقع وتبسّط الصيانة؛ <code>gap</code> يضع المسافة بين العناصر فقط دون هامش زائد في الأطراف ويعمل مع flex وgrid.</p>", "<p>It avoids conflicts and surprising collapsing and eases maintenance; <code>gap</code> puts space only between items with no stray margin at the edges and works with flex and grid.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "margin", t: D("الخاصية margin", "The margin property") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing", t: D("إتقان انهيار الهوامش", "Mastering margin collapsing") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_margin.asp", t: D("هوامش CSS", "CSS margins") },
    ],
    quiz: [
      Q("عنصران كتليان متتاليان: الأول <code>margin-bottom: 30px</code> والثاني <code>margin-top: -10px</code>. كم المسافة بينهما؟", "Two consecutive blocks: the first has <code>margin-bottom: 30px</code>, the second <code>margin-top: -10px</code>. What is the gap?",
        [["30px", "30px"], ["20px", "20px"], ["-10px", "-10px"], ["40px", "40px"]], 1,
        "تُجمع أكبر قيمة موجبة (30) مع أصغر سالبة (-10) فينتج 20.",
        "The largest positive (30) is added to the most negative (-10), giving 20."),
      Q("وضعت <code>margin-top: 40px</code> على أول <code>h2</code> داخل <code>div</code> ملوّن الخلفية بلا حشو ولا حد، فتحرك الـ div كله للأسفل. ما الحل الصحيح؟", "You put <code>margin-top: 40px</code> on the first <code>h2</code> inside a colored <code>div</code> with no padding or border, and the whole div moved down. What is the right fix?",
        [["إضافة display: flow-root إلى div", "Add display: flow-root to the div"], ["زيادة margin إلى 80px", "Increase the margin to 80px"], ["استخدام float على h2", "Use float on the h2"], ["حذف الخلفية", "Remove the background"]], 0,
        "flow-root ينشئ سياق تنسيق جديدًا فيحتجز هامش الابن داخل الأب بلا آثار جانبية.",
        "flow-root creates a new formatting context so the child's margin stays inside the parent with no side effects."),
    ],
  },

  "css-09": {
    deep: [
      { t: D("الحشو: ما يخفيه الاختصار والنسب", "Padding: what shorthand and percentages hide"),
        html: D(
          `<p>الحشو يقع بين المحتوى والحد، وتمتد الخلفية تحته، ولا يقبل قيمًا سالبة. القيم: واحدة للكل، اثنتان (رأسي ثم أفقي)، ثلاث (علوي، أفقي، سفلي)، أربع باتجاه عقارب الساعة. وبالنسبة المئوية تُحسب <em>كل</em> الجهات من عرض كتلة الاحتواء.</p>${pre(`.card { padding: 10px 20px 30px; }
.ratio { padding-top: 56.25%; height: 0; }`)}<p>الحيلة الشهيرة في المثال الثاني كانت تصنع نسبة 16:9 لأن الحشو العلوي النسبي تابع للعرض، وأصبحت <code>aspect-ratio</code> حلًا أنظف. وعلى العناصر السطرية يُرسم الحشو الرأسي لكنه لا يدفع الأسطر المجاورة ولا يزيد ارتفاع السطر، فقد يتداخل مع النص فوقه وتحته.</p>`,
          `<p>Padding sits between content and border, the background extends under it, and it cannot be negative. Values: one for all sides, two (vertical then horizontal), three (top, horizontal, bottom), four clockwise. In percent, <em>all</em> sides are computed from the containing block's width.</p>${pre(`.card { padding: 10px 20px 30px; }
.ratio { padding-top: 56.25%; height: 0; }`)}<p>The famous trick in the second example made a 16:9 ratio because percentage top padding follows the width, and <code>aspect-ratio</code> is now the cleaner solution. On inline elements vertical padding is painted but does not push neighboring lines or increase line height, so it can overlap the text above and below.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين الحشو والهامش؟", "What is the difference between padding and margin?"),
        a: D("<p>الحشو داخل الحد ويتلون بخلفية العنصر ويدخل في مساحة الضغط. الهامش خارج الحد ويفصل العنصر عن جيرانه وهو شفاف.</p>", "<p>Padding is inside the border and takes the element's background and is part of the clickable area. Margin is outside the border, separates the element from neighbors and is transparent.</p>") },
      { lv: "junior", q: D("هل يمكن أن يكون الحشو سالبًا؟", "Can padding be negative?"),
        a: D("<p>لا، القيمة السالبة غير صالحة للحشو وتُتجاهل. الهوامش وحدها تقبل قيمًا سالبة.</p>", "<p>No, a negative value is invalid for padding and is ignored. Only margins accept negative values.</p>") },
      { lv: "mid", q: D("لماذا يبدو الزر أصغر من منطقة الضغط المطلوبة، وكيف يساعد الحشو؟", "Why might a button feel too small to tap, and how does padding help?"),
        a: D("<p>الحشو يكبّر منطقة الضغط والمحتوى معًا دون تغيير حجم الخط. توصي إرشادات الوصول بأهداف لمس بحجم يقارب 44px (WCAG 2.5.5 على مستوى AAA) فيُستعمل الحشو لبلوغه.</p>", "<p>Padding enlarges the tap area along with the content without changing font size. Accessibility guidance suggests touch targets around 44px (WCAG 2.5.5 at level AAA), and padding is how you reach it.</p>") },
      { lv: "senior", q: D("كيف تستخدم الخصائص المنطقية للحشو في موقع ثنائي الاتجاه؟", "How do you use logical padding properties in a bidirectional site?"),
        a: D("<p>استخدم <code>padding-inline-start</code> و<code>padding-block</code> بدل left وtop؛ فتنعكس تلقائيًا مع <code>dir=rtl</code> ولا تحتاج نسخة منفصلة من الأنماط للعربية.</p>", "<p>Use <code>padding-inline-start</code> and <code>padding-block</code> instead of left and top; they flip automatically with <code>dir=rtl</code> so you need no separate Arabic stylesheet.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "padding", t: D("الخاصية padding", "The padding property") },
      { s: "MDN", u: M + "padding-inline", t: D("padding-inline", "padding-inline") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_padding.asp", t: D("حشو CSS", "CSS padding") },
    ],
    quiz: [
      Q("في حاوية عرضها 500px وارتفاعها 100px عنصر <code>padding-top: 10%</code>. كم قيمة الحشو العلوي؟", "In a container 500px wide and 100px tall, an element has <code>padding-top: 10%</code>. What is the top padding?",
        [["10px", "10px"], ["50px", "50px"], ["5px", "5px"], ["100px", "100px"]], 1,
        "النسبة في الحشو تُحسب دائمًا من عرض كتلة الاحتواء حتى للجهتين العلوية والسفلية.",
        "Padding percentages always use the containing block's width, even for top and bottom."),
      Q("<code>padding: 8px 16px 24px</code> ما قيمة الحشو الأيسر والسفلي؟", "With <code>padding: 8px 16px 24px</code> what are the left and bottom paddings?",
        [["16px و24px", "16px and 24px"], ["8px و24px", "8px and 24px"], ["24px و16px", "24px and 16px"], ["16px و8px", "16px and 8px"]], 0,
        "ثلاث قيم: علوي 8، أفقي 16 (يمين ويسار)، سفلي 24.",
        "Three values: top 8, horizontal 16 (right and left), bottom 24."),
    ],
  },

  "css-10": {
    deep: [
      { t: D("أربع طبقات وحسابها الحقيقي", "Four layers and their real arithmetic"),
        html: D(
          `<p>كل عنصر صندوق من الداخل للخارج: المحتوى ثم الحشو ثم الحد ثم الهامش. في الوضع الافتراضي (<code>content-box</code>) يحدد <code>width</code> المحتوى فقط، فتكون المساحة الأفقية الكلية: المحتوى + الحشو + الحد + الهامش.</p>${pre(`.b {
  width: 200px;
  padding: 10px;
  border: 5px solid;
  margin: 15px;
}
/* border box: 200+20+10 = 230 */
/* with margin: 230+30   = 260 */`)}<p>القيمة التي يقرؤها <code>offsetWidth</code> هي 230 أي تشمل الحد والحشو دون الهامش. والنسبة المئوية للعرض تُحسب من عرض <em>محتوى</em> الأب. وإذا كنت تفحص أبعاد الصندوق فاستعمل أدوات المطور التي ترسم المحتوى والحشو والحد والهامش بألوان مختلفة.</p>`,
          `<p>Every element is a box, from the inside out: content, padding, border, margin. In the default mode (<code>content-box</code>) <code>width</code> sets the content only, so the total horizontal space is content + padding + border + margin.</p>${pre(`.b {
  width: 200px;
  padding: 10px;
  border: 5px solid;
  margin: 15px;
}
/* border box: 200+20+10 = 230 */
/* with margin: 230+30   = 260 */`)}<p>The value <code>offsetWidth</code> reads is 230, which includes border and padding but not margin. A percentage width is computed from the parent's <em>content</em> width. To inspect box dimensions use DevTools, which paints content, padding, border and margin in different colors.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("اذكر طبقات نموذج الصندوق.", "List the layers of the box model."),
        a: D("<p>من الداخل إلى الخارج: المحتوى (content)، ثم الحشو (padding)، ثم الحد (border)، ثم الهامش (margin). الهامش خارج الصندوق ولا يُلوَّن بخلفيته.</p>", "<p>From the inside out: content, then padding, then border, then margin. The margin sits outside the box and is never painted with its background.</p>") },
      { lv: "junior", q: D("لماذا يتجاوز عنصر <code>width: 100%</code> مع حشو عرض حاويه؟", "Why does an element with <code>width: 100%</code> plus padding overflow its container?"),
        a: D("<p>لأن <code>content-box</code> يجعل 100% للمحتوى فقط ثم يضاف الحشو والحد فوقها. الحل <code>box-sizing: border-box</code> أو ترك <code>width: auto</code>.</p>", "<p>Because <code>content-box</code> makes 100% apply to the content only and padding and border are added on top. The fix is <code>box-sizing: border-box</code> or leaving <code>width: auto</code>.</p>") },
      { lv: "mid", q: D("ما الفرق بين صندوق الكتلة وصندوق السطر في الأبعاد؟", "How do block boxes and inline boxes differ regarding dimensions?"),
        a: D("<p>الصندوق الكتلي يقبل العرض والارتفاع والهوامش في كل الجهات. السطري يتجاهل العرض والارتفاع والهوامش الرأسية، ولا يزيد حشوه الرأسي ارتفاع السطر. <code>inline-block</code> يجمع الأمرين.</p>", "<p>A block box accepts width, height and margins on all sides. An inline box ignores width, height and vertical margins, and its vertical padding does not grow the line height. <code>inline-block</code> combines both.</p>") },
      { lv: "senior", q: D("كيف تفحص مصدر مسافة غير مفهومة بين عنصرين؟", "How do you track down the source of an unexplained gap between two elements?"),
        a: D("<p>افتح أدوات المطور واعرض مخطط الصندوق للعنصرين، وانظر إن كانت من هامش منهار أو حشو أو مسافة بيضاء بين عناصر inline-block أو <code>gap</code> أو ارتفاع سطر. لا تخمّن، لوّن الصناديق بـ <code>outline</code> مؤقتًا.</p>", "<p>Open DevTools and view the box diagram of both elements, checking whether it comes from a collapsed margin, padding, whitespace between inline-blocks, <code>gap</code> or line height. Do not guess; temporarily color the boxes with <code>outline</code>.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model", t: D("مقدمة نموذج الصندوق", "Introduction to the box model") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model", t: D("نموذج الصندوق (تعلّم)", "The box model (Learn)") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_boxmodel.asp", t: D("نموذج الصندوق", "CSS box model") },
    ],
    quiz: [
      Q("عنصر <code>width: 200px; padding: 10px; border: 5px solid; margin: 15px</code> بالوضع الافتراضي. كم عرض المساحة الأفقية الكلية التي يشغلها؟", "An element with <code>width: 200px; padding: 10px; border: 5px solid; margin: 15px</code> in default mode. How much total horizontal space does it take?",
        [["200px", "200px"], ["230px", "230px"], ["260px", "260px"], ["245px", "245px"]], 2,
        "200 + 20 حشو + 10 حد + 30 هامش = 260. القيمة 230 هي صندوق الحد دون الهامش.",
        "200 + 20 padding + 10 border + 30 margin = 260. 230 is the border box without margin."),
      Q("حاوية محتواها 400px وفيها ابن <code>width: 100%; padding: 20px; border: 2px solid</code>. كم عرض صندوقه وماذا يحدث؟", "A container has 400px of content width and a child <code>width: 100%; padding: 20px; border: 2px solid</code>. What is its box width and what happens?",
        [["400px ويناسب تمامًا", "400px and fits exactly"], ["444px ويفيض عن الحاوية", "444px and overflows the container"], ["404px ويفيض قليلًا", "404px and overflows slightly"], ["360px ويتقلص تلقائيًا", "360px and shrinks automatically"]], 1,
        "المحتوى 400 + حشو 40 + حد 4 = 444 في content-box.",
        "Content 400 + padding 40 + border 4 = 444 in content-box."),
    ],
  },

  "css-11": {
    deep: [
      { t: D("border-box: ما الذي يحسبه وما لا يحسبه", "border-box: what it counts and what it does not"),
        html: D(
          `<p>مع <code>border-box</code> يشمل <code>width</code> المحتوى والحشو والحد، ولا يشمل الهامش أبدًا. وتنطبق <code>min-</code> و<code>max-width</code> على الصندوق نفسه. إن كان الحشو والحد وحدهما أكبر من العرض فلا يصبح المحتوى سالبًا؛ ينكمش إلى صفر ويكبر الصندوق عن العرض المطلوب.</p>${pre(`*, *::before, *::after {
  box-sizing: border-box;
}
/* or the flexible inherit pattern: */
html { box-sizing: border-box; }
*, *::before, *::after { box-sizing: inherit; }`)}<p>الخاصية <strong>ليست موروثة</strong> افتراضيًا، فالقاعدة على <code>.card</code> لا تغيّر أبناءها. والمحدّد <code>*</code> لا يطابق العناصر الزائفة، لذلك نضيف <code>::before</code> و<code>::after</code>. وأسلوب الوراثة يسمح لمكوّن بالعودة إلى <code>content-box</code> محليًا دون كسر أبنائه.</p>`,
          `<p>With <code>border-box</code>, <code>width</code> includes content, padding and border, and never the margin. <code>min-</code> and <code>max-width</code> apply to that same box. If padding and border alone exceed the width, the content does not go negative; it shrinks to zero and the box grows beyond the requested width.</p>${pre(`*, *::before, *::after {
  box-sizing: border-box;
}
/* or the flexible inherit pattern: */
html { box-sizing: border-box; }
*, *::before, *::after { box-sizing: inherit; }`)}<p>The property is <strong>not inherited</strong> by default, so a rule on <code>.card</code> does not change its children. And the <code>*</code> selector does not match pseudo-elements, hence adding <code>::before</code> and <code>::after</code>. The inherit pattern lets one component switch back to <code>content-box</code> locally without breaking its children.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما فائدة <code>box-sizing: border-box</code>؟", "What is <code>box-sizing: border-box</code> good for?"),
        a: D("<p>يجعل العرض المكتوب هو عرض الصندوق النهائي بما فيه الحشو والحد، فيسهل حساب التخطيطات وتجنب الفيض.</p>", "<p>It makes the written width the final box width including padding and border, which makes layouts easier to compute and avoids overflow.</p>") },
      { lv: "junior", q: D("هل يدخل الهامش في العرض مع border-box؟", "Is margin included in width with border-box?"),
        a: D("<p>لا، الهامش خارج الصندوق دائمًا. border-box يضم المحتوى والحشو والحد فقط.</p>", "<p>No, margin is always outside the box. border-box covers only content, padding and border.</p>") },
      { lv: "mid", q: D("لماذا لا يكفي <code>*</code> وحده لتطبيق border-box؟", "Why is <code>*</code> alone not enough to apply border-box?"),
        a: D("<p>لأنه لا يطابق العناصر الزائفة <code>::before</code> و<code>::after</code> فتبقى <code>content-box</code>. أضفها صراحة في المحدِّد.</p>", "<p>Because it does not match the <code>::before</code> and <code>::after</code> pseudo-elements, which stay <code>content-box</code>. Add them explicitly to the selector.</p>") },
      { lv: "senior", q: D("ما إيجابيات نمط الوراثة <code>box-sizing: inherit</code>؟", "What are the benefits of the <code>box-sizing: inherit</code> pattern?"),
        a: D("<p>تضبط القيمة مرة على <code>html</code> وتتوارثها العناصر، ويمكن لمكوّن خارجي (مثل أداة طرف ثالث) أن يضبط <code>content-box</code> على جذره فيرثه أبناؤه بدل أن يفرض عليهم <code>*</code> نمطًا مختلفًا.</p>", "<p>You set the value once on <code>html</code> and elements inherit it, and a third-party widget can set <code>content-box</code> on its root so its children inherit it, rather than <code>*</code> forcing a different mode on them.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "box-sizing", t: D("الخاصية box-sizing", "The box-sizing property") },
      { s: "WEB", u: "https://web.dev/learn/css/box-model/", t: D("web.dev: نموذج الصندوق", "web.dev: the box model") },
      { s: "W3S", u: "https://www.w3schools.com/css/css3_box-sizing.asp", t: D("box-sizing في CSS3", "CSS3 box-sizing") },
    ],
    quiz: [
      Q("<code>box-sizing: border-box; width: 100px; padding: 0 60px; border: 0</code>. كم عرض الصندوق النهائي؟", "<code>box-sizing: border-box; width: 100px; padding: 0 60px; border: 0</code>. What is the final box width?",
        [["100px والمحتوى سالب 20px", "100px with negative 20px content"], ["120px والمحتوى صفر", "120px with zero content"], ["220px", "220px"], ["100px والمحتوى 100px", "100px with 100px content"]], 1,
        "الحشو وحده 120 فلا يقل الصندوق عنه؛ المحتوى لا يصبح سالبًا بل يساوي صفرًا.",
        "Padding alone is 120 so the box cannot be smaller; content never goes negative, it becomes zero."),
      Q("طبّقت <code>* { box-sizing: border-box; }</code>، وعنصر <code>.tag::before</code> له <code>width: 100%; padding: 10px</code>. هل يتحقق border-box عليه؟", "You applied <code>* { box-sizing: border-box; }</code>, and <code>.tag::before</code> has <code>width: 100%; padding: 10px</code>. Does border-box apply to it?",
        [["نعم، * تطابق كل شيء", "Yes, * matches everything"], ["لا، * لا تطابق العناصر الزائفة فيبقى content-box", "No, * does not match pseudo-elements so it stays content-box"], ["نعم لأنه يرث من .tag", "Yes, it inherits from .tag"], ["لا يحتاج لأن before لا يقبل حشوًا", "No need, before cannot take padding"]], 1,
        "الخاصية لا تُورَّث افتراضيًا و* لا تشمل ::before، فيجب ذكره في المحدِّد.",
        "The property is not inherited by default and * excludes ::before, so you must name it in the selector."),
    ],
  },

  "css-12": {
    deep: [
      { t: D("تنسيق النص: خطايا شائعة وحلولها", "Text styling: common traps and fixes"),
        html: D(
          `<p>قصّ النص بنقاط (…) يحتاج ثلاثة أشياء معًا: <code>overflow: hidden</code> و<code>white-space: nowrap</code> و<code>text-overflow: ellipsis</code> على عنصر له عرض محدود. لتقطيع الكلمات الطويلة استعمل <code>overflow-wrap: anywhere</code> أو <code>word-break</code>. والاختصار <code>text-decoration</code> يقبل الخط واللون والسُمك.</p>${pre(`.t {
  width: 12rem;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
a { text-decoration: underline 2px teal; text-underline-offset: 3px; }`)}<p>تنبيه: الخط الذي يضعه الأب بـ <code>text-decoration</code> <strong>لا يمكن لابن إزالته</strong> لأنه يُرسم على مستوى الأب عبر كل المحتوى؛ اضبطه على العنصر الصحيح أو اجعل الابن <code>inline-block</code>. وفي العربية تجنب <code>letter-spacing</code> الموجب لأنه يقطع اتصال الحروف، و<code>text-transform: uppercase</code> لا أثر له على الحروف العربية.</p>`,
          `<p>Truncating text with an ellipsis needs three things together: <code>overflow: hidden</code>, <code>white-space: nowrap</code> and <code>text-overflow: ellipsis</code> on an element with a limited width. To break long words use <code>overflow-wrap: anywhere</code> or <code>word-break</code>. The <code>text-decoration</code> shorthand accepts line, color and thickness.</p>${pre(`.t {
  width: 12rem;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
a { text-decoration: underline 2px teal; text-underline-offset: 3px; }`)}<p>Warning: a line a parent sets with <code>text-decoration</code> <strong>cannot be removed by a child</strong> because it is drawn at the parent's level across all content; set it on the right element or make the child <code>inline-block</code>. In Arabic avoid positive <code>letter-spacing</code> because it breaks letter joining, and <code>text-transform: uppercase</code> has no effect on Arabic letters.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف تزيل الخط تحت الرابط؟", "How do you remove the underline from a link?"),
        a: D("<p><code>text-decoration: none</code> على <code>a</code>. لكن احرص على بديل بصري (لون أو حد) كي لا يضيع تمييز الرابط عن النص العادي لمن لا يميّز الألوان.</p>", "<p><code>text-decoration: none</code> on <code>a</code>. But keep a visual cue (color or border) so links stay distinguishable from body text for people who cannot tell colors apart.</p>") },
      { lv: "junior", q: D("ما وظيفة <code>text-transform</code>؟", "What does <code>text-transform</code> do?"),
        a: D("<p>يغيّر حالة الأحرف عرضًا فقط (<code>uppercase</code> و<code>lowercase</code> و<code>capitalize</code>) دون تغيير النص في المصدر.</p>", "<p>It changes letter case for display only (<code>uppercase</code>, <code>lowercase</code>, <code>capitalize</code>) without changing the text in the source.</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>word-break: break-all</code> و<code>overflow-wrap: anywhere</code>؟", "What is the difference between <code>word-break: break-all</code> and <code>overflow-wrap: anywhere</code>?"),
        a: D("<p><code>break-all</code> يقطع الكلمات في أي موضع حتى لو كان يمكن أن تُلتف بسطر جديد، أما <code>overflow-wrap</code> فلا يقطع إلا عندما لا توجد نقطة التفاف أخرى، وهو أقل عدوانية.</p>", "<p><code>break-all</code> breaks words at any point even when a normal wrap would work, while <code>overflow-wrap</code> breaks only when no other wrap opportunity exists, so it is less aggressive.</p>") },
      { lv: "senior", q: D("كيف تتعامل مع النص المقصوص متعدد الأسطر؟", "How do you truncate text to several lines?"),
        a: D("<p>تقنية <code>-webkit-line-clamp</code> مع <code>display: -webkit-box</code> و<code>-webkit-box-orient: vertical</code> و<code>overflow: hidden</code>، وهي مدعومة على نطاق واسع رغم بادئتها، وتوجد خاصية قياسية <code>line-clamp</code> قيد التوحيد. أتاحوا النص كاملًا لقارئ الشاشة.</p>", "<p>The <code>-webkit-line-clamp</code> technique with <code>display: -webkit-box</code>, <code>-webkit-box-orient: vertical</code> and <code>overflow: hidden</code>, widely supported despite its prefix, and a standard <code>line-clamp</code> is being standardized. Make sure the full text stays available to screen readers.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "text-overflow", t: D("text-overflow", "text-overflow") },
      { s: "MDN", u: M + "text-decoration", t: D("text-decoration", "text-decoration") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_text.asp", t: D("تنسيق النص", "CSS text") },
    ],
    quiz: [
      Q("أضفت <code>text-overflow: ellipsis</code> إلى عنوان فلم تظهر النقاط وتجاوز النص العرض. ما الخاصيتان الناقصتان؟", "You added <code>text-overflow: ellipsis</code> to a title but no dots appear and the text overflows. Which two properties are missing?",
        [["overflow: hidden و white-space: nowrap", "overflow: hidden and white-space: nowrap"], ["display: flex و gap", "display: flex and gap"], ["word-break و hyphens", "word-break and hyphens"], ["line-height و letter-spacing", "line-height and letter-spacing"]], 0,
        "تحتاج النقاط أن يكون النص مقصوصًا في سطر واحد: overflow غير visible وبدون التفاف.",
        "The ellipsis needs text clipped on one line: a non-visible overflow and no wrapping."),
      Q("<code>div</code> فيه <code>text-decoration: underline</code> وبداخله <code>span</code> عليه <code>text-decoration: none</code>. هل يختفي الخط تحت نص span؟", "A <code>div</code> has <code>text-decoration: underline</code> and inside it a <code>span</code> with <code>text-decoration: none</code>. Does the line disappear under the span text?",
        [["نعم، الابن يلغي الأب", "Yes, the child cancels the parent"], ["لا، يظل الخط لأنه يُرسم من الأب عبر المحتوى", "No, the line remains because the parent draws it across the content"], ["يختفي فقط عند hover", "Only on hover"], ["يختفي إذا جعلت span عرضه صفرًا", "Only if the span's width is zero"]], 1,
        "تزيينات النص تنتشر من الأب ولا يلغيها الابن؛ اضبط الخاصية على العنصر المناسب أو استعمل inline-block للابن.",
        "Text decorations propagate from the parent and a child cannot cancel them; set it on the proper element or make the child inline-block."),
    ],
  },

  "css-13": {
    deep: [
      { t: D("قوائم الخطوط والاختصار font", "Font stacks and the font shorthand"),
        html: D(
          `<p>اكتب <code>font-family</code> كقائمة احتياط تنتهي بعائلة عامة (<code>sans-serif</code> أو <code>serif</code> أو <code>monospace</code>) وضع أسماء الخطوط ذات المسافات بين علامتي اقتباس. يختار المتصفح أول خط متوفر <em>لكل حرف</em>، فإن لم يوجد الحرف العربي في الخط الأول انتقل للتالي.</p>${pre(`body { font: 400 1rem/1.7 &quot;Cairo&quot;, system-ui, sans-serif; }
.x { font: bold 18px; }   /* invalid: no family */`)}<p>الاختصار <code>font</code> يتطلب <strong>الحجم والعائلة معًا</strong>، وإلا سقط التصريح كله. كما أنه يعيد <code>line-height</code> إلى <code>normal</code> إن لم تكتبه بعد الشرطة المائلة. وللخطوط المخصصة استعمل <code>@font-face</code> مع <code>font-display: swap</code> لإظهار النص فورًا بخط بديل. وانتبه إلى أن <code>em</code> تتراكم بين المستويات المتداخلة بينما <code>rem</code> مرتبطة بالجذر.</p>`,
          `<p>Write <code>font-family</code> as a fallback stack ending in a generic family (<code>sans-serif</code>, <code>serif</code> or <code>monospace</code>) and quote font names containing spaces. The browser picks the first available font <em>per character</em>, so if an Arabic glyph is missing from the first font it moves on to the next.</p>${pre(`body { font: 400 1rem/1.7 &quot;Cairo&quot;, system-ui, sans-serif; }
.x { font: bold 18px; }   /* invalid: no family */`)}<p>The <code>font</code> shorthand requires <strong>size and family together</strong>, otherwise the whole declaration is dropped. It also resets <code>line-height</code> to <code>normal</code> unless you write it after the slash. For custom fonts use <code>@font-face</code> with <code>font-display: swap</code> to show text immediately in a fallback. Note that <code>em</code> compounds across nested levels while <code>rem</code> is tied to the root.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا ننهي قائمة الخطوط بعائلة عامة؟", "Why end a font stack with a generic family?"),
        a: D("<p>لضمان خط بديل مناسب النوع إن لم يتوفر أي من الخطوط المحددة على جهاز المستخدم أو فشل تحميله.</p>", "<p>To guarantee a suitable fallback of the right kind if none of the named fonts exist on the user's device or loading fails.</p>") },
      { lv: "junior", q: D("ما الفرق بين <code>em</code> و<code>rem</code>؟", "What is the difference between <code>em</code> and <code>rem</code>?"),
        a: D("<p><code>em</code> نسبة من حجم خط العنصر الحالي (وفي <code>font-size</code> من الأب)، و<code>rem</code> نسبة من حجم خط العنصر الجذر <code>html</code>، فلا تتراكم.</p>", "<p><code>em</code> is relative to the current element's font size (the parent's when used in <code>font-size</code>), while <code>rem</code> is relative to the root <code>html</code> font size, so it does not compound.</p>") },
      { lv: "mid", q: D("ماذا تفعل <code>font-display: swap</code>؟", "What does <code>font-display: swap</code> do?"),
        a: D("<p>تعرض النص فورًا بخط احتياطي ثم تبدّله حين يصل الخط المخصص، فتتجنب نصًا غير مرئي أثناء التحميل، مع احتمال تغيّر طفيف في التخطيط.</p>", "<p>It shows text immediately in a fallback font and swaps when the custom font arrives, avoiding invisible text during loading, at the cost of a possible small layout shift.</p>") },
      { lv: "senior", q: D("كيف تقلل أثر تحميل الخطوط على الأداء؟", "How do you reduce the performance impact of loading fonts?"),
        a: D("<p>استعمل صيغة <code>woff2</code>، وحمّل الأوزان المطلوبة فقط أو خطًا متغيّرًا، وقسّم النطاق بـ <code>unicode-range</code>، وحمّل مسبقًا (<code>preload</code>) الخط الحرج، واختر خطًا بديلًا قريب المقاييس لتقليل القفز.</p>", "<p>Use <code>woff2</code>, load only the weights you need or a variable font, subset with <code>unicode-range</code>, <code>preload</code> the critical font, and choose a metrics-similar fallback to reduce layout shift.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "font", t: D("الاختصار font", "The font shorthand") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face", t: D("@font-face", "@font-face") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_font.asp", t: D("خطوط CSS", "CSS fonts") },
    ],
    quiz: [
      Q("<code>html { font-size: 16px }</code> و<code>.a { font-size: 1.5em }</code> و<code>.b</code> داخل <code>.a</code> وله <code>font-size: 1.5em</code>. ما حجم خط b؟", "<code>html { font-size: 16px }</code>, <code>.a { font-size: 1.5em }</code>, and <code>.b</code> inside <code>.a</code> also has <code>font-size: 1.5em</code>. What is b's font size?",
        [["24px", "24px"], ["36px", "36px"], ["32px", "32px"], ["16px", "16px"]], 1,
        "a = 24px ثم b = 1.5 × 24 = 36px، فالـ em تتراكم. rem كانت ستعطي 24px.",
        "a = 24px then b = 1.5 × 24 = 36px, em compounds. rem would give 24px."),
      Q("كتبت <code>line-height: 1.8;</code> ثم لاحقًا في القاعدة نفسها <code>font: 16px Cairo, sans-serif;</code>. ما قيمة ارتفاع السطر الفعلية؟", "You wrote <code>line-height: 1.8;</code> and later in the same rule <code>font: 16px Cairo, sans-serif;</code>. What line-height applies?",
        [["1.8", "1.8"], ["normal لأن الاختصار أعاده", "normal, the shorthand reset it"], ["16px", "16px"], ["التصريح الثاني غير صالح", "The second declaration is invalid"]], 1,
        "الاختصار يعيد line-height للابتدائية إن لم يُكتب بعد الشرطة المائلة؛ التصريح صالح لأن فيه الحجم والعائلة.",
        "The shorthand resets line-height to initial unless it follows the slash; the declaration is valid because it has size and family."),
    ],
  },

  "css-14": {
    deep: [
      { t: D("القيمة بلا وحدة تختلف عن النسبة", "A unitless value is not the same as a percentage"),
        html: D(
          `<p>الرقم بلا وحدة (<code>1.6</code>) يُورَّث <strong>كرقم</strong> ويضربه كل عنصر في حجم خطه هو. أما <code>1.6em</code> أو <code>160%</code> فتُحسب <em>مرة واحدة</em> عند الأب إلى طول مطلق (مثل 25.6px) ويرثه الأبناء كما هو، فتضيق الأسطر في العناوين الكبيرة وتتداخل.</p>${pre(`body { font-size: 16px; line-height: 150%; }
h1   { font-size: 40px; }       /* 24px line: cramped! */
body { line-height: 1.5; }      /* h1 ← 60px */`)}<p>القيمة <code>normal</code> تعتمد على مقاييس الخط (غالبًا بين 1.1 و1.4). ويحتاج النص العربي عادةً ارتفاعًا أكبر (قرابة 1.6 إلى 1.8) بسبب علامات التشكيل والحروف الطويلة. ولا تضع <code>line-height</code> مساويًا للارتفاع لتوسيط عمودي إلا لسطر واحد فقط؛ أي التفاف يكسره.</p>`,
          `<p>A unitless number (<code>1.6</code>) is inherited <strong>as a number</strong> and each element multiplies it by its own font size. But <code>1.6em</code> or <code>160%</code> is computed <em>once</em> at the parent into an absolute length (like 25.6px) and children inherit that length as is, so big headings get cramped lines that overlap.</p>${pre(`body { font-size: 16px; line-height: 150%; }
h1   { font-size: 40px; }       /* 24px line: cramped! */
body { line-height: 1.5; }      /* h1 ← 60px */`)}<p>The value <code>normal</code> depends on the font's metrics (often between 1.1 and 1.4). Arabic text usually needs more (roughly 1.6 to 1.8) because of diacritics and tall letters. And do not set <code>line-height</code> equal to the height to center vertically except for a single line; any wrap breaks it.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما أفضل وحدة لـ <code>line-height</code> ولماذا؟", "What is the best unit for <code>line-height</code> and why?"),
        a: D("<p>رقم بلا وحدة مثل <code>1.5</code> لأنه يتناسب مع حجم خط كل عنصر ولا يتجمد عند قيمة الأب.</p>", "<p>A unitless number like <code>1.5</code> because it scales with each element's own font size and is not frozen at the parent's value.</p>") },
      { lv: "junior", q: D("ما الارتفاع الموصى به لنص المقالات؟", "What line-height is recommended for article text?"),
        a: D("<p>معيار الوصول WCAG 1.4.12 يطلب ألّا تنكسر الصفحة عند ضبط ارتفاع السطر على 1.5 من حجم الخط، وهو قيمة شائعة لنص القراءة. لا توجد قيمة سحرية واحدة، لكن 1.5 فما فوق مريح للقراءة الطويلة.</p>", "<p>The WCAG 1.4.12 criterion requires pages not to break when line height is set to 1.5 times the font size, and it is a common value for reading text. There is no single magic value, but 1.5 or more is comfortable for long reading.</p>") },
      { lv: "mid", q: D("لماذا تتداخل أسطر عنوان كبير مع <code>line-height: 150%</code> على الجسم؟", "Why do a large heading's lines overlap with <code>line-height: 150%</code> on the body?"),
        a: D("<p>لأن النسبة تُحسب عند الجسم (مثلًا 24px) ويرثها العنوان كطول ثابت، فلا تكبر مع حجم خط العنوان. الحل رقم بلا وحدة.</p>", "<p>Because the percentage is computed at the body (say 24px) and the heading inherits that fixed length, so it does not grow with the heading's font size. The fix is a unitless number.</p>") },
      { lv: "senior", q: D("كيف يؤثر ارتفاع السطر في صندوق السطر <code>inline</code>؟", "How does line-height affect an <code>inline</code> box and the line box?"),
        a: D("<p>يُضاف نصف الفرق (half-leading) فوق الخط وتحته، فيصبح لكل صندوق سطري ارتفاع، ثم يحسب المتصفح ارتفاع صندوق السطر من أعلى وأسفل كل المتداخلات بما فيها «القائمة الافتراضية» (strut) من خط الأب. لذلك قد يكبّر عنصر أصغر خطًا السطر دون أن تتوقعه.</p>", "<p>Half-leading is added above and below the glyphs, giving each inline box a height, and the browser then computes the line box from the top and bottom of all its contents including the parent's strut. That is why a smaller-font element can still change the line height unexpectedly.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "line-height", t: D("الخاصية line-height", "The line-height property") },
      { s: "W3C", u: "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html", t: D("WCAG: تباعد النص", "WCAG: text spacing") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_text_spacing.asp", t: D("تباعد النص", "CSS text spacing") },
    ],
    quiz: [
      Q("<code>body { font-size: 16px; line-height: 150% }</code> و<code>h1 { font-size: 32px }</code>. ما ارتفاع السطر الفعلي في العنوان؟", "<code>body { font-size: 16px; line-height: 150% }</code> and <code>h1 { font-size: 32px }</code>. What is the h1's actual line height?",
        [["48px", "48px"], ["24px", "24px"], ["32px", "32px"], ["16px", "16px"]], 1,
        "النسبة تُحسب عند الجسم (24px) وتُورَّث كطول مطلق، فالعنوان بخط 32px يحصل على سطر 24px أضيق من خطه.",
        "The percentage is computed at the body (24px) and inherited as an absolute length, so a 32px heading gets a 24px line, tighter than its font."),
      Q("زر <code>height: 48px; line-height: 48px</code> لتوسيط النص عموديًا. على شاشة صغيرة التفّ نصه إلى سطرين. ماذا يحدث؟", "A button uses <code>height: 48px; line-height: 48px</code> to center text vertically. On a small screen its text wraps to two lines. What happens?",
        [["يبقى مركزيًا ويكبر الزر", "It stays centered and the button grows"], ["يتخطى السطران ارتفاع 48px ويفيضان خارج الزر", "The two lines total 96px and overflow the button"], ["يتجاهل المتصفح line-height", "The browser ignores line-height"], ["يتحول الزر إلى inline", "The button becomes inline"]], 1,
        "كل سطر 48px فالمجموع 96px داخل ارتفاع ثابت. استخدم padding أو flex للتوسيط بدل خدعة ارتفاع السطر.",
        "Each line is 48px so the total is 96px inside a fixed height. Use padding or flex for centering instead of the line-height trick."),
    ],
  },

  "css-15": {
    deep: [
      { t: D("start وend بدل left وright", "start and end instead of left and right"),
        html: D(
          `<p>القيمة الافتراضية لـ <code>text-align</code> هي <code>start</code> أي أول السطر بحسب اتجاه الكتابة: يمين في العربية ويسار في الإنجليزية. استعمل <code>start</code> و<code>end</code> بدل <code>left</code> و<code>right</code> كي تنعكس الصفحة تلقائيًا مع <code>dir="rtl"</code>.</p>${pre(`p { text-align: start; }     /* right in RTL */
.n { text-align: end; }      /* left in RTL */
.j { text-align: justify; text-align-last: start; }`)}<p>الخاصية تحاذي <strong>المحتوى السطري</strong> داخل صندوق الكتلة، فهي لا توسّط صندوقًا كتليًا ذا عرض محدد؛ لذلك يبقى <code>div</code> بعرض 200px عند البداية حتى لو كان أبوه <code>text-align: center</code>، وتحتاج <code>margin-inline: auto</code>. أما الأبناء <code>inline-block</code> والصور فتتوسط. ويضبط <code>justify</code> كل الأسطر ما عدا الأخير، وللأخير <code>text-align-last</code>.</p>`,
          `<p>The default value of <code>text-align</code> is <code>start</code>, meaning the start of the line by writing direction: right in Arabic and left in English. Use <code>start</code> and <code>end</code> instead of <code>left</code> and <code>right</code> so the page flips automatically with <code>dir="rtl"</code>.</p>${pre(`p { text-align: start; }     /* right in RTL */
.n { text-align: end; }      /* left in RTL */
.j { text-align: justify; text-align-last: start; }`)}<p>The property aligns the <strong>inline content</strong> inside a block container, so it does not center a block box that has a set width; a <code>div</code> 200px wide stays at the start even when its parent has <code>text-align: center</code>, and needs <code>margin-inline: auto</code>. <code>inline-block</code> children and images do get centered. And <code>justify</code> adjusts every line except the last, which <code>text-align-last</code> controls.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كيف توسّط نصًا أفقيًا داخل عنصر؟", "How do you center text horizontally inside an element?"),
        a: D("<p><code>text-align: center</code> على العنصر الحاوي للنص. وهي تتوارث فتؤثر على الأبناء إلا إن غيّروها.</p>", "<p><code>text-align: center</code> on the element containing the text. It is inherited, so it affects children unless they override it.</p>") },
      { lv: "junior", q: D("لماذا لا ينفع <code>text-align: center</code> لتوسيط صورة <code>display: block</code>؟", "Why does <code>text-align: center</code> not center an image that is <code>display: block</code>?"),
        a: D("<p>لأنه يحاذي المحتوى السطري فقط، والصورة الكتلية صندوق مستقل. استعمل <code>margin-inline: auto</code> مع عرض محدد، أو اتركها سطرية.</p>", "<p>Because it aligns inline content only, and a block image is a box of its own. Use <code>margin-inline: auto</code> with a defined width, or leave it inline.</p>") },
      { lv: "mid", q: D("لماذا <code>start</code> أفضل من <code>left</code> في موقع عربي وإنجليزي؟", "Why is <code>start</code> better than <code>left</code> on a bilingual site?"),
        a: D("<p>لأنه يتبع اتجاه الكتابة فلا تحتاج لتعديل الأنماط عند تبديل <code>dir</code>. أما <code>left</code> فثابتة ستبدو معكوسة خطأً في إحدى اللغتين.</p>", "<p>Because it follows the writing direction so you need no style edits when switching <code>dir</code>. A fixed <code>left</code> would look wrong in one of the languages.</p>") },
      { lv: "senior", q: D("ما محاذير <code>text-align: justify</code>؟", "What are the pitfalls of <code>text-align: justify</code>?"),
        a: D("<p>يخلق فجوات واسعة بين الكلمات خاصة في الأعمدة الضيقة، وهذا يضر القراءة لذوي عسر القراءة. يحسّنه <code>hyphens: auto</code> مع <code>lang</code> صحيح. والعربية تتطلب مطّ الحروف (كشيدة) لتبرير جيد وهو غير متاح تلقائيًا، فاحذر الفجوات.</p>", "<p>It creates wide gaps between words, especially in narrow columns, which hurts readability for people with dyslexia. <code>hyphens: auto</code> with a correct <code>lang</code> helps. Arabic needs letter elongation (kashida) for good justification, which is not automatic, so watch for gaps.</p>") },
    ],
    refs: [
      { s: "MDN", u: M + "text-align", t: D("الخاصية text-align", "The text-align property") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_logical_properties_and_values", t: D("الخصائص والقيم المنطقية", "Logical properties and values") },
      { s: "W3S", u: "https://www.w3schools.com/css/css_text_align.asp", t: D("محاذاة النص", "CSS text alignment") },
    ],
    quiz: [
      Q("صفحة <code>dir=&quot;rtl&quot;</code> وعلى فقرة <code>text-align: end</code>. إلى أي جهة يُحاذى النص؟", "A page has <code>dir=&quot;rtl&quot;</code> and a paragraph has <code>text-align: end</code>. Which side is the text aligned to?",
        [["اليمين", "Right"], ["اليسار", "Left"], ["المنتصف", "Center"], ["يُضبط على الحدّين justify", "Justified"]], 1,
        "end هو نهاية السطر بحسب الاتجاه؛ في RTL تبدأ الكتابة من اليمين فتنتهي عند اليسار.",
        "end is the line end by direction; in RTL writing starts at the right so it ends at the left."),
      Q("الأب <code>text-align: center</code> وفيه <code>div</code> بعرض 200px ونص داخله، وصورة <code>display: inline-block</code>. ماذا يتوسط؟", "The parent has <code>text-align: center</code> containing a <code>div</code> 200px wide with text, and an image with <code>display: inline-block</code>. What gets centered?",
        [["الـ div والصورة كلاهما", "Both the div and the image"], ["الصورة فقط، ونص الـ div يتوسط داخله لأنه يرث الخاصية، لكن صندوق الـ div نفسه يبقى عند البداية", "Only the image; the div's text centers inside it by inheritance, but the div box itself stays at the start"], ["لا شيء", "Nothing"], ["الـ div فقط", "Only the div"]], 1,
        "المحاذاة تطبَّق على المحتوى السطري: الصورة inline-block تتوسط، وصندوق div الكتلي لا يتحرك؛ يحتاج margin-inline: auto.",
        "Alignment applies to inline content: the inline-block image is centered, the block div box does not move; it needs margin-inline: auto."),
    ],
  },
};
