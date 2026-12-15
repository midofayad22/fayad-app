/* Interview-style framing for the JavaScript arena. DISPLAY ONLY: ids, order, checks, levels and points of the challenges are untouched.
   kind: what the visitor is doing (fix a bug / predict-and-fix / classic interview question / real-world task / API handling / DOM)
   diff: easy | medium | hard (shown instead of the old four-level label)
   ticket: the work-style context, written like a real ticket or interview prompt */
export const KINDS = {
  bug: { ar: "أصلح الخطأ", en: "Fix the bug" }, build: { ar: "اكتب الحل", en: "Build it" }, output: { ar: "توقّع ثم أصلح", en: "Predict, then fix" },
  interview: { ar: "سؤال مقابلة", en: "Interview question" }, api: { ar: "التعامل مع API", en: "API handling" }, dom: { ar: "واجهة وDOM", en: "UI & DOM" },
};
export const DIFF = { easy: { ar: "سهل", en: "Easy" }, medium: { ar: "متوسط", en: "Medium" }, hard: { ar: "صعب", en: "Hard" } };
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
