/* Interview-style framing for the JavaScript arena. DISPLAY ONLY: ids, order, checks, levels and points of the challenges are untouched.
   kind: what the visitor is doing (fix a bug / predict-and-fix / classic interview question / real-world task / API handling / DOM)
   diff: easy | medium | hard (shown instead of the old four-level label)
   ticket: the work-style context, written like a real ticket or interview prompt */
export const KINDS = {
  bug: { ar: "أصلح الخطأ", en: "Fix the bug" }, build: { ar: "اكتب الحل", en: "Build it" }, output: { ar: "توقّع ثم أصلح", en: "Predict, then fix" },
  interview: { ar: "سؤال مقابلة", en: "Interview question" }, api: { ar: "التعامل مع API", en: "API handling" }, dom: { ar: "واجهة وDOM", en: "UI & DOM" },
};
export const DIFF = { easy: { ar: "سهل", en: "Easy" }, medium: { ar: "متوسط", en: "Medium" }, hard: { ar: "صعب", en: "Hard" }, master: { ar: "محترف", en: "Master" } };
const t = (ar, en) => ({ ar, en });
export const META = {
  "js-1": { kind: "bug", diff: "easy", ticket: t("تذكرة دعم #1042: رسالة الترحيب في بريد التسجيل تظهر حرفيًا «Hello name». أصلحها قبل إرسال الدفعة التالية.", "Support ticket #1042: the welcome email prints “Hello name” literally. Fix it before the next batch goes out.") },
  "js-2": { kind: "bug", diff: "easy", ticket: t("بلاغ من QA: طالب حصل على 90 بالضبط وظهرت له B بدل A. ابحث عن الحدّ المكسور.", "QA report: a student with exactly 90 got a B instead of an A. Find the broken boundary.") },
  "js-3": { kind: "build", diff: "easy", ticket: t("فريق التحليلات يحتاج دالة صغيرة لمجموع الأرقام الزوجية في تقرير شهري.", "The analytics team needs a small helper that sums the even numbers for a monthly report.") },
  "js-4": { kind: "build", diff: "medium", ticket: t("التسويق يريد قائمة أسماء البالغين بأحرف كبيرة لحملة بريدية، دون المساس ببيانات المستخدمين.", "Marketing wants the adult users’ names in capitals for a campaign, without touching the stored user data.") },
  "js-5": { kind: "interview", diff: "medium", ticket: t("مراجعة كود: «لا تغيّر الحالة مباشرة». أعد كتابة عربة التسوق بلا تعديل على الأصل.", "Code review: “don’t mutate state directly.” Rewrite the shopping cart without modifying the original.") },
  "js-6": { kind: "interview", diff: "medium", ticket: t("سؤال مقابلة كلاسيكي عن الـclosures: عدّادان يجب أن يعملا باستقلال.", "A classic closures interview question: two counters must work independently.") },
  "js-7": { kind: "bug", diff: "medium", ticket: t("«ابحث عن الخطأ»: كود يبدو سليمًا لكنه يعطي نتيجة خاطئة. اقرأ بتمعّن قبل أن تعدّل.", "“Find the bug”: code that looks fine but returns the wrong result. Read carefully before you edit.") },
  "js-8": { kind: "dom", diff: "medium", ticket: t("فريق المنتج: زر عدّاد تفاعلي في الصفحة. شاهد المعاينة الحيّة وتأكد أن الضغط يحدّث الرقم.", "Product team: an interactive counter button on the page. Watch the live preview and confirm each click updates the number.") },
  "js-9": { kind: "api", diff: "medium", ticket: t("صفحة الدفع تجمع مبلغين من خدمتين. تعامل مع الوعود (Promises) بالترتيب الصحيح.", "The checkout page adds amounts from two services. Handle the promises in the right order.") },
  "js-10": { kind: "interview", diff: "hard", ticket: t("التقرير يستغرق 8 ثوانٍ مع بيانات كبيرة. سؤال مقابلة شائع: حسّن الخوارزمية.", "The report takes 8 seconds on large data. A common interview question: make the algorithm fast.") },
  "js-11": { kind: "interview", diff: "hard", ticket: t("مقابلة: ماذا يحدث عند استدعاء دالة بلا معاملات؟ استعمل القيم الافتراضية وrest.", "Interview: what happens when a function is called without arguments? Use default and rest parameters.") },
  "js-12": { kind: "api", diff: "hard", ticket: t("استجابة API متداخلة ومليئة بالحقول. استخرج ما تحتاجه بـdestructuring وقيم افتراضية آمنة.", "A nested API response full of fields. Pull out what you need with destructuring and safe defaults.") },
  "js-13": { kind: "interview", diff: "hard", ticket: t("مقابلة شركات كبيرة: اكتب once بحيث تُنفَّذ الدالة مرة واحدة فقط مهما تكرر النداء.", "Big-company interview: write once so a function runs only a single time no matter how often it is called.") },
  "js-14": { kind: "interview", diff: "hard", ticket: t("برمجة وظيفية: اكتب pipe لتسلسل الدوال، وهو سؤال شائع في مقابلات الواجهات.", "Functional programming: write pipe to chain functions, a favourite in front-end interviews.") },
  "js-15": { kind: "output", diff: "hard", ticket: t("توقّع الناتج أولًا: لماذا تطبع الحلقة نفس الرقم؟ ثم أصلحها. من أشهر أسئلة المقابلات.", "Predict the output first: why does the loop print the same number? Then fix it. One of the most famous interview puzzles.") },
  "js-16": { kind: "dom", diff: "hard", ticket: t("جدول فيه آلاف الصفوف وكل صف له مستمع نقر. استعمل event delegation بمستمع واحد.", "A table with thousands of rows, each with its own click listener. Use event delegation with a single listener.") },
  "js-17": { kind: "api", diff: "hard", ticket: t("استجابة JSON تالفة أسقطت الصفحة أمس. اكتب قراءة آمنة تلتقط الخطأ بدل أن تنهار.", "A corrupt JSON response crashed the page yesterday. Write a safe parser that catches the error instead of crashing.") },
  "js-18": { kind: "build", diff: "hard", ticket: t("تنظيف بيانات: أزل التكرار مع عدّ مرات الظهور، لقاعدة بيانات عملاء مليئة بالمكررات.", "Data cleanup: remove duplicates while counting occurrences, for a customer table full of repeats.") },
  "js-19": { kind: "build", diff: "hard", ticket: t("جدول المنتجات يُرتَّب بمفتاحين دون تعديل القائمة الأصلية التي تعرضها الواجهة.", "Sort the product table by two keys without mutating the list the UI is rendering.") },
  "js-20": { kind: "api", diff: "hard", ticket: t("حادثة إنتاج: طلب واحد فاشل أسقط لوحة التحكم كلها. اجلب بالتوازي واجعل الفشل الجزئي لا يكسر الباقي.", "Production incident: one failed request took down the whole dashboard. Fetch in parallel and make partial failure harmless.") },
};

/* levels 21–57 (appended: ids and order of 1–20 are unchanged) */
META["js-21"] = { kind: "build", diff: "hard", ticket: t("طلب من فريق الواجهة: عرض 5000 عنصر على صفحات من n عناصر. اقسم القائمة دون المساس بالأصل.", "Frontend request: show 5,000 items in pages of n. Split the list without touching the original.") };
META["js-22"] = { kind: "interview", diff: "hard", ticket: t("سؤال مقابلة: سطّح مصفوفة متداخلة بأي عمق دون flat().", "Interview: flatten an array nested to any depth without flat().") };
META["js-23"] = { kind: "build", diff: "hard", ticket: t("تقرير المبيعات يحتاج تجميع الطلبات حسب الحالة. اكتب groupBy قابلة لإعادة الاستعمال.", "The sales report needs orders grouped by status. Write a reusable groupBy.") };
META["js-24"] = { kind: "interview", diff: "hard", ticket: t("مقابلة شائعة: هل الكلمتان من الحروف نفسها؟ انتبه للحالة والمسافات.", "A common interview question: do two words use the same letters? Mind case and spaces.") };
META["js-25"] = { kind: "interview", diff: "hard", ticket: t("دالة ثقيلة تُستدعى بالمُدخل نفسه آلاف المرات. أضف ذاكرة مؤقتة (memoize).", "An expensive function is called with the same input thousands of times. Add memoization.") };
META["js-26"] = { kind: "interview", diff: "hard", ticket: t("مقابلة وظيفية: حوّل دالة ثلاثية المعاملات إلى سلسلة دوال (currying).", "Functional interview: turn a three-argument function into a chain (currying).") };
META["js-27"] = { kind: "bug", diff: "hard", ticket: t("خطأ شبحي: تعديل نسخة من الإعدادات غيّر الإعدادات الأصلية. اكتب نسخًا عميقًا حقيقيًا.", "A ghost bug: editing a copy of the settings changed the original. Write a real deep copy.") };
META["js-28"] = { kind: "interview", diff: "hard", ticket: t("مراجعة كود: اجمع تحويلات البيانات في دالة واحدة بترتيب من اليمين إلى اليسار.", "Code review: merge the data transforms into one function running right to left.") };
META["js-29"] = { kind: "build", diff: "hard", ticket: t("قائمة العملاء فيها تكرار بنفس المعرّف. أبقِ أول ظهور فقط وحافظ على الترتيب.", "The customer list has duplicate ids. Keep the first occurrence only and preserve the order.") };
META["js-30"] = { kind: "interview", diff: "hard", ticket: t("سؤال Google الشهير: رقمان مجموعهما الهدف، بمرور واحد.", "The famous interview classic: two numbers adding up to a target, in one pass.") };
META["js-31"] = { kind: "interview", diff: "hard", ticket: t("مقابلة: تحقق أن الأقواس في الكود المُدخل متوازنة (مثل محرر الأكواد).", "Interview: check the brackets in the input code are balanced (like a code editor does).") };
META["js-32"] = { kind: "interview", diff: "hard", ticket: t("مقابلة: ابحث في مليون عنصر مرتب بنحو عشرين خطوة فقط.", "Interview: search a million sorted items in about twenty steps.") };
META["js-33"] = { kind: "build", diff: "hard", ticket: t("عرض دوّار للصور يحتاج تدوير القائمة k خطوات دون تعديل الأصل.", "A photo carousel needs the list rotated k steps without mutating the original.") };
META["js-34"] = { kind: "build", diff: "hard", ticket: t("ربط الواجهة بالـAPI: حوّل مفاتيح camelCase إلى snake_case.", "Wiring the UI to the API: convert camelCase keys to snake_case.") };
META["js-35"] = { kind: "build", diff: "hard", ticket: t("تحليل نصوص: عدّ تكرار الكلمات لبناء سحابة كلمات.", "Text analytics: count word frequency to build a word cloud.") };
META["js-36"] = { kind: "interview", diff: "hard", ticket: t("خطوة merge sort: ادمج قائمتين مرتبتين بمرور واحد.", "The merge step of merge sort: join two sorted lists in a single pass.") };
META["js-37"] = { kind: "interview", diff: "hard", ticket: t("اختبار الوحدة يقارن كائنين متطابقين لكنه يفشل لأن === يقارن المراجع. اكتب مقارنة عميقة.", "A unit test compares two identical objects but fails because === compares references. Write a deep comparison.") };
META["js-38"] = { kind: "api", diff: "hard", ticket: t("واجهة الـAPI يجب ألا ترسل إلا الحقول المسموحة. اكتب pick.", "The API must only send allowed fields. Write pick.") };
META["js-39"] = { kind: "build", diff: "hard", ticket: t("فصل الطلبات الناجحة عن الفاشلة بمرور واحد.", "Separate successful orders from failed ones in a single pass.") };
META["js-40"] = { kind: "interview", diff: "hard", ticket: t("مولّد كسول: تسلسل ضخم بلا استهلاك ذاكرة.", "A lazy generator: a huge sequence with no memory cost.") };
META["js-41"] = { kind: "interview", diff: "master", ticket: t("مقابلة OOP: عدّاد لا يمكن تغيير قيمته من الخارج (حقل خاص).", "OOP interview: a counter whose value cannot be changed from outside (private field).") };
META["js-42"] = { kind: "interview", diff: "master", ticket: t("مقابلة تصميم: اكتب مرسل أحداث (publish/subscribe) صغيرًا.", "Design interview: write a small event emitter (publish/subscribe).") };
META["js-43"] = { kind: "api", diff: "master", ticket: t("الشبكة غير مستقرة: أعد محاولة الطلب حتى n مرات قبل الاستسلام.", "The network is flaky: retry the request up to n times before giving up.") };
META["js-44"] = { kind: "api", diff: "master", ticket: t("طلب علّق الصفحة: ضع مهلة للوعد وارفض بـ timeout.", "A request froze the page: put a timeout on the promise and reject with timeout.") };
META["js-45"] = { kind: "api", diff: "master", ticket: t("الخادم لا يتحمل الطلبات المتوازية في هذا الإجراء: نفّذها بالتسلسل.", "The server cannot take parallel calls for this operation: run them in sequence.") };
META["js-46"] = { kind: "api", diff: "master", ticket: t("رفع 500 صورة: لا تتجاوز 3 رفعات في آن واحد.", "Uploading 500 images: never more than 3 uploads at once.") };
META["js-47"] = { kind: "dom", diff: "master", ticket: t("البحث الفوري يرسل طلبًا مع كل حرف. أخّر الطلب حتى يتوقف المستخدم عن الكتابة.", "Instant search fires a request on every keystroke. Delay it until the user stops typing.") };
META["js-48"] = { kind: "dom", diff: "master", ticket: t("حدث scroll يُطلق مئات المرات في الثانية. حدّد معدّله.", "The scroll event fires hundreds of times a second. Rate-limit it.") };
META["js-49"] = { kind: "interview", diff: "master", ticket: t("سؤال تصميم: ذاكرة LRU صغيرة تحذف الأقدم استعمالًا.", "A design question: a small LRU cache evicting the least recently used key.") };
META["js-50"] = { kind: "build", diff: "master", ticket: t("ملفات الترجمة المتداخلة تحتاج مفاتيح مسطحة مثل a.b.c.", "Nested translation files need flat keys like a.b.c.") };
META["js-51"] = { kind: "build", diff: "master", ticket: t("اقرأ معاملات الرابط بنفسك: فك الترميز وتعامل مع المفاتيح بلا قيمة.", "Read the URL parameters yourself: decode them and handle keys without a value.") };
META["js-52"] = { kind: "interview", diff: "master", ticket: t("مقابلة: حوّل الأرقام إلى رومانية بجدول بدل شروط معقدة.", "Interview: convert numbers to Roman numerals with a table instead of tangled conditions.") };
META["js-53"] = { kind: "interview", diff: "master", ticket: t("مقابلة: أطول مقطع متزايد في مرور واحد.", "Interview: the longest increasing stretch in one pass.") };
META["js-54"] = { kind: "bug", diff: "master", ticket: t("نموذج التسجيل يقبل بريدًا بمسافة. اكتب فحص شكل البريد.", "The sign-up form accepts an email with a space in it. Write a shape check for emails.") };
META["js-55"] = { kind: "interview", diff: "master", ticket: t("سؤال إغلاقات: add(1)(2)(3).value() يعطي 6.", "A closures question: add(1)(2)(3).value() gives 6.") };
META["js-56"] = { kind: "api", diff: "master", ticket: t("استجابة API قد تكون ناقصة: اقرأ مسارًا عميقًا بلا انهيار.", "An API response may be incomplete: read a deep path without crashing.") };
META["js-57"] = { kind: "api", diff: "master", ticket: t("سلسلة معالجة غير متزامنة (middleware) تمرّر النتيجة من خطوة إلى أخرى.", "An async processing chain (middleware) passing the result from step to step.") };
