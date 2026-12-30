export default {
com: `
1|Give me 6 devices and ask whether each is a computer and why.|ابحث عن الإدخال والمعالجة والإخراج.|Look for input, processing and output.|عدّد 3 أجهزة حولك.|List three around you.
2|Quiz me on input, processing, storage and output for daily actions.|قارن تسلسلك بالدرس.|Compare with the lesson.|ارسم الدورة لعملية واحدة.|Draw the cycle for one action.
3|Give me items and ask: hardware or software?|البرنامج تعليمات لا قطعة.|Software is instructions, not a part.|اعرف برامج جهازك.|List software on your device.
4|Explain cores and clock speed, then ask me why more GHz is not everything.|لا تثق بأرقام معالج دون مصدر الشركة.|Do not trust CPU specs without the vendor source.|افتح مراقب المهام.|Open the task manager.
6|Ask me to compare SSD and HDD for 3 uses.|السرعة والسعر والمتانة.|Speed, price and durability.|اعرف نوع قرصك.|Find your drive type.
7|Which parts connect to a motherboard? Make me answer first.|تحقق من دليل لوحتك الحقيقي.|Check your real board manual.|ارسم مخططًا بسيطًا.|Draw a simple diagram.
8|Ask me when a GPU matters more than a CPU.|مهام متوازية كثيرة.|Many parallel tasks.|اذكر مثالين.|Give two examples.
9|Give me devices and ask: input, output or both?|شاشة اللمس الاثنان.|A touch screen is both.|صنّف ملحقاتك.|Classify your peripherals.
10|Ask me what an operating system does when I open two apps.|يدير المعالج والذاكرة والملفات.|It manages CPU, memory and files.|قارن نظامين تعرفهما.|Compare two systems you know.
11|Give me path puzzles with absolute and relative paths.|الامتداد لا يغيّر المحتوى.|An extension does not change content.|نظّم مجلد مشروع.|Organise a project folder.
12|Quiz me on converting small numbers between binary and decimal.|احسب بيدك وتأكد.|Calculate by hand and check.|حوّل عمرك إلى ثنائي.|Write your age in binary.
13|Ask me file size questions using bytes, KB and GB.|انتبه لفرق 1000 و1024.|Mind 1000 versus 1024.|احسب كم صورة تسع فلاشة.|Estimate photos per drive.
15|Ask me to trace what happens when I open a website, one step at a time.|DNS ثم الاتصال ثم الطلب.|DNS, then connection, then request.|افتح تبويب Network.|Open the Network tab.
16|Quiz me on the difference between the internet, the web and a browser.|الويب خدمة فوق الإنترنت.|The web runs on the internet.|اقرأ عنوان URL بأجزائه.|Break a URL into parts.
18|Make a timeline quiz about computing and let me order the events.|تحقق من التواريخ بمصدر موثوق.|Verify dates with a trusted source.|رتّب 5 محطات.|Order five milestones.
19|Ask me what cloud, mobile and AI computing change for users.|افصل الحقائق عن التوقعات.|Separate facts from predictions.|اذكر خدمة سحابية تستخدمها وبياناتها.|Name a cloud service and what it holds.
20|Test me on the whole course with 10 mixed questions, then list my weak lessons.|راجع أي إجابة تشك فيها في الدرس.|Check doubtful answers in the lesson.|أعد دراسة أضعف درسين.|Restudy your two weakest lessons.
21|Ask me which operations need kernel mode and why.|برامج المستخدم لا تلمس العتاد مباشرة.|User programs do not touch hardware directly.|اشرح الحدّ بين الوضعين.|Explain the boundary.
22|Walk me through reading a file as system calls, asking before telling.|الـ shell برنامج عادي.|The shell is an ordinary program.|جرّب ‹ls› أو ‹dir›.|Try ‹ls› or ‹dir›.
23|Give me scenarios and ask: process or thread?|الخيوط تشترك في الذاكرة.|Threads share memory.|اعرض العمليات على جهازك.|View processes on your machine.
24|Give me a tiny scheduling exercise with 3 processes and check my timeline.|أعد الحساب بنفسك.|Redo the arithmetic yourself.|قارن FCFS وRound Robin.|Compare FCFS and Round Robin.
25|Ask me what happens when memory is full.|التبديل أبطأ بكثير من الـ RAM.|Swapping is far slower than RAM.|راقب استهلاك الذاكرة.|Watch memory usage.
26|Quiz me on files, directories, permissions and journaling.|أنظمة الملفات تختلف.|File systems differ.|اعرف نظام ملفات قرصك.|Find your disk file system.
27|Explain interrupts with a key press, asking me to predict each step.|المقاطعة توقف مؤقتًا ثم تعود.|An interrupt pauses then resumes.|اعرض تعريفات جهازك.|View your drivers.
28|Ask me to order the boot steps.|الترتيب يختلف قليلًا بين الأنظمة.|Details differ between systems.|اكتب الخطوات من الذاكرة.|Write the steps from memory.
29|Give me permission scenarios and ask who can do what.|أقل صلاحية تكفي.|Least privilege is enough.|لا تعمل بحساب المدير دائمًا.|Do not work as admin all the time.
30|Give me safe terminal exercises in a scratch folder, one command at a time.|لا تنسخ أمر حذف لا تفهمه.|Never paste a delete command you do not understand.|نفّذها في مجلد تجريبي.|Run them in a scratch folder.
`,
prg: `
1|Ask me to write instructions for making tea, then find the ambiguities.|الحاسوب ينفّذ حرفيًا.|A computer follows literally.|أعد كتابتها بدقة.|Rewrite them precisely.
2|Ask me to order the steps from source code to a running program.|التفاصيل تختلف بين اللغات.|Details vary by language.|اشرحها بكلماتك.|Explain it in your words.
3|Give me a daily problem and make me decompose it before helping.|قطع صغيرة قابلة للاختبار.|Small testable pieces.|اكتب المراحل.|Write the steps.
4|Let me describe an algorithm, then test it with edge cases.|اختبر القائمة الفارغة والعنصر الواحد.|Test empty and single item.|اكتب pseudocode.|Write pseudocode.
5|Ask which language I would pick for 4 projects and challenge my reasons.|لا توجد لغة أفضل لكل شيء.|No language is best at everything.|اذكر سببًا لكل اختيار.|Give a reason for each.
6|Show code with syntax errors and let me find them from the message.|اقرأ رقم السطر.|Read the line number.|أصلح ثلاثة أخطاء.|Fix three errors.
7|Give me variable trace puzzles.|تتبّع القيمة سطرًا سطرًا.|Trace values line by line.|اختر أسماء واضحة.|Choose clear names.
8|Quiz me on types and conversions.|النص ‹"5"› ليس الرقم ‹5›.|The string ‹"5"› is not the number ‹5›.|حوّل إدخالًا إلى رقم.|Convert input to a number.
9|Give me expressions with precedence traps.|الأقواس توضّح القصد.|Parentheses show intent.|احسب ثم شغّل.|Compute, then run.
10|Describe rules and let me write conditions, then break them.|اختبر القيم الحدّية.|Test boundary values.|اكتب نظام تقديرات.|Write a grading rule.
12|Ask me to split a long script into functions.|دالة لكل مهمة.|One job per function.|أعط كل دالة اسم فعل.|Name each with a verb.
13|Quiz me on parameters versus arguments.|ترتيب القيم مهم.|Order matters.|أضف قيمة افتراضية.|Add a default.
14|Give me scope puzzles.|المتغير المحلي لا يُرى خارجًا.|Locals are invisible outside.|قلّل المتغيرات العامة.|Reduce globals.
15|Give me array index puzzles with off-by-one traps.|الفهرس يبدأ من صفر.|Indexing starts at zero.|اجمع عناصر مصفوفة.|Sum an array.
16|Ask me to model a student record.|اختر مفاتيح واضحة.|Choose clear keys.|اطبع ملخصًا له.|Print a summary.
19|Give me Git scenarios and ask which command fits. Warn me before risky ones.|راجع ‹git status› قبل أي أمر.|Check ‹git status› before any command.|أنشئ مستودعًا وأول commit.|Create a repo and first commit.
20|Interview me on the basics, one question at a time.|اشرح بصوتك قبل رؤية الإجابة.|Explain aloud before seeing answers.|ابنِ حاسبة صغيرة.|Build a small calculator.
21|Ask me for the base case of 3 recursive problems before showing code.|كل استدعاء يقترب من الحالة الأساسية.|Each call approaches the base case.|تتبّع ‹factorial(3)›.|Trace ‹factorial(3)›.
22|Give me cases and ask: stack, queue or map?|Stack آخر داخل أول خارج.|A stack is last in, first out.|نفّذ تراجعًا بـ stack.|Build undo with a stack.
23|Show code and ask me its Big-O, then verify by counting.|الثوابت تُهمل لكنها قد تهم عمليًا.|Constants are dropped but can matter.|قارن بحثين.|Compare two searches.
24|Solve one problem in two paradigms with me.|لا أسلوب صحيح دائمًا.|No paradigm is always right.|أعد كتابة حلقة بأسلوب دالي.|Rewrite a loop functionally.
25|Ask me the difference between compiling and interpreting with real examples.|كثير من اللغات تمزج الاثنين.|Many languages mix both.|صنّف 3 لغات.|Classify three languages.
26|Let me tokenize an expression by hand, then compare.|الرموز لا المعنى بعد.|Tokens, not meaning yet.|أضف رمزًا جديدًا.|Add a new token.
27|Ask me to draw the tree for 2+3*4.|الضرب أعمق في الشجرة.|Multiplication sits deeper.|ارسم شجرة بأقواس.|Draw one with parentheses.
28|Review my calculator design before I code it, then suggest tests.|القسمة على صفر والإدخال الخاطئ.|Division by zero and bad input.|اكتب 8 حالات اختبار.|Write eight test cases.
29|Give me broken inputs for my parser and ask what message the user should see.|الرسالة تذكر المكان والمتوقع.|Say where and what was expected.|حسّن رسالة خطأ.|Improve one error message.
30|Ask me how variables and scopes are stored while interpreting.|كل نطاق له أب.|Each scope has a parent.|أضف متغيرًا ونطاقًا.|Add a variable and a scope.
31|Act as a code reviewer for my language project: correctness, tests, naming.|تحقق من كل ملاحظة باختبار.|Confirm each finding with a test.|أضف ميزة واحدة مع اختبارها.|Add one tested feature.
`,
react: `
1|Ask me when React is worth it and when it is not.|المشروع الجديد لا يبدأ بـ CRA.|New projects do not start with CRA.|أنشئ مشروعًا بـ Vite.|Create a Vite project.
2|Challenge my reasons for choosing React for 3 projects.|قارن بالبساطة أولًا.|Consider the simple option first.|اكتب قرارك وسببه.|Write your decision.
3|Help me split a screen into components, asking before suggesting.|اسم المكوّن يبدأ بحرف كبير.|Component names are capitalised.|ابنِ 3 مكوّنات.|Build three components.
4|Show JSX mistakes and let me fix them.|‹className› لا ‹class›.|‹className›, not ‹class›.|صحّح مثالًا.|Fix an example.
5|Ask me what data each component should receive.|الخصائص للقراءة فقط.|Props are read-only.|أضف نوعًا لخصائصك.|Type your props.
7|Give me event handler bugs.|‹onClick={save}› لا ‹onClick={save()}›.|‹onClick={save}›, not ‹onClick={save()}›.|أضف معالجًا بوسيط.|Add a handler with an argument.
8|Describe UI states and let me write the conditional JSX.|‹0 &&› يعرض صفرًا.|‹0 &&› renders a zero.|أضف حالة فارغة.|Add an empty state.
9|Show list key bugs.|مفتاح ثابت من البيانات.|A stable key from data.|أعد ترتيب قائمة.|Reorder a list.
10|Review my form: controlled inputs, labels, submit state.|امنع الإرسال المزدوج.|Prevent double submit.|جرّب form action في React 19.|Try a React 19 form action.
11|Ask me to redesign a prop-heavy component with children.|التركيب قبل الخيارات الكثيرة.|Compose before adding options.|استخدم ‹children›.|Use ‹children›.
12|Quiz me on the rules of Hooks.|لا Hooks داخل شرط أو حلقة.|No Hooks inside conditions or loops.|فعّل قاعدة الـ linter.|Enable the lint rule.
13|Give me stale state puzzles.|استخدم ‹setX(v => v + 1)›.|Use ‹setX(v => v + 1)›.|ابنِ عدّادًا بزيادتين.|Build a double increment.
15|Ask me: state or ref?|تغيير الـ ref لا يعيد العرض.|Changing a ref does not re-render.|ركّز حقلًا بـ ref.|Focus an input with a ref.
16|Ask me when context helps and when props are enough.|قيمة السياق تعيد عرض المستهلكين.|A context value re-renders consumers.|اصنع سياق مظهر.|Make a theme context.
17|Refactor repeated logic into a custom hook with me.|يبدأ بـ ‹use›.|It starts with ‹use›.|اكتب ‹useLocalStorage›.|Write ‹useLocalStorage›.
18|Help me design routes, loading and 404.|تأكد من إصدار React Router.|Check the React Router version.|أضف صفحة تفاصيل.|Add a detail route.
19|Review my data fetching for race conditions and cancellation.|مكتبة بيانات أولى من effect يدوي.|A data library beats a manual effect.|ألغِ الطلب القديم.|Abort the old request.
21|Ask me for measurements before any optimisation.|استخدم React Profiler.|Use the React Profiler.|قِس ثم حسّن.|Measure, then improve.
22|Show when memo does nothing and let me explain why.|كائن جديد كل عرض يكسرها.|A new object each render defeats it.|جرّب وقِس.|Try and measure.
23|Ask whether each memo in my code is needed.|React Compiler قد يغني عنها.|React Compiler may make them unnecessary.|احذف غير الضروري.|Remove unneeded ones.
24|Give me state and ask where it should live.|أقرب مكان يكفي.|The closest place that works.|ارفع حالة مشتركة.|Lift shared state.
25|Critique my folder structure and boundaries.|لا بنية معقدة لمشروع صغير.|No heavy structure for a small app.|رتّب حسب الميزة.|Group by feature.
26|Review my component API for flexibility and accessibility.|مرّر سمات العنصر الأصلية.|Pass native attributes through.|اصنع زرًا قابلًا لإعادة الاستخدام.|Make a reusable button.
27|Propose a structure for my app and explain trade-offs.|اتبع اتفاق فريقك أولًا.|Follow team conventions first.|انقل ملفًا وأصلح الاستيراد.|Move a file and fix imports.
28|Audit my component against React docs and list problems only.|تحقق من كل ملاحظة في react.dev.|Check each finding on react.dev.|أصلح أهم ملاحظتين.|Fix the top two.
29|Review my API layer: types, errors, secrets.|المفاتيح السرية في الخادم فقط.|Secrets stay on the server.|أنشئ ملف طلبات واحدًا.|Make one API module.
30|Be my reviewer: spec first, then tests, then deploy checklist.|كل متطلب له اختبار أو فحص.|Each requirement has a check.|انشر واكتب README.|Deploy and write a README.
`,
angular: `
1|Ask me what Angular provides out of the box and when it fits.|اطلب الأسلوب الحديث لا NgModule.|Ask for modern style, not NgModule.|شغّل ‹ng new›.|Run ‹ng new›.
2|Quiz me on CLI commands.|راجع ‹ng help›.|Check ‹ng help›.|ولّد مكوّنًا.|Generate a component.
3|Ask me where each kind of file belongs.|الهيكل يختلف بين الإصدارات.|Layout differs between versions.|اشرح ‹main.ts›.|Explain ‹main.ts›.
4|Help me split a page into components.|مكوّنات standalone.|Standalone components.|ابنِ بطاقة.|Build a card.
5|Show template mistakes and let me fix them.|اقرأ رسالة المترجم.|Read the compiler message.|اربط قالبًا خارجيًا.|Use an external template.
6|Ask me which binding each case needs.|اتجاه البيانات أولًا.|Think about data direction.|جرّب الأنواع الأربعة.|Try all four.
7|Give me interpolation expressions and ask which are safe and fast.|لا دوال ثقيلة في القالب.|No heavy calls in templates.|اعرض إشارة.|Show a signal.
8|Quiz me on property versus attribute binding.|‹[attr.x]› للسمات.|‹[attr.x]› is for attributes.|عطّل زرًا.|Disable a button.
9|Review my event handlers.|منطق قليل في القالب.|Little logic in templates.|استخدم ‹(keyup.enter)›.|Use ‹(keyup.enter)›.
10|Ask me what two-way binding expands to.|‹ngModel› تحتاج ‹FormsModule›.|‹ngModel› needs ‹FormsModule›.|جرّب ‹model()›.|Try ‹model()›.
11|Ask me to choose between a directive and a component.|التوجيه يضيف سلوكًا.|A directive adds behaviour.|اكتب توجيه تظليل.|Write a highlight directive.
13|Show @for mistakes.|‹track› إلزامي.|‹track› is required.|أضف ‹@empty›.|Add ‹@empty›.
14|Help me choose how two components should talk.|أبسط طريقة تكفي.|The simplest way that works.|ارسم تدفق البيانات.|Draw the data flow.
15|Convert a decorator input to the input() function with me.|المدخلات للقراءة.|Inputs are read-only.|استخدم ‹input.required›.|Use ‹input.required›.
16|Review my outputs and event names.|سمّ الحدث بما حدث.|Name events by what happened.|استخدم ‹output()›.|Use ‹output()›.
17|Ask what belongs in a service versus a component.|الخدمة للمنطق والبيانات.|Services hold logic and data.|انقل المنطق لخدمة.|Move logic to a service.
18|Quiz me on injector scopes.|‹providedIn: 'root'› نسخة واحدة.|‹providedIn: 'root'› is one instance.|استخدم ‹inject()›.|Use ‹inject()›.
19|Help me design routes with lazy loading.|أضف مسار 404.|Add a 404 route.|حمّل صفحة كسولًا.|Lazy load a page.
20|Ask me how to read a route parameter safely.|القيمة قد تكون غير صالحة.|The value may be invalid.|اعرض حالة غير موجود.|Show a not-found state.
21|Ask me: template-driven, reactive or signal forms?|تأكد من حالة استقرار Signal Forms في إصدارك.|Check Signal Forms stability in your version.|ابنِ نموذجًا تفاعليًا.|Build a reactive form.
22|Review my validators and messages.|الخادم يتحقق أيضًا.|The server validates too.|اكتب مُحققًا مخصصًا.|Write a custom validator.
24|Give me observable versus promise puzzles.|‹Observable› لا يعمل دون اشتراك.|An ‹Observable› does nothing until subscribed.|استخدم ‹async› pipe.|Use the ‹async› pipe.
25|Ask me which operator fits: switchMap, mergeMap, concatMap or exhaustMap.|البحث يحتاج ‹switchMap›.|Search needs ‹switchMap›.|ابنِ بحثًا مع ‹debounceTime›.|Build a search with ‹debounceTime›.
26|Ask me which hook fits each task.|قد تغني الإشارات عن بعضها.|Signals may replace some.|نظّف بـ ‹DestroyRef›.|Clean up with ‹DestroyRef›.
27|Help me write a pure pipe and ask why purity matters.|الـ pipe غير النقي مكلف.|Impure pipes are costly.|نسّق عملة.|Format a currency.
29|Plan converting a module-based component to standalone.|استخدم أداة الترحيل الرسمية.|Use the official migration.|حوّل مكوّنًا.|Convert one component.
30|Ask where each piece of state should live.|لا مكتبة قبل الحاجة.|No library before you need it.|اصنع مخزنًا بإشارات.|Make a signal store.
31|Critique my folder and dependency boundaries.|الميزات لا تستورد من بعضها عشوائيًا.|Features do not import each other freely.|ارسم الاعتماديات.|Draw dependencies.
32|Review my app against the official style guide and list findings only.|تحقق في angular.dev.|Verify on angular.dev.|أصلح أهم ملاحظتين.|Fix the top two.
`,
};
