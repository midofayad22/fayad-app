// Deep-dive layer for the HTML track, lessons 02-15 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const MDN = "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/";

export const DEEP = {
  "html-02": {
    deep: [
      { t: D("لماذا يهم ترتيب head وbody؟", "Why the head/body split matters"),
        html: D(
          `<p>العنصر <code>&lt;head&gt;</code> يحمل بيانات <strong>عن</strong> الصفحة لا تظهر فيها: الترميز، العنوان، الأنماط، وصف البحث. أما <code>&lt;body&gt;</code> فهو ما يراه الزائر. أهم سطرين في الرأس هما <code>meta charset</code> و<code>meta viewport</code>؛ الأول يمنع تشوّه الحروف العربية، والثاني يجعل الصفحة تتكيف مع الجوال.</p><pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang=&quot;ar&quot; dir=&quot;rtl&quot;&gt;
&lt;head&gt;
  &lt;meta charset=&quot;utf-8&quot;&gt;
  &lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1&quot;&gt;
  &lt;title&gt;صفحتي&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;...&lt;/body&gt;
&lt;/html&gt;</code></pre><p>يجب أن يظهر ترميز الحروف ضمن أول 1024 بايت من الملف، لذا ضعه أول شيء في الرأس.</p>`,
          `<p>The <code>&lt;head&gt;</code> holds data <strong>about</strong> the page that is not shown in it: encoding, title, styles, search description. The <code>&lt;body&gt;</code> is what the visitor sees. The two most important head lines are <code>meta charset</code> and <code>meta viewport</code>: the first prevents garbled Arabic text, the second lets the page adapt to phones.</p><pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang=&quot;ar&quot; dir=&quot;rtl&quot;&gt;
&lt;head&gt;
  &lt;meta charset=&quot;utf-8&quot;&gt;
  &lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1&quot;&gt;
  &lt;title&gt;My page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;...&lt;/body&gt;
&lt;/html&gt;</code></pre><p>The encoding declaration must appear within the first 1024 bytes of the file, so put it first in the head.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما وظيفة وسم <code>&lt;title&gt;</code>؟", "What does the <code>&lt;title&gt;</code> element do?"),
        a: D("<p>يحدد عنوان التبويب ونتيجة البحث والمفضلة وما يقرؤه قارئ الشاشة أولًا. يجب أن يكون فريدًا ووصفيًا لكل صفحة.</p>", "<p>It sets the tab title, search result title, bookmark name and what a screen reader announces first. It should be unique and descriptive per page.</p>") },
      { lv: "junior", q: D("لماذا نضيف <code>lang</code> على <code>&lt;html&gt;</code>؟", "Why add <code>lang</code> to <code>&lt;html&gt;</code>?"),
        a: D("<p>ليختار قارئ الشاشة النطق الصحيح، ويقترح المتصفح الترجمة وتدقيق الإملاء المناسب، ولتحسين فهرسة البحث.</p>", "<p>So screen readers choose the right pronunciation, browsers offer correct translation and spell-checking, and search engines index the language properly.</p>") },
      { lv: "mid", q: D("ماذا يفعل <code>meta viewport</code>؟", "What does <code>meta viewport</code> do?"),
        a: D("<p>بدونه تفترض متصفحات الجوال عرضًا افتراضيًا نحو 980 بكسل ثم تصغّر الصفحة. مع <code>width=device-width</code> يطابق عرض التخطيط عرض الشاشة الفعلي فتعمل media queries كما هو متوقع.</p>", "<p>Without it, mobile browsers assume a layout width around 980px and shrink the page. With <code>width=device-width</code> the layout width equals the real screen width so media queries behave as expected.</p>") },
      { lv: "senior", q: D("أين تضع وسوم <code>script</code> ولماذا؟ وما <code>defer</code>؟", "Where do you place <code>script</code> tags and why? What is <code>defer</code>?"),
        a: D("<p>السكربت العادي يوقف تحليل HTML أثناء تنزيله وتنفيذه. <code>defer</code> ينزّله بالتوازي وينفذه بعد اكتمال التحليل وبالترتيب، فيمكن وضعه في الرأس بأمان. <code>async</code> ينفذ فور الجاهزية دون ضمان ترتيب.</p>", "<p>A classic script blocks HTML parsing while it downloads and runs. <code>defer</code> downloads in parallel and runs after parsing finishes, in order, so it is safe in the head. <code>async</code> runs as soon as ready with no order guarantee.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "head", t: D("عنصر head", "The head element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/semantics.html", t: D("مواصفة: الجذر والبيانات الوصفية", "Spec: document element and metadata") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_basic.asp", t: D("أساسيات HTML", "HTML basics") },
    ],
    quiz: [
      Q("تظهر الحروف العربية في صفحتك كرموز غريبة مثل «Ø§Ù„». الملف محفوظ بترميز UTF-8. ما السبب الأرجح؟", "Arabic text on your page shows as junk like \"Ø§Ù„\". The file is saved as UTF-8. Most likely cause?",
        [["ملف CSS لا يحدد الخط", "The CSS file does not set a font"], ["غياب <meta charset=\"utf-8\"> أو وروده متأخرًا فيخمّن المتصفح ترميزًا آخر", "Missing or late <meta charset=\"utf-8\"> so the browser guesses another encoding"], ["الوسم lang=\"ar\" ناقص", "lang=\"ar\" is missing"], ["الصفحة تحتاج dir=\"rtl\"", "The page needs dir=\"rtl\""]], 1,
        "المتصفح يفك الترميز حسب إعلان الصفحة أو التخمين؛ UTF-8 المقروء كـ Latin-1 ينتج هذا الشكل. dir وlang لا يغيّران الترميز.",
        "The browser decodes using the declared or guessed encoding; UTF-8 read as Latin-1 yields exactly this. dir and lang do not change decoding."),
      Q("صفحتك تبدو مصغّرة جدًا على الجوال وكأنها نسخة سطح مكتب مضغوطة رغم وجود media queries. ما الإصلاح؟", "Your page looks like a tiny shrunk desktop version on phones despite media queries. What is the fix?",
        [["إضافة overflow-x: hidden إلى body", "Add overflow-x: hidden to body"], ["تكبير حجم الخط الأساسي", "Increase the base font size"], ["إضافة meta viewport بقيمة width=device-width, initial-scale=1", "Add a meta viewport with width=device-width, initial-scale=1"], ["نقل الأنماط إلى نهاية body", "Move styles to the end of body"]], 2,
        "بلا viewport يستخدم الجوال عرض تخطيط افتراضيًا كبيرًا فلا تنطبق استعلامات العرض الصغير.",
        "Without a viewport meta, phones use a large default layout width so small-width queries never match."),
    ],
  },

  "html-03": {
    deep: [
      { t: D("العنصر ليس الوسم", "An element is not a tag"),
        html: D(
          `<p>الوسم هو النص <code>&lt;p&gt;</code> أو <code>&lt;/p&gt;</code>. أما <strong>العنصر</strong> فهو الوسم الافتتاحي مع المحتوى والوسم الختامي معًا. بعض العناصر <strong>فارغة (void)</strong> مثل <code>br</code> و<code>img</code> و<code>input</code> ولا تقبل محتوى ولا وسمًا ختاميًا.</p><p>كذلك تنقسم العناصر تاريخيًا إلى كتلية وسطرية، لكن المواصفة الحديثة تصنفها بحسب <em>فئات المحتوى</em> (flow, phrasing...) التي تحدد من يجوز أن يحتوي من. مثال شائع للخطأ: وضع <code>div</code> داخل <code>p</code>؛ المتصفح يغلق الفقرة تلقائيًا قبل الـ div فتنكسر بنيتك.</p><pre><code>&lt;p&gt;نص &lt;div&gt;صندوق&lt;/div&gt;&lt;/p&gt;
&lt;!-- يصبح: p, div, ثم p فارغة --&gt;</code></pre>`,
          `<p>A tag is the text <code>&lt;p&gt;</code> or <code>&lt;/p&gt;</code>. An <strong>element</strong> is the opening tag, the content and the closing tag together. Some elements are <strong>void</strong> such as <code>br</code>, <code>img</code> and <code>input</code>: they take no content and no closing tag.</p><p>Historically elements were split into block and inline, but the modern spec uses <em>content categories</em> (flow, phrasing...) to say what may contain what. A common mistake is putting a <code>div</code> inside a <code>p</code>; the parser auto-closes the paragraph before the div and breaks your structure.</p><pre><code>&lt;p&gt;text &lt;div&gt;box&lt;/div&gt;&lt;/p&gt;
&lt;!-- becomes: p, div, then an empty p --&gt;</code></pre>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين الوسم والعنصر؟", "What is the difference between a tag and an element?"),
        a: D("<p>الوسم علامة افتتاح أو إغلاق فقط، والعنصر يشمل الوسمين والمحتوى وكل ما بينهما.</p>", "<p>A tag is just the opening or closing marker; the element includes both tags and everything between them.</p>") },
      { lv: "junior", q: D("اذكر ثلاثة عناصر فارغة.", "Name three void elements."),
        a: D("<p><code>br</code>, <code>img</code>, <code>input</code> (وأيضًا <code>hr</code>, <code>meta</code>, <code>link</code>). لا تُكتب لها وسوم ختامية.</p>", "<p><code>br</code>, <code>img</code>, <code>input</code> (also <code>hr</code>, <code>meta</code>, <code>link</code>). They never get a closing tag.</p>") },
      { lv: "mid", q: D("لماذا لا يجوز وضع <code>&lt;div&gt;</code> داخل <code>&lt;p&gt;</code>؟", "Why can't a <code>&lt;div&gt;</code> go inside a <code>&lt;p&gt;</code>?"),
        a: D("<p><code>p</code> تقبل محتوى عباريًّا (phrasing) فقط، ووسم div يغلقها ضمنيًا في خوارزمية التحليل، فتحصل على DOM مختلف عن مصدرك.</p>", "<p><code>p</code> accepts only phrasing content, and a div start tag implicitly closes it in the parsing algorithm, so the DOM differs from your source.</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>div</code> و<code>span</code>؟ ومتى تستخدمهما؟", "What is the difference between <code>div</code> and <code>span</code>? When to use them?"),
        a: D("<p>كلاهما بلا معنى دلالي. <code>div</code> حاوية للتجميع على مستوى التدفق، و<code>span</code> للتجميع داخل النص. استخدمهما فقط حين لا يوجد عنصر دلالي مناسب، لأجل CSS أو JS.</p>", "<p>Both carry no meaning. <code>div</code> groups flow content, <code>span</code> groups text inside a line. Use them only when no semantic element fits, for CSS or JS hooks.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element", t: D("مرجع عناصر HTML", "HTML elements reference") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/syntax.html", t: D("مواصفة: صياغة HTML", "Spec: HTML syntax") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_elements.asp", t: D("عناصر HTML", "HTML elements") },
    ],
    quiz: [
      Q("كتبت <code>&lt;p&gt;مرحبا &lt;ul&gt;&lt;li&gt;أ&lt;/li&gt;&lt;/ul&gt;&lt;/p&gt;</code> فظهرت مسافة زائدة تحت القائمة وتغيّرت أنماط p. لماذا؟", "You wrote <code>&lt;p&gt;Hello &lt;ul&gt;&lt;li&gt;a&lt;/li&gt;&lt;/ul&gt;&lt;/p&gt;</code> and got an extra gap below the list. Why?",
        [["ul لا تعمل داخل أي عنصر", "ul never works inside anything"], ["المتصفح أغلق p قبل ul ثم أنشأ p فارغة عند وسم الإغلاق الزائد", "The parser closed p before ul, then created an empty p at the stray closing tag"], ["li تحتاج وسمًا ختاميًا خاصًا", "li needs a special closing tag"], ["هذا خطأ في CSS فقط", "It is purely a CSS bug"]], 1,
        "ul ليست محتوى عباريًا فتغلق p ضمنيًا، ووسم </p> المتبقي ينتج فقرة فارغة.",
        "ul is not phrasing content so it implicitly closes p, and the leftover </p> yields an empty paragraph."),
      Q("أيّ مما يلي صحيح لعنصر فارغ؟", "Which is correct for a void element?",
        [["<br></br>", "<br></br>"], ["<img src=\"a.png\">", "<img src=\"a.png\">"], ["<input>نص</input>", "<input>text</input>"], ["<hr>...</hr>", "<hr>...</hr>"]], 1,
        "العناصر الفارغة لا محتوى لها ولا وسم إغلاق؛ </br> ينتج br إضافيًا في التحليل.",
        "Void elements have no content or end tag; a stray </br> is even parsed as an extra br."),
    ],
  },

  "html-04": {
    deep: [
      { t: D("أنواع السمات: عامة، خاصة، منطقية", "Attribute kinds: global, specific, boolean"),
        html: D(
          `<p>السمات العامة مثل <code>id</code> و<code>class</code> و<code>lang</code> و<code>hidden</code> و<code>title</code> تعمل على أي عنصر. أما <code>href</code> و<code>src</code> و<code>alt</code> فمرتبطة بعناصر معينة. وهناك سمات <strong>منطقية</strong>: وجودها يعني «صحيح» بغض النظر عن القيمة.</p><pre><code>&lt;input disabled&gt;
&lt;input disabled=&quot;false&quot;&gt; &lt;!-- ما زال معطّلًا! --&gt;</code></pre><p>لإلغاء التعطيل احذف السمة كليًا. أيضًا يجب أن يكون <code>id</code> فريدًا في الصفحة، بينما <code>class</code> تتكرر وتقبل عدة قيم مفصولة بمسافات. وتسمح السمات <code>data-*</code> بتخزين بيانات خاصة بتطبيقك دون ابتكار سمات غير صالحة.</p>`,
          `<p>Global attributes like <code>id</code>, <code>class</code>, <code>lang</code>, <code>hidden</code> and <code>title</code> work on any element. <code>href</code>, <code>src</code> and <code>alt</code> belong to specific elements. There are also <strong>boolean</strong> attributes: their presence means true regardless of value.</p><pre><code>&lt;input disabled&gt;
&lt;input disabled=&quot;false&quot;&gt; &lt;!-- still disabled! --&gt;</code></pre><p>To enable it, remove the attribute entirely. Also, <code>id</code> must be unique per page while <code>class</code> repeats and accepts several space-separated values. <code>data-*</code> attributes let you store app-specific data without inventing invalid attributes.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>id</code> و<code>class</code>؟", "What is the difference between <code>id</code> and <code>class</code>?"),
        a: D("<p><code>id</code> فريد لعنصر واحد ويصلح للروابط الداخلية و<code>label for</code>. <code>class</code> يمكن مشاركته بين عناصر كثيرة وللعنصر الواحد عدة فئات.</p>", "<p><code>id</code> is unique to one element and serves fragment links and <code>label for</code>. <code>class</code> is shared across many elements and one element can have several.</p>") },
      { lv: "junior", q: D("هل يجب وضع علامات اقتباس حول قيم السمات؟", "Must attribute values be quoted?"),
        a: D("<p>ليس دائمًا تقنيًا، لكن القيمة التي تحوي مسافة تنكسر بدونها. اعتمد الاقتباس دائمًا للاتساق والأمان.</p>", "<p>Not always technically, but a value containing a space breaks without quotes. Always quote for consistency and safety.</p>") },
      { lv: "mid", q: D("ماذا تفعل <code>data-*</code> وكيف تقرؤها بـ JS؟", "What are <code>data-*</code> attributes and how do you read them in JS?"),
        a: D("<p>سمات مخصصة صالحة. <code>data-user-id</code> تُقرأ عبر <code>el.dataset.userId</code> (تحويل kebab إلى camelCase). القيم دائمًا نصوص.</p>", "<p>Valid custom attributes. <code>data-user-id</code> is read via <code>el.dataset.userId</code> (kebab to camelCase). Values are always strings.</p>") },
      { lv: "senior", q: D("ما الفرق بين السمة (attribute) والخاصية (property)؟", "What is the difference between an attribute and a property?"),
        a: D("<p>السمة هي ما في ترميز HTML وتمثل القيمة الابتدائية، والخاصية هي الحالة الحية في كائن DOM. مثلًا <code>value</code> على input: تغيير ما يكتبه المستخدم يغيّر الخاصية لا السمة، بينما <code>getAttribute</code> يعيد القيمة الأصلية.</p>", "<p>An attribute is what is in the markup and gives the initial value; a property is the live state on the DOM object. For an input's <code>value</code>, user typing changes the property, not the attribute, while <code>getAttribute</code> returns the original.</p>") },
    ],
    refs: [
      { s: "MDN", u: "https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes", t: D("السمات العامة", "Global attributes") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/dom.html", t: D("مواصفة: نموذج مستند HTML والسمات العامة", "Spec: DOM and global attributes") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_attributes.asp", t: D("سمات HTML", "HTML attributes") },
    ],
    quiz: [
      Q("زر عليه <code>disabled=\"false\"</code> وبقي معطّلًا. كيف تفعّله من الترميز؟", "A button has <code>disabled=\"false\"</code> yet stays disabled. How do you enable it in markup?",
        [["disabled=\"0\"", "disabled=\"0\""], ["disabled=\"no\"", "disabled=\"no\""], ["حذف السمة بالكامل", "Remove the attribute entirely"], ["disabled=\"\" فارغة", "disabled=\"\" empty"]], 2,
        "السمة المنطقية تعني التفعيل بمجرد وجودها، أيًّا كانت قيمتها.",
        "A boolean attribute is on whenever present, whatever its value."),
      Q("لديك قسمان بنفس <code>id=\"box\"</code> ويشير <code>#box</code> في الرابط إلى القسم الأول فقط، وCSS يستهدف الأول والثاني معًا. ما أفضل علاج؟", "Two sections share <code>id=\"box\"</code>; the <code>#box</code> link jumps to the first only. What is the best fix?",
        [["جعل الـ id فريدًا واستخدام class للتنسيق المشترك", "Make ids unique and use a class for shared styling"], ["إضافة سمة name", "Add a name attribute"], ["استعمال id بحروف كبيرة", "Use an uppercase id"], ["لا حاجة لتغيير شيء", "Nothing to change"]], 0,
        "id مكرر غير صالح وسلوكه يعتمد على المتصفح؛ الفئات هي أداة المشاركة.",
        "Duplicate ids are invalid and browser-dependent; classes are the sharing tool."),
    ],
  },

  "html-05": {
    deep: [
      { t: D("العناوين مخطط الصفحة لا حجم الخط", "Headings are an outline, not font sizes"),
        html: D(
          `<p>مستخدمو قارئات الشاشة يتنقلون بين العناوين كقائمة محتويات. لذا اختر المستوى حسب <strong>الهرمية</strong> لا حسب الحجم المرغوب: <code>h1</code> لموضوع الصفحة، ثم <code>h2</code> للأقسام، ثم <code>h3</code> للأقسام الفرعية دون تخطي مستوى. غيّر المظهر بـ CSS.</p><pre><code>&lt;h1&gt;دليل الطبخ&lt;/h1&gt;
  &lt;h2&gt;المقبلات&lt;/h2&gt;
    &lt;h3&gt;حمص&lt;/h3&gt;
  &lt;h2&gt;الحلويات&lt;/h2&gt;</code></pre><p>خوارزمية «مخطط المستند» ضمن العناصر القسمية لم تُنفَّذ في المتصفحات، فلا تعتمد على تداخل <code>section</code> لإعادة ترقيم المستويات.</p>`,
          `<p>Screen-reader users jump between headings as a table of contents. So pick the level by <strong>hierarchy</strong>, not desired size: <code>h1</code> for the page topic, <code>h2</code> for sections, <code>h3</code> for subsections, never skipping a level. Change the look with CSS.</p><pre><code>&lt;h1&gt;Cooking guide&lt;/h1&gt;
  &lt;h2&gt;Starters&lt;/h2&gt;
    &lt;h3&gt;Hummus&lt;/h3&gt;
  &lt;h2&gt;Desserts&lt;/h2&gt;</code></pre><p>The "document outline" algorithm for sectioning elements was never implemented by browsers, so do not rely on nested <code>section</code> to renumber levels.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("كم عنصر <code>h1</code> يجب أن يكون في الصفحة؟", "How many <code>h1</code> elements should a page have?"),
        a: D("<p>الممارسة الأفضل واحد يصف موضوع الصفحة. المواصفة لا تمنع أكثر، لكن الوضوح لقارئات الشاشة ومحركات البحث يفضّل واحدًا.</p>", "<p>Best practice is one describing the page topic. The spec does not forbid more, but clarity for screen readers and search favours one.</p>") },
      { lv: "junior", q: D("هل يجوز استخدام h4 لأنه بخط أصغر؟", "Can I use h4 because it has a smaller font?"),
        a: D("<p>لا. الحجم شأن CSS. استخدام المستوى الخطأ يكسر الهرمية ويربك التنقل.</p>", "<p>No. Size is CSS's job. Using the wrong level breaks the hierarchy and confuses navigation.</p>") },
      { lv: "mid", q: D("كيف تدقق في تسلسل العناوين؟", "How do you audit heading order?"),
        a: D("<p>أدوات التطوير (شجرة الوصول)، إضافات مثل HeadingsMap، أو Lighthouse الذي يبلغ عن ترتيب غير تنازلي. وجرّب التنقل بقارئ شاشة.</p>", "<p>Dev tools accessibility tree, extensions like HeadingsMap, or Lighthouse flagging out-of-order headings. Also try navigating with a screen reader.</p>") },
      { lv: "senior", q: D("كيف تجعل عنوانًا يبدو كبيرًا دون أن يكون عنوانًا دلاليًا، والعكس؟", "How do you make something look like a heading without being one, and vice versa?"),
        a: D("<p>نص زخرفي: استخدم <code>p</code> أو <code>div</code> مع class. وعنوان بصري صغير: استخدم المستوى الصحيح ثم صغّر خطه بـ CSS. وللتبديل الدلالي يمكن <code>role=\"heading\" aria-level</code> لكن العنصر الأصلي أفضل.</p>", "<p>Decorative text: use <code>p</code> or <code>div</code> with a class. A visually small heading: use the correct level and shrink it with CSS. <code>role=\"heading\" aria-level</code> exists, but the native element is better.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "Heading_Elements", t: D("عناصر العناوين", "Heading elements") },
      { s: "WEB", u: "https://web.dev/learn/html/headings-and-sections", t: D("العناوين والأقسام (web.dev)", "Headings and sections (web.dev)") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_headings.asp", t: D("عناوين HTML", "HTML headings") },
    ],
    quiz: [
      Q("صفحة فيها h1 ثم h4 مباشرة لأن تصميمك يحتاج خطًا صغيرًا. ما المشكلة وما الحل؟", "A page has h1 followed directly by h4 because the design needs a small font. What is wrong and the fix?",
        [["لا مشكلة", "No problem"], ["تخطي المستويات يضعف التنقل؛ استخدم h2 ثم صغّره بـ CSS", "Skipping levels hurts navigation; use h2 and shrink it with CSS"], ["استبدلها بـ b", "Replace with b"], ["استعمل h1 للجميع", "Use h1 for everything"]], 1,
        "المستوى يعبّر عن البنية والمظهر يُضبط بـ CSS.",
        "The level expresses structure; appearance is set by CSS."),
      Q("قارئ شاشة يعرض قائمة عناوين صفحتك فيجد «ابدأ الآن» و«المزيد» و«اضغط هنا» فقط. ما أفضل تحسين؟", "A screen reader lists your headings and finds only \"Start now\", \"More\", \"Click here\". Best improvement?",
        [["حذف كل العناوين", "Delete all headings"], ["تحويلها إلى div", "Turn them into div"], ["جعلها أكبر", "Make them bigger"], ["كتابة عناوين وصفية تلخص محتوى كل قسم", "Write descriptive headings summarising each section"]], 3,
        "العناوين تُقرأ خارج سياقها، فيجب أن تكون ذات معنى بذاتها.",
        "Headings are read out of context, so they must make sense alone."),
    ],
  },

  "html-06": {
    deep: [
      { t: D("المسافات والأسطر داخل الفقرة", "Whitespace and line breaks inside a paragraph"),
        html: D(
          `<p>المتصفح <strong>يطوي المسافات</strong>: أي عدد من المسافات والأسطر الجديدة في المصدر يصبح مسافة واحدة. لذلك الضغط على Enter في الملف لا ينشئ فقرة جديدة. الفقرة الجديدة تتطلب عنصر <code>p</code> جديدًا، و<code>br</code> فقط لفواصل أسطر هي جزء من المحتوى كعنوان بريدي أو بيت شعر.</p><pre><code>&lt;p&gt;الشارع الأول&lt;br&gt;المدينة&lt;/p&gt;
&lt;pre&gt;سطر   يحافظ
   على المسافات&lt;/pre&gt;</code></pre><p>استخدام <code>br</code> المتكرر لصنع فراغات سيئ؛ استخدم الهوامش في CSS. والخط الأفقي <code>hr</code> يمثل انتقالًا موضوعيًا لا خطًا زخرفيًا فحسب.</p>`,
          `<p>Browsers <strong>collapse whitespace</strong>: any run of spaces and newlines in the source becomes one space. That is why pressing Enter in the file does not create a new paragraph. A new paragraph needs a new <code>p</code> element, and <code>br</code> is only for line breaks that are part of the content, like a postal address or a line of poetry.</p><pre><code>&lt;p&gt;First street&lt;br&gt;City&lt;/p&gt;
&lt;pre&gt;line   keeps
   its spaces&lt;/pre&gt;</code></pre><p>Stacking <code>br</code> to create gaps is poor practice; use CSS margins. The <code>hr</code> element marks a thematic break, not just a decorative line.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا لا تظهر الأسطر الجديدة التي كتبتها في المصدر؟", "Why don't line breaks I typed in the source show up?"),
        a: D("<p>لأن HTML تطوي المسافات البيضاء. استخدم <code>p</code> لفقرات جديدة أو <code>br</code> لفاصل سطر.</p>", "<p>HTML collapses whitespace. Use <code>p</code> for new paragraphs or <code>br</code> for a line break.</p>") },
      { lv: "junior", q: D("متى يناسب <code>br</code>؟", "When is <code>br</code> appropriate?"),
        a: D("<p>حين يكون السطر الجديد جزءًا من المعنى: عنوان، قصيدة، توقيع. ليس للتباعد.</p>", "<p>When the break is part of the meaning: an address, a poem, a signature. Not for spacing.</p>") },
      { lv: "mid", q: D("ما وظيفة <code>pre</code>؟", "What does <code>pre</code> do?"),
        a: D("<p>يحافظ على المسافات والأسطر كما كتبت ويستخدم خطًا أحادي المسافة عادة. مناسب للشيفرة والنص المنسق. تذكر escaping للرموز <code>&lt;</code>.</p>", "<p>It preserves spaces and newlines as written and typically uses a monospace font. Good for code and preformatted text. Remember to escape <code>&lt;</code>.</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>blockquote</code> و<code>q</code>؟", "What is the difference between <code>blockquote</code> and <code>q</code>?"),
        a: D("<p><code>blockquote</code> اقتباس طويل منفصل ككتلة، و<code>q</code> اقتباس قصير داخل السطر يضيف المتصفح علامات اقتباسه. كلاهما يقبل <code>cite</code> لعنوان المصدر.</p>", "<p><code>blockquote</code> is a long standalone quotation; <code>q</code> is a short inline quote where the browser adds quote marks. Both accept <code>cite</code> for the source URL.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "p", t: D("عنصر الفقرة p", "The p element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/grouping-content.html", t: D("مواصفة: عناصر تجميع المحتوى", "Spec: grouping content") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_paragraphs.asp", t: D("فقرات HTML", "HTML paragraphs") },
    ],
    quiz: [
      Q("كتبت عنوانًا من ثلاثة أسطر داخل <code>p</code> في المصدر لكنه يظهر سطرًا واحدًا. أفضل حل دلاليًا؟", "You typed a three-line address in one <code>p</code> but it renders as one line. Best semantic fix?",
        [["فصل الأسطر بـ <br> داخل نفس الفقرة", "Separate lines with <br> inside the same paragraph"], ["إضافة 10 مسافات", "Add ten spaces"], ["استعمال &nbsp; كثيرة", "Use many &nbsp;"], ["تحويلها إلى h1", "Turn it into h1"]], 0,
        "السطر الجديد جزء من محتوى العنوان، وهو الاستخدام الصحيح لـ br.",
        "The line break is part of the address content, the correct use of br."),
      Q("<code>pre</code> تعرض كودًا فيه <code>&lt;div&gt;</code> لكن يظهر فراغ ولا يظهر الوسم. ما السبب؟", "A <code>pre</code> block with <code>&lt;div&gt;</code> inside shows nothing where the tag text should be. Why?",
        [["pre تحذف الوسوم", "pre deletes tags"], ["CSS يخفيه", "CSS hides it"], ["المتصفح فسّره وسمًا حقيقيًا؛ يجب كتابته &lt;div&gt;", "The browser parsed it as a real tag; it must be written &lt;div&gt;"], ["يحتاج وسم code فقط", "It only needs a code tag"]], 2,
        "pre تحفظ المسافات لا تعطّل التحليل؛ الرموز الخاصة تُهرَّب.",
        "pre preserves whitespace but does not stop parsing; special characters must be escaped."),
    ],
  },

  "html-07": {
    deep: [
      { t: D("strong وem مقابل b وi", "strong and em versus b and i"),
        html: D(
          `<p>العناصر الدلالية تحمل <strong>معنى</strong>: <code>strong</code> أهمية عالية، <code>em</code> تشديد نبرة، <code>mark</code> تظليل لصلة بالسياق، <code>del</code>/<code>ins</code> حذف وإضافة، <code>code</code> شيفرة، <code>abbr</code> اختصار. أما <code>b</code> و<code>i</code> فهما للمظهر مع معنى ثانوي: كلمة أجنبية أو اسم منتج دون أهمية إضافية.</p><pre><code>&lt;p&gt;&lt;strong&gt;تحذير:&lt;/strong&gt; لا تلمس السلك.&lt;/p&gt;
&lt;p&gt;أحبّ &lt;em&gt;هذا&lt;/em&gt; الكتاب.&lt;/p&gt;
&lt;p&gt;كلمة &lt;i lang=&quot;en&quot;&gt;serendipity&lt;/i&gt;.&lt;/p&gt;</code></pre><p>قارئ الشاشة قد يغيّر النبرة عند <code>em</code>، لكن اختيارك يجب أن يعتمد على المعنى لا على الخط المائل أو العريض الافتراضي.</p>`,
          `<p>Semantic elements carry <strong>meaning</strong>: <code>strong</code> strong importance, <code>em</code> stress emphasis, <code>mark</code> contextual highlighting, <code>del</code>/<code>ins</code> removal and addition, <code>code</code> source code, <code>abbr</code> abbreviation. <code>b</code> and <code>i</code> are stylistic with a secondary meaning: a foreign term or product name with no extra importance.</p><pre><code>&lt;p&gt;&lt;strong&gt;Warning:&lt;/strong&gt; do not touch the wire.&lt;/p&gt;
&lt;p&gt;I love &lt;em&gt;this&lt;/em&gt; book.&lt;/p&gt;
&lt;p&gt;The word &lt;i lang=&quot;en&quot;&gt;serendipity&lt;/i&gt;.&lt;/p&gt;</code></pre><p>A screen reader may change tone for <code>em</code>, but choose elements for meaning, not for the default italic or bold look.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>strong</code> و<code>b</code>؟", "What is the difference between <code>strong</code> and <code>b</code>?"),
        a: D("<p>كلاهما عريض افتراضيًا؛ <code>strong</code> يعني أهمية، و<code>b</code> مجرد لفت انتباه بصري دون أهمية.</p>", "<p>Both are bold by default; <code>strong</code> means importance, <code>b</code> is mere visual attention without importance.</p>") },
      { lv: "junior", q: D("كيف تكتب H2O وx²؟", "How do you write H2O and x squared?"),
        a: D("<p><code>H&lt;sub&gt;2&lt;/sub&gt;O</code> للنص السفلي، و<code>x&lt;sup&gt;2&lt;/sup&gt;</code> للنص العلوي.</p>", "<p><code>H&lt;sub&gt;2&lt;/sub&gt;O</code> for subscript, <code>x&lt;sup&gt;2&lt;/sup&gt;</code> for superscript.</p>") },
      { lv: "mid", q: D("متى تستخدم <code>time</code>؟", "When do you use <code>time</code>?"),
        a: D("<p>لتمثيل تاريخ أو وقت بصيغة قابلة للقراءة آليًا عبر <code>datetime</code>، مثل <code>&lt;time datetime=\"2026-03-01\"&gt;١ مارس&lt;/time&gt;</code>، فتستفيد محركات البحث والأدوات.</p>", "<p>To mark a date or time in machine-readable form via <code>datetime</code>, e.g. <code>&lt;time datetime=\"2026-03-01\"&gt;1 March&lt;/time&gt;</code>, which helps search engines and tools.</p>") },
      { lv: "senior", q: D("لماذا يُنصح بتجنب <code>&lt;u&gt;</code> للتسطير؟", "Why avoid <code>&lt;u&gt;</code> for underlining?"),
        a: D("<p>المستخدمون يخلطون النص المسطّر بالروابط. <code>u</code> الآن يعني تعليقًا غير نصي كتصحيح إملائي، ولأجل الزينة استخدم <code>text-decoration</code> في CSS.</p>", "<p>Users confuse underlined text with links. <code>u</code> now denotes a non-textual annotation such as a spelling mark; for decoration use CSS <code>text-decoration</code>.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "strong", t: D("عنصر strong", "The strong element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/text-level-semantics.html", t: D("مواصفة: دلالات النص", "Spec: text-level semantics") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_formatting.asp", t: D("تنسيق النص", "HTML text formatting") },
    ],
    quiz: [
      Q("مطوّر لف كلمة «غير قابل للاسترجاع» في <code>&lt;b&gt;</code> في رسالة تحذير حرجة. ما التعديل الأنسب؟", "A dev wrapped \"cannot be undone\" in <code>&lt;b&gt;</code> in a critical warning. Most suitable change?",
        [["استبدالها بـ <i>", "Replace with <i>"], ["استخدام <strong> لأن الأهمية معنوية", "Use <strong> since importance is semantic"], ["استخدام <mark>", "Use <mark>"], ["لا فرق مطلقًا", "No difference at all"]], 1,
        "strong يعبّر عن الأهمية وتنقلها التقنيات المساعدة، بينما b شكلي.",
        "strong expresses importance, which assistive tech can convey; b is presentational."),
      Q("استخدمت <code>&lt;em&gt;</code> لتحويل كل أسماء الكتب إلى مائل. ما العيب؟", "You used <code>&lt;em&gt;</code> to italicise all book titles. What is wrong?",
        [["em يغيّر الخط فقط", "em only changes the font"], ["em يعني تشديد النبرة؛ عناوين الأعمال تناسب <cite> أو <i>", "em means stress emphasis; work titles suit <cite> or <i>"], ["em ممنوعة", "em is forbidden"], ["لا يوجد عيب", "Nothing is wrong"]], 1,
        "الشكل المائل ليس سبب اختيار em، بل التشديد على كلمة في الجملة.",
        "Italic look is not the reason to pick em; stressing a word in a sentence is."),
    ],
  },

  "html-08": {
    deep: [
      { t: D("الروابط: مسارات وأمان وسلوك", "Links: paths, security and behaviour"),
        html: D(
          `<p>الرابط النسبي <code>page.html</code> أو <code>../img/a.png</code> يعتمد على موقع الملف الحالي، والمطلق يبدأ بـ <code>https://</code>، والجذري يبدأ بـ <code>/</code>. وللقفز داخل الصفحة استخدم <code>#id</code>. للتحميل استعمل <code>download</code>، وللبريد <code>mailto:</code> وللهاتف <code>tel:</code>.</p><pre><code>&lt;a href=&quot;https://example.com&quot; target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot;&gt;موقع&lt;/a&gt;
&lt;a href=&quot;#faq&quot;&gt;الأسئلة&lt;/a&gt;
&lt;a href=&quot;tel:+9665000000&quot;&gt;اتصل&lt;/a&gt;</code></pre><p>المتصفحات الحديثة تعامل <code>target=&quot;_blank&quot;</code> كأنه <code>noopener</code> ضمنيًا، لكن كتابتها صريحة عادة جيدة. ونص الرابط يجب أن يصف الوجهة، فـ «اضغط هنا» لا يفيد قارئ الشاشة.</p>`,
          `<p>A relative link <code>page.html</code> or <code>../img/a.png</code> depends on the current file location, an absolute one starts with <code>https://</code>, and a root-relative one starts with <code>/</code>. To jump within a page use <code>#id</code>. Use <code>download</code> for downloads, <code>mailto:</code> for email and <code>tel:</code> for phones.</p><pre><code>&lt;a href=&quot;https://example.com&quot; target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot;&gt;Site&lt;/a&gt;
&lt;a href=&quot;#faq&quot;&gt;FAQ&lt;/a&gt;
&lt;a href=&quot;tel:+9665000000&quot;&gt;Call&lt;/a&gt;</code></pre><p>Modern browsers treat <code>target=&quot;_blank&quot;</code> as implying <code>noopener</code>, but writing it explicitly is a good habit. Link text should describe the destination; "click here" tells a screen-reader user nothing.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين الرابط النسبي والمطلق؟", "Relative versus absolute link?"),
        a: D("<p>المطلق يحوي العنوان الكامل ويعمل من أي مكان، والنسبي يُحسب من موقع الصفحة الحالية ويسهّل نقل الموقع.</p>", "<p>Absolute holds the full address and works anywhere; relative resolves from the current page location and makes the site portable.</p>") },
      { lv: "junior", q: D("كيف تنشئ رابطًا يقفز لقسم في نفس الصفحة؟", "How do you link to a section on the same page?"),
        a: D("<p>أعطِ القسم <code>id=\"faq\"</code> واربط بـ <code>href=\"#faq\"</code>.</p>", "<p>Give the section <code>id=\"faq\"</code> and link with <code>href=\"#faq\"</code>.</p>") },
      { lv: "mid", q: D("لماذا <code>rel=\"noopener\"</code>؟", "Why <code>rel=\"noopener\"</code>?"),
        a: D("<p>يمنع الصفحة المفتوحة من الوصول إلى <code>window.opener</code> وتغيير صفحتك الأصلية (reverse tabnabbing).</p>", "<p>It stops the opened page from reaching <code>window.opener</code> and redirecting your original page (reverse tabnabbing).</p>") },
      { lv: "senior", q: D("متى تستخدم <code>&lt;a&gt;</code> ومتى <code>&lt;button&gt;</code>؟", "When use <code>&lt;a&gt;</code> versus <code>&lt;button&gt;</code>?"),
        a: D("<p>الرابط للانتقال إلى موقع (URL)، والزر لتنفيذ إجراء في الصفحة. استخدام <code>a href=\"#\"</code> كزر يكسر السلوك (فتح في تبويب، لوحة المفاتيح، دلالة).</p>", "<p>A link navigates to a URL; a button performs an in-page action. Using <code>a href=\"#\"</code> as a button breaks behaviour (open in tab, keyboard, semantics).</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "a", t: D("عنصر الرابط a", "The anchor element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/links.html", t: D("مواصفة: الروابط", "Spec: links") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_links.asp", t: D("روابط HTML", "HTML links") },
    ],
    quiz: [
      Q("رابط <code>images/logo.png</code> يعمل في index.html لكنه ينكسر في <code>blog/post.html</code>. ما السبب؟", "<code>images/logo.png</code> works in index.html but breaks in <code>blog/post.html</code>. Why?",
        [["الامتداد png غير مدعوم", "png is unsupported"], ["المسار نسبي إلى مجلد blog فيلزم ../images/logo.png أو /images/logo.png", "The path is relative to blog/, so ../images/logo.png or /images/logo.png is needed"], ["يجب استخدام target", "target is required"], ["الاسم يحوي حروفًا صغيرة", "The name has lowercase letters"]], 1,
        "المسارات النسبية تُحل من مجلد الصفحة الحالية.",
        "Relative paths resolve from the current page's folder."),
      Q("رابط <code>&lt;a href=\"#\" onclick=\"save()\"&gt;حفظ&lt;/a&gt;</code> يقفز لأعلى الصفحة ولا يُنشَّط بمفتاح المسافة. أفضل إصلاح؟", "<code>&lt;a href=\"#\" onclick=\"save()\"&gt;Save&lt;/a&gt;</code> scrolls to top and does not activate with Space. Best fix?",
        [["إضافة tabindex", "Add tabindex"], ["استخدام <button type=\"button\">", "Use <button type=\"button\">"], ["إضافة rel", "Add rel"], ["استخدام div", "Use a div"]], 1,
        "الإجراء يستلزم زرًا؛ الزر يوفّر لوحة المفاتيح والدلالة تلقائيًا.",
        "An action calls for a button, which gives keyboard behaviour and semantics for free."),
    ],
  },

  "html-09": {
    deep: [
      { t: D("صور سريعة ومتجاوبة وسهلة الوصول", "Fast, responsive, accessible images"),
        html: D(
          `<p>اجعل <code>alt</code> يصف <strong>وظيفة</strong> الصورة: للصورة الزخرفية استخدم <code>alt=&quot;&quot;</code> فارغة ليتجاهلها قارئ الشاشة. حدّد <code>width</code> و<code>height</code> لتحجز المتصفح مساحتها قبل التحميل فلا يقفز التخطيط (CLS). وأضف <code>loading=&quot;lazy&quot;</code> للصور خارج الشاشة الأولى.</p><pre><code>&lt;img src=&quot;a-800.jpg&quot;
     srcset=&quot;a-400.jpg 400w, a-800.jpg 800w, a-1600.jpg 1600w&quot;
     sizes=&quot;(min-width: 700px) 50vw, 100vw&quot;
     width=&quot;800&quot; height=&quot;600&quot; alt=&quot;مقهى في الصباح&quot; loading=&quot;lazy&quot;&gt;</code></pre><p>يختار المتصفح الملف الأنسب حسب العرض وكثافة الشاشة. وللتبديل حسب الصيغة أو تغيير القص استخدم <code>picture</code> مع <code>source</code>.</p>`,
          `<p>Make <code>alt</code> describe the image's <strong>function</strong>; for a decorative image use an empty <code>alt=&quot;&quot;</code> so screen readers skip it. Set <code>width</code> and <code>height</code> so the browser reserves space before loading and the layout does not jump (CLS). Add <code>loading=&quot;lazy&quot;</code> to below-the-fold images.</p><pre><code>&lt;img src=&quot;a-800.jpg&quot;
     srcset=&quot;a-400.jpg 400w, a-800.jpg 800w, a-1600.jpg 1600w&quot;
     sizes=&quot;(min-width: 700px) 50vw, 100vw&quot;
     width=&quot;800&quot; height=&quot;600&quot; alt=&quot;A cafe in the morning&quot; loading=&quot;lazy&quot;&gt;</code></pre><p>The browser picks the best file for the layout width and screen density. For format switching or art direction use <code>picture</code> with <code>source</code>.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا <code>alt</code> مهم؟", "Why is <code>alt</code> important?"),
        a: D("<p>يقرؤه قارئ الشاشة، ويظهر عند فشل التحميل، ويساعد محركات البحث.</p>", "<p>Screen readers read it, it shows when loading fails, and it helps search engines.</p>") },
      { lv: "junior", q: D("متى نترك <code>alt</code> فارغة؟", "When should <code>alt</code> be empty?"),
        a: D("<p>للصور الزخرفية البحتة أو المكررة نصًا، فيتخطاها قارئ الشاشة. لا تحذف السمة نفسها فيقرأ اسم الملف.</p>", "<p>For purely decorative images or ones whose info is in nearby text, so screen readers skip them. Do not omit the attribute, or the filename may be read.</p>") },
      { lv: "mid", q: D("ما <code>srcset</code> و<code>sizes</code>؟", "What are <code>srcset</code> and <code>sizes</code>?"),
        a: D("<p><code>srcset</code> يقدّم قائمة ملفات بعروضها، و<code>sizes</code> يخبر المتصفح بالعرض الذي ستشغله الصورة في التخطيط ليختار الأنسب قبل تحميل CSS.</p>", "<p><code>srcset</code> lists candidate files with widths, and <code>sizes</code> tells the browser how wide the image will be in the layout so it can choose before CSS loads.</p>") },
      { lv: "senior", q: D("كيف تحسّن LCP لصورة رئيسية؟", "How do you improve LCP for a hero image?"),
        a: D("<p>لا تضع <code>lazy</code> عليها، استخدم <code>fetchpriority=\"high\"</code>، صيغة حديثة (WebP/AVIF)، أبعادًا مناسبة، وحدد width وheight، وفكّر في preload عند الحاجة.</p>", "<p>Do not put <code>lazy</code> on it, use <code>fetchpriority=\"high\"</code>, a modern format (WebP/AVIF), right-sized dimensions, explicit width/height, and consider preload when needed.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "img", t: D("عنصر img", "The img element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/embedded-content.html", t: D("مواصفة: المحتوى المضمّن", "Spec: embedded content") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_images.asp", t: D("صور HTML", "HTML images") },
    ],
    quiz: [
      Q("بعد تحميل الصور يقفز النص للأسفل فجأة وتسوء قيمة CLS. ما أبسط علاج في HTML؟", "After images load the text jumps down and CLS is poor. Simplest HTML fix?",
        [["إضافة width وheight (نسبة الأبعاد) على img", "Add width and height (aspect ratio) on img"], ["إضافة alt أطول", "Write a longer alt"], ["استخدام loading=\"lazy\" للجميع", "Use loading=\"lazy\" on all"], ["تحويل الصور إلى PNG", "Convert images to PNG"]], 0,
        "الأبعاد تتيح للمتصفح حجز المساحة قبل وصول البايتات.",
        "Dimensions let the browser reserve space before bytes arrive."),
      Q("صورة الغلاف أول ما يراه الزائر وأضفت لها <code>loading=\"lazy\"</code> فتأخر ظهورها. ما التصحيح؟", "The hero image is the first thing seen and you added <code>loading=\"lazy\"</code>, delaying it. Correction?",
        [["لا تغيير", "No change"], ["إضافة المزيد من lazy", "Add more lazy"], ["إزالة lazy واستخدام fetchpriority=\"high\"", "Remove lazy and use fetchpriority=\"high\""], ["إزالة alt", "Remove alt"]], 2,
        "التحميل الكسول للمحتوى الظاهر فورًا يؤخر LCP.",
        "Lazy-loading above-the-fold content delays LCP."),
    ],
  },

  "html-10": {
    deep: [
      { t: D("اختيار نوع القائمة وتداخلها", "Choosing a list type and nesting"),
        html: D(
          `<p><code>ul</code> لعناصر لا يهم ترتيبها، <code>ol</code> حين يؤثر الترتيب (خطوات، ترتيب)، و<code>dl</code> لأزواج مصطلح/وصف. الأبناء المباشرون لـ <code>ul</code>/<code>ol</code> يجب أن يكونوا <code>li</code> فقط. لتداخل قائمة ضعها <strong>داخل</strong> <code>li</code> لا بجانبه.</p><pre><code>&lt;ol start=&quot;3&quot; reversed&gt;
  &lt;li&gt;ثالثًا
    &lt;ul&gt;&lt;li&gt;تفصيل&lt;/li&gt;&lt;/ul&gt;
  &lt;/li&gt;
&lt;/ol&gt;
&lt;dl&gt;&lt;dt&gt;HTML&lt;/dt&gt;&lt;dd&gt;لغة الترميز&lt;/dd&gt;&lt;/dl&gt;</code></pre><p>قوائم التنقل شائعة كـ <code>ul</code> داخل <code>nav</code>، وتُزال الرموز بـ <code>list-style: none</code>. تنبيه: في Safari قد يفقد قارئ VoiceOver دلالة القائمة عند إزالة الرموز، فأضف <code>role=&quot;list&quot;</code> إن لزم.</p>`,
          `<p><code>ul</code> is for items whose order does not matter, <code>ol</code> when order matters (steps, rankings), and <code>dl</code> for term/description pairs. Direct children of <code>ul</code>/<code>ol</code> must be <code>li</code> only. To nest a list, place it <strong>inside</strong> an <code>li</code>, not beside it.</p><pre><code>&lt;ol start=&quot;3&quot; reversed&gt;
  &lt;li&gt;Third
    &lt;ul&gt;&lt;li&gt;detail&lt;/li&gt;&lt;/ul&gt;
  &lt;/li&gt;
&lt;/ol&gt;
&lt;dl&gt;&lt;dt&gt;HTML&lt;/dt&gt;&lt;dd&gt;the markup language&lt;/dd&gt;&lt;/dl&gt;</code></pre><p>Navigation menus are commonly a <code>ul</code> inside <code>nav</code>, with bullets removed by <code>list-style: none</code>. Note: in Safari, VoiceOver may drop list semantics when bullets are removed, so add <code>role=&quot;list&quot;</code> if needed.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("متى <code>ol</code> ومتى <code>ul</code>؟", "When <code>ol</code> versus <code>ul</code>?"),
        a: D("<p><code>ol</code> إذا تغيّر المعنى بتغيّر الترتيب، وإلا <code>ul</code>. خطوات الوصفة مرتبة، أما قائمة التسوق فلا.</p>", "<p><code>ol</code> if reordering changes meaning, otherwise <code>ul</code>. A recipe's steps are ordered; a shopping list is not.</p>") },
      { lv: "junior", q: D("كيف تبدأ قائمة مرقمة من 5؟", "How do you start a numbered list at 5?"),
        a: D("<p><code>&lt;ol start=\"5\"&gt;</code>. وللنوع <code>type</code>، وللعد التنازلي <code>reversed</code>.</p>", "<p><code>&lt;ol start=\"5\"&gt;</code>. Also <code>type</code> for style and <code>reversed</code> for counting down.</p>") },
      { lv: "mid", q: D("هل يصح وضع <code>&lt;ul&gt;</code> مباشرة داخل <code>&lt;ul&gt;</code>؟", "Is a <code>&lt;ul&gt;</code> directly inside a <code>&lt;ul&gt;</code> valid?"),
        a: D("<p>لا. القائمة الفرعية تُوضع داخل <code>li</code> الأب كي يتبع التداخل البنية الصحيحة ويفهمه قارئ الشاشة.</p>", "<p>No. The sublist belongs inside the parent <code>li</code> so nesting is structurally correct and understood by screen readers.</p>") },
      { lv: "mid", q: D("ما استخدام <code>dl</code> الحقيقي؟", "What is <code>dl</code> really for?"),
        a: D("<p>مجموعات اسم/قيمة: مسرد مصطلحات، بيانات وصفية، مواصفات منتج. يمكن لكل <code>dt</code> عدة <code>dd</code>.</p>", "<p>Name/value groups: glossaries, metadata, product specs. One <code>dt</code> can have several <code>dd</code>.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "ul", t: D("عنصر ul", "The ul element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-ol-element", t: D("مواصفة: عنصر ol", "Spec: the ol element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_lists.asp", t: D("قوائم HTML", "HTML lists") },
    ],
    quiz: [
      Q("قائمة فرعية وضعها زميلك مباشرة بين عنصري <code>li</code> فأبلغ المدقق عن خطأ. ما الإصلاح؟", "A colleague placed a sublist directly between two <code>li</code> items and the validator complains. Fix?",
        [["نقلها داخل li الذي تتبعه", "Move it inside the li it belongs to"], ["تحويلها إلى div", "Convert it to div"], ["إضافة role", "Add a role"], ["حذف li الثاني", "Delete the second li"]], 0,
        "الأبناء المباشرون المسموح بهم هم li فقط.",
        "Only li is allowed as a direct child."),
      Q("خطوات تثبيت مكتوبة بـ <code>ul</code> وقارئ الشاشة يقول «قائمة من 5 عناصر» دون ترتيب. ما الأنسب؟", "Install steps are in a <code>ul</code>; the screen reader announces a list of 5 items without order. Better choice?",
        [["dl", "dl"], ["ul مع أرقام يدوية", "ul with manual numbers"], ["ol", "ol"], ["table", "table"]], 2,
        "الترتيب جزء من المعنى فيجب أن تعبّر عنه البنية.",
        "Order is part of the meaning, so structure should express it."),
    ],
  },

  "html-11": {
    deep: [
      { t: D("جداول دلالية يفهمها الجميع", "Semantic tables everyone can use"),
        html: D(
          `<p>الجدول للبيانات المتجانسة لا للتخطيط. أضف <code>caption</code> كعنوان، وقسّم بـ <code>thead</code>/<code>tbody</code>/<code>tfoot</code>، واستخدم <code>th</code> مع <code>scope</code> ليربط قارئ الشاشة كل خلية برأسها. للخلايا المدمجة استخدم <code>colspan</code> و<code>rowspan</code>.</p><pre><code>&lt;table&gt;
  &lt;caption&gt;المبيعات الفصلية&lt;/caption&gt;
  &lt;thead&gt;&lt;tr&gt;
    &lt;th scope=&quot;col&quot;&gt;الفصل&lt;/th&gt;&lt;th scope=&quot;col&quot;&gt;المبلغ&lt;/th&gt;
  &lt;/tr&gt;&lt;/thead&gt;
  &lt;tbody&gt;&lt;tr&gt;&lt;th scope=&quot;row&quot;&gt;الأول&lt;/th&gt;&lt;td&gt;120&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;
&lt;/table&gt;</code></pre><p>لا تحوّل جدولًا واسعًا للجوال بحذف الدلالة؛ ضعه في حاوية بتمرير أفقي أو أعد تصميمه بـ CSS.</p>`,
          `<p>Tables are for tabular data, not layout. Add a <code>caption</code> as title, split into <code>thead</code>/<code>tbody</code>/<code>tfoot</code>, and use <code>th</code> with <code>scope</code> so screen readers link each cell to its header. For merged cells use <code>colspan</code> and <code>rowspan</code>.</p><pre><code>&lt;table&gt;
  &lt;caption&gt;Quarterly sales&lt;/caption&gt;
  &lt;thead&gt;&lt;tr&gt;
    &lt;th scope=&quot;col&quot;&gt;Quarter&lt;/th&gt;&lt;th scope=&quot;col&quot;&gt;Amount&lt;/th&gt;
  &lt;/tr&gt;&lt;/thead&gt;
  &lt;tbody&gt;&lt;tr&gt;&lt;th scope=&quot;row&quot;&gt;First&lt;/th&gt;&lt;td&gt;120&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;
&lt;/table&gt;</code></pre><p>Do not make a wide table phone-friendly by stripping its semantics; wrap it in a horizontally scrolling container or restyle it with CSS.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين <code>th</code> و<code>td</code>؟", "Difference between <code>th</code> and <code>td</code>?"),
        a: D("<p><code>th</code> خلية رأس (عريضة ومتوسطة افتراضيًا ولها دلالة)، و<code>td</code> خلية بيانات.</p>", "<p><code>th</code> is a header cell (bold and centred by default, with meaning); <code>td</code> is a data cell.</p>") },
      { lv: "junior", q: D("هل نستخدم الجداول لتخطيط الصفحة؟", "Should tables be used for page layout?"),
        a: D("<p>لا. يضر بالوصول والاستجابة. استخدم CSS Grid أو Flexbox، واترك الجداول للبيانات الجدولية فعلًا.</p>", "<p>No. It harms accessibility and responsiveness. Use CSS Grid or Flexbox, and keep tables for genuinely tabular data.</p>") },
      { lv: "mid", q: D("ماذا تفعل <code>colspan</code>؟", "What does <code>colspan</code> do?"),
        a: D("<p>تجعل الخلية تمتد عبر عدة أعمدة. تأكد أن مجموع الامتدادات يطابق عدد الأعمدة وإلا ينكسر الجدول.</p>", "<p>It stretches a cell across several columns. Make sure the spans add up to the column count or the table breaks.</p>") },
      { lv: "senior", q: D("كيف تجعل جدولًا معقدًا قابلًا للوصول؟", "How do you make a complex table accessible?"),
        a: D("<p><code>caption</code>، <code>scope</code> أو <code>id</code>+<code>headers</code> للرؤوس المتعددة المستويات، وتجنب الخلايا الفارغة والدمج غير الضروري، واختبر بقارئ شاشة.</p>", "<p>Use <code>caption</code>, <code>scope</code> or <code>id</code>+<code>headers</code> for multi-level headers, avoid empty cells and needless merging, and test with a screen reader.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "table", t: D("عنصر table", "The table element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/tables.html", t: D("مواصفة: بيانات الجداول", "Spec: tabular data") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_tables.asp", t: D("جداول HTML", "HTML tables") },
    ],
    quiz: [
      Q("صف في جدول به ثلاث خلايا بينما الباقي أربع، وإحداها <code>colspan=\"2\"</code>. الجدول مشوّه. ما الأرجح؟", "A row has three cells while the rest have four, one with <code>colspan=\"2\"</code>. The table looks misaligned. Likely cause?",
        [["الامتدادات لا تجمع إلى عدد الأعمدة (مثلًا 1+1+2 = 4 مطلوب لكن أحدها ناقص)", "Spans do not add up to the column count"], ["نقص caption", "Missing caption"], ["غياب thead", "Missing thead"], ["استخدام scope", "Using scope"]], 0,
        "مجموع الأعمدة الفعلية في كل صف يجب أن يتطابق.",
        "The effective column total must match in every row."),
      Q("قارئ شاشة يقرأ «120» دون سياق في جدول المبيعات. ما النقص؟", "A screen reader reads \"120\" with no context in a sales table. What is missing?",
        [["CSS للحدود", "CSS borders"], ["عرض أكبر", "More width"], ["خط أكبر", "Larger font"], ["خلايا th مع scope تربط البيانات برؤوسها", "th cells with scope linking data to headers"]], 3,
        "الرؤوس الدلالية تُنطق مع الخلية فتمنحها معنى.",
        "Semantic headers are announced with the cell, giving it meaning."),
    ],
  },

  "html-12": {
    deep: [
      { t: D("عناصر الصفحة الدلالية وخرائط التنقل", "Semantic page elements and landmarks"),
        html: D(
          `<p>العناصر <code>header</code> و<code>nav</code> و<code>main</code> و<code>article</code> و<code>section</code> و<code>aside</code> و<code>footer</code> تعطي الصفحة <strong>معالم (landmarks)</strong> يقفز بينها مستخدم قارئ الشاشة. القاعدة: <code>main</code> واحد مرئي في الصفحة؛ <code>article</code> محتوى مستقل يصلح للنشر منفصلًا؛ <code>section</code> مجموعة موضوعية ويفضل أن تحمل عنوانًا؛ <code>aside</code> محتوى جانبي.</p><pre><code>&lt;body&gt;
  &lt;header&gt;&lt;nav aria-label=&quot;رئيسي&quot;&gt;...&lt;/nav&gt;&lt;/header&gt;
  &lt;main&gt;
    &lt;article&gt;&lt;h1&gt;عنوان&lt;/h1&gt;...&lt;/article&gt;
    &lt;aside&gt;...&lt;/aside&gt;
  &lt;/main&gt;
  &lt;footer&gt;...&lt;/footer&gt;
&lt;/body&gt;</code></pre><p>إن وُجد أكثر من <code>nav</code> فميّز بينها بـ <code>aria-label</code>. واستعمل <code>div</code> فقط حين لا يناسب أي عنصر دلالي.</p>`,
          `<p><code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code>, <code>aside</code> and <code>footer</code> give the page <strong>landmarks</strong> that screen-reader users jump between. Rules: one visible <code>main</code> per page; <code>article</code> is self-contained content that could stand alone; <code>section</code> is a thematic group that ideally has a heading; <code>aside</code> is tangential content.</p><pre><code>&lt;body&gt;
  &lt;header&gt;&lt;nav aria-label=&quot;Main&quot;&gt;...&lt;/nav&gt;&lt;/header&gt;
  &lt;main&gt;
    &lt;article&gt;&lt;h1&gt;Title&lt;/h1&gt;...&lt;/article&gt;
    &lt;aside&gt;...&lt;/aside&gt;
  &lt;/main&gt;
  &lt;footer&gt;...&lt;/footer&gt;
&lt;/body&gt;</code></pre><p>When there is more than one <code>nav</code>, tell them apart with <code>aria-label</code>. Use <code>div</code> only when no semantic element fits.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نستخدم HTML الدلالي؟", "Why use semantic HTML?"),
        a: D("<p>وصول أفضل، محركات بحث أفهم لبنية الصفحة، شيفرة أوضح للصيانة، وسلوك مدمج مثل وضع القراءة.</p>", "<p>Better accessibility, search engines understand structure, clearer code to maintain, and built-in behaviour such as reader mode.</p>") },
      { lv: "junior", q: D("ما الفرق بين <code>section</code> و<code>div</code>؟", "<code>section</code> versus <code>div</code>?"),
        a: D("<p><code>section</code> قسم موضوعي ذو معنى (غالبًا بعنوان)، و<code>div</code> حاوية بلا معنى لأغراض التنسيق.</p>", "<p><code>section</code> is a meaningful thematic block (usually with a heading); <code>div</code> is a meaningless container for styling.</p>") },
      { lv: "mid", q: D("متى تستخدم <code>article</code>؟", "When use <code>article</code>?"),
        a: D("<p>لمحتوى يفهم مستقلًا: تدوينة، بطاقة منتج، تعليق، خبر. اختبار: هل يصلح للنشر عبر RSS وحده؟</p>", "<p>For content that makes sense alone: a post, product card, comment, news item. Test: would it work syndicated via RSS by itself?</p>") },
      { lv: "senior", q: D("كيف تتصرف مع <code>header</code> و<code>footer</code> داخل <code>article</code>؟", "What about <code>header</code> and <code>footer</code> inside <code>article</code>?"),
        a: D("<p>يصبحان رأسًا وتذييلًا لذلك العنصر وليسا معلمين عامين (banner/contentinfo) ما لم يكونا أبناء مباشرين لـ body.</p>", "<p>They become header and footer of that element and are not page-level landmarks (banner/contentinfo) unless they are scoped to body.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "main", t: D("عنصر main", "The main element") },
      { s: "WEB", u: "https://web.dev/learn/html/semantic-html", t: D("HTML الدلالي (web.dev)", "Semantic HTML (web.dev)") },
      { s: "W3S", u: "https://www.w3schools.com/html/html5_semantic_elements.asp", t: D("عناصر HTML5 الدلالية", "HTML5 semantic elements") },
    ],
    quiz: [
      Q("صفحة كلها <code>div</code> بكلاسات header وnav وmain، وقارئ الشاشة لا يعرض أي معالم. ما أنسب إصلاح؟", "A page is all <code>div</code> with classes header, nav, main, and the screen reader lists no landmarks. Best fix?",
        [["إضافة aria-hidden", "Add aria-hidden"], ["استبدالها بالعناصر الأصلية header وnav وmain", "Replace with native header, nav, main"], ["تغيير الأسماء إلى id", "Rename classes to ids"], ["إضافة CSS", "Add CSS"]], 1,
        "الأسماء في class لا تحمل دلالة؛ العناصر الأصلية تعطي المعالم تلقائيًا.",
        "Class names carry no semantics; native elements give landmarks automatically."),
      Q("صفحة بها <code>nav</code> رئيسي و<code>nav</code> للتذييل ويُقرآن بنفس الاسم «تنقل». ما التحسين؟", "A page has a main <code>nav</code> and a footer <code>nav</code> both announced as \"navigation\". Improvement?",
        [["حذف أحدهما", "Delete one"], ["جعلها div", "Make them div"], ["إعطاؤها aria-label مختلفًا لكل منها", "Give each a distinct aria-label"], ["إضافة id متطابق", "Give them the same id"]], 2,
        "تكرار نوع المعلم يستلزم تسمية لتمييزها.",
        "Repeated landmark types need labels to be told apart."),
    ],
  },

  "html-13": {
    deep: [
      { t: D("كيف يرسل النموذج بياناته", "How a form actually sends data"),
        html: D(
          `<p>عند الإرسال يجمع المتصفح الحقول التي لها <strong>سمة <code>name</code></strong> ويكوّن أزواج اسم=قيمة. الحقل بلا <code>name</code> لا يُرسَل أبدًا. <code>method=&quot;get&quot;</code> يضعها في عنوان URL (للبحث والتصفية)، و<code>post</code> في جسم الطلب (للإنشاء والتعديل وبيانات حساسة). <code>action</code> هو الوجهة.</p><pre><code>&lt;form action=&quot;/signup&quot; method=&quot;post&quot;&gt;
  &lt;input name=&quot;email&quot; type=&quot;email&quot; required&gt;
  &lt;button&gt;سجّل&lt;/button&gt;
&lt;/form&gt;</code></pre><p>التحقق من جهة المتصفح (<code>required</code>, <code>pattern</code>) تحسين تجربة فقط؛ يجب التحقق مجددًا على الخادم لأن المهاجم يتجاوزه. وللرفع استخدم <code>enctype=&quot;multipart/form-data&quot;</code>.</p>`,
          `<p>On submit the browser gathers fields that have a <strong><code>name</code> attribute</strong> and builds name=value pairs. A field without <code>name</code> is never sent. <code>method=&quot;get&quot;</code> puts them in the URL (for search and filtering), <code>post</code> in the request body (for creating, updating and sensitive data). <code>action</code> is the destination.</p><pre><code>&lt;form action=&quot;/signup&quot; method=&quot;post&quot;&gt;
  &lt;input name=&quot;email&quot; type=&quot;email&quot; required&gt;
  &lt;button&gt;Sign up&lt;/button&gt;
&lt;/form&gt;</code></pre><p>Browser-side validation (<code>required</code>, <code>pattern</code>) is a UX improvement only; validate again on the server because attackers bypass it. For file uploads use <code>enctype=&quot;multipart/form-data&quot;</code>.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما الفرق بين GET وPOST في النماذج؟", "GET versus POST in forms?"),
        a: D("<p>GET يضيف البيانات للعنوان فهي ظاهرة وقابلة للإشارة المرجعية ومحدودة الطول؛ POST يرسلها في الجسم لتغيير الحالة أو للبيانات الحساسة.</p>", "<p>GET appends data to the URL so it is visible, bookmarkable and length-limited; POST sends it in the body to change state or carry sensitive data.</p>") },
      { lv: "junior", q: D("لماذا لا تصل قيمة حقلي إلى الخادم؟", "Why doesn't my field's value reach the server?"),
        a: D("<p>غالبًا نسيت <code>name</code>، أو الحقل <code>disabled</code>، أو خارج عنصر <code>form</code> ولم يرتبط بـ <code>form=\"id\"</code>.</p>", "<p>Most often a missing <code>name</code>, a <code>disabled</code> field, or one outside the <code>form</code> without a <code>form=\"id\"</code> link.</p>") },
      { lv: "mid", q: D("ما <code>novalidate</code> ومتى تستخدمه؟", "What is <code>novalidate</code> and when to use it?"),
        a: D("<p>يعطّل التحقق المدمج في المتصفح عند الإرسال، لنستخدم تحققنا المخصص بـ JS ورسائل مختلفة. الأفضل إبقاء التحقق الأصلي ما أمكن.</p>", "<p>It disables built-in browser validation on submit so you can use custom JS validation and messages. Prefer keeping native validation where possible.</p>") },
      { lv: "senior", q: D("كيف تحمي النموذج من CSRF؟", "How do you protect a form from CSRF?"),
        a: D("<p>رمز CSRF عشوائي لكل جلسة في حقل مخفي يتحقق منه الخادم، مع ملفات تعريف <code>SameSite</code> والتحقق من Origin. HTML وحدها لا تحمي.</p>", "<p>A per-session random CSRF token in a hidden field verified by the server, plus <code>SameSite</code> cookies and Origin checks. HTML alone does not protect.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "form", t: D("عنصر form", "The form element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/forms.html", t: D("مواصفة: النماذج", "Spec: forms") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_forms.asp", t: D("نماذج HTML", "HTML forms") },
    ],
    quiz: [
      Q("النموذج يرسل الاسم والبريد لكن حقل «الهاتف» يصل فارغًا في الخادم رغم إدخاله. الحقل <code>&lt;input id=\"phone\" type=\"tel\"&gt;</code>. لماذا؟", "The form sends name and email but \"phone\" is missing on the server. The field is <code>&lt;input id=\"phone\" type=\"tel\"&gt;</code>. Why?",
        [["type=tel غير مدعوم", "type=tel is unsupported"], ["غياب سمة name، فالمتصفح لا يرسله", "No name attribute, so it is not submitted"], ["id غير صالح", "The id is invalid"], ["الحقل يحتاج required", "It needs required"]], 1,
        "الإرسال يعتمد على name لا على id.",
        "Submission uses name, not id."),
      Q("بحث على موقعك يستخدم POST فلا يمكن مشاركة رابط نتائج البحث. ما الأنسب؟", "Your site search uses POST so result links cannot be shared. Best choice?",
        [["method=\"get\" لأن البحث عملية قراءة تعاد وتُشارَك", "method=\"get\" because search is a repeatable, shareable read"], ["إبقاء post وإضافة سكربت", "Keep post and add a script"], ["استخدام put", "Use put"], ["إلغاء action", "Remove action"]], 0,
        "GET تضع الاستعلام في URL فيصبح قابلًا للإشارة المرجعية.",
        "GET places the query in the URL, making it bookmarkable."),
    ],
  },

  "html-14": {
    deep: [
      { t: D("اختيار نوع الحقل الصحيح يوفر عملًا", "The right input type saves work"),
        html: D(
          `<p>أنواع مثل <code>email</code> و<code>url</code> و<code>number</code> و<code>date</code> و<code>tel</code> و<code>range</code> و<code>color</code> تمنح تحققًا ولوحات مفاتيح مناسبة على الجوال دون سطر JS. لكن <code>number</code> ليس لكل الأرقام: للرموز البريدية وأرقام البطاقات استخدم <code>type=&quot;text&quot;</code> مع <code>inputmode=&quot;numeric&quot;</code> لأن الأصفار البادئة والفواصل لا تُعامل كأرقام.</p><pre><code>&lt;input type=&quot;email&quot; name=&quot;mail&quot; autocomplete=&quot;email&quot; required&gt;
&lt;input type=&quot;number&quot; min=&quot;1&quot; max=&quot;10&quot; step=&quot;1&quot;&gt;
&lt;input type=&quot;text&quot; inputmode=&quot;numeric&quot; pattern=&quot;[0-9]{5}&quot;&gt;
&lt;input type=&quot;password&quot; autocomplete=&quot;current-password&quot;&gt;</code></pre><p>سمة <code>autocomplete</code> تسهّل ملء النماذج وتساعد مديري كلمات المرور. وتذكّر أن الأنواع غير المدعومة تتراجع تلقائيًا إلى <code>text</code>.</p>`,
          `<p>Types like <code>email</code>, <code>url</code>, <code>number</code>, <code>date</code>, <code>tel</code>, <code>range</code> and <code>color</code> give validation and suitable mobile keyboards without a line of JS. But <code>number</code> is not for every numeric value: for postal codes and card numbers use <code>type=&quot;text&quot;</code> with <code>inputmode=&quot;numeric&quot;</code>, since leading zeros and separators are not treated as numbers.</p><pre><code>&lt;input type=&quot;email&quot; name=&quot;mail&quot; autocomplete=&quot;email&quot; required&gt;
&lt;input type=&quot;number&quot; min=&quot;1&quot; max=&quot;10&quot; step=&quot;1&quot;&gt;
&lt;input type=&quot;text&quot; inputmode=&quot;numeric&quot; pattern=&quot;[0-9]{5}&quot;&gt;
&lt;input type=&quot;password&quot; autocomplete=&quot;current-password&quot;&gt;</code></pre><p>The <code>autocomplete</code> attribute speeds up form filling and helps password managers. Unsupported types fall back to <code>text</code> automatically.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("ما فائدة <code>type=\"email\"</code>؟", "What does <code>type=\"email\"</code> give you?"),
        a: D("<p>تحقق أساسي من الصيغة وlوحة مفاتيح فيها @ على الجوال. لا يضمن أن البريد موجود فعلًا.</p>", "<p>Basic format validation and a keyboard with @ on mobile. It does not prove the address exists.</p>") },
      { lv: "junior", q: D("كيف تخفي كلمة المرور؟", "How do you mask a password?"),
        a: D("<p><code>type=\"password\"</code>. هذا يخفيها بصريًا فقط ولا يشفّرها؛ يجب استعمال HTTPS.</p>", "<p><code>type=\"password\"</code>. It only hides visually and does not encrypt; HTTPS is required.</p>") },
      { lv: "mid", q: D("متى لا تستعمل <code>type=\"number\"</code>؟", "When should you not use <code>type=\"number\"</code>?"),
        a: D("<p>للمعرفات والرموز والهواتف (أصفار بادئة، أرقام طويلة، فواصل). أيضًا العجلة قد تغيّر القيمة بالخطأ. استخدم text + <code>inputmode</code> + <code>pattern</code>.</p>", "<p>For identifiers, codes and phone numbers (leading zeros, long digits, separators). Wheel scrolling can also change values by accident. Use text + <code>inputmode</code> + <code>pattern</code>.</p>") },
      { lv: "senior", q: D("كيف تتعامل مع <code>input type=\"date\"</code> في تنوع المتصفحات؟", "How do you handle <code>input type=\"date\"</code> across browsers?"),
        a: D("<p>القيمة المرسلة دائمًا بصيغة ISO <code>YYYY-MM-DD</code> بغض النظر عن العرض المحلي. الواجهة تختلف بين المتصفحات، فاختبر وحدد <code>min</code>/<code>max</code>، وفكّر في بديل مخصص إن لزم تصميم موحّد.</p>", "<p>The submitted value is always ISO <code>YYYY-MM-DD</code> regardless of local display. UI differs per browser, so test, set <code>min</code>/<code>max</code>, and consider a custom widget if a uniform design is required.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "input", t: D("عنصر input وأنواعه", "The input element and its types") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/input.html", t: D("مواصفة: عنصر input", "Spec: the input element") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_form_input_types.asp", t: D("أنواع الإدخال", "HTML input types") },
    ],
    quiz: [
      Q("حقل الرمز البريدي <code>type=\"number\"</code> يحوّل 01234 إلى 1234 في الخادم. ما العلاج؟", "A postal code <code>type=\"number\"</code> turns 01234 into 1234 on the server. Remedy?",
        [["إضافة step", "Add step"], ["تحويله إلى type=\"text\" مع inputmode=\"numeric\" وpattern", "Switch to type=\"text\" with inputmode=\"numeric\" and pattern"], ["إضافة max", "Add max"], ["استخدام range", "Use range"]], 1,
        "الرمز معرّف نصي وليس كمية رقمية.",
        "A code is a text identifier, not a numeric quantity."),
      Q("مستخدمو الجوال يكتبون البريد بلوحة مفاتيح عادية بلا @ بسهولة، وحقلك <code>type=\"text\"</code>. ما أفضل تحسين مع أقل شيفرة؟", "Mobile users type email on a plain keyboard without easy @; your field is <code>type=\"text\"</code>. Best low-code improvement?",
        [["إضافة placeholder", "Add placeholder"], ["جعل الخط أكبر", "Increase font size"], ["إضافة maxlength", "Add maxlength"], ["type=\"email\" وautocomplete=\"email\"", "type=\"email\" and autocomplete=\"email\""]], 3,
        "النوع الصحيح يضبط لوحة المفاتيح والتحقق والملء التلقائي.",
        "The right type sets keyboard, validation and autofill."),
    ],
  },

  "html-15": {
    deep: [
      { t: D("label وbutton: أصغر التفاصيل وأكبرها أثرًا", "label and button: tiny details, big impact"),
        html: D(
          `<p>الـ <code>label</code> يربط نصًا بحقل: النقر عليه يركّز الحقل ويقرؤه قارئ الشاشة. اربط إما بالتغليف أو بـ <code>for</code> يطابق <code>id</code> الحقل. الـ <code>placeholder</code> <strong>ليس بديلًا</strong> عن label لأنه يختفي عند الكتابة وتباينه ضعيف.</p><pre><code>&lt;label for=&quot;n&quot;&gt;الاسم&lt;/label&gt;
&lt;input id=&quot;n&quot; name=&quot;n&quot;&gt;

&lt;label&gt;&lt;input type=&quot;checkbox&quot; name=&quot;t&quot;&gt; أوافق&lt;/label&gt;

&lt;button type=&quot;button&quot;&gt;معاينة&lt;/button&gt;
&lt;button type=&quot;submit&quot;&gt;إرسال&lt;/button&gt;</code></pre><p>نوع الزر الافتراضي داخل النموذج هو <code>submit</code>؛ لذا زر يظنه المطوّر «للتبديل فقط» يرسل النموذج إن لم تكتب <code>type=&quot;button&quot;</code>. وللتجميع استخدم <code>fieldset</code> مع <code>legend</code> لمجموعات الراديو.</p>`,
          `<p>A <code>label</code> ties text to a control: clicking it focuses the field and screen readers announce it. Associate either by wrapping or with <code>for</code> matching the field's <code>id</code>. A <code>placeholder</code> is <strong>not a substitute</strong> for a label: it vanishes while typing and has weak contrast.</p><pre><code>&lt;label for=&quot;n&quot;&gt;Name&lt;/label&gt;
&lt;input id=&quot;n&quot; name=&quot;n&quot;&gt;

&lt;label&gt;&lt;input type=&quot;checkbox&quot; name=&quot;t&quot;&gt; I agree&lt;/label&gt;

&lt;button type=&quot;button&quot;&gt;Preview&lt;/button&gt;
&lt;button type=&quot;submit&quot;&gt;Send&lt;/button&gt;</code></pre><p>A button's default type inside a form is <code>submit</code>, so a button a dev meant "just to toggle" submits the form unless you write <code>type=&quot;button&quot;</code>. For grouping, use <code>fieldset</code> with <code>legend</code> on radio groups.</p>`) },
    ],
    interview: [
      { lv: "junior", q: D("لماذا نربط <code>label</code> بالحقل؟", "Why associate a <code>label</code> with its field?"),
        a: D("<p>للوصول (قارئ الشاشة)، ولتكبير منطقة النقر خصوصًا لمربعات الاختيار على الجوال.</p>", "<p>For accessibility (screen readers) and a bigger click target, especially for checkboxes on mobile.</p>") },
      { lv: "junior", q: D("ما أنواع الأزرار؟", "What button types exist?"),
        a: D("<p><code>submit</code> (الافتراضي في النموذج)، <code>button</code> (لا يفعل شيئًا بنفسه)، <code>reset</code> (يعيد القيم الأصلية، نادر الفائدة).</p>", "<p><code>submit</code> (default in a form), <code>button</code> (does nothing itself), <code>reset</code> (restores initial values, rarely useful).</p>") },
      { lv: "mid", q: D("ما الفرق بين <code>&lt;button&gt;</code> و<code>&lt;input type=\"button\"&gt;</code>؟", "<code>&lt;button&gt;</code> versus <code>&lt;input type=\"button\"&gt;</code>?"),
        a: D("<p><code>button</code> يقبل محتوى HTML (أيقونة ونص) وتنسيقًا أغنى، بينما <code>input</code> نصه في <code>value</code> فقط. يفضَّل <code>button</code>.</p>", "<p><code>button</code> accepts HTML content (icon and text) and richer styling, while <code>input</code> only has text in <code>value</code>. Prefer <code>button</code>.</p>") },
      { lv: "senior", q: D("كيف تتعامل مع زر الإرسال المكرر؟", "How do you handle double submits?"),
        a: D("<p>عطّل الزر أو أظهر حالة تحميل أثناء الطلب في معالج <code>submit</code>، وصمّم الخادم ليكون idempotent بمفتاح فريد، لأن العميل وحده لا يكفي.</p>", "<p>Disable the button or show a loading state during the request in the <code>submit</code> handler, and make the server idempotent with a unique key; the client alone is not enough.</p>") },
    ],
    refs: [
      { s: "MDN", u: MDN + "label", t: D("عنصر label", "The label element") },
      { s: "WHATWG", u: "https://html.spec.whatwg.org/multipage/form-elements.html", t: D("مواصفة: عناصر النماذج", "Spec: form elements") },
      { s: "W3S", u: "https://www.w3schools.com/html/html_form_elements.asp", t: D("عناصر النماذج", "HTML form elements") },
    ],
    quiz: [
      Q("زر «إظهار كلمة المرور» داخل النموذج يرسل النموذج كلما ضغطته. ما الإصلاح؟", "A \"show password\" button inside a form submits the form on every click. Fix?",
        [["إضافة type=\"button\" للزر", "Add type=\"button\" to the button"], ["إضافة id", "Add an id"], ["استخدام div", "Use a div"], ["إضافة disabled", "Add disabled"]], 0,
        "نوع الزر الافتراضي داخل form هو submit.",
        "A button's default type inside a form is submit."),
      Q("قارئ شاشة يقول «حقل نص» فقط عند حقل لا يملك label وفيه placeholder=\"الاسم\". كيف تحسّنه؟", "A screen reader just says \"edit text\" on a field with only placeholder=\"Name\". How to improve?",
        [["تكبير placeholder", "Enlarge the placeholder"], ["جعل placeholder أطول", "Make the placeholder longer"], ["إضافة label مرتبط بـ for/id", "Add a label linked by for/id"], ["إضافة title فقط", "Add only a title"]], 2,
        "label هو الاسم المتاح للتقنيات المساعدة، أما placeholder فهو تلميح مؤقت.",
        "A label is the dependable accessible name; placeholder is a transient hint."),
    ],
  },
};
