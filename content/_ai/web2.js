export default {
ts: `
1|Show me 3 JavaScript bugs that types would catch and 2 they would not.|الأنواع لا تفحص البيانات وقت التشغيل.|Types do not check runtime data.|حوّل ملف JS صغيرًا.|Convert a small JS file.
2|Help me verify my setup step by step. Ask for the output of each command.|تأكد بـ ‹tsc --version›.|Confirm with ‹tsc --version›.|شغّل أول ملف بنفسك.|Run your first file.
3|Ask me to guess inferred types before revealing them.|مرّر المؤشر لترى النوع الحقيقي.|Hover to see the real type.|احذف الأنواع الزائدة.|Remove redundant annotations.
4|Give me cases and ask: array, tuple, enum or union of literals?|اتحاد القيم الحرفية غالبًا أبسط من ‹enum›.|A literal union is often simpler than ‹enum›.|استبدل ‹enum› واحدًا.|Replace one ‹enum›.
5|Let me type 4 functions including optional and rest parameters, then review.|لا ‹any› ضمنية.|No implicit ‹any›.|اكتب نوع دالة رد النداء.|Type a callback.
6|Ask me to model a product with type or interface and justify it.|كلاهما يصلح غالبًا؛ كن ثابتًا.|Both usually work; be consistent.|اجعل ‹id› للقراءة فقط.|Make ‹id› readonly.
7|Give me a UI with loading, success and error and let me model it as a discriminated union.|لا حالات مستحيلة.|No impossible states.|أضف فحص ‹never›.|Add a ‹never› exhaustiveness check.
10|Quiz me on generic constraints and why each call passes or fails.|جرّب استدعاء يجب أن يفشل.|Try a call that must fail.|استخدم ‹extends›.|Use ‹extends›.
11|Ask me to predict types from keyof, typeof and satisfies.|‹satisfies› تفحص دون توسيع النوع.|‹satisfies› checks without widening.|اشتق نوعًا من كائن.|Derive a type from an object.
12|Give me mapped and conditional type puzzles, from easy to hard.|مرّر المؤشر على النتيجة.|Hover over the result.|اكتب ‹Readonly› بنفسك.|Write your own ‹Readonly›.
13|Describe needs and let me pick Pick, Omit, Partial or Record.|‹Omit› لا يشتكي من مفتاح غير موجود.|‹Omit› accepts keys that do not exist.|اشتق نوع نموذج تعديل.|Derive an edit form type.
14|Help me type event names with template literal types.|احذر انفجار عدد التركيبات.|Watch combinatorial explosion.|ولّد ‹onClick› من ‹click›.|Generate ‹onClick› from ‹click›.
15|Review my class for visibility modifiers and unnecessary state.|‹private› في TS تختفي وقت التشغيل.|TS ‹private› disappears at runtime.|قارنها بـ ‹#›.|Compare with ‹#›.
16|Ask me when to use implements versus extends.|‹implements› لا تضيف كودًا.|‹implements› adds no code.|استخدم ‹override›.|Use ‹override›.
17|Why does my import fail? Ask about tsconfig and package type first.|لا تقبل حلًا بـ ‹// @ts-ignore›.|Reject a ‹// @ts-ignore› fix.|أضف أنواعًا بـ ‹@types›.|Add types with ‹@types›.
18|Explain my tsconfig line by line and flag risky or outdated options.|قارن بمرجع TSConfig الرسمي.|Compare with the official TSConfig reference.|فعّل ‹strict›.|Enable ‹strict›.
19|Which modern features here need a newer runtime or compiler? Ask me before answering.|تحقق من إصدارك الفعلي.|Check your actual version.|جرّب ‹using› أو مزخرفًا في ملف تجريبي.|Try ‹using› or a decorator in a scratch file.
20|Ask me to type async functions and errors correctly.|المتغير في ‹catch› نوعه ‹unknown›.|The ‹catch› variable is ‹unknown›.|اكتب ‹Promise<User>›.|Write ‹Promise<User>›.
22|Review my fetch and DOM typing for unsafe assertions.|‹json()› لا تضمن الشكل.|‹json()› guarantees no shape.|أضف حارس نوع.|Add a type guard.
23|Show where mixing two string ids causes bugs and let me fix it with branded types.|العلامة لا وجود لها وقت التشغيل.|The brand does not exist at runtime.|ميّز ‹UserId›.|Brand a ‹UserId›.
24|Suggest a minimal ESLint and formatting setup and explain each rule.|اعتمد التوثيق الحالي لإعداد ESLint.|Follow current docs for ESLint config.|شغّل الفحص في أمر واحد.|Run checks with one command.
25|Review my React props and state types.|تجنب ‹any› في الأحداث.|No ‹any› on events.|اكتب مكوّنًا عامًا.|Write a generic component.
26|Compare typing a component in Vue and Angular and ask me to do one.|راجع توثيق إصدارك.|Check the docs for your version.|اكتب خصائص مكوّن.|Type component inputs.
27|Plan a gradual migration of my JavaScript project and ask what blocks each step.|خطوات صغيرة والمشروع يعمل بعد كل واحدة.|Small steps; the project runs after each.|ابدأ بـ ‹allowJs›.|Start with ‹allowJs›.
28|Run a mock TypeScript interview: one question at a time, then grade my answers.|راجع أي معلومة تشك فيها.|Verify anything you doubt.|سلّم المشروع الختامي.|Ship the capstone.
`,
bs: `
1|Compare Bootstrap via CDN and npm and ask which fits my project.|تأكد أن الأرقام من Bootstrap 5.|Make sure versions are Bootstrap 5.|أنشئ صفحة بالروابط الرسمية.|Create a page with the official links.
2|Ask me the container width at several screen sizes.|راجع جدول نقاط الكسر الرسمي.|Check the official breakpoint table.|قارن ‹container› و‹container-fluid›.|Compare ‹container› and ‹container-fluid›.
4|Give me a layout sketch in words and let me write the grid classes.|‹g-*› للمسافات بين الأعمدة.|‹g-*› sets gutters.|غيّر الترتيب بـ ‹order-md-*›.|Reorder with ‹order-md-*›.
5|Review my text and color classes for contrast.|‹text-bg-*› تضبط النص مع الخلفية.|‹text-bg-*› pairs text with background.|جرّب الوضع الداكن.|Try dark mode.
6|Quiz me on what ms-3, pe-md-2 and w-50 mean.|‹s› و‹e› بداية ونهاية لدعم RTL.|‹s› and ‹e› mean start and end for RTL.|اضبط بطاقة بأدوات المسافات فقط.|Space a card with utilities only.
7|Describe alignments and let me choose the flex utilities.|‹justify-content-*› للمحور الرئيسي.|‹justify-content-*› is the main axis.|وسّط عنصرًا أفقيًا ورأسيًا.|Center an element both ways.
8|Ask me to style a box with border, shadow and position utilities.|‹position-absolute› يحتاج أبًا ‹position-relative›.|‹position-absolute› needs a ‹position-relative› parent.|أضف شارة على أيقونة.|Put a badge on an icon.
9|Review my buttons: is each one a button or a link?|الزر الأيقوني له ‹aria-label›.|Icon buttons need ‹aria-label›.|ابنِ مجموعة أزرار.|Build a button group.
10|Critique my card grid for equal heights and image alt text.|‹h-100› للتساوي.|‹h-100› equalises height.|ابنِ 3 بطاقات متجاوبة.|Build three responsive cards.
11|Why does my navbar toggle not work? Ask me what I included.|يحتاج ‹bootstrap.bundle› و‹data-bs-*›.|It needs ‹bootstrap.bundle› and ‹data-bs-*›.|اجعله ينطوي على الهاتف.|Collapse it on phones.
13|Help me design validation messages that help users fix errors.|تحقق الخادم إلزامي أيضًا.|Server validation is still required.|استخدم ‹needs-validation›.|Use ‹needs-validation›.
14|Ask me how to make a wide table usable on phones.|‹table-responsive› تغلّف الجدول.|‹table-responsive› wraps the table.|أضف رؤوسًا صحيحة.|Add proper headers.
15|Give me situations and ask: alert, badge, progress or spinner?|التنبيه المهم له ‹role="alert"›.|Important alerts need ‹role="alert"›.|أضف نصًا مخفيًا للـ spinner.|Add hidden text to the spinner.
16|Review my modal for focus, title and closing behavior.|‹aria-labelledby› يربط العنوان.|‹aria-labelledby› links the title.|أغلقها بـ Escape.|Close it with Escape.
17|Ask me when hiding content in an accordion hurts users.|لا تُخفِ معلومة أساسية.|Do not hide essential information.|ابنِ أسئلة شائعة.|Build an FAQ.
18|Why do tooltips not appear? Ask about initialisation first.|التلميحات تحتاج تفعيلًا بـ JavaScript.|Tooltips must be initialised with JavaScript.|فعّل تلميحًا واحدًا.|Enable one tooltip.
20|Act as a reviewer for my landing page spec, then for the result.|اختبر 320px وRTL.|Test 320px and RTL.|انشر وسجّل التحسينات.|Publish and note improvements.
`,
tw: `
1|Quiz me on utility-first trade-offs compared with writing CSS classes.|تأكد أن الإعداد المقترح v4.|Make sure the suggested setup is v4.|جهّز مشروعًا بـ Vite.|Set up a project with Vite.
2|Give me designs with pixel spacing and let me convert them to Tailwind classes.|الوحدة 0.25rem.|One unit is 0.25rem.|استخدم ‹ms-*› و‹me-*›.|Use ‹ms-*› and ‹me-*›.
3|Check my color classes for contrast, including opacity modifiers.|الشفافية تقلل التباين.|Opacity lowers contrast.|جرّب ‹bg-sky-500/20›.|Try ‹bg-sky-500/20›.
4|Review my typography scale and line length.|كبّر الخط بـ ‹rem› لا بقيم ثابتة.|Scale text in ‹rem›, not fixed values.|نسّق مقالًا قصيرًا.|Style a short article.
5|Ask me what w-full, max-w-md and min-h-dvh will do.|‹w-screen› قد تسبب تمريرًا أفقيًا.|‹w-screen› can cause horizontal scroll.|استخدم ‹size-10›.|Use ‹size-10›.
6|Describe alignments and let me write flex classes.|‹min-w-0› يحل فيض النص داخل flex.|‹min-w-0› fixes text overflow in flex.|ابنِ شريط أدوات يلتف.|Build a wrapping toolbar.
7|Give me grid sketches and let me write the classes.|صنف بلا بادئة للهاتف.|Unprefixed classes target phones.|استخدم ‹col-span-2›.|Use ‹col-span-2›.
8|Quiz me on positioning and z-index problems.|‹z-*› يحتاج سياق تكديس.|‹z-*› depends on stacking context.|ثبّت شريطًا علويًا.|Make a sticky top bar.
9|Ask me to recreate a card edge and focus ring from a description.|لا تحذف مؤشر التركيز.|Do not remove the focus indicator.|استخدم ‹focus-visible:ring-2›.|Use ‹focus-visible:ring-2›.
10|Explain v4 gradient classes and ask me to build two.|في v4 الاسم ‹bg-linear-to-r›.|In v4 it is ‹bg-linear-to-r›.|ضع نصًا مقروءًا فوق صورة.|Put readable text over an image.
12|List states my button is missing and ask me to add them.|‹disabled:› مع سمة ‹disabled› حقيقية.|‹disabled:› needs a real ‹disabled› attribute.|أضف ‹hover› و‹focus› و‹active›.|Add ‹hover›, ‹focus› and ‹active›.
13|Give me interactions and ask: group, peer or has?|‹peer› يعمل على الإخوة اللاحقين فقط.|‹peer› styles later siblings only.|أظهر خطأ الحقل بـ ‹peer-invalid›.|Show a field error with ‹peer-invalid›.
15|Review my animations for motion sensitivity.|استخدم ‹motion-reduce:›.|Use ‹motion-reduce:›.|أضف انتقالًا لبطاقة.|Add a card transition.
16|When is an arbitrary value fine and when is it a smell? Test me.|التكرار يعني رمزًا في ‹@theme›.|Repetition means a ‹@theme› token.|استبدل قيمة مكررة.|Replace a repeated value.
17|Help me define brand tokens and challenge the names.|‹--color-*› تولّد أصنافًا.|‹--color-*› generates utilities.|أضف لونًا وخطًا.|Add a color and a font.
19|Review my form for labels, error states and keyboard focus.|الخطأ لا يُعرض باللون وحده.|Errors are not shown by color alone.|أضف رسالة نصية.|Add a text message.
20|Act as a reviewer: compare my pricing cards with my spec.|احذف الأصناف المتعارضة.|Remove conflicting classes.|اختبر الهاتف والوضع الداكن.|Test phone and dark mode.
`,
vue: `
1|Ask me when a framework helps and when plain JavaScript is enough.|لا تفترض أن الإطار مطلوب دائمًا.|Do not assume a framework is always needed.|اعرض رسالة تفاعلية.|Show a reactive message.
2|Explain createApp, setup and mount by asking me to order them.|‹mount› تأتي أخيرًا.|‹mount› comes last.|أنشئ مشروعًا بـ ‹npm create vue@latest›.|Create a project with ‹npm create vue@latest›.
3|Give me template expressions and ask which are allowed.|تعبير واحد لا عبارات.|Expressions only, no statements.|اعرض قيمة محسوبة.|Show a derived value.
5|Show functions called from templates and ask when they run.|الدالة في القالب تُنفَّذ كل عرض.|A template call runs on every render.|انقل الحساب إلى ‹computed›.|Move the work to ‹computed›.
6|Give me derived values and ask me to write them with computed.|بلا آثار جانبية داخلها.|No side effects inside.|اصنع فلترة قائمة.|Filter a list.
7|Ask me which attributes need v-bind.|لا تربط رابطًا غير موثوق.|Never bind an untrusted URL.|اربط ‹disabled›.|Bind ‹disabled›.
8|Give me cases and ask: v-if or v-show?|‹v-show› يبقي العنصر في DOM.|‹v-show› keeps the element in the DOM.|أضف حالة فارغة.|Add an empty state.
9|Show v-for key mistakes and let me find them.|لا تستخدم الفهرس مفتاحًا لقائمة تتغير.|No index keys for changing lists.|أضف وحذف عناصر.|Add and remove items.
10|Quiz me on event modifiers.|‹.prevent› و‹.stop› مختلفان.|‹.prevent› and ‹.stop› differ.|جرّب ‹@keyup.enter›.|Try ‹@keyup.enter›.
11|Ask me what v-model expands to on different inputs.|‹checkbox› تعطي قيمة منطقية.|A ‹checkbox› gives a boolean.|ابنِ نموذج إعدادات.|Build a settings form.
12|Give me UI states and let me write class bindings.|اللون وحده لا يكفي لنقل الحالة.|Color alone cannot carry state.|أضف نصًا للحالة.|Add a text for the state.
13|Help me split a page into components and challenge my split.|مكوّن له مسؤولية واحدة.|One responsibility per component.|استخرج بطاقة.|Extract a card component.
14|Show a component that mutates a prop and ask me to fix it.|الخصائص للقراءة فقط.|Props are read-only.|استخدم ‹defineProps›.|Use ‹defineProps›.
16|Refactor scattered logic into a composable with me, one question at a time.|اسمها يبدأ بـ ‹use›.|Its name starts with ‹use›.|اكتب ‹useCounter›.|Write ‹useCounter›.
17|Give me ref versus reactive cases.|إعادة إسناد ‹reactive› تفقد الربط.|Reassigning a ‹reactive› loses the link.|استخدم ‹toRefs›.|Use ‹toRefs›.
19|Ask me which lifecycle hook fits each task.|نظّف المؤقتات في ‹onUnmounted›.|Clear timers in ‹onUnmounted›.|أضف مؤقتًا مع تنظيفه.|Add a timer with cleanup.
20|Review my form validation and error messages.|التحقق في الخادم أيضًا.|Validate on the server too.|اعرض خطأ لكل حقل.|Show per-field errors.
21|Help me design routes for a small app and ask about 404 and guards.|حارس الواجهة ليس أمانًا.|A client guard is not security.|أضف صفحة غير موجودة.|Add a not-found route.
22|Ask me what state belongs in Pinia and what stays local.|ليس كل شيء عامًا.|Not everything is global.|أنشئ مخزنًا صغيرًا.|Create a small store.
`,
};
