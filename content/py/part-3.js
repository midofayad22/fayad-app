// Python, part 3: professional habits, a project, then the two specialisations (data analysis and AI). Same fields as part-1.js.
export const PART = [
{
 t: ["تلميحات الأنواع والاختبارات", "Type hints and testing"],
 d: ["كود يفهمه زملاؤك، واختبارات تحميه.", "Code your team can read, and tests that protect it."],
 b: [`<p>تلميحات الأنواع <code>def total(prices: list[float]) -> float:</code> لا تمنع التشغيل، لكن المحرر وأدوات مثل <code>mypy</code> تكتشف بها الأخطاء.</p><p>الاختبار كود يتأكد من كود. ابدأ بـ <code>assert</code>، وفي الشغل استخدم <code>pytest</code>: ملفات <code>test_*.py</code> ودوال <code>test_*</code>.</p><p>اختبر الحالة العادية، والحالات الحدّية (فارغ، صفر، سالب)، وحالة الخطأ. وراجع كود الذكاء الاصطناعي بنفس الطريقة.</p>`,
     `<p>Type hints such as <code>def total(prices: list[float]) -> float:</code> do not stop execution, but your editor and tools like <code>mypy</code> find bugs with them.</p><p>A test is code that checks code. Start with <code>assert</code>; at work use <code>pytest</code>: <code>test_*.py</code> files and <code>test_*</code> functions.</p><p>Test the normal case, the edges (empty, zero, negative) and the failure case. Check AI-written code the same way.</p>`],
 k: ["الكود الذي لم يُختبر يُعتبر غير منتهٍ.", "Untested code is unfinished code."],
 code: `def average(values: list[float]) -> float:
    if not values:
        raise ValueError("empty list")
    return sum(values) / len(values)

def test_average():
    assert average([2, 4]) == 3
    assert average([-1, 1]) == 0

def test_empty():
    try:
        average([])
    except ValueError:
        return
    raise AssertionError("expected ValueError")

for t in (test_average, test_empty):
    t()
    print("PASS", t.__name__)`,
 x: ["<code>pytest</code> يشغّل هذه الدوال تلقائيًا؛ هنا استدعيناها بأنفسنا.", "<code>pytest</code> would run these for you; here we call them ourselves."],
 p: ["اكتب دالة <code>grade(score)</code> واختبر حدود 59 و60 و100.", "Write <code>grade(score)</code> and test the edges 59, 60 and 100."],
 s: `def grade(score: int) -> str:
    return "pass" if score > 60 else "fail"

assert grade(60) == "pass", "edge case 60"`,
 q: [
  [["هل تمنع تلميحات الأنواع تمرير نوع خاطئ وقت التشغيل؟", "Do type hints stop a wrong type at runtime?"], [["لا", "No"], ["نعم", "Yes"], ["في الدوال فقط", "Only in functions"]], ["تفحصها الأدوات.", "Tools check them."]],
  [["ماذا يفعل <code>assert x == 1</code> لو x = 2؟", "What does <code>assert x == 1</code> do when x is 2?"], ["AssertionError", ["يصحح x", "Fixes x"], ["لا شيء", "Nothing"]], ["يوقف الاختبار.", "The test fails."]],
  [["أي حالة حدّية لدالة متوسط؟", "Which is an edge case for an average?"], [["قائمة فارغة", "An empty list"], "[2, 4]", "[1, 2, 3]"], ["قسمة على صفر.", "Division by zero."]],
  [["كيف يجد pytest الاختبارات؟", "How does pytest find tests?"], [["بأسماء تبدأ بـ test", "Names starting with test"], ["بملف إعداد فقط", "Only a config file"], ["بالترتيب", "By order"]], ["ملفات ودوال test_.", "test_ files and functions."]],
  [["كود جاء من مساعد ذكي: ما أول خطوة؟", "Code came from an AI assistant: first step?"], [["تقرأه وتختبره", "Read it and test it"], ["تنشره", "Ship it"], ["تحذفه", "Delete it"]], ["أنت المسؤول عنه.", "You own it."]],
 ],
},
{
 t: ["مشروع: متتبع المصروفات من الصفر", "Project: an expense tracker from zero"],
 d: ["من المتطلبات إلى برنامج منظم يحفظ البيانات.", "From requirements to an organised program that saves data."],
 b: [`<h3>1. المتطلبات</h3><p>إضافة مصروف (مبلغ، تصنيف)، إجمالي لكل تصنيف، حفظ البيانات في ملف.</p><h3>2. التصميم</h3><p>فصل المنطق عن الإدخال والإخراج: دوال للإضافة والتلخيص، ودوال للحفظ والقراءة. هكذا تختبر المنطق وحده.</p><h3>3. على جهازك</h3><pre><code>expenses/
  main.py
  core.py
  test_core.py
  README.md</code></pre><p>ثم <code>git init</code> و commit بعد كل خطوة تعمل. بعدها وسّعه: تواريخ، ميزانية شهرية، واجهة ويب.</p>`,
     `<h3>1. Requirements</h3><p>Add an expense (amount, category), total per category, save to a file.</p><h3>2. Design</h3><p>Keep logic apart from input and output: functions to add and summarise, others to save and load. Then the logic is testable alone.</p><h3>3. On your machine</h3><pre><code>expenses/
  main.py
  core.py
  test_core.py
  README.md</code></pre><p>Then <code>git init</code> and commit after each working step. Extend it later: dates, a monthly budget, a web interface.</p>`],
 k: ["ابدأ بأصغر نسخة تعمل، ثم حسّنها.", "Start with the smallest version that works, then improve it."],
 code: `import json
from pathlib import Path

FILE = Path("expenses.json")

def add(items, amount, category):
    if amount <= 0:
        raise ValueError("amount must be positive")
    return items + [{"amount": amount, "category": category.strip().lower()}]

def summary(items):
    totals = {}
    for it in items:
        totals[it["category"]] = totals.get(it["category"], 0) + it["amount"]
    return dict(sorted(totals.items(), key=lambda p: -p[1]))

def save(items):
    FILE.write_text(json.dumps(items), encoding="utf-8")

def load():
    return json.loads(FILE.read_text(encoding="utf-8")) if FILE.exists() else []

items = load()
for amount, cat in [(50, "Food"), (200, "bills"), (30, "food ")]:
    items = add(items, amount, cat)
save(items)
print(summary(load()))`,
 x: ["<code>add</code> تعيد قائمة جديدة وتوحّد اسم التصنيف، فيُجمع <code>Food</code> و<code>food </code> معًا.", "<code>add</code> returns a new list and normalises the category, so <code>Food</code> and <code>food </code> total together."],
 p: ["أضف دالة <code>over_budget(items, limit)</code> تعيد التصنيفات المتجاوزة.", "Add <code>over_budget(items, limit)</code> returning the categories above it."],
 s: `items = [{"amount": 80, "category": "food"}, {"amount": 200, "category": "bills"}]

def over_budget(items, limit):
    pass

print(over_budget(items, 100))`,
 q: [
  [["لماذا نفصل المنطق عن الإدخال؟", "Why keep logic apart from input?"], [["ليسهل اختباره وإعادة استخدامه", "Easier to test and reuse"], ["ليصغر الملف", "Smaller file"], ["إجباري في Python", "Python requires it"]], ["نفس المنطق يخدم الويب لاحقًا.", "The same logic can serve a web app."]],
  [["ما أول خطوة في المشروع؟", "What comes first in a project?"], [["تحديد المتطلبات", "Pin down requirements"], ["اختيار الألوان", "Pick colours"], ["النشر", "Deploy"]], ["لتعرف متى انتهيت.", "So you know when you are done."]],
  [["متى تعمل commit؟", "When should you commit?"], [["بعد كل خطوة تعمل", "After each working step"], ["مرة في النهاية", "Once at the end"], ["عند الخطأ", "On errors"]], ["نقاط رجوع صغيرة.", "Small restore points."]],
  [["لماذا <code>strip().lower()</code> للتصنيف؟", "Why <code>strip().lower()</code> on the category?"], [["لتوحيد القيم المتشابهة", "To merge equal values"], ["للتشفير", "Encryption"], ["للسرعة", "Speed"]], ["وإلا تتكرر التصنيفات.", "Otherwise duplicates appear."]],
  [["ماذا تضع في <code>README.md</code>؟", "What goes in <code>README.md</code>?"], [["وصف المشروع وطريقة تشغيله", "What it is and how to run it"], ["كلمات المرور", "Passwords"], ["ملفات البيانات", "Data files"]], ["أول ما يقرأه من يقيّمك.", "The first thing a reviewer reads."]],
 ],
},
{
 t: ["بيئة احترافية: venv و pip و Git", "A professional setup: venv, pip and Git"],
 d: ["المكتبات والإعدادات والأسرار وبنية المشروع.", "Packages, settings, secrets and project layout."],
 b: [`<pre><code>python -m venv .venv
source .venv/bin/activate     # Windows: .venv\\Scripts\\activate
pip install requests pytest
pip freeze > requirements.txt
git init
git add . && git commit -m "Start project"</code></pre><ul><li><code>.gitignore</code> يحتوي <code>.venv/</code> و<code>__pycache__/</code> و<code>.env</code>.</li><li>المفاتيح والأسرار في متغيرات البيئة، لا في الكود.</li><li>زميلك يشغّل: <code>pip install -r requirements.txt</code>.</li></ul>`,
     `<pre><code>python -m venv .venv
source .venv/bin/activate     # Windows: .venv\\Scripts\\activate
pip install requests pytest
pip freeze > requirements.txt
git init
git add . && git commit -m "Start project"</code></pre><ul><li><code>.gitignore</code> lists <code>.venv/</code>, <code>__pycache__/</code> and <code>.env</code>.</li><li>Keys and secrets live in environment variables, never in code.</li><li>A teammate runs <code>pip install -r requirements.txt</code>.</li></ul>`],
 k: ["سر وصل إلى Git يُعتبر مسرّبًا: غيّره فورًا.", "A secret that reached Git is leaked: rotate it."],
 code: `import os

def get_setting(name, default=None):
    value = os.environ.get(name, default)
    if value is None:
        raise RuntimeError(f"missing setting: {name}")
    return value

os.environ["APP_ENV"] = "development"   # your terminal or host sets this
print(get_setting("APP_ENV"))
print(get_setting("PORT", "8000"))
try:
    get_setting("API_KEY")
except RuntimeError as e:
    print(e)`,
 x: ["البرنامج يفشل برسالة واضحة إن نقص سر، بدل أن يحمل قيمة مكتوبة في الكود.", "The program fails clearly when a secret is missing, instead of carrying one in the code."],
 p: ["اكتب قائمة <code>.gitignore</code> لمشروعك كنصوص واطبعها سطرًا سطرًا.", "List your <code>.gitignore</code> entries and print them one per line."],
 s: `ignore = [".venv/", ".env"]
print("\\n".join(ignore))`,
 q: [
  [["أين تحفظ مفتاح API؟", "Where does an API key belong?"], [["متغير بيئة", "An environment variable"], ["داخل الكود", "In the code"], "README.md"], ["لا يدخل Git.", "It never enters Git."]],
  [["ماذا يفعل <code>pip freeze</code>؟", "What does <code>pip freeze</code> do?"], [["يسرد المكتبات بإصداراتها", "Lists packages with versions"], ["يوقف التحديث", "Blocks updates"], ["يحذفها", "Deletes them"]], ["لإعادة بناء البيئة.", "To rebuild the environment."]],
  [["هل نرفع <code>.venv</code> إلى Git؟", "Do you commit <code>.venv</code>?"], [["لا", "No"], ["نعم", "Yes"], ["أحيانًا", "Sometimes"]], ["تُنشأ من requirements.", "It is rebuilt from requirements."]],
  [["سر انرفع بالخطأ. ماذا تفعل؟", "A secret was pushed by mistake. Now what?"], [["تغيّره فورًا", "Rotate it at once"], ["تحذف السطر فقط", "Just delete the line"], ["تتجاهل", "Ignore it"]], ["تاريخ Git يحتفظ به.", "Git history keeps it."]],
  [["ما أمر استعادة المكتبات؟", "Which command restores packages?"], ["pip install -r requirements.txt", "pip get all", "python install"], ["يقرأ الملف.", "It reads the file."]],
 ],
},
{
 t: ["قواعد البيانات مع SQLite", "Databases with SQLite"],
 d: ["جداول واستعلامات آمنة من داخل Python.", "Tables and safe queries from Python."],
 b: [`<p><code>sqlite3</code> قاعدة بيانات مدمجة. نفس أفكار SQL تنتقل إلى PostgreSQL في المشاريع الكبيرة.</p><ul><li><code>CREATE TABLE</code> و<code>INSERT</code> و<code>SELECT</code> و<code>UPDATE</code> و<code>DELETE</code>.</li><li><code>WHERE</code> للتصفية، و<code>GROUP BY</code> للتجميع.</li></ul><p><strong>أمان:</strong> مرّر القيم بعلامة <code>?</code> دائمًا. تركيبها داخل النص يفتح ثغرة SQL Injection.</p>`,
     `<p><code>sqlite3</code> is a built-in database. The same SQL ideas carry over to PostgreSQL in larger projects.</p><ul><li><code>CREATE TABLE</code>, <code>INSERT</code>, <code>SELECT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li><li><code>WHERE</code> filters, <code>GROUP BY</code> groups.</li></ul><p><strong>Security:</strong> always pass values with <code>?</code>. Gluing them into the text opens SQL injection.</p>`],
 k: ["لا تبنِ استعلامًا بـ f-string من مدخلات المستخدم.", "Never build a query from user input with an f-string."],
 code: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales (city TEXT, amount INTEGER)")
db.executemany("INSERT INTO sales VALUES (?, ?)",
               [("Cairo", 120), ("Giza", 80), ("Cairo", 50)])

city = "Cairo"
print(db.execute("SELECT SUM(amount) FROM sales WHERE city = ?", (city,)).fetchone()[0])
for row in db.execute("SELECT city, COUNT(*), SUM(amount) FROM sales GROUP BY city ORDER BY 3 DESC"):
    print(row)
db.close()`,
 x: ["قاعدة في الذاكرة للتجربة. القيمة وصلت كمعامل منفصل لا كجزء من الاستعلام.", "An in-memory database for practice. The value travels as a separate parameter, not as part of the query."],
 p: ["اعرض أكبر عملية بيع لكل مدينة بـ <code>MAX</code>.", "Show the largest sale per city with <code>MAX</code>."],
 s: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE sales (city TEXT, amount INTEGER)")
db.execute("INSERT INTO sales VALUES ('Cairo', 120)")
print(db.execute("SELECT * FROM sales").fetchall())`,
 q: [
  [["ما الطريقة الآمنة لتمرير قيمة؟", "What is the safe way to pass a value?"], [["معامل <code>?</code>", "A <code>?</code> parameter"], "f-string", ["جمع النصوص", "String concatenation"]], ["تمنع SQL Injection.", "It prevents SQL injection."]],
  [["ماذا تفعل <code>GROUP BY city</code>؟", "What does <code>GROUP BY city</code> do?"], [["تجمّع الصفوف لكل مدينة", "Groups rows per city"], ["ترتب فقط", "Only sorts"], ["تحذف التكرار من الجدول", "Deletes duplicates"]], ["مع SUM وCOUNT.", "Used with SUM and COUNT."]],
  [["<code>DELETE FROM t</code> بدون WHERE:", "<code>DELETE FROM t</code> without WHERE:"], [["تحذف كل الصفوف", "Deletes every row"], ["لا تحذف شيئًا", "Deletes nothing"], ["تحذف أول صف", "Deletes the first"]], ["انتبه دائمًا.", "Always be careful."]],
  [["ما معنى <code>:memory:</code>؟", "What does <code>:memory:</code> mean?"], [["قاعدة مؤقتة في الذاكرة", "A temporary in-memory database"], ["ملف دائم", "A permanent file"], ["خادم", "A server"]], ["تختفي عند الإغلاق.", "It disappears on close."]],
  [["كيف تحفظ التعديلات في ملف قاعدة؟", "How are changes saved to a database file?"], ["db.commit()", "db.save()", "db.push()"], ["بدونها قد تضيع.", "Without it they may be lost."]],
 ],
},
{
 t: ["مسار البيانات 1: التحليل", "Data path 1: analysis"],
 d: ["ماذا يفعل محلل البيانات، ومن التنظيف إلى الإجابة.", "What a data analyst does, from cleaning to answers."],
 b: [`<p><strong>تختار هذا المسار</strong> لو يعجبك أن تجيب عن أسئلة الشغل بالأرقام: أي منتج يبيع أكثر؟ لماذا انخفضت المبيعات؟ المخرجات: تقارير ولوحات متابعة.</p><p>الدورة: <strong>سؤال ← جمع ← تنظيف ← تحليل ← عرض</strong>.</p><p>في الشغل تستخدم SQL ثم <code>pandas</code> و<code>matplotlib</code> في Jupyter. المثال بالأسفل بالمكتبة القياسية لتفهم ما يحدث، وهذا مقابله في pandas (شغّله على جهازك بعد <code>pip install pandas</code>):</p><pre><code>import pandas as pd
df = pd.read_csv("sales.csv").dropna()
print(df.groupby("product")["total"].sum().sort_values(ascending=False))</code></pre>`,
     `<p><strong>Choose this path</strong> if you like answering business questions with numbers: which product sells most, why did sales drop? The output is reports and dashboards.</p><p>The loop: <strong>question, collect, clean, analyse, present</strong>.</p><p>At work you use SQL, then <code>pandas</code> and <code>matplotlib</code> in Jupyter. The example below uses the standard library so you see what happens; this is the pandas equivalent (run it locally after <code>pip install pandas</code>):</p><pre><code>import pandas as pd
df = pd.read_csv("sales.csv").dropna()
print(df.groupby("product")["total"].sum().sort_values(ascending=False))</code></pre>`],
 k: ["نتيجة من بيانات غير نظيفة نتيجة خاطئة.", "A result from dirty data is a wrong result."],
 code: `import csv, io, statistics

raw = """product,qty,price
pen,10,5
book,2,40
pen,,5
bag,1,120
book,3,40"""

rows, bad = [], 0
for r in csv.DictReader(io.StringIO(raw)):
    if not r["qty"] or not r["price"]:
        bad += 1
        continue
    rows.append((r["product"], int(r["qty"]) * int(r["price"])))

totals = {}
for product, total in rows:
    totals[product] = totals.get(product, 0) + total

print("skipped:", bad)
for product, total in sorted(totals.items(), key=lambda p: -p[1]):
    print(f"{product:<5}{total:>5}  " + "#" * (total // 20))
print("median sale:", statistics.median(t for _, t in rows))`,
 x: ["نعدّ الصفوف المرفوضة ولا نخفيها، ثم نجمّع ونرتّب ونرسم شريطًا بسيطًا. الوسيط أقل تأثرًا بالقيم الشاذة من المتوسط.", "We count rejected rows instead of hiding them, then group, sort and draw a simple bar. The median is less swayed by outliers than the mean."],
 p: ["اعرض المنتج صاحب أكبر كمية مباعة (لا أكبر مبلغ).", "Show the product with the most units sold, not the most money."],
 s: `sales = [("pen", 10), ("book", 2), ("pen", 4), ("book", 3)]
units = {}
for name, qty in sales:
    pass
print(units)`,
 q: [
  [["ما أول خطوة في التحليل؟", "What is the first step of analysis?"], [["تحديد السؤال", "Define the question"], ["رسم المخطط", "Draw the chart"], ["تدريب نموذج", "Train a model"]], ["السؤال يحدد البيانات.", "The question decides the data."]],
  [["متى يكون الوسيط أفضل من المتوسط؟", "When is the median better than the mean?"], [["عند وجود قيم شاذة", "With outliers"], ["دائمًا", "Always"], ["مع النصوص", "With text"]], ["قيمة ضخمة تشد المتوسط.", "One huge value drags the mean."]],
  [["صفوف ناقصة: ما الأفضل؟", "Missing rows: what is best?"], [["تعالجها وتذكر عددها", "Handle them and report how many"], ["تحذفها بصمت", "Drop them silently"], ["تضع أي رقم", "Invent numbers"]], ["الشفافية جزء من النتيجة.", "Transparency is part of the result."]],
  [["ما مقابل التجميع في pandas؟", "What is grouping called in pandas?"], ["groupby", "gather", "collect"], ["مثل GROUP BY في SQL.", "Like SQL's GROUP BY."]],
  [["ما مخرج محلل البيانات غالبًا؟", "What does an analyst usually deliver?"], [["تقرير أو لوحة يدعم قرارًا", "A report or dashboard for a decision"], ["نظام تشغيل", "An operating system"], ["لعبة", "A game"]], ["القيمة في القرار.", "The value is the decision."]],
 ],
},
{
 t: ["مسار البيانات 2: مشروع تقرير", "Data path 2: a report project"],
 d: ["تقرير شهري كامل يصلح لمعرض أعمالك.", "A monthly report worth putting in your portfolio."],
 b: [`<h3>المطلوب</h3><p>من بيانات طلبات: إيراد كل شهر، نسبة التغير، أفضل مدينة، وتوصية مكتوبة.</p><h3>على جهازك</h3><ol><li>خذ بيانات عامة حقيقية بصيغة CSV.</li><li>نظّفها بـ pandas ووثّق كل قرار تنظيف.</li><li>ارسم مخططين بـ <code>matplotlib</code>، كل واحد يجيب عن سؤال.</li><li>اكتب في README: السؤال، المصدر، النتيجة، وحدود البيانات.</li></ol><p>لا تقل "السبب كذا" من مجرد ارتباط.</p>`,
     `<h3>The brief</h3><p>From order data: revenue per month, the change in percent, the best city and a written recommendation.</p><h3>On your machine</h3><ol><li>Take a real public CSV dataset.</li><li>Clean it with pandas and record every cleaning decision.</li><li>Draw two <code>matplotlib</code> charts, each answering a question.</li><li>In the README write the question, source, finding and the data's limits.</li></ol><p>Do not claim a cause from a correlation.</p>`],
 k: ["كل رقم في التقرير يجب أن تقدر على إعادة إنتاجه.", "Every number in a report must be reproducible."],
 code: `orders = [
    ("2026-10-03", "Cairo", 400), ("2026-10-20", "Giza", 250),
    ("2026-11-02", "Cairo", 500), ("2026-11-15", "Alex", 300),
    ("2026-12-01", "Cairo", 350), ("2026-12-21", "Giza", 200),
]

monthly, cities = {}, {}
for day, city, amount in orders:
    month = day[:7]
    monthly[month] = monthly.get(month, 0) + amount
    cities[city] = cities.get(city, 0) + amount

previous = None
for month, total in sorted(monthly.items()):
    change = "" if previous is None else f"{(total - previous) / previous:+.0%}"
    print(month, total, change)
    previous = total

best = max(cities, key=cities.get)
print(f"best city: {best} ({cities[best] / sum(cities.values()):.0%} of revenue)")`,
 x: ["أول سبعة أحرف من التاريخ هي الشهر. و<code>:+.0%</code> تعرض النسبة بإشارتها.", "The first seven characters of the date are the month. <code>:+.0%</code> prints a signed percentage."],
 p: ["أضف متوسط قيمة الطلب لكل شهر.", "Add the average order value per month."],
 s: `orders = [("2026-10-03", 400), ("2026-10-20", 250), ("2026-11-02", 500)]
counts, sums = {}, {}
for day, amount in orders:
    pass
print(sums)`,
 q: [
  [["التغير من 650 إلى 800 تقريبًا:", "The change from 650 to 800 is about:"], ["+23%", "+150%", "-23%"], ["(800-650)/650.", "(800-650)/650."]],
  [["ارتباط بين الإعلان والمبيعات يعني؟", "A correlation between ads and sales means?"], [["علاقة تحتاج تحققًا قبل ادعاء السبب", "A link to verify before claiming cause"], ["الإعلان هو السبب حتمًا", "Ads are certainly the cause"], ["لا علاقة", "Nothing"]], ["قد يوجد عامل ثالث.", "A third factor may exist."]],
  [["ما يميّز مشروع المعرض الجيد؟", "What makes a good portfolio project?"], [["سؤال واضح ونتيجة وحدود", "A clear question, finding and limits"], ["مخططات كثيرة", "Many charts"], ["كود طويل", "Long code"]], ["المقيّم يبحث عن تفكيرك.", "Reviewers look for your thinking."]],
  [["<code>\"2026-11-02\"[:7]</code> تعطي:", "<code>\"2026-11-02\"[:7]</code> gives:"], ["2026-11", "11-02", "2026"], ["سنة وشهر.", "Year and month."]],
  [["لماذا توثق قرارات التنظيف؟", "Why record cleaning decisions?"], [["لتُراجع وتُعاد النتيجة", "So results can be checked and repeated"], ["لتطول الصفحة", "Longer page"], ["غير مهم", "It does not matter"]], ["الثقة في الأرقام.", "Trust in the numbers."]],
 ],
},
{
 t: ["مسار الذكاء الاصطناعي 1: كيف يتعلم النموذج", "AI path 1: how a model learns"],
 d: ["تدريب نموذج بسيط من الصفر، ثم مقابله بالمكتبة.", "Train a tiny model from scratch, then see the library version."],
 b: [`<p><strong>تختار هذا المسار</strong> لو تريد بناء أشياء تتنبأ أو تفهم: توصيات، تصنيف، تطبيقات تعتمد على النماذج. تحتاج Python قوية ومعها رياضيات أساسية (إحصاء وجبر خطي).</p><p>الفكرة: النموذج له أوزان. نقيس الخطأ، ثم نعدّل الأوزان قليلًا لتقليله، ونكرر. هذا اسمه <strong>Gradient Descent</strong>.</p><p>قيّم النموذج على بيانات <strong>لم يرها</strong>. نجاحه على بيانات التدريب فقط قد يكون حفظًا (overfitting).</p><pre><code># على جهازك: pip install scikit-learn
from sklearn.linear_model import LinearRegression
model = LinearRegression().fit([[1],[2],[3]], [52, 54, 56])
print(model.predict([[5]]))</code></pre>`,
     `<p><strong>Choose this path</strong> if you want to build things that predict or understand: recommendations, classification, model-powered apps. You need solid Python plus basic maths (statistics and linear algebra).</p><p>The idea: a model has weights. Measure the error, nudge the weights to reduce it, repeat. That is <strong>gradient descent</strong>.</p><p>Judge the model on data it has <strong>never seen</strong>. Doing well only on training data may be memorising (overfitting).</p><pre><code># locally: pip install scikit-learn
from sklearn.linear_model import LinearRegression
model = LinearRegression().fit([[1],[2],[3]], [52, 54, 56])
print(model.predict([[5]]))</code></pre>`],
 k: ["الاختبار على بيانات التدريب لا يثبت شيئًا.", "Testing on training data proves nothing."],
 code: `train = [(1, 52), (2, 54), (3, 56), (4, 58)]   # hours studied -> mark
test = [(6, 62)]

w, b, rate = 0.0, 0.0, 0.05
for step in range(3000):
    dw = db = 0
    for x, y in train:
        error = (w * x + b) - y
        dw += 2 * error * x / len(train)
        db += 2 * error / len(train)
    w -= rate * dw
    b -= rate * db

print(f"mark = {w:.2f} * hours + {b:.2f}")
for x, y in test:
    print("predicted", round(w * x + b, 1), "actual", y)`,
 x: ["بدأنا بأوزان صفرية، وفي كل خطوة تحركنا عكس اتجاه الخطأ حتى وصلنا للعلاقة <code>2x + 50</code>.", "We start at zero and step against the error each time until we reach <code>2x + 50</code>."],
 p: ["غيّر <code>rate</code> إلى 0.001 ثم إلى 0.5 ولاحظ ما يحدث.", "Change <code>rate</code> to 0.001, then 0.5, and watch what happens."],
 s: `train = [(1, 52), (2, 54), (3, 56)]
w, rate = 0.0, 0.01
for step in range(100):
    dw = sum(2 * (w * x + 50 - y) * x for x, y in train) / len(train)
    w -= rate * dw
print(round(w, 3))`,
 q: [
  [["ماذا يفعل Gradient Descent؟", "What does gradient descent do?"], [["يعدّل الأوزان لتقليل الخطأ", "Adjusts weights to reduce error"], ["يجمع البيانات", "Collects data"], ["يرسم النتائج", "Draws results"]], ["خطوات صغيرة عكس الميل.", "Small steps against the slope."]],
  [["ما هو overfitting؟", "What is overfitting?"], [["حفظ التدريب والفشل على الجديد", "Memorising training data, failing on new"], ["نموذج أصغر من اللازم", "A model that is too small"], ["بيانات كثيرة", "Too much data"]], ["لذلك نفصل بيانات الاختبار.", "Hence a separate test set."]],
  [["معدل تعلم كبير جدًا يؤدي إلى:", "A far too large learning rate leads to:"], [["التباعد وعدم الوصول", "Divergence"], ["دقة أعلى", "Better accuracy"], ["لا فرق", "No change"]], ["يقفز فوق الحل.", "It overshoots."]],
  [["لماذا نفصل test عن train؟", "Why split test from train?"], [["لقياس الأداء على بيانات جديدة", "To measure performance on new data"], ["لتسريع التدريب", "Faster training"], ["شكلي", "Cosmetic"]], ["هذا ما سيحدث في الواقع.", "That is what happens in reality."]],
  [["بيانات تدريب متحيزة تعطي:", "Biased training data gives:"], [["نموذجًا متحيزًا", "A biased model"], ["نموذجًا محايدًا", "A neutral model"], ["خطأ برمجيًا", "A code error"]], ["النموذج يتعلم ما يراه.", "A model learns what it sees."]],
 ],
},
{
 t: ["مسار الذكاء الاصطناعي 2: تطبيقات النماذج اللغوية", "AI path 2: applications with language models"],
 d: ["إرسال الطلب، والتحقق من الرد، وعدم الثقة العمياء.", "Sending a request, checking the reply and not trusting it blindly."],
 b: [`<p>أغلب تطبيقات الذكاء الاصطناعي اليوم تستدعي نموذجًا جاهزًا عبر API. عملك أنت: تجهيز السياق، طلب رد بصيغة محددة، التحقق منه، والتعامل مع فشله.</p><ul><li>اطلب JSON بحقول معروفة ثم تحقق منها.</li><li>لا تضع المفتاح في الكود ولا في المتصفح.</li><li>نص المستخدم بيانات، وليس أوامر موثوقة (prompt injection).</li><li>اختبر على أمثلة تعرف إجابتها قبل النشر.</li></ul><p>في المثال دالة <code>fake_model</code> بدل النموذج حتى ترى منطق التحقق دون مفتاح أو تكلفة.</p><p><strong>أين تذهب بعده؟</strong> البيانات: SQL وpandas والإحصاء. الذكاء الاصطناعي: scikit-learn ثم PyTorch. وكلاهما يحتاج مشاريع منشورة.</p>`,
     `<p>Most AI apps today call an existing model through an API. Your job: prepare the context, ask for a defined format, validate it and handle failure.</p><ul><li>Ask for JSON with known fields, then check them.</li><li>Never put the key in code or in the browser.</li><li>User text is data, not trusted instructions (prompt injection).</li><li>Test on examples with known answers before shipping.</li></ul><p>The example uses <code>fake_model</code> in place of a model so you can see the checks without a key or cost.</p><p><strong>Where next?</strong> Data: SQL, pandas, statistics. AI: scikit-learn, then PyTorch. Both need published projects.</p>`],
 k: ["رد النموذج مدخل غير موثوق مثل مدخل المستخدم.", "A model's reply is untrusted input, just like a user's."],
 code: `import json

def fake_model(prompt):
    return ['Sure! The sentiment is positive.',
            '{"sentiment": "positive", "score": 0.9}'][ "Reply with JSON only" in prompt ]

def classify(review):
    prompt = f"Reply with JSON only: sentiment, score. Review: <<<{review}>>>"
    reply = fake_model(prompt)
    try:
        data = json.loads(reply)
    except json.JSONDecodeError:
        return {"error": "not JSON"}
    if data.get("sentiment") not in {"positive", "negative", "neutral"}:
        return {"error": "unknown sentiment"}
    return data

print(classify("Great product, arrived fast"))
print(fake_model("What do you think of this?"))`,
 x: ["الطلب المحدد أعطى JSON، والتحقق يرفض أي رد خارج القيم المتوقعة. الطلب العام أعطى كلامًا لا يصلح للبرنامج.", "The precise request returned JSON, and the checks reject anything unexpected. The vague request returned prose a program cannot use."],
 p: ["ارفض أيضًا أي <code>score</code> خارج 0 إلى 1.", "Also reject any <code>score</code> outside 0 to 1."],
 s: `def valid(data):
    return data.get("sentiment") in {"positive", "negative", "neutral"}

print(valid({"sentiment": "positive", "score": 7}))`,
 q: [
  [["ماذا تفعل برد النموذج قبل استخدامه؟", "What do you do with a reply before using it?"], [["تتحقق من صيغته وقيمه", "Validate its format and values"], ["تنفذه مباشرة", "Execute it"], ["تثق به", "Trust it"]], ["قد يخطئ أو يختلق.", "It can be wrong or invent."]],
  [["ما هو prompt injection؟", "What is prompt injection?"], [["نص يحاول تغيير تعليمات النموذج", "Text that tries to override the model's instructions"], ["خطأ في الإملاء", "A typo"], ["بطء الرد", "A slow reply"]], ["لا تعطِ النموذج صلاحيات غير محدودة.", "Do not give it unlimited powers."]],
  [["أين يوضع مفتاح النموذج في تطبيق ويب؟", "Where does the model key go in a web app?"], [["في الخادم كمتغير بيئة", "On the server, as an environment variable"], ["في JavaScript بالمتصفح", "In browser JavaScript"], ["في الرابط", "In the URL"]], ["ما في المتصفح يراه الجميع.", "Anything in the browser is public."]],
  [["كيف تعرف أن التطبيق جيد؟", "How do you know the app is good?"], [["مجموعة أمثلة بإجابات معروفة", "A set of examples with known answers"], ["تجربة مثال واحد", "One try"], ["شكل الواجهة", "How it looks"]], ["تقيس قبل وبعد كل تغيير.", "Measure before and after each change."]],
  [["رد ليس JSON. ماذا يفعل الكود الجيد؟", "The reply is not JSON. Good code will:"], [["يعالج الفشل برسالة أو إعادة محاولة", "Handle it with a message or retry"], ["ينهار", "Crash"], ["يفترض أنه إيجابي", "Assume positive"]], ["الفشل حالة متوقعة.", "Failure is an expected case."]],
 ],
},
];
