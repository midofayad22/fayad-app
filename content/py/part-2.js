// Python, part 2: writing programs that survive real input. Same fields as part-1.js.
export const PART = [
{
 t: ["الأخطاء وتصحيحها", "Errors and debugging"],
 d: ["قراءة Traceback، وtry و except، ورمي أخطائك.", "Reading a traceback, try/except and raising your own errors."],
 b: [`<p>رسالة الخطأ تُقرأ من <strong>آخرها</strong>: نوع الخطأ وسببه، ثم السطر الذي حدث فيه.</p><ul><li><code>NameError</code> اسم غير معرّف.</li><li><code>TypeError</code> نوع غير مناسب.</li><li><code>ValueError</code> قيمة غير صالحة مثل <code>int("x")</code>.</li><li><code>KeyError</code> و<code>IndexError</code> مفتاح أو موضع غير موجود.</li></ul><p>استخدم <code>try/except</code> لما تتوقعه فقط. <code>except:</code> الفارغة تخفي أخطاءك البرمجية.</p><p>للتصحيح: اطبع <code>f"{x=}"</code>، أو ضع نقطة توقف في VS Code وتتبع القيم سطرًا سطرًا.</p>`,
     `<p>Read an error message from the <strong>bottom</strong>: the type and reason, then the line where it happened.</p><ul><li><code>NameError</code>: unknown name.</li><li><code>TypeError</code>: wrong kind of value.</li><li><code>ValueError</code>: bad value, such as <code>int("x")</code>.</li><li><code>KeyError</code>, <code>IndexError</code>: missing key or position.</li></ul><p>Use <code>try/except</code> only for what you expect. A bare <code>except:</code> hides your own bugs.</p><p>To debug, print <code>f"{x=}"</code>, or set a breakpoint in VS Code and watch values line by line.</p>`],
 k: ["امسك الخطأ المحدد الذي تعرف كيف تعالجه.", "Catch the specific error you know how to handle."],
 code: `def to_age(text):
    try:
        age = int(text)
    except ValueError:
        return None
    if age < 0:
        raise ValueError("age cannot be negative")
    return age

for value in ["21", "abc", "-4"]:
    try:
        print(value, "->", to_age(value))
    except ValueError as e:
        print(value, "->", e)`,
 x: ["النص غير الرقمي حالة متوقعة نعالجها، أما العمر السالب فنرفضه برسالة واضحة.", "Non-numeric text is an expected case we handle; a negative age is rejected with a clear message."],
 p: ["اكتب <code>safe_divide(a, b)</code> تعيد None عند القسمة على صفر.", "Write <code>safe_divide(a, b)</code> returning None on division by zero."],
 s: `def safe_divide(a, b):
    return a / b

print(safe_divide(10, 0))`,
 q: [
  [["من أين تبدأ قراءة الـ traceback؟", "Where do you start reading a traceback?"], [["من آخر سطر", "The last line"], ["من أول سطر", "The first line"], ["من المنتصف", "The middle"]], ["آخره النوع والسبب.", "It names the error and cause."]],
  [["ما خطأ <code>int(\"abc\")</code>؟", "Which error does <code>int(\"abc\")</code> raise?"], ["ValueError", "TypeError", "NameError"], ["النوع مقبول لكن القيمة لا.", "The type is fine, the value is not."]],
  [["لماذا نتجنب <code>except:</code> الفارغة؟", "Why avoid a bare <code>except:</code>?"], [["تخفي أخطاء لم تتوقعها", "It hides unexpected bugs"], ["أبطأ", "It is slower"], ["لا تعمل", "It does not work"]], ["ستبدو كأن كل شيء سليم.", "Everything looks fine when it is not."]],
  [["ماذا تفعل <code>raise</code>؟", "What does <code>raise</code> do?"], [["ترمي خطأ", "Throws an error"], ["تمسك خطأ", "Catches one"], ["ترفع قيمة", "Increments a value"]], ["لإيقاف حالة غير مقبولة.", "To stop an unacceptable case."]],
  [["متى تعمل <code>finally</code>؟", "When does <code>finally</code> run?"], [["دائمًا", "Always"], ["عند الخطأ فقط", "Only on error"], ["عند النجاح فقط", "Only on success"]], ["تصلح للتنظيف.", "It is for clean-up."]],
 ],
},
{
 t: ["الوحدات والمكتبة القياسية", "Modules and the standard library"],
 d: ["import، وتقسيم مشروعك لملفات، وأدوات جاهزة مهمة.", "import, splitting your project into files and handy built-ins."],
 b: [`<p>كل ملف <code>.py</code> وحدة (module). تستورد منها بـ <code>import</code> أو <code>from ... import ...</code>.</p><ul><li><code>math</code> و<code>random</code> للحساب والعشوائية.</li><li><code>datetime</code> للتواريخ.</li><li><code>pathlib</code> لمسارات الملفات.</li><li><code>collections.Counter</code> للعدّ.</li></ul><p>ضع كود التشغيل تحت <code>if __name__ == "__main__":</code> حتى لا يعمل عند استيراد الملف.</p><p>للمكتبات الخارجية: <code>pip install requests</code> داخل <code>.venv</code>. ولا تسمِّ ملفك باسم مكتبة مثل <code>random.py</code>.</p>`,
     `<p>Every <code>.py</code> file is a module. Import with <code>import</code> or <code>from ... import ...</code>.</p><ul><li><code>math</code>, <code>random</code> for maths and chance.</li><li><code>datetime</code> for dates.</li><li><code>pathlib</code> for file paths.</li><li><code>collections.Counter</code> for counting.</li></ul><p>Put run code under <code>if __name__ == "__main__":</code> so importing the file does not run it.</p><p>Third-party packages: <code>pip install requests</code> inside your <code>.venv</code>. Never name your file after a library, such as <code>random.py</code>.</p>`],
 k: ["ابحث في المكتبة القياسية قبل أن تكتب الأداة بنفسك.", "Check the standard library before writing a tool yourself."],
 code: `from collections import Counter
from datetime import date, timedelta
import math

def main():
    start = date(2027, 1, 1)
    print("exam:", start + timedelta(days=45))
    print(Counter("mississippi").most_common(2))
    print(math.ceil(47 / 10), "pages")

if __name__ == "__main__":
    main()`,
 x: ["<code>timedelta</code> تجمع مدة على تاريخ، و<code>ceil</code> تقرّب لأعلى، وهو ما تحتاجه في تقسيم الصفحات.", "<code>timedelta</code> adds a duration to a date, and <code>ceil</code> rounds up, which is what paging needs."],
 p: ["احسب كم يومًا بين تاريخين تختارهما.", "Work out the days between two dates you pick."],
 s: `from datetime import date
print(date(2027, 3, 1) - date(2027, 1, 1))`,
 q: [
  [["ما فائدة <code>__name__ == \"__main__\"</code>؟", "What is <code>__name__ == \"__main__\"</code> for?"], [["تشغيل الكود فقط عند تشغيل الملف مباشرة", "Run code only when the file is run directly"], ["تعريف الدالة الرئيسية إجباريًا", "Declare a required main"], ["تسريع الاستيراد", "Speed up imports"]], ["عند الاستيراد يكون الاسم اسم الوحدة.", "On import the name is the module's."]],
  [["أين تثبّت مكتبات المشروع؟", "Where do project packages go?"], [["داخل البيئة المعزولة", "In the virtual environment"], ["في النظام كله", "System-wide"], ["داخل الملف", "In the file"]], ["لتجنب تعارض الإصدارات.", "To avoid version clashes."]],
  [["ما ناتج <code>math.ceil(4.1)</code>؟", "What is <code>math.ceil(4.1)</code>?"], ["5", "4", "4.5"], ["تقريب لأعلى.", "It rounds up."]],
  [["أي وحدة للمسارات؟", "Which module handles paths?"], ["pathlib", "math", "random"], ["<code>Path</code> منها.", "<code>Path</code> lives there."]],
  [["ما خطر تسمية ملفك <code>random.py</code>؟", "Why not name your file <code>random.py</code>?"], [["يحجب المكتبة الأصلية", "It shadows the real library"], ["لا يعمل مطلقًا", "It never runs"], ["لا خطر", "No risk"]], ["Python تجد ملفك أولًا.", "Python finds your file first."]],
 ],
},
{
 t: ["الملفات و JSON و CSV", "Files, JSON and CSV"],
 d: ["قراءة البيانات وحفظها بالطريقة الآمنة.", "Reading and saving data safely."],
 b: [`<p>استخدم <code>with open(...)</code> لأنها تغلق الملف حتى لو حدث خطأ. حدد الترميز <code>encoding="utf-8"</code> خصوصًا مع العربية.</p><ul><li><code>"r"</code> قراءة، <code>"w"</code> كتابة تمسح القديم، <code>"a"</code> إضافة.</li><li><code>json.dump/load</code> للبيانات المتداخلة.</li><li><code>csv.DictReader/DictWriter</code> للجداول.</li></ul><p>كل ما يُقرأ من CSV نصوص؛ حوّل الأرقام. ولا تبنِ مسارًا من مدخلات المستخدم دون تحقق.</p>`,
     `<p>Use <code>with open(...)</code>: it closes the file even after an error. Set <code>encoding="utf-8"</code>, especially with Arabic.</p><ul><li><code>"r"</code> reads, <code>"w"</code> overwrites, <code>"a"</code> appends.</li><li><code>json.dump/load</code> for nested data.</li><li><code>csv.DictReader/DictWriter</code> for tables.</li></ul><p>Everything read from CSV is text, so convert numbers. Never build a path from user input without checking it.</p>`],
 k: ["<code>\"w\"</code> تمسح الملف أولًا.", "<code>\"w\"</code> erases the file first."],
 code: `import csv, json

rows = [{"name": "pen", "price": 5}, {"name": "book", "price": 40}]
with open("items.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["name", "price"])
    w.writeheader()
    w.writerows(rows)

with open("items.csv", encoding="utf-8") as f:
    back = list(csv.DictReader(f))
print(back[0])
print(sum(int(r["price"]) for r in back))
print(json.dumps(rows[1]))`,
 x: ["كتبنا جدولًا ثم قرأناه. لاحظ أن السعر رجع نصًا <code>'5'</code>.", "We write a table and read it back. Note the price returns as the text <code>'5'</code>."],
 p: ["احفظ القائمة في <code>items.json</code> واقرأها مرة أخرى.", "Save the list to <code>items.json</code> and read it back."],
 s: `import json
rows = [{"name": "pen", "price": 5}]
with open("items.json", "w", encoding="utf-8") as f:
    json.dump(rows, f)`,
 q: [
  [["ما فائدة <code>with</code> مع الملفات؟", "What does <code>with</code> do for files?"], [["تغلق الملف تلقائيًا", "Closes it automatically"], ["تشفّره", "Encrypts it"], ["تسرّعه", "Speeds it up"]], ["حتى عند الأخطاء.", "Even after errors."]],
  [["ماذا يفعل الوضع <code>\"a\"</code>؟", "What does mode <code>\"a\"</code> do?"], [["يضيف في النهاية", "Appends at the end"], ["يمسح ويكتب", "Overwrites"], ["يقرأ", "Reads"]], ["append.", "It means append."]],
  [["ما نوع القيم المقروءة من CSV؟", "What type are values read from CSV?"], ["str", "int", ["حسب المحتوى", "Depends on content"]], ["CSV نص فقط.", "CSV is plain text."]],
  [["أيها يحوّل نص JSON إلى كائن؟", "Which turns JSON text into objects?"], ["json.loads", "json.dumps", "json.open"], ["<code>loads</code> من string.", "<code>loads</code> loads from a string."]],
  [["لماذا <code>encoding=\"utf-8\"</code>؟", "Why <code>encoding=\"utf-8\"</code>?"], [["لقراءة العربية وغيرها صحيحًا", "To read Arabic and others correctly"], ["لضغط الملف", "To compress"], ["لحمايته", "To protect it"]], ["الترميز الافتراضي يختلف بين الأنظمة.", "Defaults differ between systems."]],
 ],
},
{
 t: ["الاختصارات والترتيب", "Comprehensions and sorting"],
 d: ["بناء قوائم وقواميس بسطر واضح، والترتيب بمفتاح.", "Build lists and dicts in one clear line, and sort by a key."],
 b: [`<p><code>[expr for x in items if cond]</code> تبني قائمة. وبنفس الشكل قاموس <code>{k: v for ...}</code>.</p><p>للترتيب: <code>sorted(items, key=..., reverse=True)</code>، و<code>lambda</code> دالة صغيرة بلا اسم.</p><ul><li><code>zip(a, b)</code> تزوّج عنصرين.</li><li><code>any()</code> و<code>all()</code> لسؤال: هل بعضهم/كلهم؟</li></ul><p>لو السطر صار صعب القراءة، ارجع لحلقة عادية. الوضوح أولًا.</p>`,
     `<p><code>[expr for x in items if cond]</code> builds a list; <code>{k: v for ...}</code> builds a dict.</p><p>Sort with <code>sorted(items, key=..., reverse=True)</code>; <code>lambda</code> is a small unnamed function.</p><ul><li><code>zip(a, b)</code> pairs items.</li><li><code>any()</code> and <code>all()</code> answer: some, or all?</li></ul><p>When a line gets hard to read, go back to a normal loop. Clarity first.</p>`],
 k: ["<code>key</code> تحدد على أي أساس تُرتّب.", "<code>key</code> decides what you sort by."],
 code: `names = ["Mona", "Ali", "Youssef"]
scores = [88, 95, 72]
table = {n: s for n, s in zip(names, scores)}
passed = [n for n, s in table.items() if s >= 80]
print(passed)
for n, s in sorted(table.items(), key=lambda p: p[1], reverse=True):
    print(f"{n:<8}{s}")
print(all(s > 50 for s in scores))`,
 x: ["رتّبنا الأزواج حسب الدرجة (العنصر <code>[1]</code>). و<code>:&lt;8</code> تحاذي الاسم في 8 خانات.", "Pairs are sorted by score (item <code>[1]</code>). <code>:&lt;8</code> pads the name to 8 characters."],
 p: ["أنشئ قائمة مربعات الأعداد الفردية من 1 إلى 15.", "Build the squares of the odd numbers from 1 to 15."],
 s: `squares = [n for n in range(1, 16)]
print(squares)`,
 q: [
  [["ما ناتج <code>[x*2 for x in [1,2]]</code>؟", "What is <code>[x*2 for x in [1,2]]</code>?"], ["[2, 4]", "[1, 2, 1, 2]", "6"], ["كل عنصر يضرب في 2.", "Each item is doubled."]],
  [["كيف ترتّب تنازليًا؟", "How do you sort descending?"], ["reverse=True", "desc=True", "order=-1"], ["معامل <code>reverse</code>.", "The <code>reverse</code> argument."]],
  [["ما ناتج <code>list(zip([1,2],\"ab\"))</code>؟", "What is <code>list(zip([1,2],\"ab\"))</code>?"], ["[(1,'a'), (2,'b')]", "[1,2,'a','b']", "{1:'a'}"], ["أزواج بالترتيب.", "Pairs in order."]],
  [["ما ناتج <code>any([0, 0, 3])</code>؟", "What is <code>any([0, 0, 3])</code>?"], ["True", "False", "3"], ["يكفي عنصر متحقق.", "One truthy item is enough."]],
  [["ما هي <code>lambda</code>؟", "What is a <code>lambda</code>?"], [["دالة صغيرة بلا اسم", "A small unnamed function"], ["نوع حلقة", "A kind of loop"], ["متغير عام", "A global"]], ["تصلح كـ key.", "Handy as a key."]],
 ],
},
{
 t: ["البرمجة الكائنية: الكلاسات", "Object-oriented programming: classes"],
 d: ["class و __init__ و self والخصائص.", "class, __init__, self and properties."],
 b: [`<p>الكلاس قالب يجمع البيانات والدوال التي تعمل عليها. <code>__init__</code> تجهّز كل كائن جديد، و<code>self</code> هو الكائن نفسه.</p><ul><li>خاصية الكائن: <code>self.balance</code>.</li><li><code>__str__</code> تحدد شكله عند الطباعة.</li><li><code>@property</code> تقرأ كأنها خاصية وتحسب أو تحمي.</li><li>الاسم البادئ بـ <code>_</code> يعني: للاستخدام الداخلي.</li></ul><p>استخدم الكلاس عندما يكون للشيء حالة تتغير وقواعد تحميها.</p>`,
     `<p>A class is a template joining data with the functions that work on it. <code>__init__</code> sets up each new object, and <code>self</code> is that object.</p><ul><li>Object data: <code>self.balance</code>.</li><li><code>__str__</code> decides how it prints.</li><li><code>@property</code> reads like a field while computing or protecting.</li><li>A leading <code>_</code> means: internal use.</li></ul><p>Reach for a class when something has changing state and rules that protect it.</p>`],
 k: ["القواعد تُطبّق داخل الكلاس، لا في كل مكان يستخدمه.", "Enforce the rules inside the class, not everywhere it is used."],
 code: `class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    def withdraw(self, amount):
        if amount <= 0 or amount > self._balance:
            raise ValueError("invalid amount")
        self._balance -= amount

    def __str__(self):
        return f"{self.owner}: {self._balance}"

acc = Account("Nour", 500)
acc.withdraw(120)
print(acc)
try:
    acc.withdraw(1000)
except ValueError as e:
    print(e)`,
 x: ["الرصيد يتغير فقط عبر <code>withdraw</code> التي تتحقق أولًا.", "The balance only changes through <code>withdraw</code>, which checks first."],
 p: ["أضف <code>deposit(amount)</code> ترفض المبالغ السالبة.", "Add <code>deposit(amount)</code> that rejects negative amounts."],
 s: `class Account:
    def __init__(self):
        self.balance = 0

    def deposit(self, amount):
        pass

a = Account()
a.deposit(50)
print(a.balance)`,
 q: [
  [["ما هو <code>self</code>؟", "What is <code>self</code>?"], [["الكائن الحالي", "The current object"], ["اسم الكلاس", "The class name"], ["متغير عام", "A global"]], ["يمرر تلقائيًا.", "It is passed automatically."]],
  [["متى تعمل <code>__init__</code>؟", "When does <code>__init__</code> run?"], [["عند إنشاء كائن", "When an object is created"], ["عند الطباعة", "When printed"], ["عند الاستيراد", "On import"]], ["لتجهيز الحالة.", "It prepares the state."]],
  [["ما فائدة <code>@property</code>؟", "What is <code>@property</code> for?"], [["قراءة دالة كأنها خاصية", "Read a method like a field"], ["منع الإنشاء", "Block creation"], ["نسخ الكائن", "Copy the object"]], ["بدون أقواس النداء.", "No call parentheses."]],
  [["ماذا تعني <code>_balance</code>؟", "What does <code>_balance</code> signal?"], [["للاستخدام الداخلي", "Internal use"], ["ممنوع قراءتها تقنيًا", "Technically unreadable"], ["ثابتة", "Constant"]], ["اتفاق لا قيد.", "A convention, not a lock."]],
  [["أي دالة تتحكم في شكل الطباعة؟", "Which method controls printing?"], ["__str__", "__init__", "__len__"], ["<code>print</code> تستدعيها.", "<code>print</code> calls it."]],
 ],
},
{
 t: ["الوراثة و dataclass", "Inheritance and dataclasses"],
 d: ["إعادة استخدام السلوك، وكلاسات البيانات المختصرة.", "Reusing behaviour, and short data classes."],
 b: [`<p><code>class Manager(Employee):</code> يرث كل ما في <code>Employee</code> ويمكنه إعادة تعريف دالة، و<code>super()</code> تستدعي نسخة الأب.</p><p><code>@dataclass</code> تكتب لك <code>__init__</code> و<code>__repr__</code> والمقارنة من الحقول.</p><p>استخدم الوراثة لعلاقة "هو نوع من". أما "يملك" فضع الكائن كخاصية (composition)، وهو غالبًا أبسط.</p>`,
     `<p><code>class Manager(Employee):</code> inherits everything and may override a method; <code>super()</code> calls the parent's version.</p><p><code>@dataclass</code> writes <code>__init__</code>, <code>__repr__</code> and comparison from the fields.</p><p>Inherit for "is a kind of". For "has a", keep the object as a field (composition), which is usually simpler.</p>`],
 k: ["فضّل التركيب على وراثة متعددة المستويات.", "Prefer composition over deep inheritance."],
 code: `from dataclasses import dataclass, field

@dataclass
class Employee:
    name: str
    salary: float

    def pay(self):
        return self.salary

@dataclass
class Manager(Employee):
    team: list = field(default_factory=list)

    def pay(self):
        return super().pay() + 500 * len(self.team)

staff = [Employee("Ali", 8000), Manager("Sara", 12000, ["Ali"])]
for e in staff:
    print(type(e).__name__, e.pay())
print(staff[0])`,
 x: ["الحلقة تستدعي <code>pay</code> والكائن يختار نسخته. و<code>default_factory</code> تعطي كل مدير قائمة خاصة.", "The loop calls <code>pay</code> and each object picks its own. <code>default_factory</code> gives every manager a separate list."],
 p: ["أضف <code>Intern</code> يأخذ نصف الراتب.", "Add an <code>Intern</code> paid half the salary."],
 s: `class Employee:
    def __init__(self, salary):
        self.salary = salary
    def pay(self):
        return self.salary

class Intern(Employee):
    pass

print(Intern(4000).pay())`,
 q: [
  [["ماذا تفعل <code>super().pay()</code>؟", "What does <code>super().pay()</code> do?"], [["تستدعي نسخة الأب", "Calls the parent's method"], ["تستدعي نفسها", "Calls itself"], ["تحذف الدالة", "Removes it"]], ["لتوسيع السلوك لا تكراره.", "Extend instead of copying."]],
  [["ما الذي تولده <code>@dataclass</code>؟", "What does <code>@dataclass</code> generate?"], ["__init__ / __repr__ / __eq__", ["قاعدة بيانات", "A database"], ["واجهة رسومية", "A GUI"]], ["من الحقول المكتوبة بنوعها.", "From the annotated fields."]],
  [["سيارة ومحرك: أي علاقة؟", "Car and engine: which relation?"], [["تركيب (تملك محركًا)", "Composition (has an engine)"], ["وراثة", "Inheritance"], ["لا علاقة", "None"]], ["السيارة ليست نوعًا من المحرك.", "A car is not a kind of engine."]],
  [["لماذا <code>default_factory=list</code>؟", "Why <code>default_factory=list</code>?"], [["قائمة جديدة لكل كائن", "A fresh list per object"], ["لسرعة أكبر", "For speed"], ["لمنع التعديل", "To freeze it"]], ["نفس فخ القيمة الافتراضية.", "Same trap as mutable defaults."]],
  [["ما اسم تعدد سلوك <code>pay</code> حسب الكائن؟", "What is it called when <code>pay</code> differs per object?"], ["Polymorphism", "Encapsulation", "Recursion"], ["واجهة واحدة وسلوكيات مختلفة.", "One interface, many behaviours."]],
 ],
},
{
 t: ["المولدات Generators", "Generators"],
 d: ["yield ومعالجة بيانات كبيرة بدون ملء الذاكرة.", "yield, and handling large data without filling memory."],
 b: [`<p>دالة فيها <code>yield</code> لا تحسب كل النتائج مرة واحدة: تعطي قيمة ثم تتوقف حتى تُطلب التالية.</p><ul><li>توفر الذاكرة مع الملفات الكبيرة.</li><li><code>(x*x for x in data)</code> تعبير مولّد.</li><li>المولد يُستهلك مرة واحدة.</li></ul><p>أي ملف مفتوح يمكنك المرور على أسطره بـ <code>for</code> بنفس الفكرة.</p>`,
     `<p>A function with <code>yield</code> does not build every result at once: it gives one value and pauses until the next is asked for.</p><ul><li>Saves memory on big files.</li><li><code>(x*x for x in data)</code> is a generator expression.</li><li>A generator can be consumed only once.</li></ul><p>Looping over an open file's lines works on the same idea.</p>`],
 k: ["<code>yield</code> توقف مؤقت، و<code>return</code> نهاية.", "<code>yield</code> pauses, <code>return</code> ends."],
 code: `def read_prices(lines):
    for line in lines:
        line = line.strip()
        if line:
            yield float(line)

lines = ["10", "", "2.5", "7"]
prices = read_prices(lines)
print(next(prices))
print(sum(prices))
print(sum(prices))`,
 x: ["<code>next</code> أخذت الأولى، و<code>sum</code> جمعت الباقي، وبعدها المولد فارغ فالمجموع 0.", "<code>next</code> took the first, <code>sum</code> added the rest, and then the generator is empty, so 0."],
 p: ["اكتب مولدًا يعطي أعداد فيبوناتشي، وخذ أول عشرة.", "Write a Fibonacci generator and take the first ten."],
 s: `def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

g = fib()
print([next(g) for _ in range(5)])`,
 q: [
  [["ماذا تفعل <code>yield</code>؟", "What does <code>yield</code> do?"], [["تعطي قيمة وتوقف مؤقتًا", "Gives a value and pauses"], ["تنهي الدالة", "Ends the function"], ["تطبع", "Prints"]], ["تكمل من مكانها لاحقًا.", "It resumes from there."]],
  [["متى يفيد المولد؟", "When is a generator useful?"], [["بيانات كبيرة", "Large data"], ["عند الحاجة للترتيب", "When sorting is needed"], ["للوصول بالرقم", "For access by index"]], ["لا يخزن كل شيء.", "It does not store everything."]],
  [["هل تمر على مولد مرتين؟", "Can you loop a generator twice?"], [["لا، يُستهلك", "No, it is used up"], ["نعم", "Yes"], ["ثلاثًا فقط", "Three times"]], ["أنشئ مولدًا جديدًا.", "Create a new one."]],
  [["ما نوع <code>(x for x in range(3))</code>؟", "What is <code>(x for x in range(3))</code>?"], ["generator", "tuple", "list"], ["الأقواس هنا تعبير مولّد.", "Parentheses make a generator expression."]],
  [["أي دالة تطلب القيمة التالية؟", "Which function asks for the next value?"], ["next()", "more()", "step()"], ["تعطي StopIteration عند النهاية.", "It raises StopIteration at the end."]],
 ],
},
{
 t: ["المزخرفات Decorators", "Decorators"],
 d: ["إضافة سلوك لدالة دون تعديلها.", "Adding behaviour to a function without editing it."],
 b: [`<p>الدوال قيم: تمررها وتعيدها. المزخرف دالة تأخذ دالة وتعيد نسخة مغلّفة بسلوك إضافي، وتكتبه <code>@name</code> فوق الدالة.</p><ul><li><code>*args, **kwargs</code> تستقبل أي معاملات.</li><li><code>functools.wraps</code> تحافظ على اسم الدالة الأصلي.</li></ul><p>ستراها في أطر الويب: <code>@app.get("/users")</code>، وفي التخزين المؤقت <code>@functools.cache</code>، وفي فحص الصلاحيات.</p>`,
     `<p>Functions are values you can pass and return. A decorator takes a function and returns a wrapped version with extra behaviour, written <code>@name</code> above it.</p><ul><li><code>*args, **kwargs</code> accept any arguments.</li><li><code>functools.wraps</code> keeps the original name.</li></ul><p>You will meet them in web frameworks (<code>@app.get("/users")</code>), caching (<code>@functools.cache</code>) and permission checks.</p>`],
 k: ["<code>@d</code> فوق <code>f</code> تعني <code>f = d(f)</code>.", "<code>@d</code> above <code>f</code> means <code>f = d(f)</code>."],
 code: `from functools import wraps, cache

def log_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        result = func(*args, **kwargs)
        print(f"{func.__name__}{args} = {result}")
        return result
    return wrapper

@log_calls
def add(a, b):
    return a + b

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

add(2, 3)
print(fib(80))`,
 x: ["<code>log_calls</code> سجلت النداء دون تغيير <code>add</code>. و<code>cache</code> تحفظ النتائج فيصبح فيبوناتشي 80 فوريًا.", "<code>log_calls</code> logs without touching <code>add</code>. <code>cache</code> remembers results, so the 80th Fibonacci number is instant."],
 p: ["اكتب مزخرفًا يشغّل الدالة مرتين.", "Write a decorator that runs the function twice."],
 s: `def twice(func):
    def wrapper():
        func()
    return wrapper

@twice
def hello():
    print("hi")

hello()`,
 q: [
  [["<code>@d</code> فوق <code>f</code> تساوي:", "<code>@d</code> above <code>f</code> equals:"], ["f = d(f)", "d = f(d)", "f(d)"], ["المزخرف يستقبل الدالة.", "The decorator receives the function."]],
  [["ما فائدة <code>*args</code>؟", "What is <code>*args</code> for?"], [["أي عدد من المعاملات", "Any number of arguments"], ["الضرب", "Multiplication"], ["مؤشرات", "Pointers"]], ["تصل كـ tuple.", "They arrive as a tuple."]],
  [["ماذا تفعل <code>functools.cache</code>؟", "What does <code>functools.cache</code> do?"], [["تحفظ نتائج النداءات", "Remembers call results"], ["تحذف الذاكرة", "Clears memory"], ["تسجل الأخطاء", "Logs errors"]], ["نفس المدخلات لا تُحسب ثانية.", "Same input is not recomputed."]],
  [["لماذا <code>wraps</code>؟", "Why <code>wraps</code>?"], [["للحفاظ على اسم وتوثيق الدالة", "Keep the name and docstring"], ["للسرعة", "For speed"], ["إجبارية", "It is mandatory"]], ["وإلا يظهر اسم wrapper.", "Otherwise it shows as wrapper."]],
  [["ماذا يحدث لو نسي المزخرف <code>return result</code>؟", "What if the wrapper forgets <code>return result</code>?"], [["الدالة تعيد None", "The function returns None"], ["خطأ صياغة", "Syntax error"], ["لا شيء", "Nothing"]], ["خطأ شائع جدًا.", "A very common bug."]],
 ],
},
];
