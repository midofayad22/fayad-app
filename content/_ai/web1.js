// One row per lesson: number|prompt|check (ar)|check (en)|task (ar)|task (en). ‹x› marks code.
export default {
html: `
2|Show me a broken HTML document skeleton with 4 mistakes. Let me find them before you answer.|راجع ‹<!DOCTYPE html>› و‹lang› و‹meta charset›.|Check ‹<!DOCTYPE html>›, ‹lang› and ‹meta charset›.|اكتب الهيكل من الذاكرة ثم مرّره على المدقق.|Write the skeleton from memory, then validate it.
3|Give me 5 snippets with nesting or closing mistakes and ask me to fix each one.|تأكد أن كل عنصر يُغلق بعكس ترتيب فتحه.|Elements must close in reverse order of opening.|صحّحها ثم افحص شجرة العناصر في أدوات المطور.|Fix them, then inspect the element tree in DevTools.
4|Quiz me on which attributes are global and which belong to one element.|تحقق من MDN لأي سمة لا تعرفها.|Check MDN for any attribute you do not know.|أضف ‹id› و‹class› و‹title› لعنصر واشرح فرقها.|Add ‹id›, ‹class› and ‹title› to an element and explain each.
5|Review this list of headings and tell me if the outline makes sense to a screen reader user.|عنوان ‹h1› واحد ولا قفز في المستويات دون سبب.|One ‹h1› and no skipped levels without a reason.|اكتب مخطط عناوين لصفحة حقيقية.|Write the heading outline of a real page.
6|Rewrite this long text into readable HTML and explain each paragraph break.|لا تستخدم ‹<br>› المتكرر لصنع مسافات.|No repeated ‹<br>› for spacing.|قسّم نصًا من اختيارك بفقرات.|Split a text of your choice into paragraphs.
7|Ask me when to use strong versus b and em versus i, with 4 scenarios.|‹<strong>› للأهمية و‹<em>› للتشديد، وليس للشكل فقط.|‹<strong>› is importance and ‹<em>› is stress, not just looks.|نسّق فقرة دلاليًا.|Format a paragraph semantically.
8|Review these links for clear text, safe new tabs and correct relative paths.|لا نص مثل اضغط هنا، ومع ‹target="_blank"› راجع ‹rel›.|No click here text; with ‹target="_blank"› check ‹rel›.|أنشئ 3 روابط: داخلي ونسبي وخارجي.|Create an anchor, a relative and an external link.
9|Write good and bad alt text for 4 images and let me decide which is which.|الصور الزخرفية لها ‹alt=""›.|Decorative images get ‹alt=""›.|أضف صورة بـ ‹width› و‹height› و‹loading="lazy"›.|Add an image with ‹width›, ‹height› and ‹loading="lazy"›.
10|Give me 4 content examples and ask me to choose ul, ol or dl.|الترتيب مهم = ‹<ol>›.|Order matters means ‹<ol>›.|ابنِ قائمة متداخلة صحيحة.|Build a correctly nested list.
11|Turn this data into an accessible table and explain caption, th and scope.|الجدول للبيانات فقط.|Tables are for data only.|أضف ‹<caption>› و‹scope› لجدولك.|Add ‹<caption>› and ‹scope› to your table.
14|For each form field I describe, ask me which input type fits before answering.|النوع الصحيح يغيّر لوحة المفاتيح على الهاتف.|The right type changes the phone keyboard.|جرّب ‹email› و‹number› و‹date› على هاتفك.|Try ‹email›, ‹number› and ‹date› on your phone.
15|Show me 3 forms with unlabeled controls or wrong button types. Let me find the problems.|زر داخل نموذج يرسله ما لم تكتب ‹type="button"›.|A button in a form submits unless ‹type="button"›.|اربط كل حقل بـ ‹<label for>›.|Link every field with ‹<label for>›.
16|Review my header and nav structure for landmarks and keyboard order.|‹<nav>› للتنقل الرئيسي فقط.|‹<nav>› is for main navigation.|أضف رابط تخطّي للمحتوى.|Add a skip to content link.
17|Ask me to mark up a page using main, section and div, then critique my choices.|‹<main>› مرة واحدة ظاهرة.|Only one visible ‹<main>›.|أعط كل ‹<section>› عنوانًا.|Give each ‹<section>› a heading.
18|Give me 6 pieces of content and let me choose article, section or aside.|‹<article>› يُفهم وحده خارج الصفحة.|An ‹<article>› makes sense on its own.|ابنِ صفحة مدونة صغيرة.|Build a small blog page.
19|What belongs in a footer and what does not? Ask me first, then correct me.|يمكن وضع ‹<footer>› داخل مقال أيضًا.|A ‹<footer>› can also live inside an article.|اكتب تذييلًا بروابط مفيدة.|Write a footer with useful links.
20|Act as a screen reader and read my page outline back to me, then point out barriers.|المحاكاة لا تغني عن قارئ شاشة حقيقي.|A simulation does not replace a real screen reader.|تصفّح صفحتك بلوحة المفاتيح وشغّل Lighthouse.|Keyboard through your page and run Lighthouse.
21|Suggest a title and meta description for my page and explain the length trade-offs.|لا وعود بترتيب في نتائج البحث.|No promises about search ranking.|اكتب عنوانًا ووصفًا فريدين لصفحتين.|Write unique titles and descriptions for two pages.
22|Give me a checklist to embed audio and video accessibly, then quiz me on it.|ترجمة ‹<track>› وعناصر تحكم، ولا تشغيل تلقائي بصوت.|‹<track>› captions, controls, no autoplay with sound.|أضف فيديو مع ملف ترجمة.|Add a video with a captions file.
23|Review this div-heavy markup and replace divs with semantic elements where it helps.|‹<div>› و‹<span>› تبقى حين لا يوجد معنى.|‹<div>› and ‹<span>› stay when there is no meaning.|نظّف قطعة كود من ‹<div>› زائدة.|Remove needless ‹<div>› wrappers.
24|Which comments help a teammate and which are noise? Show examples and ask me.|التعليقات ظاهرة لأي زائر: لا أسرار.|Comments are visible to visitors: no secrets.|احذف التعليقات الضارة من مشروعك.|Delete harmful comments from your project.
25|Explain the viewport, charset and Open Graph meta tags by asking me what breaks without each.|جرّب حذف ‹viewport› على الهاتف.|Try removing ‹viewport› on a phone.|أضف بطاقة مشاركة للصفحة.|Add a share card to the page.
26|Help me decide between select, radio buttons and datalist for 4 cases.|خيارات قليلة غالبًا أوضح كأزرار اختيار.|Few options are often clearer as radios.|ابنِ قائمة مع ‹<optgroup>›.|Build a list with ‹<optgroup>›.
27|Review my textarea for label, limits and helpful text.|‹maxlength› يحتاج عدادًا أو رسالة.|‹maxlength› needs a counter or a message.|أضف وصفًا مربوطًا بـ ‹aria-describedby›.|Add a description linked with ‹aria-describedby›.
28|Ask me where details and summary fit better than a JavaScript accordion.|يعمل بلوحة المفاتيح دون سكربت.|It works with the keyboard without script.|حوّل أسئلة شائعة إلى ‹<details>›.|Turn an FAQ into ‹<details>›.
29|List the risks of embedding third-party iframes and how sandbox and title help.|كل ‹<iframe>› له ‹title›.|Every ‹<iframe>› has a ‹title›.|أضف ‹sandbox› بأقل صلاحيات.|Add ‹sandbox› with the fewest permissions.
`,
css: `
1|Ask me to predict what 5 short CSS rules will change before explaining them.|جرّبها في أدوات المطور.|Try them in DevTools.|اربط ملف CSS خارجيًا بصفحة.|Link an external stylesheet to a page.
2|Show me CSS with 4 syntax mistakes and let me find them.|خطأ واحد قد يسقط القاعدة كلها بصمت.|One mistake can silently drop a rule.|تأكد من الإصلاح في لوحة Styles.|Confirm the fix in the Styles panel.
3|Give me an HTML snippet and ask me to write selectors for specific targets only.|فضّل الأصناف على المعرّفات.|Prefer classes over ids.|اختبر المحدد بـ ‹document.querySelectorAll›.|Test it with ‹document.querySelectorAll›.
4|Check my color pairs for contrast and suggest accessible alternatives in oklch or hex.|تحقق من النسبة بأداة، لا بكلام النموذج.|Verify the ratio with a tool, not the model.|اصنع لوحة من 4 ألوان بمتغيرات.|Make a 4-color palette with variables.
5|Explain background shorthand by asking me what each value does in an example.|النص فوق الصور يحتاج تباينًا مضمونًا.|Text over images needs guaranteed contrast.|ضع صورة خلفية بـ ‹background-size: cover›.|Set a background with ‹background-size: cover›.
6|Give me 3 designs described in words and let me write the border and radius CSS.|قارن النتيجة بالوصف.|Compare the result with the description.|اصنع بطاقة بزوايا منطقية.|Make a card using logical corner properties.
7|When do fixed widths break a layout? Quiz me with 3 cases.|صغّر إلى 320px.|Shrink to 320px.|استبدل عرضًا ثابتًا بـ ‹max-width›.|Replace a fixed width with ‹max-width›.
8|Give me margin collapsing puzzles and wait for my answer.|الانهيار يحدث رأسيًا لا داخل flex أو grid.|Collapsing is vertical and not inside flex or grid.|وسّط عنصرًا بـ ‹margin-inline: auto›.|Center a box with ‹margin-inline: auto›.
9|Ask me the final size of boxes with different padding shorthands.|ترتيب القيم: أعلى ثم مع عقارب الساعة.|Order is top then clockwise.|استخدم ‹padding-inline› لدعم RTL.|Use ‹padding-inline› for RTL.
11|Why does my element overflow its parent? Ask me questions before answering.|اسأل عن ‹box-sizing› أولًا.|Ask about ‹box-sizing› first.|طبّق ‹border-box› على المشروع.|Apply ‹border-box› project-wide.
12|Review my text styles for readability on phones.|طول السطر المريح نحو 45 إلى 75 حرفًا.|A comfortable line is about 45 to 75 characters.|استخدم ‹text-wrap: balance› للعناوين.|Use ‹text-wrap: balance› on headings.
13|Suggest a font stack for Arabic and English with fallbacks and explain loading behavior.|راقب وميض الخط في تبويب Network.|Watch font swapping in the Network tab.|أضف ‹font-display: swap›.|Add ‹font-display: swap›.
14|Show me 3 paragraphs with different line heights and ask which is readable and why.|العربية تحتاج ارتفاع سطر أكبر.|Arabic usually needs more line height.|استخدم قيمة بلا وحدة.|Use a unitless value.
15|When should I use start and end instead of left and right? Test me.|جرّب ‹dir="rtl"›.|Try ‹dir="rtl"›.|استبدل ‹left› بـ ‹start› في ملفك.|Replace ‹left› with ‹start› in your file.
16|Give me 4 layouts and ask me which display value each needs.|‹display: none› يخفي عن قارئ الشاشة أيضًا.|‹display: none› also hides from screen readers.|قارن ‹inline-block› و‹flex›.|Compare ‹inline-block› and ‹flex›.
17|Quiz me on containing blocks for absolute, fixed and sticky.|‹sticky› يحتاج ‹top› وأبًا يسمح بالتمرير.|‹sticky› needs ‹top› and a scrollable ancestor.|ثبّت رأس جدول.|Make a sticky table header.
19|Write a responsive grid with auto-fit and minmax and make me explain every part.|لا تمرير أفقي عند 320px.|No horizontal scroll at 320px.|أضف ‹min(100%, 240px)›.|Add ‹min(100%, 240px)›.
20|Audit my page plan for mobile-first order and fluid sizing before I code.|ابدأ بالهاتف ثم كبّر.|Start with the phone and scale up.|استخدم ‹clamp()› لحجم العنوان.|Use ‹clamp()› for the heading size.
21|Ask me which pseudo-class fits each interaction state.|‹:focus-visible› لا يُحذف.|Never remove ‹:focus-visible›.|جرّب ‹:has()› على نموذج.|Try ‹:has()› on a form.
22|Show decorative effects done with before and after and ask what should be real HTML instead.|المحتوى المهم لا يوضع في ‹content›.|Important text never goes in ‹content›.|أضف علامة للحقول المطلوبة.|Add a required field marker.
23|Review my transitions for performance and motion sensitivity.|حرّك ‹transform› و‹opacity› غالبًا.|Animate ‹transform› and ‹opacity› mostly.|احترم ‹prefers-reduced-motion›.|Respect ‹prefers-reduced-motion›.
24|Give me a target shape and movement and let me write the transform.|ترتيب الدوال يغيّر النتيجة.|Function order changes the result.|وسّط أيقونة تكبر عند التمرير.|Scale an icon on hover.
25|Explain keyframes by asking me to order the steps of a loading animation.|لا حركة لا تنتهي دون سبب.|No endless motion without a reason.|اكتب مؤشر تحميل مع بديل ساكن.|Write a spinner with a static fallback.
26|Help me design a small token system for colors and spacing, then challenge my names.|الأسماء تصف الدور لا اللون.|Names describe the role, not the color.|طبّق الوضع الداكن بالمتغيرات.|Implement dark mode with variables.
28|Which breakpoints should my layout use and why? Make me justify each one.|اختر نقاط الكسر من المحتوى لا من أسماء الأجهزة.|Choose breakpoints from content, not device names.|قارن ‹@media› مع ‹@container›.|Compare ‹@media› with ‹@container›.
29|Give me DOM snippets and ask me to target elements without adding classes.|المحدد المعقد يصعب صيانته.|Complex selectors are hard to maintain.|استخدم ‹:not()› و‹:nth-child()›.|Use ‹:not()› and ‹:nth-child()›.
30|Review my stylesheet for duplication, specificity and dead rules. List findings only.|تحقق من كل ملاحظة قبل الحذف.|Verify each finding before deleting.|نظّم الملف بـ ‹@layer›.|Organise the file with ‹@layer›.
`,
js: `
1|Ask me where JavaScript runs and what it can and cannot do in a browser.|المتصفح لا يقرأ ملفاتك دون إذنك.|A browser cannot read your files without permission.|اطبع رسالة في الـ Console.|Print a message in the Console.
2|Give me let and const puzzles and ask me to predict errors.|‹const› يمنع إعادة الإسناد لا تعديل الكائن.|‹const› blocks reassignment, not mutation.|استبدل كل ‹var› في مثال قديم.|Replace every ‹var› in an old sample.
3|Show me expressions and ask me the typeof each result.|‹typeof null› يعطي ‹"object"›.|‹typeof null› returns ‹"object"›.|تحقق في الـ Console.|Verify in the Console.
4|Give me coercion traps with loose and strict equality.|استخدم ‹===›.|Use ‹===›.|اكتب ‹??› حين يكون الصفر قيمة صالحة.|Use ‹??› where zero is valid.
5|Describe a pricing rule and let me write the conditions, then test edge values.|اختبر الحدود بالضبط.|Test the exact boundaries.|بسّط شروطًا متداخلة بالخروج المبكر.|Flatten nesting with early returns.
6|Give me 3 tasks and ask which loop fits best.|‹for...of› للمصفوفات لا ‹for...in›.|‹for...of› for arrays, not ‹for...in›.|اطبع جدول ضرب.|Print a times table.
8|Quiz me on default parameters and missing arguments.|القيمة الافتراضية تعمل مع ‹undefined› لا ‹null›.|Defaults apply for ‹undefined›, not ‹null›.|أضف قيمة افتراضية لدالة.|Add a default to a function.
9|Show functions that forget to return and let me find the bug.|دالة بلا ‹return› تعطي ‹undefined›.|A function without ‹return› gives ‹undefined›.|افصل الحساب عن الطباعة.|Separate calculation from printing.
10|Ask me to convert functions to arrows and say when not to.|السهمية لا تملك ‹this› خاصًا.|Arrows have no own ‹this›.|حوّل 3 دوال.|Convert three functions.
11|Give me array mutation puzzles: which methods change the original?|‹toSorted› لا تعدّل الأصل.|‹toSorted› does not mutate.|انسخ قبل التعديل.|Copy before changing.
12|Describe data transformations and let me choose map, filter, find or reduce.|‹map› تعيد مصفوفة بنفس الطول.|‹map› returns an array of the same length.|حوّل حلقة إلى ‹filter› ثم ‹map›.|Rewrite a loop as ‹filter› then ‹map›.
13|Ask me to model a library book as an object, then improve my design.|لا تخزّن قيمًا يمكن حسابها.|Do not store what you can compute.|استخدم ‹?.› للقيم الناقصة.|Use ‹?.› for missing values.
14|Show this-related bugs in object methods and let me explain them.|طريقة استدعاء الدالة تحدد ‹this›.|How it is called decides ‹this›.|أصلح الخطأ بطريقتين.|Fix it in two ways.
15|Draw a small DOM tree as text and ask me to name parents and children.|قارن بلوحة Elements.|Compare with the Elements panel.|عدّل صفحة من الـ Console.|Change a page from the Console.
16|Give me HTML and ask for the best selector call for each target.|‹querySelector› قد تعيد ‹null›.|‹querySelector› can return ‹null›.|تعامل مع حالة ‹null›.|Handle the ‹null› case.
18|Review my event code for delegation, duplicate listeners and keyboard support.|زر حقيقي يعمل بالمفتاح والنقر.|A real button works with keys and clicks.|استبدل عدة مستمعين بمستمع واحد.|Replace many listeners with one.
19|Ask me to destructure nested API data safely.|التفكيك من ‹undefined› يرمي خطأ.|Destructuring ‹undefined› throws.|أضف قيمًا افتراضية.|Add default values.
20|Give me shallow copy puzzles using spread.|‹...› نسخة سطحية فقط.|‹...› is only a shallow copy.|جرّب ‹structuredClone›.|Try ‹structuredClone›.
21|Help me split a script into modules and ask me what each should export.|الوحدات تحتاج ‹type="module"› وخادمًا محليًا.|Modules need ‹type="module"› and a local server.|قسّم ملفك إلى وحدتين.|Split your file into two modules.
22|Give me execution order puzzles with setTimeout and fetch.|شغّلها لتتأكد.|Run them to confirm.|ارسم ترتيب التنفيذ.|Draw the execution order.
23|Show promise chains with missing returns or catch and let me fix them.|كل سلسلة تنتهي بمعالجة خطأ.|Every chain handles errors.|حوّلها إلى ‹async/await›.|Convert it to ‹async/await›.
25|Review my error handling: what should be caught, shown to users or rethrown?|لا ‹catch› فارغ.|No empty ‹catch›.|اعرض رسالة مفهومة وسجّل التفاصيل.|Show a clear message and log details.
`,
ajs: `
1|Give me hoisting and TDZ puzzles and ask for the output first.|شغّلها قبل قبول الشرح.|Run them before accepting the explanation.|أعد كتابة مثال بلا مفاجآت.|Rewrite one without surprises.
3|Quiz me on this with call, apply, bind and arrows.|السهمية لا يغيّرها ‹bind›.|‹bind› does not change an arrow.|أصلح دالة فقدت ‹this›.|Fix a method that lost ‹this›.
4|Ask me to compose small functions for a data pipeline, then review purity.|الدالة النقية لا تعدّل مدخلاتها.|A pure function does not change inputs.|اكتب ‹pipe› بنفسك.|Write your own ‹pipe›.
5|Let me implement debounce. Then test it with rapid calls and point out bugs.|اختبر بمؤقتات حقيقية.|Test with real timers.|أضف ‹cancel›.|Add ‹cancel›.
6|Draw a prototype chain puzzle and ask where each property comes from.|استخدم ‹Object.getPrototypeOf› للتأكد.|Confirm with ‹Object.getPrototypeOf›.|اصنع كائنًا بـ ‹Object.create›.|Build an object with ‹Object.create›.
7|Review my class for private state and misuse of static.|‹#› خصوصية حقيقية من اللغة.|‹#› is real language privacy.|حوّل حقلًا عامًا إلى خاص.|Make a public field private.
8|Present inheritance designs and ask me when composition is better.|سلاسل الوراثة العميقة إشارة خطر.|Deep hierarchies are a warning sign.|أعد تصميم مثال بالتركيب.|Redesign one with composition.
9|Quiz me on writable, enumerable and configurable.|‹Object.freeze› سطحي.|‹Object.freeze› is shallow.|اكتب تجميدًا عميقًا.|Write a deep freeze.
10|Ask me to build a validating Proxy and list its pitfalls.|أعد ‹true› من ‹set› واستخدم ‹Reflect›.|Return ‹true› from ‹set› and use ‹Reflect›.|أضف سجل قراءة.|Add read logging.
11|Let me make a range object iterable and test it with for of and spread.|‹next› تعيد ‹value› و‹done›.|‹next› returns ‹value› and ‹done›.|طبّق ‹Symbol.iterator›.|Implement ‹Symbol.iterator›.
12|Give me generator output puzzles including next with a value.|تتبّع كل توقف عند ‹yield›.|Trace each pause at ‹yield›.|اكتب مولّد صفحات.|Write a paging generator.
13|Give me 4 caching cases and ask which collection fits.|‹WeakMap› لا يمكن المرور عليها.|A ‹WeakMap› is not iterable.|خزّن نتائج بلا تسريب ذاكرة.|Cache results without leaking.
14|Show a tagged template for escaping HTML and ask me to break it.|لا تكتب مُعقّم HTML للإنتاج بنفسك.|Do not ship your own HTML sanitizer.|اكتب وسمًا للتنسيق.|Write a formatting tag.
16|Describe 4 loading scenarios and let me pick all, allSettled, race or any.|‹all› ترفض عند أول فشل.|‹all› rejects on the first failure.|أضف مهلة بـ ‹race›.|Add a timeout with ‹race›.
18|Review my cancellation code for AbortController misuse.|‹AbortError› ليس خطأ للمستخدم.|‹AbortError› is not a user-facing error.|ألغِ البحث السابق عند كتابة جديدة.|Cancel the previous search on new input.
19|Help me design an error class hierarchy and challenge it.|استخدم ‹cause› لحفظ الأصل.|Keep the original with ‹cause›.|اكتب ‹ValidationError›.|Write a ‹ValidationError›.
20|Give me regex tasks and test my patterns with tricky inputs.|احذر الأنماط التي تتباطأ جدًا.|Beware of catastrophic backtracking.|استخدم مجموعات مسماة.|Use named groups.
21|Ask me to build a tiny event emitter, then find its leaks.|كل اشتراك له إلغاء.|Every subscription can unsubscribe.|أضف ‹off› و‹once›.|Add ‹off› and ‹once›.
22|Here is my slow code. Ask for measurements before suggesting changes.|قِس بلوحة Performance قبل وبعد.|Measure before and after in the Performance panel.|أصلح أكبر عنق زجاجة فقط.|Fix only the biggest bottleneck.
`,
};
