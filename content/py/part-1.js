// Python, part 1: foundations. Fields: t title, d description, b body, k key idea, code, x explanation, p practice task,
// s starter, q quiz rows [question, options (first is correct), why]. Text pairs are [ar, en]; a plain string is code.
export const PART = [
{
 t: ["البداية: Python وبيئة العمل", "Getting started: Python and your setup"],
 d: ["ما الذي تفعله Python، وكيف تجهّز جهازك، وأول برنامج.", "What Python does, how to set up your machine, and your first program."],
 b: [`<p>Python لغة تُكتب بجمل قصيرة قريبة من الإنجليزية، وتُستخدم في مواقع الخلفية (Backend)، والأتمتة، وتحليل البيانات، والذكاء الاصطناعي، والأمن.</p><h3>جهّز جهازك</h3><ol><li>نزّل Python من <code>python.org</code> (على ويندوز فعّل خيار <code>Add to PATH</code>).</li><li>ثبّت VS Code ثم إضافة Python.</li><li>اعمل مجلدًا للمشروع، وداخله بيئة معزولة: <code>python -m venv .venv</code></li><li>شغّل ملفك: <code>python main.py</code></li></ol><p>في هذا المسار تقدر تشغّل الأمثلة هنا في المتصفح، لكن اعمل نفس الخطوات على جهازك لأنها أول شيء يُطلب منك في أي شغل.</p>`,
     `<p>Python is written in short statements close to English. It is used for backends, automation, data analysis, AI and security tooling.</p><h3>Set up your machine</h3><ol><li>Install Python from <code>python.org</code> (on Windows tick <code>Add to PATH</code>).</li><li>Install VS Code and its Python extension.</li><li>Make a project folder with an isolated environment: <code>python -m venv .venv</code></li><li>Run your file: <code>python main.py</code></li></ol><p>You can run the examples here in the browser, but do the same steps on your own computer: it is the first thing any job expects.</p>`],
 k: ["المسافة في أول السطر جزء من اللغة: هي التي تحدد ما يتبع ماذا.", "Indentation is part of the language: it decides what belongs to what."],
 code: `name = "Sara"
print("Hello,", name)
print("2 + 3 =", 2 + 3)`,
 x: ["<code>print</code> تعرض القيم، والفاصلة تضع مسافة بينها. النص بين علامتي تنصيص، والرقم بدونها.", "<code>print</code> shows values, and a comma puts a space between them. Text goes in quotes, numbers do not."],
 p: ["غيّر الاسم، وأضف سطرًا يطبع عدد الساعات التي ستذاكرها في الأسبوع.", "Change the name and add a line that prints how many hours a week you will study."],
 s: `name = "Sara"
print("Hello,", name)`,
 q: [
  [["ما ناتج <code>print(2 + 3)</code>؟", "What does <code>print(2 + 3)</code> show?"], ["5", "2 + 3", "23"], ["Python تحسب التعبير قبل الطباعة.", "Python evaluates the expression before printing."]],
  [["ما ناتج <code>print(\"2 + 3\")</code>؟", "What does <code>print(\"2 + 3\")</code> show?"], ["2 + 3", "5", "Error"], ["ما بين التنصيص نص لا يُحسب.", "Quoted text is not evaluated."]],
  [["لماذا نعمل <code>.venv</code> لكل مشروع؟", "Why create a <code>.venv</code> per project?"], [["لعزل مكتبات كل مشروع عن غيره", "To keep each project's packages separate"], ["ليعمل الكود أسرع", "To make code run faster"], ["لإخفاء الكود", "To hide the code"]], ["إصدارات المكتبات تختلف بين المشاريع.", "Projects need different package versions."]],
  [["ما امتداد ملف Python؟", "What is a Python file's extension?"], [".py", ".python", ".pt"], ["الملفات تنتهي بـ <code>.py</code>.", "Files end in <code>.py</code>."]],
  [["ما الذي يحدد بداية ونهاية الكتلة؟", "What marks where a block starts and ends?"], [["المسافة في أول السطر", "Indentation"], ["الأقواس المعقوفة", "Curly braces"], ["الفاصلة المنقوطة", "Semicolons"]], ["Python تعتمد على المسافة.", "Python relies on indentation."]],
 ],
},
{
 t: ["المتغيرات والأنواع", "Variables and types"],
 d: ["الأرقام والنصوص والقيم المنطقية والتحويل بينها.", "Numbers, text, booleans and converting between them."],
 b: [`<p>المتغير اسم يشير إلى قيمة. لا تكتب نوعه؛ Python تعرفه من القيمة.</p><ul><li><code>int</code> عدد صحيح، <code>float</code> عدد عشري.</li><li><code>str</code> نص، <code>bool</code> يكون <code>True</code> أو <code>False</code>.</li><li><code>None</code> تعني لا توجد قيمة.</li></ul><p><code>/</code> تعطي عشريًا دائمًا، و<code>//</code> قسمة صحيحة، و<code>%</code> باقي القسمة.</p><p><strong>خطأ شائع:</strong> ما يأتي من المستخدم أو من ملف يكون نصًا. حوّله بـ <code>int()</code> أو <code>float()</code> قبل الحساب.</p>`,
     `<p>A variable is a name that points to a value. You do not declare its type; Python knows it from the value.</p><ul><li><code>int</code> is a whole number, <code>float</code> a decimal.</li><li><code>str</code> is text, <code>bool</code> is <code>True</code> or <code>False</code>.</li><li><code>None</code> means no value.</li></ul><p><code>/</code> always gives a float, <code>//</code> divides whole, <code>%</code> is the remainder.</p><p><strong>Common bug:</strong> anything from a user or a file arrives as text. Convert with <code>int()</code> or <code>float()</code> before doing maths.</p>`],
 k: ["الأسماء بحروف صغيرة وشرطة سفلية: <code>total_price</code>.", "Name things in lower case with underscores: <code>total_price</code>."],
 code: `price = "150"
count = 3
total = int(price) * count
print(total, type(total).__name__)
print(7 / 2, 7 // 2, 7 % 2)`,
 x: ["السعر نص، فحوّلناه قبل الضرب. بدون التحويل كان <code>\"150\" * 3</code> سيكرر النص ثلاث مرات.", "The price is text, so we convert it first. Without that, <code>\"150\" * 3</code> would repeat the string three times."],
 p: ["أضف ضريبة 14% على الإجمالي واطبع النتيجة.", "Add 14% tax to the total and print it."],
 s: `price = "150"
count = 3
total = int(price) * count
print(total)`,
 q: [
  [["ما ناتج <code>\"ab\" * 3</code>؟", "What is <code>\"ab\" * 3</code>?"], ["ababab", "ab3", "TypeError"], ["ضرب النص في عدد يكرره.", "Multiplying text repeats it."]],
  [["ما نوع ناتج <code>6 / 2</code>؟", "What type is <code>6 / 2</code>?"], ["float", "int", "str"], ["<code>/</code> تعطي <code>float</code> دائمًا.", "<code>/</code> always returns a float."]],
  [["ما ناتج <code>17 % 5</code>؟", "What is <code>17 % 5</code>?"], ["2", "3", "3.4"], ["17 = 5×3 + 2.", "17 = 5×3 + 2."]],
  [["ماذا يحدث مع <code>\"5\" + 1</code>؟", "What happens with <code>\"5\" + 1</code>?"], ["TypeError", "6", "51"], ["Python لا تخلط النص والعدد تلقائيًا.", "Python will not mix text and numbers for you."]],
  [["أي اسم يتبع أسلوب Python؟", "Which name follows Python style?"], ["user_age", "UserAge", "user-age"], ["الشرطة العادية تعني طرحًا.", "A hyphen means subtraction."]],
 ],
},
{
 t: ["النصوص و f-strings", "Strings and f-strings"],
 d: ["التنسيق والتقطيع وأهم دوال النص.", "Formatting, slicing and the string methods you use daily."],
 b: [`<p>أسهل طريقة لبناء رسالة هي <code>f"..."</code>: اكتب المتغير داخل <code>{}</code>.</p><ul><li><code>strip()</code> تزيل المسافات من الطرفين.</li><li><code>lower()</code> و<code>title()</code> لتوحيد الحروف.</li><li><code>split()</code> تقسم النص إلى قائمة، و<code>join()</code> تجمعها.</li></ul><p>الترقيم يبدأ من <code>0</code>، و<code>s[-1]</code> آخر حرف، و<code>s[0:3]</code> أول ثلاثة.</p><p>النصوص لا تتغير في مكانها: الدوال تعطيك نسخة جديدة فاحفظها.</p>`,
     `<p>The easiest way to build a message is <code>f"..."</code>: write the variable inside <code>{}</code>.</p><ul><li><code>strip()</code> removes outer spaces.</li><li><code>lower()</code> and <code>title()</code> normalise case.</li><li><code>split()</code> turns text into a list, <code>join()</code> glues it back.</li></ul><p>Positions start at <code>0</code>, <code>s[-1]</code> is the last character, <code>s[0:3]</code> the first three.</p><p>Strings never change in place: methods return a new one, so keep it.</p>`],
 k: ["نظّف مدخلات المستخدم قبل مقارنتها: <code>strip().lower()</code>.", "Clean user input before comparing it: <code>strip().lower()</code>."],
 code: `raw = "  ahmed ALI  "
name = raw.strip().title()
parts = name.split()
print(f"Welcome {name}!")
print(parts, parts[0][0] + parts[-1][0])
print(f"{1234.5:,.2f}")`,
 x: ["نظّفنا الاسم، ثم أخذنا أول حرف من كل جزء. <code>:,.2f</code> تضيف فاصلة الآلاف وخانتين عشريتين.", "We clean the name, then take each part's first letter. <code>:,.2f</code> adds a thousands separator and two decimals."],
 p: ["من البريد <code>sara@mail.com</code> اطبع اسم المستخدم والنطاق كلًا في سطر.", "From <code>sara@mail.com</code> print the user name and the domain on separate lines."],
 s: `email = "sara@mail.com"
print(email.split("@"))`,
 q: [
  [["ما ناتج <code>\"Python\"[0:2]</code>؟", "What is <code>\"Python\"[0:2]</code>?"], ["Py", "Pyt", "yt"], ["النهاية غير داخلة.", "The end position is excluded."]],
  [["ما ناتج <code>\"a,b\".split(\",\")</code>؟", "What is <code>\"a,b\".split(\",\")</code>?"], ["['a', 'b']", "a b", "('a,b')"], ["<code>split</code> تعطي قائمة.", "<code>split</code> returns a list."]],
  [["بعد <code>s = \"Hi\"; s.upper()</code> ما قيمة <code>s</code>؟", "After <code>s = \"Hi\"; s.upper()</code> what is <code>s</code>?"], ["Hi", "HI", "hi"], ["الدالة تعطي نسخة جديدة ولم نحفظها.", "The method returns a copy we did not keep."]],
  [["ما ناتج <code>f\"{2*3}\"</code>؟", "What is <code>f\"{2*3}\"</code>?"], ["6", "{2*3}", "2*3"], ["ما بين القوسين يُحسب.", "The braces are evaluated."]],
  [["ما ناتج <code>\"-\".join([\"a\",\"b\"])</code>؟", "What is <code>\"-\".join([\"a\",\"b\"])</code>?"], ["a-b", "-ab", "['a-b']"], ["الفاصل يوضع بين العناصر.", "The separator goes between items."]],
 ],
},
{
 t: ["الشروط", "Conditions"],
 d: ["if و elif و else وكيف تكتب منطقًا واضحًا.", "if, elif, else and writing clear logic."],
 b: [`<p>الشرط ينفّذ كتلة عندما يتحقق. ينتهي سطر الشرط بـ <code>:</code> وما تحته يُزاح أربع مسافات.</p><ul><li>المقارنة: <code>== != &lt; &gt; &lt;= &gt;=</code></li><li>الربط: <code>and</code> <code>or</code> <code>not</code></li><li>الانتماء: <code>in</code></li></ul><p>القيم الفارغة (<code>0</code> و<code>""</code> و<code>[]</code> و<code>None</code>) تُعتبر <code>False</code>.</p><p><strong>نصيحة شغل:</strong> ابدأ بالحالات الخاطئة واخرج منها مبكرًا بدل تداخل الشروط.</p>`,
     `<p>A condition runs a block when it holds. The line ends with <code>:</code> and what belongs to it is indented four spaces.</p><ul><li>Compare: <code>== != &lt; &gt; &lt;= &gt;=</code></li><li>Combine: <code>and</code> <code>or</code> <code>not</code></li><li>Membership: <code>in</code></li></ul><p>Empty values (<code>0</code>, <code>""</code>, <code>[]</code>, <code>None</code>) count as <code>False</code>.</p><p><strong>Work habit:</strong> handle the bad cases first and leave early instead of nesting.</p>`],
 k: ["<code>=</code> إسناد، و<code>==</code> مقارنة.", "<code>=</code> assigns, <code>==</code> compares."],
 code: `score = 78
if not 0 <= score <= 100:
    print("invalid")
elif score >= 85:
    print("excellent")
elif score >= 60:
    print("passed")
else:
    print("try again")`,
 x: ["الشروط تُفحص بالترتيب، وأول شرط يتحقق هو الوحيد الذي يُنفذ.", "Conditions are checked in order, and only the first true one runs."],
 p: ["أضف مستوى <code>very good</code> من 75 إلى 84. أين تضعه؟", "Add a <code>very good</code> level from 75 to 84. Where must it go?"],
 s: `score = 78
if score >= 85:
    print("excellent")
elif score >= 60:
    print("passed")`,
 q: [
  [["مع <code>x = 0</code> ماذا يعني <code>if x:</code>؟", "With <code>x = 0</code>, how does <code>if x:</code> behave?"], [["لا ينفذ", "It does not run"], ["ينفذ", "It runs"], ["خطأ", "Error"]], ["الصفر يُعتبر False.", "Zero is falsy."]],
  [["كم فرعًا يُنفذ في سلسلة if/elif/else؟", "How many branches of an if/elif/else chain run?"], [["واحد فقط", "Exactly one"], ["كل فرع متحقق", "Every true one"], ["اثنان", "Two"]], ["أول تحقق ينهي السلسلة.", "The first true branch ends the chain."]],
  [["ما ناتج <code>\"a\" in \"cat\"</code>؟", "What is <code>\"a\" in \"cat\"</code>?"], ["True", "False", "1"], ["<code>in</code> تبحث داخل النص.", "<code>in</code> searches inside the string."]],
  [["أيهما يفحص أن <code>n</code> بين 1 و10؟", "Which checks that <code>n</code> is between 1 and 10?"], ["1 <= n <= 10", "n >= 1 or n <= 10", "1 < n > 10"], ["<code>or</code> تجعل كل عدد مقبولًا.", "<code>or</code> would accept every number."]],
  [["ما الخطأ في <code>if x = 5:</code>؟", "What is wrong with <code>if x = 5:</code>?"], [["استخدم إسنادًا بدل المقارنة", "It assigns instead of comparing"], ["تنقصه أقواس", "Missing parentheses"], ["لا خطأ", "Nothing"]], ["المقارنة بـ <code>==</code>.", "Use <code>==</code>."]],
 ],
},
{
 t: ["الحلقات", "Loops"],
 d: ["for و range و while وأنماط العدّ والتجميع.", "for, range, while and the counting and summing patterns."],
 b: [`<p><code>for</code> تمر على عناصر: نص أو قائمة أو <code>range</code>. و<code>while</code> تستمر ما دام الشرط متحققًا.</p><ul><li><code>range(5)</code> من 0 إلى 4.</li><li><code>range(2, 11, 2)</code> الأعداد الزوجية حتى 10.</li><li><code>enumerate(items, 1)</code> تعطيك الترتيب مع العنصر.</li><li><code>break</code> تخرج، و<code>continue</code> تتخطى للدورة التالية.</li></ul><p><strong>أهم نمط:</strong> متغير قبل الحلقة يتراكم داخلها. وفي <code>while</code> تأكد أن شيئًا يتغير حتى لا تدور للأبد.</p>`,
     `<p><code>for</code> walks over items: a string, a list or a <code>range</code>. <code>while</code> repeats while its condition holds.</p><ul><li><code>range(5)</code> is 0 to 4.</li><li><code>range(2, 11, 2)</code> is the even numbers up to 10.</li><li><code>enumerate(items, 1)</code> gives position and item.</li><li><code>break</code> leaves, <code>continue</code> skips to the next turn.</li></ul><p><strong>The key pattern:</strong> a variable before the loop that builds up inside it. In a <code>while</code>, make sure something changes or it never ends.</p>`],
 k: ["<code>range</code> لا تشمل النهاية.", "<code>range</code> excludes the end."],
 code: `total = 0
for n in range(1, 6):
    total += n
print("sum:", total)

for i, item in enumerate(["tea", "coffee"], 1):
    print(i, item)

money = 100
months = 0
while money < 200:
    money *= 1.1
    months += 1
print(months, "months to double")`,
 x: ["<code>+=</code> تجمع على القيمة السابقة. الحلقة الأخيرة لا نعرف عدد دوراتها مسبقًا، فاستخدمنا <code>while</code>.", "<code>+=</code> adds to the previous value. We do not know the turns in advance in the last loop, so we use <code>while</code>."],
 p: ["اطبع جدول ضرب 7 من 1 إلى 10.", "Print the 7 times table from 1 to 10."],
 s: `for n in range(1, 11):
    print(n)`,
 q: [
  [["كم مرة تدور <code>for i in range(3)</code>؟", "How many turns does <code>for i in range(3)</code> make?"], ["3", "2", "4"], ["القيم 0 و1 و2.", "The values 0, 1 and 2."]],
  [["ما عناصر <code>range(2, 8, 2)</code>؟", "What is in <code>range(2, 8, 2)</code>?"], ["2, 4, 6", "2, 4, 6, 8", "2, 8"], ["8 غير داخلة.", "8 is excluded."]],
  [["ماذا تفعل <code>continue</code>؟", "What does <code>continue</code> do?"], [["تنتقل للدورة التالية", "Skips to the next turn"], ["تنهي الحلقة", "Ends the loop"], ["تعيد الحلقة من البداية", "Restarts the loop"]], ["<code>break</code> هي التي تنهي.", "<code>break</code> is the one that ends it."]],
  [["متى تفضّل <code>while</code>؟", "When is <code>while</code> the better choice?"], [["عندما لا تعرف عدد الدورات", "When the number of turns is unknown"], ["للمرور على قائمة", "To walk over a list"], ["دائمًا", "Always"]], ["<code>for</code> أنسب للعناصر المعروفة.", "<code>for</code> suits known items."]],
  [["ما ناتج جمع <code>n</code> في <code>range(4)</code>؟", "What is the sum of <code>n</code> in <code>range(4)</code>?"], ["6", "10", "4"], ["0+1+2+3.", "0+1+2+3."]],
 ],
},
{
 t: ["القوائم و tuple", "Lists and tuples"],
 d: ["المصفوفات في Python: الإضافة والتقطيع والترتيب والمصفوفة ثنائية البعد.", "Python's arrays: adding, slicing, sorting and two-dimensional grids."],
 b: [`<p>القائمة <code>list</code> مجموعة مرتبة تقبل التعديل، وهي ما يقابل المصفوفة (Array).</p><ul><li><code>append</code> و<code>pop</code> و<code>remove</code> و<code>insert</code>.</li><li><code>len</code> و<code>sum</code> و<code>max</code> و<code>min</code>.</li><li><code>sorted(a)</code> تعطي نسخة مرتبة، و<code>a.sort()</code> ترتّب القائمة نفسها وتعيد <code>None</code>.</li></ul><p><code>tuple</code> مثل القائمة لكنها ثابتة: <code>(x, y)</code>.</p><p>المصفوفة ثنائية البعد قائمة من قوائم: <code>grid[row][col]</code>.</p><p><strong>خطأ مشهور:</strong> <code>b = a</code> لا تنسخ؛ الاسمان لنفس القائمة. استخدم <code>a.copy()</code>.</p>`,
     `<p>A <code>list</code> is an ordered, changeable collection: Python's array.</p><ul><li><code>append</code>, <code>pop</code>, <code>remove</code>, <code>insert</code>.</li><li><code>len</code>, <code>sum</code>, <code>max</code>, <code>min</code>.</li><li><code>sorted(a)</code> returns a sorted copy; <code>a.sort()</code> sorts in place and returns <code>None</code>.</li></ul><p>A <code>tuple</code> is like a list that cannot change: <code>(x, y)</code>.</p><p>A grid is a list of lists: <code>grid[row][col]</code>.</p><p><strong>Famous bug:</strong> <code>b = a</code> does not copy; both names point to one list. Use <code>a.copy()</code>.</p>`],
 k: ["الترقيم من 0، وآخر عنصر <code>a[-1]</code>.", "Counting starts at 0, and the last item is <code>a[-1]</code>."],
 code: `marks = [70, 95, 60]
marks.append(88)
print(sorted(marks), marks)
print("avg:", sum(marks) / len(marks))

grid = [[1, 2, 3],
        [4, 5, 6]]
print(grid[1][2])
print([sum(row) for row in grid])`,
 x: ["<code>sorted</code> لم تغيّر الأصل. في المصفوفة: أول رقم للصف، والثاني للعمود.", "<code>sorted</code> left the original alone. In the grid the first index picks the row, the second the column."],
 p: ["بدون <code>max</code>: اعثر على أكبر درجة بحلقة، ثم قارن بالنتيجة من <code>max</code>.", "Without <code>max</code>, find the highest mark with a loop, then compare with <code>max</code>."],
 s: `marks = [70, 95, 60, 88]
best = marks[0]
for m in marks:
    pass  # your code
print(best)`,
 q: [
  [["مع <code>a = [1,2,3]</code> ما قيمة <code>a[-1]</code>؟", "With <code>a = [1,2,3]</code>, what is <code>a[-1]</code>?"], ["3", "1", "Error"], ["السالب يعد من النهاية.", "Negative positions count from the end."]],
  [["ماذا تعيد <code>a.sort()</code>؟", "What does <code>a.sort()</code> return?"], ["None", ["القائمة المرتبة", "The sorted list"], "True"], ["ترتّب في المكان.", "It sorts in place."]],
  [["<code>b = a; b.append(4)</code>. ماذا حدث لـ <code>a</code>؟", "<code>b = a; b.append(4)</code>. What happened to <code>a</code>?"], [["أضيف لها 4 أيضًا", "It also got the 4"], ["لم تتغير", "It is unchanged"], ["خطأ", "Error"]], ["الاسمان لنفس القائمة.", "Both names are the same list."]],
  [["أيها لا يمكن تعديله؟", "Which one cannot be changed?"], ["tuple", "list", "dict"], ["tuple ثابتة.", "Tuples are immutable."]],
  [["ما قيمة <code>[[1,2],[3,4]][1][0]</code>؟", "What is <code>[[1,2],[3,4]][1][0]</code>?"], ["3", "2", "4"], ["الصف الثاني، العنصر الأول.", "Second row, first item."]],
 ],
},
{
 t: ["القواميس والمجموعات", "Dictionaries and sets"],
 d: ["تخزين بالمفتاح، والعدّ، وإزالة التكرار.", "Store by key, count things and remove duplicates."],
 b: [`<p><code>dict</code> يربط مفتاحًا بقيمة، والوصول فيه سريع جدًا. وهو شكل البيانات القادمة من معظم واجهات API.</p><ul><li><code>user["name"]</code> تعطي خطأ لو المفتاح غير موجود.</li><li><code>user.get("age", 0)</code> تعطي قيمة بديلة.</li><li><code>for key, value in d.items():</code></li></ul><p><code>set</code> مجموعة بلا تكرار، وتنفع لمقارنة مجموعتين: <code>&amp;</code> المشترك و<code>-</code> الفرق.</p>`,
     `<p>A <code>dict</code> maps keys to values with very fast lookup. It is also the shape of data from most APIs.</p><ul><li><code>user["name"]</code> fails if the key is missing.</li><li><code>user.get("age", 0)</code> gives a fallback.</li><li><code>for key, value in d.items():</code></li></ul><p>A <code>set</code> holds no duplicates and compares groups well: <code>&amp;</code> for common, <code>-</code> for difference.</p>`],
 k: ["نمط العدّ: <code>d[k] = d.get(k, 0) + 1</code>.", "The counting pattern: <code>d[k] = d.get(k, 0) + 1</code>."],
 code: `words = "to be or not to be".split()
count = {}
for w in words:
    count[w] = count.get(w, 0) + 1
print(count)
top = max(count, key=count.get)
print(top, count[top])
print(sorted(set(words)))`,
 x: ["نعدّ كل كلمة، ثم <code>max</code> مع <code>key</code> تختار المفتاح صاحب أكبر قيمة.", "We count each word, then <code>max</code> with <code>key</code> picks the key with the largest value."],
 p: ["اعمل دفتر هاتف: أضف اسمين، وابحث عن اسم غير موجود بدون خطأ.", "Make a phone book: add two names and look up a missing one without an error."],
 s: `phones = {"Ali": "0100"}
print(phones["Ali"])`,
 q: [
  [["ماذا تعيد <code>{}.get(\"x\")</code>؟", "What does <code>{}.get(\"x\")</code> return?"], ["None", "KeyError", "0"], ["القيمة البديلة الافتراضية None.", "The default fallback is None."]],
  [["ما ناتج <code>len({1,1,2})</code>؟", "What is <code>len({1,1,2})</code>?"], ["2", "3", "1"], ["المجموعة تحذف التكرار.", "Sets drop duplicates."]],
  [["هل تصلح قائمة كمفتاح؟", "Can a list be a dictionary key?"], [["لا، لأنها قابلة للتغيير", "No, it is mutable"], ["نعم", "Yes"], ["لو فارغة", "If empty"]], ["المفتاح يجب أن يكون ثابتًا.", "Keys must be immutable."]],
  [["ما ناتج <code>{1,2} &amp; {2,3}</code>؟", "What is <code>{1,2} &amp; {2,3}</code>?"], ["{2}", "{1,2,3}", "{1,3}"], ["<code>&amp;</code> تعطي المشترك.", "<code>&amp;</code> keeps the common items."]],
  [["كيف تمر على المفاتيح والقيم معًا؟", "How do you loop over keys and values together?"], ["d.items()", "d.values()", "d.pairs()"], ["<code>items()</code> تعطي أزواجًا.", "<code>items()</code> yields pairs."]],
 ],
},
{
 t: ["الدوال", "Functions"],
 d: ["المعاملات والقيم المرجعة والنطاق وتقسيم المشكلة.", "Parameters, return values, scope and splitting a problem."],
 b: [`<p>الدالة قطعة كود لها اسم، تأخذ مدخلات وتعيد نتيجة. اجعل كل دالة تفعل شيئًا واحدًا.</p><ul><li><code>def name(a, b=0):</code> القيمة الافتراضية اختيارية.</li><li>نداء بالأسماء: <code>price(total=100, tax=0.14)</code>.</li><li><code>return</code> تعيد القيمة، و<code>print</code> تعرضها فقط.</li><li>المتغير داخل الدالة محلي لها.</li></ul><p><strong>فخ إنترفيو:</strong> لا تجعل القيمة الافتراضية قائمة <code>def f(x=[])</code> لأنها تُنشأ مرة واحدة وتتشارك بين النداءات. استخدم <code>None</code>.</p>`,
     `<p>A function is named code that takes input and returns a result. Give each one a single job.</p><ul><li><code>def name(a, b=0):</code> defaults are optional.</li><li>Call by name: <code>price(total=100, tax=0.14)</code>.</li><li><code>return</code> hands the value back; <code>print</code> only shows it.</li><li>Variables inside are local to it.</li></ul><p><strong>Interview trap:</strong> never use a list default such as <code>def f(x=[])</code>: it is created once and shared between calls. Use <code>None</code>.</p>`],
 k: ["الدالة بلا <code>return</code> تعيد <code>None</code>.", "A function without <code>return</code> gives back <code>None</code>."],
 code: `def final_price(price, discount=0, tax=0.14):
    """Price after discount, with tax."""
    after = price * (1 - discount)
    return round(after * (1 + tax), 2)

def add_item(item, cart=None):
    cart = [] if cart is None else cart
    cart.append(item)
    return cart

print(final_price(200))
print(final_price(200, discount=0.25))
print(add_item("pen"), add_item("book"))`,
 x: ["السطر بين ثلاث علامات تنصيص توثيق للدالة. وكل نداء لـ <code>add_item</code> يحصل على قائمة جديدة.", "The triple-quoted line documents the function. Each <code>add_item</code> call gets a fresh list."],
 p: ["اكتب دالة <code>is_even(n)</code> تعيد True أو False، ثم استخدمها لتصفية قائمة.", "Write <code>is_even(n)</code> returning True or False, then use it to filter a list."],
 s: `def is_even(n):
    pass

print([n for n in range(10) if is_even(n)])`,
 q: [
  [["ماذا تعيد دالة ليس فيها <code>return</code>؟", "What does a function without <code>return</code> give?"], ["None", "0", "False"], ["القيمة الافتراضية None.", "The implicit value is None."]],
  [["<code>def f(a, b=2): return a*b</code>. ما <code>f(3)</code>؟", "<code>def f(a, b=2): return a*b</code>. What is <code>f(3)</code>?"], ["6", "3", "Error"], ["b أخذت القيمة الافتراضية.", "b took its default."]],
  [["ما مشكلة <code>def f(x=[])</code>؟", "What is wrong with <code>def f(x=[])</code>?"], [["القائمة تتشارك بين النداءات", "The list is shared between calls"], ["خطأ صياغة", "Syntax error"], ["لا تقبل معاملًا", "It accepts no argument"]], ["تُنشأ وقت تعريف الدالة.", "It is built when the function is defined."]],
  [["ما الفرق بين <code>print</code> و<code>return</code>؟", "How do <code>print</code> and <code>return</code> differ?"], [["return تعيد قيمة للكود", "return gives the value to code"], ["لا فرق", "No difference"], ["print أسرع", "print is faster"]], ["ما تطبعه لا يمكن استخدامه.", "Printed text cannot be reused."]],
  [["متغير أُنشئ داخل دالة، هل تراه خارجها؟", "Is a variable created in a function visible outside?"], [["لا", "No"], ["نعم", "Yes"], ["بعد النداء فقط", "Only after calling"]], ["نطاقه محلي.", "Its scope is local."]],
 ],
},
];
