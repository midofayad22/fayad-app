// Deep-dive layer for the HTML track, lessons 16-30 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const MDN = "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/";
const SPEC = "https://html.spec.whatwg.org/multipage/";

export const DEEP = {
  "html-16": {
    deep: [
      { t: D("<header> و<nav>: ليسا للصفحة فقط", "<header> and <nav>: not just for the page top"),
        html: D(
          "<p>العنصر <code>&lt;header&gt;</code> يمثل <strong>مقدمة</strong> أقرب سلف له (صفحة أو مقال أو قسم)، فيمكن أن يتكرر في الصفحة الواحدة. ولا يصبح «بانر الموقع» (landmark) إلا إذا كان ابنًا مباشرًا لـ <code>body</code> وليس داخل <code>article</code> أو <code>section</code>.</p><p>أما <code>&lt;nav&gt;</code> فهو لكتل <strong>التنقل الرئيسية</strong> فقط، لا لكل مجموعة روابط. وإذا وُجد أكثر من nav فميّز بينها بـ <code>aria-label</code>.</p><pre><code>&lt;nav aria-label='Primary'&gt;\n  &lt;ul&gt;&lt;li&gt;&lt;a href='/' aria-current='page'&gt;Home&lt;/a&gt;&lt;/li&gt;&lt;/ul&gt;\n&lt;/nav&gt;</code></pre>",
          "<p><code>&lt;header&gt;</code> represents the <strong>introduction</strong> of its nearest ancestor (page, article or section), so it can appear several times. It only becomes the site-wide banner landmark when it is a direct child of <code>body</code>, not nested in <code>article</code> or <code>section</code>.</p><p><code>&lt;nav&gt;</code> is for <strong>major navigation</strong> blocks only, not every group of links. When a page has several, tell them apart with <code>aria-label</code>.</p><pre><code>&lt;nav aria-label='Primary'&gt;\n  &lt;ul&gt;&lt;li&gt;&lt;a href='/' aria-current='page'&gt;Home&lt;/a&gt;&lt;/li&gt;&lt;/ul&gt;\n&lt;/nav&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("هل يمكن استخدام أكثر من <code>&lt;header&gt;</code> في الصفحة؟", "Can a page have more than one <code>&lt;header&gt;</code>?"),
        a: D("<p>نعم؛ كل <code>article</code> أو <code>section</code> قد يملك header خاصًا به. فقط header الذي يكون ابنًا مباشرًا لـ body يُعامل كالبانر الرئيسي.</p>", "<p>Yes. Each <code>article</code> or <code>section</code> may have its own header. Only the header that is a direct child of body acts as the main banner.</p>") },
      { lv: "junior", q: D("متى أستخدم <code>&lt;nav&gt;</code>؟", "When should I use <code>&lt;nav&gt;</code>?"),
        a: D("<p>للقوائم الرئيسية للتنقل داخل الموقع أو داخل الصفحة (مثل فهرس المحتويات). روابط التذييل العادية أو قائمة مقالات ذات صلة لا تحتاج nav بالضرورة.</p>", "<p>For primary site or in-page navigation such as a table of contents. A handful of footer links or related-article links does not necessarily need nav.</p>") },
      { lv: "mid", q: D("كيف تميّز قارئ الشاشة بين قائمتَي تنقل؟", "How do you distinguish two nav regions for a screen reader?"),
        a: D("<p>أعطِ كل واحدة اسمًا عبر <code>aria-label</code> أو <code>aria-labelledby</code> مثل «Primary» و«Pagination»، فتظهر في قائمة المعالم بأسماء مفهومة.</p>", "<p>Give each an accessible name with <code>aria-label</code> or <code>aria-labelledby</code>, e.g. \"Primary\" and \"Pagination\", so they appear in the landmarks list with distinct names.</p>") },
      { lv: "senior", q: D("ما دور <code>aria-current='page'</code> داخل nav؟", "What does <code>aria-current='page'</code> do in a nav?"),
        a: D("<p>يخبر التقنيات المساعدة أي رابط يمثل الصفحة الحالية، وهو ما لا يوصله اللون وحده. ويمكن استخدامه أيضًا كمحدّد CSS للتنسيق.</p>", "<p>It tells assistive tech which link is the current page, something colour alone cannot convey. It can also be used as a CSS selector for styling.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "header", t: D("عنصر header", "The header element") },
      { s: "MDN", u: MDN + "nav", t: D("عنصر nav", "The nav element") },
      { s: "WHATWG", u: SPEC + "sections.html#the-nav-element", t: D("مواصفة عنصر nav", "Spec: the nav element") },
    ],
    quiz: [
      Q("وضعت <code>&lt;header&gt;</code> داخل <code>&lt;article&gt;</code> وتتوقع أن يظهر كمعلم «banner» في قارئ الشاشة، لكنه لا يظهر. لماذا؟", "You put a <code>&lt;header&gt;</code> inside an <code>&lt;article&gt;</code> and expected a \"banner\" landmark, but none appears. Why?",
        [["لأن header لا يدعم الأدوات المساعدة", "header is unsupported by assistive tech"], ["لأن banner مخصص لـ header الذي هو ابن مباشر لـ body فقط", "banner applies only to a header that is a direct child of body"], ["لأن article يمنع جميع المعالم", "article blocks every landmark"], ["لأنك نسيت role='header'", "you forgot role='header'"]], 1,
        "داخل article أو section يمثل header مقدمة ذلك المحتوى فقط ولا يأخذ دور banner.", "Inside article or section a header introduces only that content and does not get the banner role."),
      Q("صفحة فيها قائمتا nav ولا يستطيع مستخدم قارئ الشاشة التفريق بينهما عند التنقل بين المعالم. ما الحل الأنسب؟", "A page has two nav elements and a screen-reader user cannot tell them apart in the landmarks list. Best fix?",
        [["تحويلهما إلى div", "convert both to div"], ["إضافة aria-label مختلف لكل منهما", "give each a different aria-label"], ["إضافة class مختلف لكل منهما", "give each a different class"], ["وضع إحداهما داخل header", "put one inside header"]], 1,
        "الاسم الإمكاني (accessible name) هو ما يظهر في قائمة المعالم، أما class فلا يراه المستخدم.", "The accessible name is what appears in the landmarks list; a class is invisible to the user."),
    ],
  },

  "html-17": {
    deep: [
      { t: D("<main> مقابل <section>: قاعدة واحدة وأخرى متعددة", "<main> versus <section>: one versus many"),
        html: D(
          "<p><code>&lt;main&gt;</code> يحوي <strong>المحتوى الجوهري الفريد</strong> للصفحة، ويجب أن يكون <strong>واحدًا مرئيًا</strong> فقط (يمكن وجود أكثر مع <code>hidden</code> لتطبيقات الصفحة الواحدة). لا يوضع داخل article أو aside أو header أو footer أو nav.</p><p>أما <code>&lt;section&gt;</code> فتجميع موضوعي <strong>له عنوان عادة</strong>. إن لم يكن له عنوان ولا معنى مستقل فاستخدم <code>div</code>. ولا يصبح معلم region إلا إذا كان له اسم.</p><pre><code>&lt;main&gt;\n  &lt;section aria-labelledby='pricing'&gt;\n    &lt;h2 id='pricing'&gt;Pricing&lt;/h2&gt;\n  &lt;/section&gt;\n&lt;/main&gt;</code></pre>",
          "<p><code>&lt;main&gt;</code> holds the page's <strong>dominant, unique content</strong>, and only <strong>one visible</strong> main should exist (more are allowed with <code>hidden</code>, e.g. in single-page apps). It must not sit inside article, aside, header, footer or nav.</p><p><code>&lt;section&gt;</code> is a thematic grouping that <strong>normally has a heading</strong>. With no heading and no standalone meaning, use <code>div</code>. It becomes a region landmark only when it has an accessible name.</p><pre><code>&lt;main&gt;\n  &lt;section aria-labelledby='pricing'&gt;\n    &lt;h2 id='pricing'&gt;Pricing&lt;/h2&gt;\n  &lt;/section&gt;\n&lt;/main&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("كم عنصر <code>&lt;main&gt;</code> يجوز في الصفحة؟", "How many <code>&lt;main&gt;</code> elements may a page have?"),
        a: D("<p>واحد مرئي فقط. وجود أكثر من واحد ظاهر يربك المستخدمين وقارئات الشاشة، لأن العنصر يحدد المحتوى الرئيسي للصفحة.</p>", "<p>Only one visible. Several visible mains confuse users and screen readers, because the element marks the page's primary content.</p>") },
      { lv: "junior", q: D("ما الفرق بين <code>section</code> و<code>div</code>؟", "What separates <code>section</code> from <code>div</code>?"),
        a: D("<p><code>section</code> تحمل معنى موضوعيًا وتحتاج عنوانًا غالبًا، أما <code>div</code> فمحايدة ومخصصة للتنسيق أو التجميع التقني.</p>", "<p><code>section</code> carries thematic meaning and usually needs a heading; <code>div</code> is neutral and meant for styling or technical grouping.</p>") },
      { lv: "mid", q: D("لماذا يفيد <code>main</code> مستخدمي لوحة المفاتيح؟", "Why does <code>main</code> help keyboard users?"),
        a: D("<p>يتيح لقارئات الشاشة القفز مباشرة إلى المحتوى الأساسي، ويكمّل رابط «تخطَّ إلى المحتوى» الذي يشير إلى <code>#main</code>.</p>", "<p>It lets screen readers jump straight to the primary content and pairs with a \"skip to content\" link pointing at <code>#main</code>.</p>") },
      { lv: "senior", q: D("متى تصبح <code>section</code> معلمًا من نوع region؟", "When does a <code>section</code> become a region landmark?"),
        a: D("<p>فقط عندما يكون لها اسم إمكاني (مثل <code>aria-labelledby</code> يشير لعنوانها). بدون اسم تُعامل كمجموعة عامة بلا معلم.</p>", "<p>Only when it has an accessible name (e.g. <code>aria-labelledby</code> pointing at its heading). Without a name it is treated as generic with no landmark.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "main", t: D("عنصر main", "The main element") },
      { s: "MDN", u: MDN + "section", t: D("عنصر section", "The section element") },
      { s: "WHATWG", u: SPEC + "grouping-content.html#the-main-element", t: D("مواصفة عنصر main", "Spec: the main element") },
    ],
    quiz: [
      Q("مدقق الصلاحية يشتكي: وجود <code>&lt;main&gt;</code> داخل <code>&lt;article&gt;</code>. ما سبب الخطأ؟", "A validator complains about a <code>&lt;main&gt;</code> inside an <code>&lt;article&gt;</code>. What is wrong?",
        [["main يجب أن يحوي section فقط", "main must contain only section"], ["main ممنوع كسليل لـ article/aside/header/footer/nav", "main is not allowed as a descendant of article/aside/header/footer/nav"], ["main لا يقبل عناوين", "main cannot hold headings"], ["يلزم وسم role على article", "article needs a role"]], 1,
        "main يمثل محتوى الصفحة كلها فلا يمكن أن يكون جزءًا من محتوى فرعي.", "main represents the whole page's content, so it cannot be part of a sub-content element."),
      Q("لديك <code>&lt;section&gt;</code> بلا عنوان ولا اسم يُستخدم فقط لتطبيق flex. ماذا الأنسب؟", "You have a heading-less, nameless <code>&lt;section&gt;</code> used only to apply flexbox. What is most appropriate?",
        [["إبقاؤه كما هو", "keep it as is"], ["تحويله إلى main", "turn it into main"], ["استبداله بـ div", "replace it with div"], ["إضافة role='main'", "add role='main'"]], 2,
        "بلا موضوع أو عنوان يكون div هو التعبير الصحيح عن التجميع الشكلي.", "With no theme or heading, div correctly expresses purely presentational grouping."),
    ],
  },

  "html-18": {
    deep: [
      { t: D("اختبار الاستقلالية: article أم section؟", "The independence test: article or section?"),
        html: D(
          "<p>اسأل: <strong>لو نُسخ هذا المحتوى وحده إلى موقع آخر أو قارئ RSS، هل يبقى مفهومًا؟</strong> إن نعم فهو <code>&lt;article&gt;</code> (مقال، تعليق، بطاقة منتج، منشور). وإن كان مجرد جزء من كل أكبر فهو <code>section</code>.</p><p>أما <code>&lt;aside&gt;</code> فمحتوى <strong>مرتبط بشكل جانبي</strong> بما حوله: تعليق هامشي أو إعلان أو شريط جانبي. إن حذفته لا ينهار المعنى الرئيسي.</p><pre><code>&lt;article&gt;\n  &lt;h2&gt;Post&lt;/h2&gt;\n  &lt;aside&gt;&lt;p&gt;Side note&lt;/p&gt;&lt;/aside&gt;\n&lt;/article&gt;</code></pre>",
          "<p>Ask: <strong>if this content were copied alone to another site or an RSS reader, would it still make sense?</strong> If yes it is an <code>&lt;article&gt;</code> (post, comment, product card). If it is merely a piece of a larger whole, it is a <code>section</code>.</p><p><code>&lt;aside&gt;</code> is content that is <strong>tangentially related</strong> to its surroundings: a margin note, ad or sidebar. Remove it and the main meaning survives.</p><pre><code>&lt;article&gt;\n  &lt;h2&gt;Post&lt;/h2&gt;\n  &lt;aside&gt;&lt;p&gt;Side note&lt;/p&gt;&lt;/aside&gt;\n&lt;/article&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("أعطِ مثالين لاستخدام <code>article</code>.", "Give two uses of <code>article</code>."),
        a: D("<p>منشور مدونة، وتعليق مستخدم، وبطاقة منتج في قائمة. كلها وحدات مستقلة قابلة لإعادة التوزيع.</p>", "<p>A blog post, a user comment, a product card in a list. Each is a self-contained, redistributable unit.</p>") },
      { lv: "junior", q: D("هل الشريط الجانبي دائمًا <code>aside</code>؟", "Is a sidebar always an <code>aside</code>?"),
        a: D("<p>ليس دائمًا. إن كان محتوى مرتبطًا جانبيًا فنعم، لكن قائمة تنقل جانبية رئيسية هي <code>nav</code>.</p>", "<p>Not always. Tangential content, yes, but a primary side navigation is a <code>nav</code>.</p>") },
      { lv: "mid", q: D("هل يجوز تداخل <code>article</code> داخل <code>article</code>؟", "Can <code>article</code> be nested inside <code>article</code>?"),
        a: D("<p>نعم، مثل التعليقات داخل المقال: العنصر الداخلي مرتبط دلاليًا بالخارجي لكنه وحدة مستقلة.</p>", "<p>Yes, e.g. comments inside a post: the inner one relates to the outer but is still a standalone unit.</p>") },
      { lv: "senior", q: D("كيف يظهر <code>aside</code> لقارئ الشاشة؟", "How does <code>aside</code> surface to a screen reader?"),
        a: D("<p>يُعرض كمعلم <strong>complementary</strong> عندما يكون على مستوى الصفحة، فيسهل القفز إليه أو تجاوزه. تسميته بـ <code>aria-label</code> تفيد عند تعدده.</p>", "<p>It exposes as a <strong>complementary</strong> landmark when at page level, making it easy to jump to or skip. Naming it with <code>aria-label</code> helps when there are several.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "article", t: D("عنصر article", "The article element") },
      { s: "MDN", u: MDN + "aside", t: D("عنصر aside", "The aside element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html5_semantic_elements.asp", t: D("العناصر الدلالية", "Semantic elements") },
    ],
    quiz: [
      Q("صفحة منتجات فيها 12 بطاقة، كل بطاقة بعنوان وصورة وسعر. أي ترميز أدق دلاليًا؟", "A listing page has 12 cards, each with title, image and price. Which markup is most semantically accurate?",
        [["كل بطاقة aside", "each card an aside"], ["كل بطاقة article", "each card an article"], ["كل بطاقة nav", "each card a nav"], ["كل بطاقة header", "each card a header"]], 1,
        "البطاقة وحدة مستقلة قابلة لإعادة الاستخدام، وهذا تعريف article.", "A card is a self-contained reusable unit, which is the definition of article."),
      Q("وضعت إعلانًا داخل <code>&lt;main&gt;</code> بين فقرتين. أي عنصر يعبّر عنه؟", "You placed an advert in <code>&lt;main&gt;</code> between two paragraphs. Which element expresses it?",
        [["section", "section"], ["aside", "aside"], ["article", "article"], ["footer", "footer"]], 1,
        "الإعلان محتوى جانبي لا يؤثر على فهم النص الأساسي، فهو aside.", "An ad is tangential and does not affect understanding the main text: aside."),
    ],
  },

  "html-19": {
    deep: [
      { t: D("<footer> يخص أقرب سلف له", "<footer> belongs to its nearest ancestor"),
        html: D(
          "<p>مثل header، يخصّ <code>&lt;footer&gt;</code> <strong>أقرب قسم يحتويه</strong>: يضم عادة المؤلف أو حقوق النشر أو روابط ذات صلة أو تاريخ. يمكن أن يوجد داخل <code>article</code> لتذييل المقال، وفي نهاية الصفحة لتذييل الموقع.</p><p>يصبح معلم <strong>contentinfo</strong> فقط عندما يكون ابنًا مباشرًا لـ body. ولا يجب أن يحوي footer آخر أو header.</p><pre><code>&lt;footer&gt;\n  &lt;p&gt;&amp;copy; 2026 Example&lt;/p&gt;\n  &lt;address&gt;&lt;a href='mailto:hi@example.com'&gt;Contact&lt;/a&gt;&lt;/address&gt;\n&lt;/footer&gt;</code></pre>",
          "<p>Like header, <code>&lt;footer&gt;</code> belongs to the <strong>nearest section containing it</strong>: typically author, copyright, related links or dates. It can live inside an <code>article</code> as the article's footer and at the end of the page as the site footer.</p><p>It becomes the <strong>contentinfo</strong> landmark only as a direct child of body. It must not contain another footer or a header.</p><pre><code>&lt;footer&gt;\n  &lt;p&gt;&amp;copy; 2026 Example&lt;/p&gt;\n  &lt;address&gt;&lt;a href='mailto:hi@example.com'&gt;Contact&lt;/a&gt;&lt;/address&gt;\n&lt;/footer&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("ماذا يوضع عادة في <code>footer</code>؟", "What usually goes in a <code>footer</code>?"),
        a: D("<p>حقوق النشر، معلومات الاتصال، روابط سياسة الخصوصية، وروابط ثانوية. وفي المقال: المؤلف أو الوسوم.</p>", "<p>Copyright, contact info, privacy links and secondary links. In an article: author or tags.</p>") },
      { lv: "junior", q: D("هل يجب أن يكون footer في أسفل الصفحة بصريًا؟", "Must a footer be visually at the page bottom?"),
        a: D("<p>لا؛ معناه دلالي لا مكاني. CSS هو من يحدد موضعه، لكن العادة وضعه في نهاية المحتوى.</p>", "<p>No. Its meaning is semantic, not positional; CSS decides placement, though by convention it ends the content.</p>") },
      { lv: "mid", q: D("ما المعلم الذي يُنتجه <code>footer</code> على مستوى الصفحة؟", "Which landmark does a page-level <code>footer</code> create?"),
        a: D("<p><strong>contentinfo</strong>. أما footer داخل article أو section فلا يحمل هذا الدور.</p>", "<p><strong>contentinfo</strong>. A footer inside article or section does not get that role.</p>") },
      { lv: "mid", q: D("متى أستخدم <code>&lt;address&gt;</code> داخل footer؟", "When should <code>&lt;address&gt;</code> go in a footer?"),
        a: D("<p>لمعلومات الاتصال بصاحب الصفحة أو المقال أقرب سلف. لا يُستخدم لعناوين بريدية عشوائية في المحتوى.</p>", "<p>For contact info of the owner of the nearest article or page. Not for arbitrary postal addresses in body text.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "footer", t: D("عنصر footer", "The footer element") },
      { s: "WHATWG", u: SPEC + "sections.html#the-footer-element", t: D("مواصفة عنصر footer", "Spec: the footer element") },
      { s: "MDN", u: MDN + "address", t: D("عنصر address", "The address element") },
    ],
    quiz: [
      Q("وضعت <code>&lt;footer&gt;</code> داخل <code>&lt;main&gt;</code>. ما الأثر؟", "You placed a <code>&lt;footer&gt;</code> inside <code>&lt;main&gt;</code>. What is the effect?",
        [["صحيح لكنه لا يصبح contentinfo", "valid, but it is not contentinfo"], ["غير صالح ويكسر الصفحة", "invalid and breaks the page"], ["يصبح banner", "it becomes banner"], ["يُتجاهل تمامًا", "it is ignored completely"]], 0,
        "footer مسموح في main لكنه لا يكون ابن body المباشر فلا يحصل على دور contentinfo.", "footer is allowed in main but, not a direct child of body, it gets no contentinfo role."),
      Q("قارئ شاشة لا يعثر على معلم contentinfo رغم وجود footer في المقال فقط. ماذا ينقص؟", "A screen reader finds no contentinfo landmark though an article contains a footer. What is missing?",
        [["role على article", "a role on article"], ["footer ابن مباشر لـ body", "a footer as a direct child of body"], ["وسم aside", "an aside"], ["خاصية lang", "a lang attribute"]], 1,
        "تذييل المقال محلي، والموقع يحتاج footer على مستوى الصفحة.", "The article footer is local; the site needs a page-level footer."),
    ],
  },

  "html-20": {
    deep: [
      { t: D("أول قاعدة ARIA: لا تستخدمها إن وُجد عنصر أصلي", "First rule of ARIA: skip it if a native element exists"),
        html: D(
          "<p>العناصر الأصلية مثل <code>button</code> و<code>a</code> و<code>input</code> تأتي مع <strong>دور وحالة وتركيز لوحة المفاتيح</strong> مجانًا. عند صنع زر من <code>div</code> عليك إضافة role وtabindex ومعالجة Enter وSpace يدويًا، وغالبًا تنسى شيئًا.</p><p>ARIA تغيّر ما تقوله الصفحة للتقنيات المساعدة فقط، لا سلوك العنصر. والأولويات: HTML دلالي، ثم أسماء واضحة (label، alt)، ثم ARIA عند الحاجة.</p><pre><code>&lt;button type='button' aria-expanded='false' aria-controls='menu'&gt;Menu&lt;/button&gt;</code></pre>",
          "<p>Native elements like <code>button</code>, <code>a</code> and <code>input</code> ship with <strong>role, state and keyboard focus</strong> for free. Building a button from a <code>div</code> means adding role, tabindex and Enter/Space handling yourself, and something is usually forgotten.</p><p>ARIA changes only what is announced to assistive tech, never element behaviour. Priorities: semantic HTML, then clear names (label, alt), then ARIA where needed.</p><pre><code>&lt;button type='button' aria-expanded='false' aria-controls='menu'&gt;Menu&lt;/button&gt;</code></pre>") },
      { t: D("الاسم الإمكاني وtext alternatives", "Accessible names and text alternatives"),
        html: D(
          "<p>كل عنصر تفاعلي يحتاج <strong>اسمًا</strong> يُقرأ. للصور المعلوماتية <code>alt</code> يصف الوظيفة، وللزخرفية <code>alt=''</code> ليتجاهلها القارئ. حقول النماذج تحتاج <code>label</code> مرتبطًا بـ <code>for</code>، وليس placeholder وحده لأنه يختفي.</p><p>وعلى ضبط <code>lang</code> للصفحة كي ينطق القارئ باللغة الصحيحة.</p>",
          "<p>Every interactive element needs a readable <strong>name</strong>. Informative images need <code>alt</code> describing function; decorative ones use <code>alt=''</code> so they are skipped. Form fields need a <code>label</code> tied by <code>for</code>, not placeholder alone since it vanishes.</p><p>Set the page <code>lang</code> so the reader pronounces content correctly.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نكتب <code>alt</code> للصور؟", "Why write <code>alt</code> for images?"),
        a: D("<p>ليقرأه قارئ الشاشة ويظهر عند فشل التحميل. للصور الزخرفية نتركه فارغًا <code>alt=''</code>.</p>", "<p>So a screen reader can read it and it shows if the image fails to load. For decorative images leave it empty: <code>alt=''</code>.</p>") },
      { lv: "junior", q: D("ما فائدة ربط <code>label</code> بالحقل؟", "What is the benefit of linking a <code>label</code> to a field?"),
        a: D("<p>يمنح الحقل اسمًا إمكانيًا، ويوسّع منطقة النقر، فالنقر على النص يركّز الحقل.</p>", "<p>It gives the field an accessible name and enlarges the click target, since clicking the text focuses the field.</p>") },
      { lv: "mid", q: D("لماذا <code>div</code> مع <code>onclick</code> ليس بديلًا عن <code>button</code>؟", "Why is <code>div</code> with <code>onclick</code> no replacement for <code>button</code>?"),
        a: D("<p>لا يُركَّز بلوحة المفاتيح، ولا يُعلن كزر، ولا يستجيب لـ Enter/Space. إصلاحه يتطلب role وtabindex وأحداث لوحة مفاتيح، بينما button يوفرها.</p>", "<p>It is not keyboard-focusable, is not announced as a button and ignores Enter/Space. Fixing it needs role, tabindex and key handlers, all of which button provides.</p>") },
      { lv: "senior", q: D("متى يكون <code>aria-hidden='true'</code> خطيرًا؟", "When is <code>aria-hidden='true'</code> dangerous?"),
        a: D("<p>إذا طُبّق على عنصر قابل للتركيز أو يحوي عناصر قابلة للتركيز، فيحصل المستخدم على عنصر «غير مرئي» يمكن الوصول إليه بالتبويب. استخدم <code>inert</code> أو <code>hidden</code> بدلًا منه عند الإخفاء الفعلي.</p>", "<p>When applied to a focusable element or one containing focusables: users can tab into something announced as nonexistent. Use <code>inert</code> or <code>hidden</code> to genuinely remove content.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/Accessibility", t: D("نظرة عامة على إمكانية الوصول", "Accessibility overview") },
      { s: "WEB", u: "https://web.dev/learn/accessibility", t: D("دورة إمكانية الوصول", "Learn Accessibility") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA", t: D("ARIA على MDN", "ARIA on MDN") },
    ],
    quiz: [
      Q("مصمم صنع زرًا بـ <code>&lt;div class='btn' onclick='save()'&gt;</code>. مستخدم لوحة مفاتيح لا يستطيع الحفظ. ما أقل إصلاح صحيح وأكثره متانة؟", "A designer built a button as <code>&lt;div class='btn' onclick='save()'&gt;</code>. A keyboard user cannot save. What is the most robust fix?",
        [["إضافة CSS cursor:pointer", "add cursor:pointer"], ["إضافة aria-label فقط", "add only aria-label"], ["استبداله بـ <code>&lt;button type='button'&gt;</code>", "replace with <code>&lt;button type='button'&gt;</code>"], ["إضافة title", "add a title"]], 2,
        "button يوفر التركيز والتفعيل بـ Enter/Space والدور تلقائيًا.", "button supplies focus, Enter/Space activation and the role automatically."),
      Q("حقل بريد إلكتروني فيه placeholder='Email' بدون label. ما المشكلة الأساسية؟", "An email field has placeholder='Email' and no label. Main problem?",
        [["placeholder غير مدعوم", "placeholder is unsupported"], ["الاسم الإمكاني هش ويختفي عند الكتابة، ولا توجد منطقة نقر", "the name is fragile, vanishes when typing, and there is no click target"], ["الحقل لا يقبل type='email'", "type='email' is not allowed"], ["لا مشكلة", "no problem"]], 1,
        "placeholder ليس بديلًا عن label؛ يجب ربط label بـ for/id.", "placeholder is no substitute for label; tie a label with for/id."),
    ],
  },

  "html-21": {
    deep: [
      { t: D("ما الذي يقرؤه محرك البحث فعليًا في HTML؟", "What a search engine actually reads in your HTML"),
        html: D(
          "<p>محركات البحث تعتمد على <strong>العنوان <code>&lt;title&gt;</code></strong> الفريد، و<code>meta description</code> (قد تُستخدم كمقتطف)، وتسلسل عناوين <code>h1–h6</code>، والنص الحقيقي، وجودة الروابط ونص الرابط. الدلالات الصحيحة تساعد في فهم هيكل الصفحة.</p><p>لا تعتمد على <code>meta keywords</code> فهو متجاهَل، ولا تحشر الكلمات. الأهم: محتوى مفيد، وصفحة سريعة، وروابط قابلة للزحف (<code>&lt;a href&gt;</code> حقيقي).</p><pre><code>&lt;title&gt;Learn HTML - Course&lt;/title&gt;\n&lt;meta name='description' content='A practical HTML course.'&gt;\n&lt;link rel='canonical' href='https://example.com/html'&gt;</code></pre>",
          "<p>Search engines lean on a unique <strong><code>&lt;title&gt;</code></strong>, the <code>meta description</code> (often used as the snippet), the <code>h1–h6</code> outline, real text and link quality including anchor text. Correct semantics help them grasp page structure.</p><p>Ignore <code>meta keywords</code> (disregarded) and avoid stuffing. What matters: useful content, a fast page and crawlable links (<code>&lt;a href&gt;</code> real anchors).</p><pre><code>&lt;title&gt;Learn HTML - Course&lt;/title&gt;\n&lt;meta name='description' content='A practical HTML course.'&gt;\n&lt;link rel='canonical' href='https://example.com/html'&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("ما أهم وسم HTML للـ SEO؟", "What is the most important HTML tag for SEO?"),
        a: D("<p>عنوان الصفحة <code>&lt;title&gt;</code>: فريد ووصفي، ثم الوصف والعناوين وروابط واضحة.</p>", "<p>The page <code>&lt;title&gt;</code>: unique and descriptive, followed by description, headings and clear links.</p>") },
      { lv: "junior", q: D("هل يجوز أكثر من <code>h1</code>؟", "Is more than one <code>h1</code> allowed?"),
        a: D("<p>تقنيًا نعم، لكن الأفضل h1 واحد يلخص الصفحة مع تسلسل منطقي للعناوين دون قفز المستويات.</p>", "<p>Technically yes, but best practice is one h1 summarising the page with a logical heading order and no skipped levels.</p>") },
      { lv: "mid", q: D("ما وظيفة <code>rel='canonical'</code>؟", "What does <code>rel='canonical'</code> do?"),
        a: D("<p>يشير إلى النسخة المفضلة عند وجود محتوى مكرر بعناوين URL مختلفة (مثل معاملات التتبع)، فيتجمع التقييم على رابط واحد.</p>", "<p>It points to the preferred version when duplicate content lives at several URLs (e.g. tracking parameters), consolidating signals on one URL.</p>") },
      { lv: "senior", q: D("لماذا الروابط المبنية بـ JavaScript فقط ضارة بالزحف؟", "Why are JavaScript-only links bad for crawling?"),
        a: D("<p>الزاحف يتتبع <code>href</code> في عناصر <code>a</code>. أزرار تغيّر <code>location</code> عبر onclick قد لا تُكتشف، فتبقى الصفحات الهدف مجهولة.</p>", "<p>Crawlers follow <code>href</code> on <code>a</code> elements. Buttons that set <code>location</code> in onclick may not be discovered, leaving target pages unknown.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Glossary/SEO", t: D("SEO في مسرد MDN", "SEO in the MDN glossary") },
      { s: "MDN", u: MDN + "meta", t: D("عنصر meta", "The meta element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_head.asp", t: D("عنصر head", "The head element") },
    ],
    quiz: [
      Q("موقع فيه 500 صفحة كلها بعنوان <code>&lt;title&gt;Home&lt;/title&gt;</code>. ما النتيجة الأرجح؟", "A site has 500 pages all titled <code>&lt;title&gt;Home&lt;/title&gt;</code>. Likeliest outcome?",
        [["تحسن الترتيب لتوحيد الكلمات", "better ranking from consistent wording"], ["صعوبة التمييز بين الصفحات في النتائج وفي التبويبات", "pages are hard to tell apart in results and tabs"], ["لا شيء لأن title متجاهل", "nothing, title is ignored"], ["حجب الصفحات تلقائيًا", "pages are automatically blocked"]], 1,
        "العنوان الفريد الوصفي يساعد المحرك والمستخدم على التمييز.", "A unique descriptive title helps both engines and users differentiate pages."),
      Q("أضفت <code>&lt;meta name='robots' content='noindex'&gt;</code> للتجربة ونسيت إزالته بعد النشر. ماذا يحدث؟", "You added <code>&lt;meta name='robots' content='noindex'&gt;</code> for testing and forgot to remove it on release. What happens?",
        [["الصفحة تُفهرس أسرع", "the page indexes faster"], ["تطلب من المحركات عدم فهرسة الصفحة فتختفي من النتائج", "engines are told not to index it, so it drops from results"], ["تتوقف الروابط عن العمل", "links stop working"], ["تتغير لغة الصفحة", "page language changes"]], 1,
        "noindex تعليمات صريحة بعدم الفهرسة.", "noindex is an explicit instruction not to index."),
    ],
  },

  "html-22": {
    deep: [
      { t: D("<video> و<audio>: المصادر والتشغيل التلقائي", "<video> and <audio>: sources and autoplay"),
        html: D(
          "<p>لا تدعم جميع المتصفحات كل الصيغ، لذا نوفّر عدة <code>&lt;source&gt;</code> بترتيب التفضيل مع <code>type</code>، ويختار المتصفح أول ما يقدر على تشغيله. ومحتوى داخل الوسم يُعرض كبديل فقط للمتصفحات القديمة.</p><p>التشغيل التلقائي مقيّد: غالبًا يُسمح فقط إذا كان الفيديو <strong><code>muted</code></strong> (مع <code>playsinline</code> على الجوال). وللإتاحة أضف <code>&lt;track kind='captions'&gt;</code> للترجمة.</p><pre><code>&lt;video controls preload='metadata' poster='p.jpg'&gt;\n  &lt;source src='a.webm' type='video/webm'&gt;\n  &lt;source src='a.mp4' type='video/mp4'&gt;\n  &lt;track kind='captions' src='a.vtt' srclang='en' label='English'&gt;\n&lt;/video&gt;</code></pre>",
          "<p>Browsers do not support every format, so provide several <code>&lt;source&gt;</code> elements in preference order with <code>type</code>; the browser picks the first it can play. Content inside the tag is fallback for very old browsers only.</p><p>Autoplay is restricted: generally allowed only when the video is <strong><code>muted</code></strong> (plus <code>playsinline</code> on mobile). For accessibility add <code>&lt;track kind='captions'&gt;</code>.</p><pre><code>&lt;video controls preload='metadata' poster='p.jpg'&gt;\n  &lt;source src='a.webm' type='video/webm'&gt;\n  &lt;source src='a.mp4' type='video/mp4'&gt;\n  &lt;track kind='captions' src='a.vtt' srclang='en' label='English'&gt;\n&lt;/video&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نستخدم أكثر من <code>source</code>؟", "Why use more than one <code>source</code>?"),
        a: D("<p>لأن دعم الصيغ يختلف، فيختار المتصفح أول صيغة مدعومة، لذا ضع الصيغة المفضلة أولًا.</p>", "<p>Because format support varies; the browser picks the first supported one, so list the preferred format first.</p>") },
      { lv: "junior", q: D("ماذا تفعل خاصية <code>controls</code>؟", "What does the <code>controls</code> attribute do?"),
        a: D("<p>تُظهر واجهة التشغيل الافتراضية (تشغيل، إيقاف، صوت). بدونها لا يرى المستخدم أي وسيلة تحكم.</p>", "<p>It shows the default playback UI (play, pause, volume). Without it the user has no visible control.</p>") },
      { lv: "mid", q: D("لماذا لا يعمل <code>autoplay</code> أحيانًا؟", "Why does <code>autoplay</code> sometimes fail?"),
        a: D("<p>سياسات المتصفح تمنع تشغيل صوت دون تفاعل المستخدم. الحل المعتاد <code>muted autoplay</code> أو بدء التشغيل بعد نقرة.</p>", "<p>Browser policies block audible playback without user interaction. Usual fix: <code>muted autoplay</code> or start playback after a click.</p>") },
      { lv: "senior", q: D("ما الفرق بين <code>preload='none'</code> و<code>'metadata'</code>؟", "Difference between <code>preload='none'</code> and <code>'metadata'</code>?"),
        a: D("<p><code>none</code> لا يحمّل شيئًا ويوفر النطاق الترددي، و<code>metadata</code> يجلب المدة والأبعاد فقط. وهو مجرد تلميح للمتصفح لا أمر ملزم.</p>", "<p><code>none</code> fetches nothing and saves bandwidth; <code>metadata</code> fetches only duration and dimensions. It is a hint, not a command.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "video", t: D("عنصر video", "The video element") },
      { s: "MDN", u: MDN + "audio", t: D("عنصر audio", "The audio element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html5_video.asp", t: D("فيديو HTML", "HTML video") },
    ],
    quiz: [
      Q("فيديو خلفية بـ <code>autoplay</code> يعمل على سطح المكتب لكنه لا يبدأ على الجوال. ما الإضافات الأرجح لإصلاحه؟", "A background video with <code>autoplay</code> works on desktop but not on mobile. Most likely additions to fix it?",
        [["controls فقط", "just controls"], ["muted و playsinline", "muted and playsinline"], ["preload='none'", "preload='none'"], ["download", "download"]], 1,
        "الجوال يشترط الكتم وتشغيلًا داخل الصفحة بدل ملء الشاشة.", "Mobile requires muted playback inline rather than fullscreen."),
      Q("وضعت ملف mp4 فقط في <code>src</code> ومستخدم لا يسمع الصوت بسبب صمم. ما الأنسب لإتاحة المحتوى؟", "You offered only an mp4 in <code>src</code> and a deaf user cannot follow the audio. What best makes it accessible?",
        [["زيادة bitrate", "raise the bitrate"], ["إضافة <code>&lt;track kind='captions'&gt;</code> بملف VTT", "add <code>&lt;track kind='captions'&gt;</code> with a VTT file"], ["إضافة loop", "add loop"], ["إضافة poster", "add a poster"]], 1,
        "ملف الترجمة النصية هو ما يوفر المكافئ المقروء للصوت.", "A captions file provides the readable equivalent of the audio."),
    ],
  },

  "html-23": {
    deep: [
      { t: D("div وspan: آخر خيار لا أول خيار", "div and span: the last resort, not the first"),
        html: D(
          "<p><code>&lt;div&gt;</code> عنصر كتلي عام و<code>&lt;span&gt;</code> عنصر سطري عام، وكلاهما <strong>بلا معنى دلالي</strong>. هما مخصصان للتجميع من أجل CSS أو JavaScript عندما لا يوجد وسم أنسب.</p><p>قبل كتابة <code>div</code> اسأل: هل هو <code>nav</code> أو <code>section</code> أو <code>ul</code> أو <code>button</code>؟ كثرة div المتداخلة ('divitis') تضعف الإتاحة وتضخّم الكود. وspan مناسب لتنسيق جزء نصي صغير أو لوضع <code>lang</code> على كلمة أجنبية.</p><pre><code>&lt;p&gt;Price: &lt;span class='price'&gt;$9&lt;/span&gt; and &lt;span lang='ar'&gt;مجانًا&lt;/span&gt;&lt;/p&gt;</code></pre>",
          "<p><code>&lt;div&gt;</code> is a generic block and <code>&lt;span&gt;</code> a generic inline element; both have <strong>no semantics</strong>. They exist for grouping for CSS or JavaScript when no better tag fits.</p><p>Before writing a <code>div</code> ask: is this a <code>nav</code>, <code>section</code>, <code>ul</code> or <code>button</code>? Excess nesting (\"divitis\") hurts accessibility and bloats code. span suits styling a small text run or marking a foreign word with <code>lang</code>.</p><pre><code>&lt;p&gt;Price: &lt;span class='price'&gt;$9&lt;/span&gt; and &lt;span lang='ar'&gt;مجانًا&lt;/span&gt;&lt;/p&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>div</code> و<code>span</code>؟", "Difference between <code>div</code> and <code>span</code>?"),
        a: D("<p>div كتلي يبدأ سطرًا جديدًا ويأخذ العرض الكامل، وspan سطري يبقى داخل النص. كلاهما بلا دلالة.</p>", "<p>div is block-level, starts a new line and takes full width; span is inline and stays in the text flow. Neither has semantics.</p>") },
      { lv: "junior", q: D("هل يمكن وضع <code>div</code> داخل <code>p</code>؟", "Can a <code>div</code> go inside a <code>p</code>?"),
        a: D("<p>لا؛ المتصفح يغلق الفقرة تلقائيًا عند مصادفة div فتتغير الشجرة عمّا كتبت.</p>", "<p>No. The parser auto-closes the paragraph on meeting a div, so the tree differs from what you wrote.</p>") },
      { lv: "mid", q: D("متى يكون <code>span</code> أفضل من <code>strong</code>؟", "When is <code>span</code> better than <code>strong</code>?"),
        a: D("<p>عندما يكون الهدف شكليًا بحتًا بلا أهمية دلالية. إن كان النص مهمًا فعلًا فاستخدم <code>strong</code>.</p>", "<p>When the goal is purely visual with no semantic importance. If the text really is important, use <code>strong</code>.</p>") },
      { lv: "senior", q: D("كيف تتجنب «divitis» في مكوّن؟", "How do you avoid divitis in a component?"),
        a: D("<p>ابدأ بالعناصر الدلالية، واستخدم CSS Grid/Flex على العنصر نفسه بدل أغلفة إضافية، واحتفظ بـ div حيث تحتاج حاوية حقيقية فقط.</p>", "<p>Start from semantic elements, use CSS Grid/Flex on the element itself instead of wrapper layers, and keep div only where a true container is needed.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "div", t: D("عنصر div", "The div element") },
      { s: "MDN", u: MDN + "span", t: D("عنصر span", "The span element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_blocks.asp", t: D("عناصر كتلية وسطرية", "Block and inline elements") },
    ],
    quiz: [
      Q("كتبت <code>&lt;p&gt;Intro &lt;div&gt;Note&lt;/div&gt; end&lt;/p&gt;</code> وعند فحص DOM وجدت فقرة فارغة إضافية. لماذا؟", "You wrote <code>&lt;p&gt;Intro &lt;div&gt;Note&lt;/div&gt; end&lt;/p&gt;</code> and DevTools shows an extra empty paragraph. Why?",
        [["div يتحول إلى span", "div becomes a span"], ["المحلل يغلق p قبل div، فيصبح الوسم الأخير p يتيمًا", "the parser closes p before div, leaving the final closing tag as an orphan empty p"], ["p لا يقبل نصًا", "p cannot hold text"], ["بسبب CSS", "CSS caused it"]], 1,
        "المحتوى الكتلي يغلق الفقرة ضمنيًا، ووسم </p> المتبقي ينشئ فقرة فارغة.", "Block content implicitly closes the paragraph and the leftover </p> creates an empty one."),
      Q("زرّ مبني كـ <code>&lt;span onclick&gt;</code> داخل نموذج لا يرسله عند Enter. ما التفسير؟", "A <code>&lt;span onclick&gt;</code> used as a form button does not submit on Enter. Why?",
        [["span لا يملك دلالة زر ولا سلوك الإرسال", "span has no button semantics or submit behaviour"], ["Enter معطّل في النماذج", "Enter is disabled in forms"], ["span يحتاج id", "span needs an id"], ["لأن onclick قديم", "onclick is deprecated"]], 0,
        "السلوك الافتراضي للإرسال مرتبط بـ button أو input type=submit.", "Default submit behaviour belongs to button or input type=submit."),
    ],
  },

  "html-24": {
    deep: [
      { t: D("التعليقات: أدوات تطوير لا أسرار", "Comments: a dev tool, not a secret vault"),
        html: D(
          "<p>التعليق <code>&lt;!-- ... --&gt;</code> لا يُعرض لكنه <strong>يُرسل إلى كل زائر</strong> ويظهر في «عرض المصدر». لذلك لا تضع فيه كلمات مرور أو مسارات داخلية أو ملاحظات حساسة.</p><p>تستخدمه لشرح قرار غير بديهي أو لتعطيل جزء مؤقتًا. لا يمكن تداخل التعليقات: أول <code>--&gt;</code> ينهي التعليق مهما كان داخله، فتعليق كتلة يحتوي تعليقًا آخر يكسر الباقي.</p><pre><code>&lt;!-- TODO: replace with &lt;picture&gt; later --&gt;\n&lt;img src='hero.jpg' alt=''&gt;</code></pre>",
          "<p>A comment <code>&lt;!-- ... --&gt;</code> is not rendered but <strong>is sent to every visitor</strong> and visible in view-source. Never put passwords, internal paths or sensitive notes in one.</p><p>Use it to explain a non-obvious decision or to disable a block temporarily. Comments do not nest: the first <code>--&gt;</code> ends it whatever came before, so commenting out a block containing a comment breaks the remainder.</p><pre><code>&lt;!-- TODO: replace with &lt;picture&gt; later --&gt;\n&lt;img src='hero.jpg' alt=''&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("كيف أكتب تعليق HTML؟", "How do you write an HTML comment?"),
        a: D("<p>بين <code>&lt;!--</code> و<code>--&gt;</code>. لا يظهر في الصفحة لكنه يبقى في المصدر.</p>", "<p>Between <code>&lt;!--</code> and <code>--&gt;</code>. It is not shown on the page but stays in the source.</p>") },
      { lv: "junior", q: D("هل التعليقات آمنة لإخفاء معلومات؟", "Are comments safe for hiding information?"),
        a: D("<p>لا. أي زائر يستطيع رؤيتها في مصدر الصفحة، فهي ليست وسيلة حماية. لا تضع أسرارًا أو مفاتيح في التعليقات.</p>", "<p>No. Any visitor can read them in the page source, so they are not protection. Never put secrets or keys in comments.</p>") },
      { lv: "mid", q: D("لماذا يفسد تعليق متداخل الصفحة؟", "Why does a nested comment break the page?"),
        a: D("<p>المحلل ينهي التعليق عند أول <code>--&gt;</code>، فيُعامل ما بعده كترميز عادي ويظهر كنص أو عناصر غير مقصودة.</p>", "<p>The parser ends the comment at the first <code>--&gt;</code>, so what follows is treated as live markup and appears as stray text or elements.</p>") },
      { lv: "senior", q: D("ماذا تفعل أدوات التصغير (minifiers) بالتعليقات؟", "What do minifiers do with comments?"),
        a: D("<p>تحذفها لتقليل الحجم، ما عدا التعليقات الشرطية القديمة أو المعلّمة بقواعد خاصة. لذلك لا تعتمد على تعليق للمنطق.</p>", "<p>They strip them to cut size, except legacy conditional comments or specially marked ones. So never rely on a comment for logic.</p>") },
    ],
    refs: [
      { s: "WHATWG", u: SPEC + "syntax.html#comments", t: D("صياغة التعليقات في المواصفة", "Comment syntax in the spec") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_comments.asp", t: D("تعليقات HTML", "HTML comments") },
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax", t: D("أساسيات صياغة HTML", "Basic HTML syntax") },
    ],
    quiz: [
      Q("علّقت قسمًا كاملًا بـ <code>&lt;!-- ... --&gt;</code> يحتوي في داخله تعليقًا آخر، فظهر نص غريب بعده. السبب؟", "You commented out with <code>&lt;!-- ... --&gt;</code> a block that already contained a comment, and stray text appears after it. Cause?",
        [["المتصفح لا يدعم تعليقًا طويلًا", "long comments unsupported"], ["أول <code>--&gt;</code> أنهى التعليق الخارجي مبكرًا", "the first <code>--&gt;</code> closed the outer comment early"], ["التعليق يحتاج type", "comment needs a type"], ["CSS أظهر النص", "CSS revealed the text"]], 1,
        "التعليقات لا تتداخل.", "Comments do not nest."),
      Q("مراجعة أمنية وجدت <code>&lt;!-- admin: /internal/panel pass=1234 --&gt;</code> في الصفحة العامة. التقييم الصحيح؟", "A security review finds <code>&lt;!-- admin: /internal/panel pass=1234 --&gt;</code> in a public page. Correct assessment?",
        [["آمن لأنه غير معروض", "safe because it is not rendered"], ["تسريب معلومات: يجب إزالته وتغيير كلمة المرور", "an information leak: remove it and rotate the password"], ["آمن إذا استخدمنا HTTPS", "safe with HTTPS"], ["آمن إذا صُغّر الملف", "safe if the file is minified"]], 1,
        "المصدر يصل إلى المتصفح كاملًا؛ HTTPS يحمي النقل لا المحتوى المكشوف للزائر.", "The source reaches the browser intact; HTTPS protects transport, not content shown to the visitor."),
    ],
  },

  "html-25": {
    deep: [
      { t: D("meta الأساسية: charset وviewport وdescription", "Core meta: charset, viewport and description"),
        html: D(
          "<p><code>&lt;meta charset='utf-8'&gt;</code> يجب أن يظهر <strong>ضمن أول 1024 بايت</strong> من الملف، وإلا قد يخمّن المتصفح ترميزًا خاطئًا فتظهر الحروف العربية مشوّهة.</p><p><code>viewport</code> يجعل الجوال يستخدم عرض الجهاز الحقيقي بدل محاكاة 980px. تجنب <code>user-scalable=no</code> فهو يمنع التكبير ويضر الإتاحة.</p><pre><code>&lt;meta charset='utf-8'&gt;\n&lt;meta name='viewport' content='width=device-width, initial-scale=1'&gt;\n&lt;meta name='description' content='...'&gt;\n&lt;meta name='theme-color' content='#0b5fff'&gt;</code></pre>",
          "<p><code>&lt;meta charset='utf-8'&gt;</code> must appear <strong>within the first 1024 bytes</strong> of the file, or the browser may guess the wrong encoding and garble Arabic text.</p><p><code>viewport</code> makes mobile use the real device width instead of emulating 980px. Avoid <code>user-scalable=no</code>; it blocks zoom and harms accessibility.</p><pre><code>&lt;meta charset='utf-8'&gt;\n&lt;meta name='viewport' content='width=device-width, initial-scale=1'&gt;\n&lt;meta name='description' content='...'&gt;\n&lt;meta name='theme-color' content='#0b5fff'&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نكتب <code>charset=utf-8</code>؟", "Why declare <code>charset=utf-8</code>?"),
        a: D("<p>ليقرأ المتصفح النص بالترميز الصحيح، خصوصًا العربية والرموز، فلا تظهر حروف مشوهة.</p>", "<p>So the browser decodes text correctly, especially Arabic and symbols, without garbled characters.</p>") },
      { lv: "junior", q: D("ماذا يفعل وسم viewport؟", "What does the viewport meta do?"),
        a: D("<p>يضبط عرض الصفحة على عرض الجهاز، وهو شرط أساسي لتصميم متجاوب على الجوال.</p>", "<p>It sets page width to the device width, a prerequisite for responsive design on phones.</p>") },
      { lv: "mid", q: D("لماذا لا نستخدم <code>maximum-scale=1</code>؟", "Why avoid <code>maximum-scale=1</code>?"),
        a: D("<p>يمنع المستخدمين ضعاف البصر من تكبير الصفحة، وهو يخالف إرشادات الإتاحة.</p>", "<p>It stops low-vision users from zooming, which violates accessibility guidance.</p>") },
      { lv: "senior", q: D("ما فائدة وسوم Open Graph؟", "What are Open Graph tags for?"),
        a: D("<p>وسوم <code>og:title</code> و<code>og:image</code> وغيرها يقرؤها مواقع المشاركة لبناء بطاقة معاينة عند مشاركة الرابط. لا تؤثر على العرض في الصفحة نفسها.</p>", "<p>Tags like <code>og:title</code> and <code>og:image</code> are read by sharing platforms to build a link preview card. They do not affect the page itself.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "meta", t: D("عنصر meta", "The meta element") },
      { s: "WHATWG", u: SPEC + "semantics.html#the-meta-element", t: D("مواصفة meta", "Spec: the meta element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_responsive.asp", t: D("تصميم متجاوب (viewport)", "Responsive design (viewport)") },
    ],
    quiz: [
      Q("صفحتك العربية تظهر «Ø§Ù„…» بدل النص بعد رفعها للخادم، رغم أنها سليمة محليًا. أرجح إصلاح؟", "Your Arabic page shows garbled text like \"Ø§Ù„…\" after upload but is fine locally. Likeliest fix?",
        [["إضافة dir='rtl' فقط", "just add dir='rtl'"], ["وضع <code>&lt;meta charset='utf-8'&gt;</code> مبكرًا وحفظ الملف UTF-8", "put <code>&lt;meta charset='utf-8'&gt;</code> early and save the file as UTF-8"], ["زيادة font-size", "raise font-size"], ["إضافة lang='en'", "set lang='en'"]], 1,
        "هذا تشوه ترميز ناتج عن قراءة UTF-8 بترميز آخر.", "This is mojibake from reading UTF-8 as another encoding."),
      Q("الموقع يبدو مصغّرًا على الجوال كأنه نسخة سطح مكتب. ما الوسم الناقص؟", "The site looks like a shrunken desktop page on phones. Which tag is missing?",
        [["meta description", "meta description"], ["meta name='viewport' content='width=device-width, initial-scale=1'", "meta name='viewport' content='width=device-width, initial-scale=1'"], ["meta name='robots'", "meta name='robots'"], ["link rel='icon'", "link rel='icon'"]], 1,
        "بدونه يحاكي الجوال عرض 980px تقريبًا.", "Without it phones emulate roughly a 980px layout."),
    ],
  },

  "html-26": {
    deep: [
      { t: D("<select>: القيمة، والخيار الأول، والتجميع", "<select>: value, the placeholder option and grouping"),
        html: D(
          "<p>ما يُرسل مع النموذج هو <code>value</code> الخاص بالخيار المحدد، وإذا حذفته أُرسل <strong>نص الخيار</strong>. لعمل «placeholder» ضع أول خيار بـ <code>value=''</code> مع <code>required</code> على select، فيرفض النموذج الإرسال حتى يختار المستخدم شيئًا فعليًا.</p><p>للتنظيم استخدم <code>&lt;optgroup label&gt;</code>، ولاختيار متعدد <code>multiple</code> مع <code>size</code>. اربط select بـ <code>label</code> كأي حقل.</p><pre><code>&lt;label for='c'&gt;Country&lt;/label&gt;\n&lt;select id='c' name='country' required&gt;\n  &lt;option value=''&gt;Choose...&lt;/option&gt;\n  &lt;option value='eg'&gt;Egypt&lt;/option&gt;\n&lt;/select&gt;</code></pre>",
          "<p>What is submitted is the selected option's <code>value</code>; if omitted, the <strong>option text</strong> is sent. For a \"placeholder\" make the first option <code>value=''</code> and add <code>required</code> on the select, so the form refuses to submit until a real choice is made.</p><p>Organise with <code>&lt;optgroup label&gt;</code>; for multiple picks use <code>multiple</code> with <code>size</code>. Tie a <code>label</code> to select like any control.</p><pre><code>&lt;label for='c'&gt;Country&lt;/label&gt;\n&lt;select id='c' name='country' required&gt;\n  &lt;option value=''&gt;Choose...&lt;/option&gt;\n  &lt;option value='eg'&gt;Egypt&lt;/option&gt;\n&lt;/select&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("كيف أجعل خيارًا محددًا افتراضيًا؟", "How do I preselect an option?"),
        a: D("<p>بإضافة الخاصية المنطقية <code>selected</code> إلى الخيار المطلوب؛ ولا يُحدَّد إلا خيار واحد في القائمة أحادية الاختيار.</p>", "<p>Add the boolean <code>selected</code> attribute to that option; only one can be selected in a single-choice list.</p>") },
      { lv: "junior", q: D("ما الفرق بين نص الخيار وقيمته؟", "Difference between option text and value?"),
        a: D("<p>النص ما يراه المستخدم، والقيمة ما يُرسل إلى الخادم؛ فأبقِ القيم ثابتة حتى لو تُرجمت التسمية.</p>", "<p>Text is what the user sees; value is what gets sent to the server, so keep values stable even if the label is translated.</p>") },
      { lv: "mid", q: D("كيف أفرض اختيارًا فعليًا في select؟", "How do I force a real choice in a select?"),
        a: D("<p>أول option بقيمة فارغة <code>value=''</code> مع <code>required</code> على select، فيُعتبر الفراغ غير صالح.</p>", "<p>Make the first option <code>value=''</code> and put <code>required</code> on the select; empty counts as invalid.</p>") },
      { lv: "senior", q: D("متى أستبدل select بمكوّن مخصص؟", "When would you replace select with a custom widget?"),
        a: D("<p>نادرًا. select الأصلي يوفر إتاحة ولوحة مفاتيح وواجهة جوال مدمجة. المكوّن المخصص يجب أن يعيد تنفيذ role=listbox وإدارة التركيز، لذلك يُبرَّر فقط بحاجات بحث أو تنسيق معقدة.</p>", "<p>Rarely. Native select gives accessibility, keyboard and mobile UI built in. A custom one must reimplement listbox roles and focus management, justified only by search or complex styling needs.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "select", t: D("عنصر select", "The select element") },
      { s: "MDN", u: MDN + "option", t: D("عنصر option", "The option element") },
      { s: "WHATWG", u: SPEC + "form-elements.html#the-select-element", t: D("مواصفة select", "Spec: the select element") },
    ],
    quiz: [
      Q("نموذج يقبل الإرسال والمستخدم لم يختر دولة، فتصل القيمة <code>Choose...</code> إلى الخادم. ما الخطأ في الترميز؟", "A form submits without a country chosen and the server receives <code>Choose...</code>. What is wrong with the markup?",
        [["نقص name", "name is missing"], ["الخيار الأول بلا value فيُرسل نصه، ولا يوجد required", "the first option has no value so its text is sent, and there is no required"], ["select يحتاج type", "select needs a type"], ["الخيار يحتاج id", "the option needs an id"]], 1,
        "بلا value يُستخدم النص؛ استخدم value='' مع required.", "Without value the text is used; use value='' with required."),
      Q("select به <code>multiple</code> ويرسل المستخدم ثلاثة خيارات، لكن الخادم يرى واحدًا فقط. أرجح سبب في الخادم؟", "A select with <code>multiple</code> sends three picks but the server sees one. Likeliest server-side cause?",
        [["المتصفح يرسل واحدًا فقط", "browser sends one only"], ["الخادم يقرأ الاسم كقيمة مفردة بدل مصفوفة (مثل name[] أو getAll)", "the server reads the name as a single value instead of a list (e.g. name[] or getAll)"], ["multiple يحتاج size", "multiple needs size"], ["يجب استخدام optgroup", "optgroup is required"]], 1,
        "المتصفح يرسل زوج name=value لكل خيار؛ على الخادم جمعها.", "The browser sends a name=value pair per option; the server must collect them."),
    ],
  },

  "html-27": {
    deep: [
      { t: D("<textarea>: محتوى لا قيمة وسم", "<textarea>: content, not a value attribute"),
        html: D(
          "<p>على عكس <code>input</code>، القيمة الابتدائية لـ <code>textarea</code> تُكتب <strong>بين الوسمين</strong>، وليس في <code>value</code>. وتُحفظ المسافات وأسطر جديدة، لذا لا تُنسّق الكود بإزاحة داخلها فتصبح جزءًا من النص.</p><p>الحجم: <code>rows</code>/<code>cols</code> أو CSS. التحكم بالتمدد عبر <code>resize</code>. للحدود <code>maxlength</code> و<code>minlength</code>، وللتفاف الأسطر عند الإرسال <code>wrap='hard'</code> مع <code>cols</code>.</p><pre><code>&lt;label for='m'&gt;Message&lt;/label&gt;\n&lt;textarea id='m' name='msg' rows='4' maxlength='500' required&gt;Hello&lt;/textarea&gt;</code></pre>",
          "<p>Unlike <code>input</code>, the initial value of a <code>textarea</code> goes <strong>between the tags</strong>, not in <code>value</code>. Whitespace and newlines are preserved, so never indent the markup inside it or the indent becomes text.</p><p>Size with <code>rows</code>/<code>cols</code> or CSS; control dragging with <code>resize</code>. Limits come from <code>maxlength</code> and <code>minlength</code>, and <code>wrap='hard'</code> with <code>cols</code> inserts line breaks on submit.</p><pre><code>&lt;label for='m'&gt;Message&lt;/label&gt;\n&lt;textarea id='m' name='msg' rows='4' maxlength='500' required&gt;Hello&lt;/textarea&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("كيف أضع نصًا ابتدائيًا في textarea؟", "How do I set initial text in a textarea?"),
        a: D("<p>بكتابته بين وسمي الفتح والإغلاق. خاصية <code>value</code> لا تعمل في HTML.</p>", "<p>Write it between the opening and closing tags. A <code>value</code> attribute does nothing in HTML.</p>") },
      { lv: "junior", q: D("كيف أمنع تغيير حجم textarea؟", "How do I prevent resizing?"),
        a: D("<p>بـ CSS: <code>resize: none</code>، أو <code>vertical</code> لتقييده بالارتفاع فقط.</p>", "<p>With CSS: <code>resize: none</code>, or <code>vertical</code> to allow height only.</p>") },
      { lv: "mid", q: D("لماذا يظهر فراغ غريب قبل نص textarea؟", "Why is there odd leading space in a textarea?"),
        a: D("<p>لأن المسافات وأسطر الإزاحة بين الوسمين جزء من المحتوى. اجعل الوسم والنص على نفس السطر بلا إزاحة.</p>", "<p>Because whitespace and indentation between the tags are content. Keep the text immediately after the opening tag.</p>") },
      { lv: "senior", q: D("كيف تنفّذ عدّاد أحرف يمكن الوصول إليه؟", "How would you build an accessible character counter?"),
        a: D("<p>اربط العدّاد بالحقل عبر <code>aria-describedby</code>، وحدّثه في عنصر <code>aria-live='polite'</code> بشكل غير مزعج (مثلًا عند الاقتراب من الحد)، وأبقِ <code>maxlength</code> الأصلي كحماية.</p>", "<p>Link the counter via <code>aria-describedby</code>, update it in an <code>aria-live='polite'</code> region sparingly (e.g. near the limit), and keep native <code>maxlength</code> as the guard.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "textarea", t: D("عنصر textarea", "The textarea element") },
      { s: "WHATWG", u: SPEC + "form-elements.html#the-textarea-element", t: D("مواصفة textarea", "Spec: the textarea element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_form_elements.asp", t: D("عناصر النماذج", "Form elements") },
    ],
    quiz: [
      Q("كتبت <code>&lt;textarea value='Hi'&gt;&lt;/textarea&gt;</code> ويظهر الحقل فارغًا. ما التصحيح؟", "You wrote <code>&lt;textarea value='Hi'&gt;&lt;/textarea&gt;</code> and the field is empty. Fix?",
        [["إضافة placeholder", "add placeholder"], ["وضع Hi بين الوسمين", "put Hi between the tags"], ["استخدام type='text'", "use type='text'"], ["استخدام rows", "use rows"]], 1,
        "textarea يأخذ قيمته من محتواه.", "textarea takes its value from its content."),
      Q("المستخدمون يشتكون أن النص المحفوظ يبدأ بأربع مسافات. الترميز مُنسّق بإزاحة داخل <code>&lt;textarea&gt;</code>. ما السبب؟", "Users complain saved text starts with four spaces; the markup is indented inside the <code>&lt;textarea&gt;</code>. Cause?",
        [["CSS padding", "CSS padding"], ["المسافات في المحتوى تُحفظ كما هي", "whitespace in content is preserved as-is"], ["maxlength", "maxlength"], ["wrap='soft'", "wrap='soft'"]], 1,
        "textarea يحافظ على المسافات ولا يطبّق طيّ المسافات المعتاد.", "textarea preserves whitespace and skips normal collapsing."),
    ],
  },

  "html-28": {
    deep: [
      { t: D("<details>: تفاعل بلا JavaScript", "<details>: interaction without JavaScript"),
        html: D(
          "<p>العنصر <code>&lt;details&gt;</code> يوفر <strong>طيًّا وفتحًا أصليًا</strong> مع لوحة مفاتيح وإتاحة جاهزة. <code>&lt;summary&gt;</code> هو الابن الأول ويعمل كالزر. الخاصية <code>open</code> تعرضه مفتوحًا.</p><p>الحدث <code>toggle</code> يُطلق عند تغيّر الحالة، وخاصية <code>name</code> الحديثة تجمع عدة details في مجموعة حصرية (فتح واحد يغلق الباقي) مثل الأكورديون. محتوى المغلق يبقى قابلًا للبحث بـ Ctrl+F في المتصفحات الحديثة.</p><pre><code>&lt;details name='faq'&gt;\n  &lt;summary&gt;Refund policy&lt;/summary&gt;\n  &lt;p&gt;30 days.&lt;/p&gt;\n&lt;/details&gt;</code></pre>",
          "<p><code>&lt;details&gt;</code> gives <strong>native expand/collapse</strong> with keyboard and accessibility built in. <code>&lt;summary&gt;</code> is its first child and acts like the button. The <code>open</code> attribute shows it expanded.</p><p>The <code>toggle</code> event fires on state change, and the newer <code>name</code> attribute groups several details exclusively (opening one closes the others), like an accordion. Closed content stays findable with Ctrl+F in modern browsers.</p><pre><code>&lt;details name='faq'&gt;\n  &lt;summary&gt;Refund policy&lt;/summary&gt;\n  &lt;p&gt;30 days.&lt;/p&gt;\n&lt;/details&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("ما وظيفة <code>summary</code>؟", "What does <code>summary</code> do?"),
        a: D("<p>هو العنوان الظاهر دائمًا الذي ينقر عليه المستخدم لفتح أو طي المحتوى.</p>", "<p>It is the always-visible label users click to expand or collapse the content.</p>") },
      { lv: "junior", q: D("كيف أفتح details افتراضيًا؟", "How do I make details open by default?"),
        a: D("<p>أضف الخاصية <code>open</code> إلى <code>details</code>؛ وحذفها يطوي الكتلة من جديد.</p>", "<p>Add the <code>open</code> attribute to <code>details</code>; removing it collapses the block again.</p>") },
      { lv: "mid", q: D("كيف تصنع أكورديون بدون JS؟", "How do you build an accordion without JS?"),
        a: D("<p>عدة <code>details</code> بنفس قيمة <code>name</code> فيُغلق السابق عند فتح الجديد. للمتصفحات الأقدم نستخدم حدث <code>toggle</code> كاحتياط.</p>", "<p>Several <code>details</code> sharing the same <code>name</code>, so opening one closes the previous. For older browsers use the <code>toggle</code> event as a fallback.</p>") },
      { lv: "senior", q: D("ما قيود تحريك فتح وإغلاق details؟", "What limits animating details open/close?"),
        a: D("<p>المحتوى يُزال من التخطيط عند الإغلاق فلا يمكن تحريك height بسهولة. الحلول الحديثة: <code>interpolate-size</code> أو <code>::details-content</code>، أو التحكم عبر JS مع الحفاظ على الدلالة الأصلية.</p>", "<p>Closed content is removed from layout so height is hard to animate. Modern options: <code>interpolate-size</code> or <code>::details-content</code>, or JS control while keeping native semantics.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "details", t: D("عنصر details", "The details element") },
      { s: "MDN", u: MDN + "summary", t: D("عنصر summary", "The summary element") },
      { s: "WHATWG", u: SPEC + "interactive-elements.html#the-details-element", t: D("مواصفة details", "Spec: the details element") },
    ],
    quiz: [
      Q("وضعت <code>&lt;p&gt;</code> قبل <code>&lt;summary&gt;</code> داخل details، ولا يعمل الطي كما تتوقع. لماذا؟", "You put a <code>&lt;p&gt;</code> before <code>&lt;summary&gt;</code> inside details and folding misbehaves. Why?",
        [["summary يجب أن يكون الابن الأول", "summary must be the first child"], ["p ممنوع في details", "p is forbidden in details"], ["يلزم open", "open is required"], ["يلزم role='button'", "role='button' is required"]], 0,
        "ترتيب الأبناء مهم: summary أولًا ثم المحتوى.", "Child order matters: summary first, then content."),
      Q("أكورديون من 5 عناصر details يسمح بفتح عدة عناصر معًا، والمطلوب فتح واحد فقط وبدون JS. التعديل؟", "An accordion of 5 details lets several be open, but you need only one at a time without JS. Change?",
        [["إضافة open للجميع", "add open to all"], ["إعطاء جميعها نفس <code>name</code>", "give them all the same <code>name</code>"], ["تغيير summary إلى button", "change summary to button"], ["إضافة aria-hidden", "add aria-hidden"]], 1,
        "name المشترك ينشئ مجموعة حصرية.", "A shared name creates an exclusive group."),
    ],
  },

  "html-29": {
    deep: [
      { t: D("<iframe>: التضمين والأمان", "<iframe>: embedding and security"),
        html: D(
          "<p>الـ <code>&lt;iframe&gt;</code> يحمّل صفحة كاملة داخل صفحتك، وهذا يعني <strong>تنفيذ كود طرف آخر</strong>. للحد من المخاطر استخدم <code>sandbox</code> الذي يعطّل كل شيء (سكربتات، نماذج، نوافذ) ثم أعد تفعيل الضروري فقط مثل <code>sandbox='allow-scripts'</code>. وتحكم بالصلاحيات عبر <code>allow</code>.</p><p>الموقع المضيّف يمكنه منع تضمين صفحاته بترويسة <code>X-Frame-Options</code> أو <code>Content-Security-Policy: frame-ancestors</code>، لذلك قد تظهر فارغة أو برسالة رفض. أضف <code>title</code> للإتاحة و<code>loading='lazy'</code> للأداء.</p><pre><code>&lt;iframe src='https://example.com/embed' title='Demo' loading='lazy'\n  sandbox='allow-scripts' referrerpolicy='no-referrer'&gt;&lt;/iframe&gt;</code></pre>",
          "<p><code>&lt;iframe&gt;</code> loads a whole page inside yours, which means <strong>running a third party's code</strong>. To limit risk use <code>sandbox</code>, which disables everything (scripts, forms, popups), then re-enable only what is needed, e.g. <code>sandbox='allow-scripts'</code>. Control capabilities with <code>allow</code>.</p><p>The embedded site can forbid framing with the <code>X-Frame-Options</code> header or <code>Content-Security-Policy: frame-ancestors</code>, so it may appear blank or show a refusal. Add a <code>title</code> for accessibility and <code>loading='lazy'</code> for performance.</p><pre><code>&lt;iframe src='https://example.com/embed' title='Demo' loading='lazy'\n  sandbox='allow-scripts' referrerpolicy='no-referrer'&gt;&lt;/iframe&gt;</code></pre>") },
    ],
    interview: [
      { lv: "junior", q: D("لماذا يحتاج iframe إلى <code>title</code>؟", "Why does an iframe need a <code>title</code>?"),
        a: D("<p>ليعرف مستخدم قارئ الشاشة ما محتواه قبل الدخول إليه؛ فبدون عنوان يُعلَن الإطار بلا سياق.</p>", "<p>So screen-reader users know what it contains before entering it. Without a title the frame is announced with no context.</p>") },
      { lv: "junior", q: D("لماذا يظهر iframe فارغًا أحيانًا؟", "Why might an iframe appear blank?"),
        a: D("<p>غالبًا لأن الموقع الهدف يمنع التضمين عبر <code>X-Frame-Options</code> أو <code>frame-ancestors</code>.</p>", "<p>Usually because the target site blocks framing via <code>X-Frame-Options</code> or <code>frame-ancestors</code>.</p>") },
      { lv: "mid", q: D("ماذا يفعل <code>sandbox</code> بدون قيم؟", "What does <code>sandbox</code> with no value do?"),
        a: D("<p>يطبّق أقصى القيود: لا سكربت ولا نماذج ولا نوافذ منبثقة ويعامل المحتوى كأصل فريد. ثم نضيف رموز <code>allow-*</code> للضروري فقط.</p>", "<p>It applies maximum restrictions: no scripts, forms or popups, and treats content as a unique origin. Then add <code>allow-*</code> tokens only as needed.</p>") },
      { lv: "senior", q: D("لماذا الجمع بين <code>allow-scripts</code> و<code>allow-same-origin</code> خطر؟", "Why is combining <code>allow-scripts</code> with <code>allow-same-origin</code> risky?"),
        a: D("<p>إذا كان المحتوى من نفس أصل صفحتك فيستطيع السكربت إزالة سمة sandbox من الإطار نفسه فيلغي الحماية. لا يُجمعان لمحتوى غير موثوق من نفس الأصل.</p>", "<p>If the content shares your origin, its script can remove the sandbox attribute from its own frame and drop the protection. Do not combine them for untrusted same-origin content.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "iframe", t: D("عنصر iframe", "The iframe element") },
      { s: "WHATWG", u: SPEC + "iframe-embed-object.html#the-iframe-element", t: D("مواصفة iframe", "Spec: the iframe element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_iframe.asp", t: D("iframe في HTML", "HTML iframes") },
    ],
    quiz: [
      Q("تضمّن إطارًا لموقع بنكي والمتصفح يعرض رفض الاتصال داخل الإطار. أنت تملك الصفحة المضيفة. أنسب تفسير؟", "You embed a bank site and the frame shows a connection refusal. You own the host page. Best explanation?",
        [["غياب allow-forms", "missing allow-forms"], ["الموقع الهدف يرسل ترويسة تمنع التضمين، ولا تُحل من جانبك", "the target sends a framing-blocking header that you cannot fix on your side"], ["تحتاج loading='eager'", "needs loading='eager'"], ["خطأ في title", "title is wrong"]], 1,
        "الحظر يُفرض من المصدر المُضمَّن عبر ترويسات HTTP.", "The block is enforced by the embedded origin via HTTP headers."),
      Q("تضمّن واجهة طرف ثالث وتريد منها تشغيل سكربتات فقط، دون نماذج أو نوافذ. أي سمة أنسب؟", "You embed a third-party widget that only needs scripts, no forms or popups. Which attribute fits?",
        [["sandbox='allow-scripts'", "sandbox='allow-scripts'"], ["sandbox بدون قيمة", "bare sandbox"], ["allowfullscreen", "allowfullscreen"], ["loading='lazy'", "loading='lazy'"]], 0,
        "نبدأ بتقييد كامل ثم نسمح بما يلزم فقط.", "Start fully restricted then allow only what is needed."),
    ],
  },

  "html-30": {
    deep: [
      { t: D("من الفكرة إلى هيكل صفحة: خطوات المشروع", "From idea to page skeleton: project steps"),
        html: D(
          "<p>ابدأ بالمحتوى لا بالمظهر: اكتب العناوين والنصوص، ثم قرر الأقسام الدلالية. هيكل متين للمشروع:</p><pre><code>&lt;body&gt;\n  &lt;a class='skip' href='#main'&gt;Skip to content&lt;/a&gt;\n  &lt;header&gt;&lt;nav aria-label='Primary'&gt;...&lt;/nav&gt;&lt;/header&gt;\n  &lt;main id='main'&gt;&lt;h1&gt;...&lt;/h1&gt;&lt;section&gt;...&lt;/section&gt;&lt;/main&gt;\n  &lt;footer&gt;...&lt;/footer&gt;\n&lt;/body&gt;</code></pre><p>راجع بعد البناء: h1 واحد، تسلسل عناوين منطقي، <code>alt</code> لكل صورة، <code>label</code> لكل حقل، <code>lang</code> و<code>charset</code> و<code>viewport</code>، وفحص بمدقق HTML وبتنقل لوحة المفاتيح فقط.</p>",
          "<p>Start from content, not looks: write headings and copy, then decide the semantic sections. A solid project skeleton:</p><pre><code>&lt;body&gt;\n  &lt;a class='skip' href='#main'&gt;Skip to content&lt;/a&gt;\n  &lt;header&gt;&lt;nav aria-label='Primary'&gt;...&lt;/nav&gt;&lt;/header&gt;\n  &lt;main id='main'&gt;&lt;h1&gt;...&lt;/h1&gt;&lt;section&gt;...&lt;/section&gt;&lt;/main&gt;\n  &lt;footer&gt;...&lt;/footer&gt;\n&lt;/body&gt;</code></pre><p>After building, check: one h1, logical heading order, <code>alt</code> on every image, <code>label</code> on every field, <code>lang</code>, <code>charset</code> and <code>viewport</code>, then test with an HTML validator and with keyboard-only navigation.</p>") },
      { t: D("قائمة مراجعة قبل التسليم", "A pre-delivery checklist"),
        html: D(
          "<p>اختبر أن كل الروابط تعمل وأن المسارات نسبية صحيحة، وأن الصور لها أبعاد (<code>width</code>/<code>height</code>) لتفادي القفز، وأن النماذج تُرسل بالأسماء الصحيحة، وأن عنوان كل صفحة فريد. وجرّب الصفحة بتكبير 200% وعلى عرض جوال.</p>",
          "<p>Verify every link works and relative paths resolve, images carry <code>width</code>/<code>height</code> to avoid layout shift, forms submit with the right field names, and each page has a unique title. Try the page at 200% zoom and at phone width.</p>") },
    ],
    interview: [
      { lv: "junior", q: D("ما الحد الأدنى لهيكل صفحة HTML صالحة؟", "What is the minimum skeleton of a valid HTML page?"),
        a: D("<p>doctype، و<code>html lang</code>، و<code>head</code> فيه charset وviewport وtitle، ثم <code>body</code> بمحتوى.</p>", "<p>A doctype, <code>html lang</code>, a <code>head</code> with charset, viewport and title, then a <code>body</code> with content.</p>") },
      { lv: "junior", q: D("لماذا نقسم الصفحة بعناصر دلالية؟", "Why split a page with semantic elements?"),
        a: D("<p>لتحسين الإتاحة ومحركات البحث وسهولة الصيانة، فكل جزء يعبّر عن دوره.</p>", "<p>For accessibility, search engines and maintainability: every part states its role.</p>") },
      { lv: "mid", q: D("كيف تنظم ملفات مشروع HTML ثابت؟", "How do you organise a static HTML project?"),
        a: D("<p>مجلدات واضحة (<code>css</code>, <code>js</code>, <code>images</code>)، أسماء ملفات صغيرة بلا مسافات، ومسارات نسبية متسقة، وصفحة <code>index.html</code> في الجذر.</p>", "<p>Clear folders (<code>css</code>, <code>js</code>, <code>images</code>), lowercase file names without spaces, consistent relative paths and an <code>index.html</code> at the root.</p>") },
      { lv: "senior", q: D("كيف تتحقق من جودة المشروع قبل النشر؟", "How do you verify quality before shipping?"),
        a: D("<p>مدقق صلاحية HTML، وفحص إتاحة آلي مثل Lighthouse مع اختبار يدوي بلوحة المفاتيح وقارئ شاشة، وفحص الأداء، وتجربة عدة متصفحات وأحجام شاشة.</p>", "<p>An HTML validator, automated accessibility checks such as Lighthouse plus manual keyboard and screen-reader testing, performance checks, and trying several browsers and screen sizes.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents", t: D("هيكلة مستند HTML", "Document and website structure") },
      { s: "WEB", u: "https://web.dev/learn/html", t: D("دورة تعلم HTML", "Learn HTML") },
      { s: "W3S", u: "https://www.w3schools.com/html/html5_semantic_elements.asp", t: D("العناصر الدلالية", "Semantic elements") },
    ],
    quiz: [
      Q("مراجعة مشروعك أظهرت: لا h1، وثلاثة h1 في صفحة أخرى، وقفزة من h2 إلى h5. ما أولوية الإصلاح الصحيحة؟", "Your review shows: no h1 on one page, three h1 on another, and a jump from h2 to h5. Correct fix priority?",
        [["تجاهلها لأنها شكلية", "ignore, it is cosmetic"], ["إعادة بناء مخطط العناوين: h1 واحد وتسلسل بلا قفز، والتحكم بالحجم عبر CSS", "restructure the outline: one h1, no skipped levels, size via CSS"], ["تحويل العناوين إلى div", "turn headings into div"], ["جعل الكل h1", "make everything h1"]], 1,
        "العناوين تعبّر عن البنية؛ الشكل يُضبط بـ CSS.", "Headings express structure; appearance is set with CSS."),
      Q("بعد النشر، الصور تظهر محليًا لكن تنكسر على الخادم. اسم الملف <code>Hero.JPG</code> والترميز <code>src='hero.jpg'</code>. السبب؟", "After deploy images work locally but break on the server. The file is <code>Hero.JPG</code> and markup says <code>src='hero.jpg'</code>. Cause?",
        [["الخادم لا يدعم JPG", "server lacks JPG support"], ["أنظمة ملفات الخادم تفرّق بين الأحرف الكبيرة والصغيرة", "server file systems are case-sensitive"], ["نقص alt", "missing alt"], ["نقص viewport", "missing viewport"]], 1,
        "اعتمد أسماء صغيرة متسقة لتجنب هذا الفرق بين البيئات.", "Use consistent lowercase names to avoid this environment difference."),
    ],
  },
};
