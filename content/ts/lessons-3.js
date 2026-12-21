// TypeScript course, part 3: lessons (compact bilingual table, see docs/ts-authoring.md).
// Every text is an [ar, en] pair. Code is language-neutral; the example `code` of each lesson is type-checked (strict) and executed by tests/ts-content.test.mjs.
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const k = (c) => `<code>${esc(c)}</code>`;
export const L = [
  {
    t: ["الكلاسات في TypeScript", "Classes in TypeScript"],
    d: ["معدّلات الوصول وخصائص الباراميتر و #private و static وclass مجردة، وما الذي يُفحص وقت الترجمة وما الذي يبقى في وقت التشغيل.", "Access modifiers, parameter properties, #private, static members and abstract classes, and what is checked at compile time versus kept at runtime."],
    s: [
      [["أعضاء الكلاس والمعدّلات", "Class members and modifiers"], [
        `<p>الكلاس في TypeScript هو كلاس JavaScript مع أنواع. كل حقل يُصرَّح به في الجسم مع نوعه، وإن لم تهيّئه في المُنشئ أو عند التصريح فإن <code>strictPropertyInitialization</code> (ضمن <code>strict</code>) يعترض. وهناك ثلاثة معدّلات وصول: ${k("public")} (الافتراضي) و ${k("protected")} (الكلاس نفسه وأبناؤه) و ${k("private")} (الكلاس نفسه فقط).</p><p>المهم: هذه المعدّلات تُفحص <strong>وقت الترجمة فقط</strong> وتُمحى من JavaScript الناتج، فمن يتجاوز النوع بـ ${k("as any")} أو من كود JS عادي يصل إلى الحقل. أما ${k("readonly")} فيمنع الإسناد بعد المُنشئ، وهو أيضًا فحص ترجمة فقط.</p>${pre("class User {\n  readonly id: number;        // assigned once in the constructor\n  protected role = 'member';  // visible in subclasses\n  private secret = 'x';       // visible only inside User\n  nickname?: string;          // optional: may stay undefined\n  constructor(id: number) { this.id = id; }\n}")}`,
        `<p>A TypeScript class is a JavaScript class with types. Every field is declared in the body with its type, and if it is not initialized at the declaration or in the constructor, <code>strictPropertyInitialization</code> (part of <code>strict</code>) complains. There are three access modifiers: ${k("public")} (the default), ${k("protected")} (the class and its subclasses) and ${k("private")} (the class only).</p><p>The key point: these modifiers are checked <strong>at compile time only</strong> and are erased from the emitted JavaScript, so a cast through ${k("as any")} or plain JS code can still reach the field. ${k("readonly")} forbids assignment after the constructor and is also a compile-time check.</p>${pre("class User {\n  readonly id: number;        // assigned once in the constructor\n  protected role = 'member';  // visible in subclasses\n  private secret = 'x';       // visible only inside User\n  nickname?: string;          // optional: may stay undefined\n  constructor(id: number) { this.id = id; }\n}")}`]],
      [["خصائص الباراميتر", "Parameter properties"], [
        `<p>كتابة المُنشئ التقليدي تكرّر كل اسم ثلاث مرات: كحقل وكباراميتر وفي الإسناد. <strong>Parameter property</strong> تختصر ذلك: أي باراميتر في المُنشئ يسبقه معدّل (${k("public")} أو ${k("private")} أو ${k("protected")} أو ${k("readonly")}) يتحول تلقائيًا إلى حقل ويُسند له.</p>${pre("class Point {\n  constructor(public readonly x: number, public readonly y: number) {}\n}\n// same as declaring x and y fields and assigning them by hand")}<p>انتبه لنقطتين: (1) هذه الصيغة تولّد كودًا فعليًا وليست مجرد نوع، لذلك <strong>لا تُقبل</strong> مع الخيار <code>erasableSyntaxOnly</code> الذي يريد أن يكون محو الأنواع وحده كافيًا (مثل ما يفعله Node بتجريد الأنواع). (2) لذلك تكتب الفرق التي تفعّله الحقول يدويًا. نفس الحكم ينطبق على <code>enum</code> و <code>namespace</code> غير المجردة.</p>`,
        `<p>The traditional constructor repeats every name three times: as a field, as a parameter and in the assignment. A <strong>parameter property</strong> shortens that: any constructor parameter prefixed with a modifier (${k("public")}, ${k("private")}, ${k("protected")} or ${k("readonly")}) automatically becomes a field and is assigned.</p>${pre("class Point {\n  constructor(public readonly x: number, public readonly y: number) {}\n}\n// same as declaring x and y fields and assigning them by hand")}<p>Two things to remember: (1) this syntax generates real code, it is not just a type, so it is <strong>rejected</strong> under <code>erasableSyntaxOnly</code>, the option that wants type erasure alone to be enough (what Node does when it strips types). (2) Teams that enable that flag write the fields by hand. The same ruling applies to <code>enum</code> and non-type-only <code>namespace</code>.</p>`]],
      [["#private مقابل private", "#private versus private"], [
        `<p>${k("#name")} هي ميزة JavaScript الأصلية (ES2022): الخصوصية <strong>حقيقية</strong> في وقت التشغيل، فلا تظهر في <code>Object.keys</code> ولا في <code>JSON.stringify</code> ولا يمكن قراءتها من خارج الكلاس بأي حيلة، وقراءتها خارج الكلاس خطأ صياغة. أما ${k("private")} فمجرد فحص ترجمة والحقل موجود عاديًا في الكائن.</p><ul><li>استخدم <code>#</code> عندما تريد ضمان الخصوصية وقت التشغيل (مكتبات، حالة حساسة).</li><li>استخدم <code>private</code> عندما تحتاج وصول الاختبارات عبر <code>as any</code> أو تريد تسلسلًا بسيطًا للكائن.</li><li>الفحص <code>#x in obj</code> يعمل كـ brand check ويضيّق النوع بدقة.</li></ul><p>لا تخلط الاثنين على نفس الاسم، ولا تضع <code>#</code> على حقل تحتاج وراثته: الأبناء لا يرونه أبدًا حتى لو كانوا من نفس الملف.</p>`,
        `<p>${k("#name")} is native JavaScript (ES2022): the privacy is <strong>real</strong> at runtime. It does not appear in <code>Object.keys</code> or <code>JSON.stringify</code> and cannot be read from outside the class by any trick; even writing the name outside the class is a syntax error. ${k("private")} is only a compile-time check and the field exists as a normal property on the object.</p><ul><li>Use <code>#</code> when you need privacy guaranteed at runtime (libraries, sensitive state).</li><li>Use <code>private</code> when tests reach in through <code>as any</code> or you want plain object serialization.</li><li>The test <code>#x in obj</code> works as a brand check and narrows the type precisely.</li></ul><p>Do not mix both on the same name, and do not put <code>#</code> on a field that subclasses must inherit: subclasses can never see it, even within the same file.</p>`]],
      [["static و abstract", "static and abstract"], [
        `<p>أعضاء ${k("static")} تتبع الكلاس نفسه لا النسخ، ويمكن أن تكون خاصة (${k("static #count")}) أو داخل كتلة <code>static { }</code> للتهيئة المعقدة. الكلاس ${k("abstract")} لا يمكن عمل <code>new</code> له، ويفرض على أبنائه تنفيذ الدوال المعلنة ${k("abstract")}؛ ويمكنه مع ذلك أن يحتوي دوالًا كاملة تستدعي المجرد (نمط Template Method).</p><p>تنبيه مهم للمقابلات: <strong>abstract فحص ترجمة فقط</strong>. الكود المترجَم لا يمنع <code>new</code> لأن الكلاس يصبح كلاس عاديًا، وهذا ما سترى أثره في المثال التالي. وإن كنت تريد أن تمثّل "عقدًا" فقط بلا أي كود فاستخدم <code>interface</code> (يُمحى بالكامل) بدلًا من كلاس مجرد.</p>`,
        `<p>${k("static")} members belong to the class itself, not to instances, and can be private (${k("static #count")}) or set up inside a <code>static { }</code> block for complex initialization. An ${k("abstract")} class cannot be created with <code>new</code> and forces subclasses to implement the methods declared ${k("abstract")}; it can still contain complete methods that call the abstract ones (the Template Method pattern).</p><p>An important interview point: <strong>abstract is a compile-time check only</strong>. The compiled code does not block <code>new</code> because the class becomes an ordinary class, and you will see the effect in the next example. If you only want to describe a contract with no code at all, use an <code>interface</code> (fully erased) instead of an abstract class.</p>`]],
    ],
    key: ["private/protected/readonly/abstract فحوص ترجمة تُمحى، و #private وstatic حقائق وقت التشغيل.", "private/protected/readonly/abstract are compile-time checks that get erased; #private and static are runtime facts."],
    code: `abstract class Shape {
  static #created = 0;
  constructor(public readonly name: string) {
    Shape.#created++;
  }
  abstract area(): number;
  describe(): string {
    return \`\${this.name} area=\${this.area().toFixed(2)}\`;
  }
  static get created(): number {
    return Shape.#created;
  }
}

class Circle extends Shape {
  constructor(private readonly radius: number) {
    super("circle");
  }
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Account {
  #balance = 0;
  protected log: string[] = [];
  constructor(readonly owner: string, public currency = "USD") {}
  deposit(amount: number): this {
    if (amount <= 0) throw new RangeError("amount must be positive");
    this.#balance += amount;
    this.log.push(\`+\${amount}\`);
    return this;
  }
  get balance(): number {
    return this.#balance;
  }
  static isAccount(x: unknown): x is Account {
    return typeof x === "object" && x !== null && #balance in x;
  }
}

// @ts-expect-error abstract classes cannot be instantiated
new Shape("blob");

const c = new Circle(2);
console.log(c.describe());
console.log(Shape.created);

const acc = new Account("Sara").deposit(50).deposit(25);
console.log(acc.owner, acc.balance, acc.currency);
// @ts-expect-error owner is readonly
acc.owner = "Omar";
console.log(Object.keys(acc));
// @ts-expect-error log is protected
console.log(acc.log);
console.log(Account.isAccount(acc), Account.isAccount({ balance: 1 }));`,
    out: "circle area=12.57\n2\nSara 75 USD\n[ 'owner', 'currency', 'log' ]\n[ '+50', '+25' ]\ntrue false",
    exp: ["<p><code>Shape</code> كلاس مجرد: <code>describe()</code> مكتملة وتستدعي <code>area()</code> المجردة التي ينفذها <code>Circle</code>. السطر <code>new Shape</code> يرفضه المترجم (والتعليق <code>@ts-expect-error</code> يثبت ذلك) لكنه <strong>يعمل في وقت التشغيل</strong>، ولهذا يطبع العداد <code>2</code> لا <code>1</code>. <code>Object.keys(acc)</code> لا تُظهر <code>#balance</code> أبدًا لأن الحقل الخاص ليس خاصية، بينما <code>log</code> (protected) و <code>owner</code> (readonly) ظاهران لأن المحو يزيل المعدّلات. الدالة <code>isAccount</code> تستخدم <code>#balance in x</code> كـ brand check فتضيّق النوع.</p>", "<p><code>Shape</code> is an abstract class: <code>describe()</code> is complete and calls the abstract <code>area()</code> that <code>Circle</code> implements. The compiler rejects <code>new Shape</code> (the <code>@ts-expect-error</code> comment proves it) but it <strong>still runs at runtime</strong>, which is why the counter prints <code>2</code>, not <code>1</code>. <code>Object.keys(acc)</code> never shows <code>#balance</code> because a private field is not a property, while <code>log</code> (protected) and <code>owner</code> (readonly) are visible because erasure removes the modifiers. <code>isAccount</code> uses <code>#balance in x</code> as a brand check, which narrows the type.</p>"],
    prompt: ["أكمل الكلاس <code>Counter</code>: اجعل <code>#count</code> خاصًا فعليًا، وأضف <code>increment()</code> تُرجع <code>this</code> للتسلسل، و getter اسمه <code>value</code>. ثم اطبع قيمة العدّاد بعد ثلاث زيادات.", "Complete the <code>Counter</code> class: keep <code>#count</code> truly private, add an <code>increment()</code> that returns <code>this</code> for chaining, and a getter named <code>value</code>. Then print the counter value after three increments."],
    starter: "class Counter {\n  #count = 0;\n  // TODO: add increment(): this\n  // TODO: add get value(): number\n}\n\nconst c = new Counter();\nconsole.log(c instanceof Counter);",
    q: [
      [["أي معدّل يضمن الخصوصية في وقت التشغيل أيضًا؟", "Which modifier guarantees privacy at runtime too?"], [["#name", "#name"], ["private", "private"], ["protected", "protected"], ["readonly", "readonly"]], 0],
      [["ماذا تفعل الصيغة constructor(public x: number) {}؟", "What does constructor(public x: number) {} do?"], [["تعلن حقل x وتسند له قيمة الباراميتر تلقائيًا", "It declares an x field and assigns the parameter to it automatically"], ["تعلن باراميتر اختياريًا فقط", "It only declares an optional parameter"], ["تجعل الكلاس مجردًا", "It makes the class abstract"], ["لا تفعل شيئًا في وقت التشغيل", "It does nothing at runtime"]], 0],
      [["ما حدود الكلاس abstract؟", "What is the limit of an abstract class?"], [["لا يمكن إنشاء نسخة منه في الكود المفحوص، ويفرض تنفيذ أعضائه المجردة على الأبناء", "It cannot be instantiated in type-checked code and forces subclasses to implement its abstract members"], ["يمنع الوراثة منه", "It prevents inheriting from it"], ["يمنع وجود دوال مكتملة فيه", "It forbids complete methods inside it"], ["يجعل كل أعضائه private", "It makes every member private"]], 0],
    ],
  },
  {
    t: ["الوراثة وimplements وoverride والـ mixins", "Inheritance, implements, override and mixins"],
    d: ["extends وsuper وoverride وclass مجردة، وimplements لتنفيذ عقد، والتركيب بدل الوراثة، ونمط الـ mixins.", "extends, super, override and abstract classes, implements to follow a contract, composition over inheritance, and the mixin pattern."],
    s: [
      [["extends وsuper وoverride", "extends, super and override"], [
        "<p>الكلاس الفرعي يرث الأعضاء ويُعيد تعريفها. الكلمة <code>override</code> (من 4.3) تخبر المترجم أنك تقصد إعادة التعريف: إن حذف أحد الأب تلك الدالة أو غيّر اسمها يُرفض الكلاس بدل أن تتحول إعادة التعريف إلى دالة جديدة بصمت. الخيار <code>noImplicitOverride</code> يجعلها إلزامية. في المُنشئ يجب استدعاء <code>super(...)</code> قبل استخدام <code>this</code>. والكلاس المجرد <code>abstract</code> لا يُنشأ منه كائن ويُجبر الفروع على تنفيذ أعضائه المجردة.</p>",
        "<p>A subclass inherits members and redefines them. The <code>override</code> keyword (since 4.3) tells the compiler you mean to redefine: if the parent removes or renames that method the class is rejected instead of the redefinition silently becoming a new method. The option <code>noImplicitOverride</code> makes it mandatory. In a constructor you must call <code>super(...)</code> before using <code>this</code>. An <code>abstract</code> class cannot be instantiated and forces subclasses to implement its abstract members.</p>"]],
      [["implements: العقد بلا وراثة", "implements: a contract without inheritance"], [
        "<p><code>class Dog implements Animal</code> تتحقق أن الكلاس يوفّر كل أعضاء الواجهة، لكنها لا تنقل أي شيء: هي فحص فقط وتُمحى. يمكن تنفيذ أكثر من واجهة <code>implements A, B</code> بينما الوراثة بكلاس واحد فقط. والواجهة عقد يسهّل الاختبار والتبديل (حقن التبعيات): تعتمد الشيفرة على <code>Logger</code> لا على <code>ConsoleLogger</code>.</p>",
        "<p><code>class Dog implements Animal</code> checks that the class provides every member of the interface, but it transfers nothing: it is only a check and is erased. You can implement several interfaces <code>implements A, B</code> whereas inheritance is from one class only. An interface is a contract that eases testing and swapping (dependency injection): code depends on <code>Logger</code> not <code>ConsoleLogger</code>.</p>"]],
      [["التركيب والـ mixins", "Composition and mixins"], [
        "<p>الوراثة العميقة تُنتج هرمًا هشًّا. الإرشاد: فضّل <em>التركيب</em> (كائن يحوي كائنًا آخر) على الوراثة إلا للعلاقة «هو نوع من» الواضحة. وعند الحاجة لدمج سلوكات من عدة مصادر يُستخدم نمط الـ mixin: دالة تأخذ كلاسًا وتُرجع كلاسًا موسَّعًا، ونوعها <code>new (...args: any[]) =&gt; object</code>. يفيد في إضافة قدرات مثل <code>Timestamped</code> و<code>Serializable</code> لعدة كلاسات.</p>",
        "<p>Deep inheritance produces a brittle hierarchy. The guidance: prefer <em>composition</em> (an object holding another object) over inheritance except for a clear \"is a kind of\" relation. When you need to combine behaviours from several sources the mixin pattern is used: a function taking a class and returning an extended class, typed <code>new (...args: any[]) =&gt; object</code>. It helps add capabilities such as <code>Timestamped</code> and <code>Serializable</code> to several classes.</p>"]],
    ],
    key: ["استخدم override لحماية إعادة التعريف، وimplements للعقود، وفضّل التركيب على الوراثة العميقة.", "Use override to protect redefinitions, implements for contracts, and prefer composition over deep inheritance."],
    code: `abstract class Shape {
  constructor(public readonly name: string) {}
  abstract area(): number;
  describe(): string {
    return this.name + " area=" + this.area().toFixed(1);
  }
}

class Circle extends Shape {
  constructor(private r: number) { super("circle"); }
  area(): number { return Math.PI * this.r ** 2; }
}
class Square extends Shape {
  constructor(private s: number) { super("square"); }
  area(): number { return this.s ** 2; }
  override describe(): string { return "[" + super.describe() + "]"; }
}
// @ts-expect-error abstract classes cannot be instantiated
new Shape("x");
for (const s of [new Circle(1), new Square(2)]) console.log(s.describe());

interface Logger { log(msg: string): void }
class ConsoleLogger implements Logger {
  log(msg: string) { console.log("LOG:", msg); }
}
class Service {
  constructor(private logger: Logger) {}
  run() { this.logger.log("running"); }
}
new Service(new ConsoleLogger()).run();

type Ctor<T = object> = new (...args: any[]) => T;
function Timestamped<B extends Ctor>(Base: B) {
  return class extends Base {
    createdAt = 1700000000000;
  };
}
class Note { constructor(public text: string) {} }
const TimedNote = Timestamped(Note);
const note = new TimedNote("hello");
console.log(note.text, note.createdAt);`,
    out: "circle area=3.1\n[square area=4.0]\nLOG: running\nhello 1700000000000",
    exp: [
      "<p><code>Shape</code> مجرد: يفرض <code>area()</code> ويوفّر <code>describe()</code>. <code>Square</code> يعيد تعريف <code>describe</code> مع <code>override</code> ويستدعي <code>super</code>. <code>Service</code> يعتمد على الواجهة <code>Logger</code> لا على التنفيذ، فيمكن تمرير مسجّل اختباري. وأخيرًا <code>Timestamped</code> mixin يعيد كلاسًا موسَّعًا من <code>Note</code> فيحمل الخاصيتين.</p>",
      "<p><code>Shape</code> is abstract: it forces <code>area()</code> and provides <code>describe()</code>. <code>Square</code> redefines <code>describe</code> with <code>override</code> and calls <code>super</code>. <code>Service</code> depends on the <code>Logger</code> interface not the implementation, so a test logger can be passed. Finally <code>Timestamped</code> is a mixin returning an extended class of <code>Note</code> carrying both properties.</p>",
    ],
    prompt: ["عرّف واجهة <code>Greeter</code> بدالة <code>greet(): string</code> وكلاس <code>English</code> ينفذها ويعيد <code>\"Hello\"</code>، ثم اطبع الناتج.", "Define an interface <code>Greeter</code> with a method <code>greet(): string</code> and a class <code>English</code> implementing it that returns <code>\"Hello\"</code>, then print the result."],
    starter: `interface Greeter { greet(): string }

class English implements Greeter {
  greet(): string { return "Hello"; }
}

const g: Greeter = new English();
console.log(g.greet());`,
    q: [
      [["ماذا تفعل الكلمة <code>override</code>؟", "What does the keyword <code>override</code> do?"], [["تتأكد أن العضو موجود فعلًا في الأب", "Verifies the member really exists in the parent"], ["تحذف عضو الأب", "Deletes the parent's member"], ["تجعل العضو خاصًا", "Makes the member private"], ["تغيّر القيمة وقت التشغيل", "Changes the value at run time"]], 0],
      [["هل <code>implements</code> ينقل الشيفرة من الواجهة؟", "Does <code>implements</code> transfer code from the interface?"], [["لا، هو فحص فقط", "No, it is only a check"], ["نعم، ينسخ الدوال", "Yes, it copies the methods"], ["فقط للخصائص", "Only for properties"], ["فقط في الوضع الصارم", "Only in strict mode"]], 0],
      [["متى تفضّل التركيب على الوراثة؟", "When do you prefer composition over inheritance?"], [["حين تكون العلاقة «يملك» لا «هو نوع من»", "When the relation is \"has a\" not \"is a kind of\""], ["دائمًا الوراثة أفضل", "Inheritance is always better"], ["فقط مع generics", "Only with generics"], ["فقط للدوال", "Only for functions"]], 0],
    ],
  },
  {
    t: ["الوحدات وملفات التعريف و@types والتوسعة", "Modules, declaration files, @types and augmentation"],
    d: ["import وexport وimport type، وملفات <code>.d.ts</code>، وحزم <code>@types/*</code>، وdeclare وdeclare global، وتوسعة المكتبات (module augmentation) والـ namespaces القديمة.", "import, export and import type, <code>.d.ts</code> files, <code>@types/*</code> packages, declare and declare global, module augmentation, and legacy namespaces."],
    s: [
      [["الوحدات: ما يجعل الملف وحدة", "Modules: what makes a file a module"], [
        "<p>أي ملف فيه <code>import</code> أو <code>export</code> على المستوى الأعلى هو <em>وحدة</em> لها نطاقها الخاص، وغير ذلك هو سكربت عام تتشارك ملفاته المتغيرات. لذلك تضيف <code>export {}</code> لإجبار ملف على أن يكون وحدة. استخدم <code>import type { User } from \"./user\"</code> (أو <code>import { type User }</code>) لاستيراد أنواع تُمحى كليًا، وهو مطلوب مع <code>verbatimModuleSyntax</code> ويجعل نية الاستيراد واضحة للأدوات. وتفضّل التصدير المسمّى <code>export function</code> على <code>export default</code> لأنه يحافظ على الاسم ويسهل إعادة التسمية والبحث.</p>",
        "<p>Any file with a top-level <code>import</code> or <code>export</code> is a <em>module</em> with its own scope; otherwise it is a global script whose files share variables. So you add <code>export {}</code> to force a file to be a module. Use <code>import type { User } from \"./user\"</code> (or <code>import { type User }</code>) to import types that are erased entirely; it is required with <code>verbatimModuleSyntax</code> and makes the import intent clear to tooling. Prefer a named export <code>export function</code> over <code>export default</code> since it keeps the name and eases renaming and searching.</p>"]],
      [["ملفات التعريف و@types", "Declaration files and @types"], [
        "<p>ملف <code>.d.ts</code> يحتوي أنواعًا فقط بلا شيفرة تنفيذ، ويصف مكتبة JavaScript. المكتبات الحديثة تشحنها بنفسها (الحقل <code>types</code> في package.json). وللمكتبات القديمة توجد حزم DefinitelyTyped باسم <code>@types/اسم-الحزمة</code> تثبتها كتبعية تطوير. وإن لم يوجد أي تعريف تعلن وحدة بسيطة <code>declare module \"lib\";</code> فتصبح كل عناصرها <code>any</code> (مؤقتًا). وعند <code>skipLibCheck</code> لا تُفحص ملفات التعريف نفسها لتسريع الترجمة.</p>",
        "<p>A <code>.d.ts</code> file contains types only, with no implementation code, and describes a JavaScript library. Modern libraries ship their own (the <code>types</code> field in package.json). For older libraries there are DefinitelyTyped packages named <code>@types/package-name</code> that you install as a dev dependency. If no definition exists you declare a bare module <code>declare module \"lib\";</code> and all its members become <code>any</code> (temporarily). With <code>skipLibCheck</code> the declaration files themselves are not checked, speeding up compilation.</p>"]],
      [["declare والتوسعة والـ namespaces", "declare, augmentation and namespaces"], [
        "<p><code>declare</code> يعلن وجود شيء في وقت التشغيل لا يعرفه المترجم (متغير عام من سكربت خارجي مثلًا) دون توليد شيفرة. ومن داخل وحدة تستخدم <code>declare global { ... }</code> لتوسيع النطاق العام كإضافة دالة إلى <code>Array</code>، وتستخدم <code>declare module \"express\" { interface Request { user?: User } }</code> لتوسيع واجهة في مكتبة (module augmentation) بفضل دمج الواجهات. أما <code>namespace</code> فهو أسلوب قديم قبل وحدات ES؛ استخدمه للتعريفات الخارجية فقط ولا تكتب جديدًا بالـ namespaces.</p>",
        "<p><code>declare</code> announces that something exists at run time that the compiler does not know (a global variable from an external script, say) without generating code. From inside a module you use <code>declare global { ... }</code> to extend the global scope, such as adding a method to <code>Array</code>, and <code>declare module \"express\" { interface Request { user?: User } }</code> to extend a library's interface (module augmentation) thanks to interface merging. A <code>namespace</code> is an old style predating ES modules; use it for external declarations only and do not write new code with namespaces.</p>"]],
    ],
    key: ["ملف = وحدة إن فيه import/export. import type للأنواع، و@types للمكتبات القديمة، وdeclare global للتوسعة.", "A file is a module if it has import/export. import type for types, @types for old libraries, declare global for augmentation."],
    code: `export {}; // makes this file a module so declare global is allowed

export interface User { id: number; name: string }
export const MAX = 3;
export function makeUser(id: number, name: string): User {
  return { id, name };
}

declare global {
  interface Array<T> {
    last(): T | undefined;
  }
}
Array.prototype.last = function <T>(this: T[]): T | undefined {
  return this[this.length - 1];
};
console.log([1, 2, 3].last(), ([] as string[]).last());

declare const __BUILD__: string; // provided at run time by a bundler
const build: string = typeof __BUILD__ === "undefined" ? "dev" : __BUILD__;
console.log("build:", build);

interface Window2 { appName: string }
interface Window2 { version: number }  // interfaces merge
const w: Window2 = { appName: "faybit", version: 2 };
console.log(w, makeUser(1, "Sara"), MAX);`,
    out: "3 undefined\nbuild: dev\n{ appName: 'faybit', version: 2 } { id: 1, name: 'Sara' } 3",
    exp: [
      "<p><code>export {}</code> وسائر الصادرات تجعل الملف وحدة، وهذا شرط <code>declare global</code>. التوسعة أضافت <code>last()</code> إلى <code>Array</code> نوعًا، وأضفنا التنفيذ بأنفسنا وقت التشغيل: التعريف وحده لا ينشئ الدالة. <code>declare const __BUILD__</code> يعلن متغيرًا يحقنه أداة البناء؛ ولو لم يكن موجودًا فـ <code>typeof</code> يحمي من الخطأ. وأخيرًا دمج الواجهتين <code>Window2</code>.</p>",
      "<p><code>export {}</code> and the other exports make the file a module, a requirement of <code>declare global</code>. The augmentation added <code>last()</code> to <code>Array</code> as a type, and we supplied the implementation ourselves at run time: a declaration alone does not create the function. <code>declare const __BUILD__</code> announces a variable injected by a build tool; if it is missing, <code>typeof</code> guards against an error. Finally the two <code>Window2</code> interfaces merge.</p>",
    ],
    prompt: ["أنشئ <code>export interface Point</code> ودالة <code>export function dist</code> تحسب المسافة من الأصل، ثم اطبع <code>dist({x:3,y:4})</code>.", "Create an <code>export interface Point</code> and an <code>export function dist</code> computing the distance from the origin, then print <code>dist({x:3,y:4})</code>."],
    starter: `export interface Point { x: number; y: number }

export function dist(p: Point): number {
  return Math.hypot(p.x, p.y);
}

console.log(dist({ x: 3, y: 4 }));`,
    q: [
      [["متى يكون الملف وحدة (module)؟", "When is a file a module?"], [["عندما فيه import أو export أعلى المستوى", "When it has a top-level import or export"], ["عندما ينتهي بـ .ts", "When it ends in .ts"], ["دائمًا", "Always"], ["عندما فيه class", "When it has a class"]], 0],
      [["ما فائدة <code>import type</code>؟", "What is <code>import type</code> for?"], [["استيراد أنواع تُمحى كليًا من الناتج", "Importing types that are fully erased from the output"], ["استيراد دوال أسرع", "Importing functions faster"], ["استيراد ملفات JSON", "Importing JSON files"], ["منع الاستيراد", "Preventing imports"]], 0],
      [["ما وظيفة حزمة <code>@types/node</code>؟", "What does the <code>@types/node</code> package do?"], [["توفر تعريفات أنواع لواجهات Node", "Provides type definitions for Node's APIs"], ["تثبّت Node", "Installs Node"], ["تشغّل TypeScript", "Runs TypeScript"], ["تحذف الأخطاء", "Removes errors"]], 0],
    ],
  },
  {
    t: ["tsconfig.json بالتفصيل", "tsconfig.json in depth"],
    d: ["أهم الخيارات: target وmodule وmoduleResolution وstrict وعائلته، وnoUncheckedIndexedAccess وverbatimModuleSyntax وskipLibCheck، وextends وinclude وreferences، وإعدادات جاهزة للويب وNode.", "The most important options: target, module, moduleResolution, strict and its family, noUncheckedIndexedAccess, verbatimModuleSyntax, skipLibCheck, extends, include and references, and ready setups for web and Node."],
    s: [
      [["الخيارات الأساسية", "The core options"], [
        "<p><code>target</code> يحدد إصدار JavaScript الناتج (ES2022 أو أحدث مناسب للمتصفحات والـ Node الحديثة، ولا حاجة لتحويلات قديمة). <code>module</code> نظام الوحدات الناتج و<code>moduleResolution</code> طريقة البحث عن الوحدات: <code>nodenext</code> لـ Node و<code>bundler</code> مع Vite وwebpack. <code>lib</code> يحدد التعريفات المتاحة (أضف <code>DOM</code> للمتصفح). <code>outDir</code> و<code>rootDir</code> لمخرجات البناء، و<code>noEmit</code> لفحص الأنواع فقط (حين يتولى مُجمّع آخر التحويل). و<code>include</code>/<code>exclude</code> يحددان الملفات.</p>",
        "<p><code>target</code> sets the output JavaScript version (ES2022 or newer suits modern browsers and Node, with no need for old transforms). <code>module</code> is the output module system and <code>moduleResolution</code> how modules are found: <code>nodenext</code> for Node and <code>bundler</code> with Vite and webpack. <code>lib</code> chooses the available definitions (add <code>DOM</code> for the browser). <code>outDir</code> and <code>rootDir</code> are for build output, and <code>noEmit</code> for type-checking only (when another bundler does the transform). <code>include</code>/<code>exclude</code> choose the files.</p>"]],
      [["الصرامة: strict وما بعدها", "Strictness: strict and beyond"], [
        "<p><code>\"strict\": true</code> يفعّل مجموعة: <code>strictNullChecks</code> و<code>noImplicitAny</code> و<code>strictFunctionTypes</code> و<code>strictBindCallApply</code> و<code>strictPropertyInitialization</code> و<code>noImplicitThis</code> و<code>useUnknownInCatchVariables</code> و<code>alwaysStrict</code>. وهي ما يمنح TypeScript قيمته؛ المشروع الجديد يبدأ بها دائمًا. وخارج المجموعة خيارات ننصح بها: <code>noUncheckedIndexedAccess</code> (الفهرسة تعطي <code>| undefined</code>)، <code>exactOptionalPropertyTypes</code> (الفرق بين الغياب وundefined)، <code>noImplicitOverride</code>، <code>noFallthroughCasesInSwitch</code>، <code>noImplicitReturns</code>.</p>",
        "<p><code>\"strict\": true</code> enables a group: <code>strictNullChecks</code>, <code>noImplicitAny</code>, <code>strictFunctionTypes</code>, <code>strictBindCallApply</code>, <code>strictPropertyInitialization</code>, <code>noImplicitThis</code>, <code>useUnknownInCatchVariables</code> and <code>alwaysStrict</code>. This is what gives TypeScript its value; a new project always starts with it. Beyond the group are recommended options: <code>noUncheckedIndexedAccess</code> (indexing gives <code>| undefined</code>), <code>exactOptionalPropertyTypes</code> (the difference between absent and undefined), <code>noImplicitOverride</code>, <code>noFallthroughCasesInSwitch</code>, <code>noImplicitReturns</code>.</p>"]],
      [["الأداء والبنية: extends وreferences", "Performance and structure: extends and references"], [
        "<p><code>\"extends\": \"./tsconfig.base.json\"</code> لتشارك إعدادات بين مشاريع. و<code>skipLibCheck</code> يتخطى فحص ملفات <code>.d.ts</code> فيوفر وقتًا كبيرًا. و<code>isolatedModules</code> و<code>verbatimModuleSyntax</code> يضمنان أن كل ملف يمكن تحويله بمفرده (شرط أدوات مثل esbuild وSWC وVite). و<code>incremental</code> مع <code>composite</code> و<code>references</code> لتقسيم مشروع كبير إلى أجزاء تُبنى تدريجيًا (monorepo). والأمر <code>tsc --showConfig</code> يعرض الإعداد النهائي بعد الدمج، و<code>tsc --init</code> ينشئ ملفًا افتراضيًا.</p>",
        "<p><code>\"extends\": \"./tsconfig.base.json\"</code> shares settings between projects. <code>skipLibCheck</code> skips checking <code>.d.ts</code> files saving a lot of time. <code>isolatedModules</code> and <code>verbatimModuleSyntax</code> ensure each file can be transformed alone (a requirement of tools like esbuild, SWC and Vite). <code>incremental</code> with <code>composite</code> and <code>references</code> split a large project into parts built incrementally (monorepo). The command <code>tsc --showConfig</code> shows the final merged config and <code>tsc --init</code> creates a default file.</p>"]],
    ],
    key: ["ابدأ بـ strict وأضف noUncheckedIndexedAccess، واختر module وmoduleResolution حسب بيئة التشغيل (Node أم مُجمِّع).", "Start with strict and add noUncheckedIndexedAccess, and choose module and moduleResolution by the runtime (Node or bundler)."],
    code: `interface CompilerOptions {
  target: string;
  module: string;
  moduleResolution: "nodenext" | "bundler";
  strict: boolean;
  noUncheckedIndexedAccess?: boolean;
  skipLibCheck?: boolean;
  noEmit?: boolean;
  lib?: string[];
}
interface TsConfig { extends?: string; compilerOptions: CompilerOptions; include: string[] }

const node = {
  compilerOptions: {
    target: "ES2022", module: "nodenext", moduleResolution: "nodenext",
    strict: true, noUncheckedIndexedAccess: true, skipLibCheck: true,
  },
  include: ["src"],
} satisfies TsConfig;

const web = {
  extends: "./tsconfig.base.json",
  compilerOptions: {
    target: "ES2022", module: "esnext", moduleResolution: "bundler",
    strict: true, noEmit: true, lib: ["ES2022", "DOM"],
  },
  include: ["src"],
} satisfies TsConfig;

function describe(c: TsConfig): string {
  const o = c.compilerOptions;
  const flags = [o.strict && "strict", o.noUncheckedIndexedAccess && "indexed", o.noEmit && "noEmit"]
    .filter(Boolean);
  return o.moduleResolution + " | " + flags.join("+");
}
console.log(describe(node));
console.log(describe(web));
console.log(JSON.stringify(node.compilerOptions).length > 50);

// What strict and noUncheckedIndexedAccess protect you from:
const names: string[] = ["Sara"];
const second = names[1];                 // string without the flag, string | undefined with it
console.log((second ?? "none").toUpperCase());
function len(s: string | null): number {
  // @ts-expect-error strictNullChecks: s may be null
  return s.length;
}
console.log(len("abc"));`,
    out: "nodenext | strict+indexed\nbundler | strict+noEmit\ntrue\nNONE\n3",
    exp: [
      "<p>نموذج نوعي مبسّط لـ <code>tsconfig</code> يتيح لـ <code>satisfies</code> التحقق من إعدادين (Node وويب) دون توسيع أنواعهما. <code>describe</code> تلخص أهم الأعلام. وآخر الشيفرة يبين فائدة الخيارات: مع <code>noUncheckedIndexedAccess</code> يصبح <code>names[1]</code> من النوع <code>string | undefined</code> فتحتاج <code>??</code>، ومع <code>strictNullChecks</code> يُرفض <code>s.length</code> على قيمة قد تكون <code>null</code> (يعمل فعليًا هنا لأن القيمة نص).</p>",
      "<p>A simplified type model of <code>tsconfig</code> lets <code>satisfies</code> validate two configs (Node and web) without widening their types. <code>describe</code> summarizes the key flags. The end of the code shows the options' value: with <code>noUncheckedIndexedAccess</code> <code>names[1]</code> becomes <code>string | undefined</code> so you need <code>??</code>, and with <code>strictNullChecks</code> <code>s.length</code> is rejected on a value that may be <code>null</code> (it actually works here because the value is a string).</p>",
    ],
    prompt: ["عدّل <code>describe</code> بحيث تُضيف <code>skipLibCheck</code> إلى قائمة الأعلام، ثم اطبع وصف إعداد <code>node</code>.", "Modify <code>describe</code> so it adds <code>skipLibCheck</code> to the list of flags, then print the description of the <code>node</code> config."],
    starter: `interface Opts { strict: boolean; skipLibCheck?: boolean; noEmit?: boolean }

function flags(o: Opts): string[] {
  const out: string[] = [];
  if (o.strict) out.push("strict");
  if (o.skipLibCheck) out.push("skipLibCheck");
  if (o.noEmit) out.push("noEmit");
  return out;
}

console.log(flags({ strict: true, skipLibCheck: true }).join("+"));`,
    q: [
      [["ماذا يفعل <code>\"strict\": true</code>؟", "What does <code>\"strict\": true</code> do?"], [["يفعّل مجموعة فحوص صارمة معًا", "Enables a group of strict checks together"], ["يحذف الأخطاء", "Removes errors"], ["يجعل الشيفرة أسرع", "Makes code faster"], ["يغيّر target", "Changes target"]], 0],
      [["متى تستخدم <code>moduleResolution: bundler</code>؟", "When do you use <code>moduleResolution: bundler</code>?"], [["في تطبيق يُجمَّع بـ Vite أو webpack", "In an app bundled with Vite or webpack"], ["في سكربت Node مباشر", "In a direct Node script"], ["لا يُستخدم", "It is not used"], ["فقط مع Deno", "Only with Deno"]], 0],
      [["ما فائدة <code>noEmit</code>؟", "What is <code>noEmit</code> for?"], [["فحص الأنواع دون توليد ملفات JavaScript", "Type-checking without generating JavaScript files"], ["منع الأخطاء", "Preventing errors"], ["تحسين الأداء وقت التشغيل", "Improving run-time performance"], ["إخفاء التحذيرات", "Hiding warnings"]], 0],
    ],
  },
  {
    t: ["الميزات الحديثة: decorators وusing وNoInfer وغيرها", "Modern features: decorators, using, NoInfer and more"],
    d: ["المزخرفات القياسية (TC39) بدل التجريبية، والكلمة accessor، وتصريحات using لإدارة الموارد، وNoInfer، وconst في معاملات النوع، والبدائل الحديثة للـ enum، وTS 6 وTS 7.", "Standard (TC39) decorators instead of experimental ones, the accessor keyword, using declarations for resource management, NoInfer, const type parameters, modern alternatives to enum, and TS 6 and TS 7."],
    s: [
      [["Decorators القياسية", "Standard decorators"], [
        "<p>منذ TypeScript 5.0 تدعم اللغة المزخرفات وفق مواصفة TC39 (مرحلة 3) دون أي علم تجريبي، وهي <em>مختلفة</em> عن <code>experimentalDecorators</code> القديم الذي استخدمته Angular سنوات. المزخرف دالة تستقبل العنصر الأصلي وكائن سياق <code>context</code> يحمل النوع <code>kind</code> والاسم <code>name</code>، وتُرجع بديلًا: <code>function log(target, context: ClassMethodDecoratorContext)</code>. تُستخدم للتسجيل والقياس والتخزين المؤقت والتحقق. والكلمة <code>accessor</code> تُنشئ خاصية مع getter وsetter ضمنيين يمكن للمزخرف التحكم بهما.</p>",
        "<p>Since TypeScript 5.0 the language supports decorators per the TC39 specification (stage 3) without any experimental flag, and they are <em>different</em> from the old <code>experimentalDecorators</code> that Angular used for years. A decorator is a function receiving the original element and a <code>context</code> object carrying <code>kind</code> and <code>name</code>, and returning a replacement: <code>function log(target, context: ClassMethodDecoratorContext)</code>. They are used for logging, timing, caching and validation. The <code>accessor</code> keyword creates a property with an implicit getter and setter that a decorator can control.</p>"]],
      [["using وإدارة الموارد وNoInfer", "using, resource management and NoInfer"], [
        "<p>التصريح <code>using file = openFile()</code> (TS 5.2، من مقترح Explicit Resource Management) يستدعي <code>file[Symbol.dispose]()</code> تلقائيًا عند الخروج من النطاق ولو حدث استثناء، مثل <code>try/finally</code> لكن أنظف، و<code>await using</code> للموارد غير المتزامنة. يحتاج بيئة تشغيل تدعم <code>Symbol.dispose</code> (Node حديث) و<code>lib</code> مناسبة. أما <code>NoInfer&lt;T&gt;</code> (TS 5.4) فيمنع موضعًا معينًا من المشاركة في استنتاج <code>T</code>، فتُحدَّد القيمة الافتراضية من الوسيط الأول فقط.</p>",
        "<p>The declaration <code>using file = openFile()</code> (TS 5.2, from the Explicit Resource Management proposal) automatically calls <code>file[Symbol.dispose]()</code> on leaving the scope even if an exception occurs, like <code>try/finally</code> but cleaner, and <code>await using</code> for async resources. It needs a runtime supporting <code>Symbol.dispose</code> (modern Node) and a suitable <code>lib</code>. <code>NoInfer&lt;T&gt;</code> (TS 5.4) stops a given position from taking part in inferring <code>T</code>, so the default is determined by the first argument only.</p>"]],
      [["اتجاه اللغة: صيغة قابلة للحذف وTS 6/7", "Where the language is going: erasable syntax and TS 6/7"], [
        "<p>الاتجاه الحالي أن تكون أنواع TypeScript <em>قابلة للحذف</em> كليًا: تشغّل Node الحديثة ملفات <code>.ts</code> بإزالة الأنواع فقط (type stripping)، والخيار <code>erasableSyntaxOnly</code> يمنع الصيغ التي تحتاج توليد شيفرة (enum وnamespace وخصائص الباراميتر). لذلك تفضّل اليوم الكائنات <code>as const</code> على enum. والإصدار 6.0 آخر إصدار مبني بشيفرة JavaScript، ويأتي 7.0 بمترجم أصلي مكتوب بلغة Go أسرع بكثير. موقع المنصة يستخدم 6.0 داخل المتصفح لأن 7 لا يوفّر واجهة JavaScript للمتصفح بعد.</p>",
        "<p>The current direction is for TypeScript types to be fully <em>erasable</em>: modern Node runs <code>.ts</code> files by just removing the types (type stripping), and the option <code>erasableSyntaxOnly</code> forbids syntax that needs code generation (enum, namespace, parameter properties). So today you prefer <code>as const</code> objects over enum. Version 6.0 is the last release built on JavaScript code, and 7.0 brings a native compiler written in Go that is much faster. This platform uses 6.0 inside the browser because 7 does not yet provide a JavaScript API for the browser.</p>"]],
    ],
    key: ["استخدم المزخرفات القياسية لا التجريبية، وusing لتنظيف الموارد، وصيغة قابلة للحذف لتتوافق مع Node والأدوات الحديثة.", "Use standard decorators not experimental ones, using for resource cleanup, and erasable syntax to be compatible with Node and modern tools."],
    code: `function logged<This, Args extends unknown[], R>(
  method: (this: This, ...args: Args) => R,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => R>,
) {
  const name = String(context.name);
  return function (this: This, ...args: Args): R {
    console.log("call " + name + "(" + args.join(",") + ")");
    return method.call(this, ...args);
  };
}

class Calc {
  @logged
  add(a: number, b: number): number { return a + b; }

  accessor total = 0;
}
const c = new Calc();
console.log(c.add(2, 3));
c.total += 5;
console.log(c.total);

function pick<T extends string>(options: T[], fallback: NoInfer<T>): T {
  return options[0] ?? fallback;
}
console.log(pick(["small", "large"], "small"));
// @ts-expect-error "huge" is not one of the options; NoInfer stops it widening T
pick(["small", "large"], "huge");

function tuple<const T extends readonly unknown[]>(...xs: T): T {
  return xs;
}
const t = tuple("a", 1, true);           // readonly ["a", 1, true]
console.log(t, t.length);

const Mode = { Fast: "fast", Safe: "safe" } as const;   // erasable alternative to enum
type Mode = (typeof Mode)[keyof typeof Mode];
const m: Mode = Mode.Safe;
console.log(m);`,
    out: "call add(2,3)\n5\n5\nsmall\n[ 'a', 1, true ] 3\nsafe",
    exp: [
      "<p><code>logged</code> مزخرف قياسي للدوال: يستقبل الدالة وسياقها ويُرجع دالة بديلة تسجّل الاستدعاء ثم تنفذ الأصل. <code>accessor total</code> خاصية بـ getter/setter ضمنيين. <code>NoInfer&lt;T&gt;</code> يجعل <code>fallback</code> يُفحص مقابل <code>T</code> المستنتج من <code>options</code> فقط، فلا يتوسع T ليقبل <code>\"huge\"</code> رغم أن التنفيذ يطبعه عاديًا. و<code>const T</code> تحفظ tuple الحرفي دون <code>as const</code> عند الاستدعاء.</p>",
      "<p><code>logged</code> is a standard method decorator: it receives the method and its context and returns a replacement function that logs the call then runs the original. <code>accessor total</code> is a property with implicit getter/setter. <code>NoInfer&lt;T&gt;</code> makes <code>fallback</code> be checked against the <code>T</code> inferred from <code>options</code> only, so T does not widen to accept <code>\"huge\"</code> even though at run time it would simply run. And <code>const T</code> preserves the literal tuple without <code>as const</code> at the call.</p>",
    ],
    prompt: ["اكتب مزخرف دوال <code>once</code> يجعل الدالة تُنفذ مرة واحدة فقط ويُرجع نفس النتيجة بعدها (ابدأ من مزخرف <code>logged</code>).", "Write a method decorator <code>once</code> making the method run only once and return the same result afterwards (start from the <code>logged</code> decorator)."],
    starter: `function once<This, Args extends unknown[], R>(
  method: (this: This, ...args: Args) => R,
  _context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => R>,
) {
  let done = false;
  let result: R;
  return function (this: This, ...args: Args): R {
    if (!done) {
      result = method.call(this, ...args);
      done = true;
    }
    return result;
  };
}

class Setup {
  @once
  init(): number { console.log("initializing"); return 42; }
}
const s = new Setup();
console.log(s.init(), s.init());`,
    q: [
      [["ما الفرق بين المزخرفات القياسية والتجريبية؟", "What is the difference between standard and experimental decorators?"], [["القياسية وفق TC39 وتستقبل كائن context، والتجريبية قديمة بتوقيع مختلف", "Standard follow TC39 and receive a context object, experimental are older with a different signature"], ["لا فرق", "No difference"], ["القياسية تعمل في المتصفح فقط", "Standard work only in the browser"], ["التجريبية أسرع", "Experimental are faster"]], 0],
      [["ماذا يفعل <code>using</code>؟", "What does <code>using</code> do?"], [["يستدعي dispose تلقائيًا عند الخروج من النطاق", "Calls dispose automatically on leaving the scope"], ["يستورد وحدة", "Imports a module"], ["يعرّف نوعًا", "Defines a type"], ["يحذف متغيرًا", "Deletes a variable"]], 0],
      [["لماذا يُنصح بتجنب enum حاليًا؟", "Why is enum advised against currently?"], [["لأنه صيغة تحتاج توليد شيفرة وتتعارض مع type stripping", "Because it is syntax needing code generation and conflicting with type stripping"], ["لأنه محذوف من اللغة", "Because it was removed from the language"], ["لأنه بطيء", "Because it is slow"], ["لأنه لا يدعم النصوص", "Because it does not support strings"]], 0],
    ],
  },
  {
    t: ["الأنواع مع الكود غير المتزامن", "Types for asynchronous code"],
    d: ["Promise&lt;T&gt; وasync/await وAwaited وPromise.all وallSettled وtuples، وأنواع callbacks، والإلغاء بـ AbortController، وتدفقات async iterators.", "Promise&lt;T&gt;, async/await, Awaited, Promise.all and allSettled with tuples, callback types, cancellation with AbortController, and async iterators."],
    s: [
      [["Promise وasync/await", "Promise and async/await"], [
        "<p>الدالة <code>async</code> تُرجع دائمًا <code>Promise</code> حتى لو كتبت <code>return 5</code>: نوعها <code>Promise&lt;number&gt;</code>، ولا تكتب <code>Promise</code> يدويًا في نوع الإرجاع إلا للتوضيح. و<code>await</code> يفك الوعد: <code>await p</code> من نوع <code>T</code>. والنوع المساعد <code>Awaited&lt;T&gt;</code> يفك الوعود المتداخلة. تجنّب الخلط: دالة تُرجع <code>Promise&lt;Promise&lt;T&gt;&gt;</code> لا وجود لها فعليًا لأن الوعود تُسطَّح.</p>",
        "<p>An <code>async</code> function always returns a <code>Promise</code> even if you write <code>return 5</code>: its type is <code>Promise&lt;number&gt;</code>, and you do not write <code>Promise</code> manually in the return type except for clarity. <code>await</code> unwraps the promise: <code>await p</code> is of type <code>T</code>. The utility type <code>Awaited&lt;T&gt;</code> unwraps nested promises. Avoid confusion: a function returning <code>Promise&lt;Promise&lt;T&gt;&gt;</code> does not really exist since promises are flattened.</p>"]],
      [["Promise.all وallSettled", "Promise.all and allSettled"], [
        "<p>مع <code>Promise.all([a, b])</code> يحافظ TypeScript على ترتيب الأنواع كأنها tuple: إن كان <code>a: Promise&lt;number&gt;</code> و<code>b: Promise&lt;string&gt;</code> فالناتج <code>[number, string]</code>. فشل أحدها يرفض الكل. و<code>Promise.allSettled</code> يعطي مصفوفة نتائج كل منها <code>{status: \"fulfilled\", value}</code> أو <code>{status: \"rejected\", reason}</code> وهو اتحاد مميَّز تضيّقه بـ <code>status</code>. و<code>reason</code> من نوع <code>any</code> فتعامله كـ <code>unknown</code>.</p>",
        "<p>With <code>Promise.all([a, b])</code> TypeScript preserves the types in order like a tuple: if <code>a: Promise&lt;number&gt;</code> and <code>b: Promise&lt;string&gt;</code> the result is <code>[number, string]</code>. If one fails all reject. <code>Promise.allSettled</code> gives an array of results each <code>{status: \"fulfilled\", value}</code> or <code>{status: \"rejected\", reason}</code>, a discriminated union you narrow by <code>status</code>. <code>reason</code> is typed <code>any</code> so treat it as <code>unknown</code>.</p>"]],
      [["الإلغاء والتدفقات", "Cancellation and streams"], [
        "<p>الوعد لا يُلغى بذاته؛ تمرّر <code>AbortSignal</code> إلى الدالة ومنها إلى <code>fetch</code>، وعند الإلغاء يُرمى <code>DOMException</code> باسم <code>AbortError</code>. للتدفقات استخدم <code>AsyncGenerator&lt;T&gt;</code> مع <code>for await (const x of gen())</code>. ونصيحة: غلّف الـ callbacks القديمة بوعود (<code>new Promise&lt;T&gt;((resolve, reject) =&gt; ...)</code>) ليمكن استخدام await وأنواع واضحة. ولا تنسَ أن أخطاء الوعود غير محددة النوع (<code>unknown</code>) وهو موضوع الدرس التالي.</p>",
        "<p>A promise cannot be cancelled by itself; you pass an <code>AbortSignal</code> to the function and from it to <code>fetch</code>, and on cancellation a <code>DOMException</code> named <code>AbortError</code> is thrown. For streams use <code>AsyncGenerator&lt;T&gt;</code> with <code>for await (const x of gen())</code>. A tip: wrap old callbacks in promises (<code>new Promise&lt;T&gt;((resolve, reject) =&gt; ...)</code>) so await and clear types can be used. And remember that promise errors are untyped (<code>unknown</code>), the topic of the next lesson.</p>"]],
    ],
    key: ["async ترجع Promise دائمًا، وPromise.all تحفظ tuple الأنواع، وallSettled اتحاد مميَّز، والإلغاء بـ AbortSignal.", "async always returns a Promise, Promise.all preserves the tuple of types, allSettled is a discriminated union, and cancellation uses AbortSignal."],
    code: `const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

async function getNumber(): Promise<number> {
  await delay(1);
  return 42;
}
async function getName() {           // inferred: Promise<string>
  await delay(1);
  return "Sara";
}

async function main() {
  const n = await getNumber();       // number
  const [a, b] = await Promise.all([getNumber(), getName()]); // [number, string]
  console.log(n, a, b.toUpperCase());

  const results = await Promise.allSettled([
    getNumber(),
    Promise.reject(new Error("boom")),
  ]);
  for (const r of results) {
    if (r.status === "fulfilled") console.log("ok", r.value);
    else console.log("failed", (r.reason as Error).message);
  }

  type Deep = Awaited<Promise<Promise<string[]>>>;   // string[]
  const deep: Deep = ["x"];
  console.log(deep);

  async function* countdown(from: number): AsyncGenerator<number> {
    for (let i = from; i > 0; i--) { await delay(1); yield i; }
  }
  const seen: number[] = [];
  for await (const v of countdown(3)) seen.push(v);
  console.log(seen);

  const ctrl = new AbortController();
  const slow = new Promise<string>((resolve, reject) => {
    ctrl.signal.addEventListener("abort", () => reject(new Error("aborted")));
    setTimeout(() => resolve("done"), 50);
  });
  ctrl.abort();
  try { await slow; } catch (e) { console.log(e instanceof Error ? e.message : "?"); }
}
main();`,
    out: "42 42 SARA\nok 42\nfailed boom\n[ 'x' ]\n[ 3, 2, 1 ]\naborted",
    exp: [
      "<p><code>getName</code> دالة async لم نكتب نوع إرجاعها فاستنتج المترجم <code>Promise&lt;string&gt;</code>. <code>Promise.all</code> أعطت tuple فـ <code>b</code> نص بدقة. <code>allSettled</code> أعطت اتحادًا مميَّزًا بالحقل <code>status</code>. <code>Awaited</code> فكّ وعدين متداخلين. المولّد <code>AsyncGenerator&lt;number&gt;</code> يُستهلك بـ <code>for await</code>. وأخيرًا الإلغاء بـ <code>AbortController</code> رفض الوعد قبل انتهاء المؤقّت.</p>",
      "<p><code>getName</code> is an async function with no written return type so the compiler inferred <code>Promise&lt;string&gt;</code>. <code>Promise.all</code> gave a tuple so <code>b</code> is precisely a string. <code>allSettled</code> gave a discriminated union on <code>status</code>. <code>Awaited</code> unwrapped two nested promises. The <code>AsyncGenerator&lt;number&gt;</code> is consumed with <code>for await</code>. Finally cancellation via <code>AbortController</code> rejected the promise before the timer finished.</p>",
    ],
    prompt: ["اكتب دالة <code>timeout&lt;T&gt;(p: Promise&lt;T&gt;, ms: number): Promise&lt;T&gt;</code> ترفض إن تأخر الوعد، وجرّبها مع وعد سريع.", "Write a function <code>timeout&lt;T&gt;(p: Promise&lt;T&gt;, ms: number): Promise&lt;T&gt;</code> that rejects if the promise takes too long, and try it with a fast promise."],
    starter: `function timeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = setTimeout(() => reject(new Error("timeout")), ms);
    p.then((v) => { clearTimeout(id); resolve(v); },
           (e) => { clearTimeout(id); reject(e); });
  });
}

timeout(Promise.resolve("fast"), 100).then(console.log);`,
    q: [
      [["ما نوع <code>async function f() { return 1; }</code>؟", "What is the type of <code>async function f() { return 1; }</code>?"], [["<code>() =&gt; Promise&lt;number&gt;</code>", "<code>() =&gt; Promise&lt;number&gt;</code>"], ["<code>() =&gt; number</code>", "<code>() =&gt; number</code>"], ["<code>() =&gt; void</code>", "<code>() =&gt; void</code>"], ["<code>() =&gt; any</code>", "<code>() =&gt; any</code>"]], 0],
      [["ما نوع ناتج <code>Promise.all([p1, p2])</code> مع number وstring؟", "What is the result type of <code>Promise.all([p1, p2])</code> with number and string?"], [["<code>[number, string]</code>", "<code>[number, string]</code>"], ["<code>(number | string)[]</code>", "<code>(number | string)[]</code>"], ["<code>any[]</code>", "<code>any[]</code>"], ["<code>Promise&lt;never&gt;</code>", "<code>Promise&lt;never&gt;</code>"]], 0],
      [["كيف تُلغى عملية fetch؟", "How is a fetch operation cancelled?"], [["بتمرير <code>AbortSignal</code> من <code>AbortController</code>", "By passing an <code>AbortSignal</code> from an <code>AbortController</code>"], ["بحذف الوعد", "By deleting the promise"], ["بـ <code>promise.cancel()</code>", "With <code>promise.cancel()</code>"], ["لا يمكن", "It cannot be done"]], 0],
    ],
  },
  {
    t: ["معالجة الأخطاء والتحقق من البيانات", "Error handling and data validation"],
    d: ["catch بنوع unknown، وأخطاء مخصصة مع cause، ونمط Result بدل الاستثناءات، والتحقق من بيانات الحدود (JSON/API) ببناء مخطط يشتق النوع منه، وZod.", "catch with unknown, custom errors with cause, the Result pattern instead of exceptions, validating boundary data (JSON/API) with a schema that derives the type, and Zod."],
    s: [
      [["catch وunknown وأخطاء مخصصة", "catch, unknown and custom errors"], [
        "<p>في JavaScript يمكن رمي أي قيمة، لذلك نوع المتغير في <code>catch</code> هو <code>unknown</code> مع <code>useUnknownInCatchVariables</code> (ضمن strict). الصحيح: <code>if (e instanceof Error) e.message</code>. أنشئ أخطاء مخصصة بـ <code>class NotFound extends Error</code> مع حقول إضافية، واستخدم الخيار <code>cause</code> لتسلسل الأخطاء: <code>new Error(\"load failed\", { cause: e })</code>. ويفضّل أن يحمل الخطأ <em>رمزًا</em> ثابتًا <code>code</code> تتفرع عليه الواجهة بدل مطابقة نص الرسالة.</p>",
        "<p>In JavaScript any value can be thrown, so the type of the <code>catch</code> variable is <code>unknown</code> with <code>useUnknownInCatchVariables</code> (part of strict). The correct way: <code>if (e instanceof Error) e.message</code>. Create custom errors with <code>class NotFound extends Error</code> adding fields, and use the <code>cause</code> option to chain errors: <code>new Error(\"load failed\", { cause: e })</code>. Prefer the error to carry a stable <em>code</em> <code>code</code> that the UI branches on instead of matching message text.</p>"]],
      [["نمط Result", "The Result pattern"], [
        "<p>الاستثناءات لا تظهر في توقيع الدالة، فلا يعلم المستدعي أنها قد تفشل. نمط <code>Result</code> يجعل الفشل جزءًا من النوع: <code>type Result&lt;T, E&gt; = { ok: true; value: T } | { ok: false; error: E }</code>. يجبرك المترجم على فحص <code>ok</code> قبل الوصول إلى القيمة. استخدمه للأخطاء <em>المتوقعة</em> (تحقق، غير موجود)، وأبقِ الاستثناءات للأخطاء <em>غير المتوقعة</em> (خلل برمجي). ولا تُفرط بحيث تغلف كل شيء.</p>",
        "<p>Exceptions do not appear in a function's signature, so the caller does not know it may fail. The <code>Result</code> pattern makes failure part of the type: <code>type Result&lt;T, E&gt; = { ok: true; value: T } | { ok: false; error: E }</code>. The compiler forces you to check <code>ok</code> before accessing the value. Use it for <em>expected</em> errors (validation, not found), and keep exceptions for <em>unexpected</em> errors (programming bugs). Do not overdo it by wrapping everything.</p>"]],
      [["التحقق من بيانات الحدود", "Validating boundary data"], [
        "<p>الأنواع تُمحى، فلا تحمي من بيانات فاسدة قادمة من API أو localStorage أو نموذج. الحل: التحقق وقت التشغيل عند الحدود ثم الثقة بالنوع في الداخل. تعرّف <em>مخططًا</em> (schema) واحدًا يولّد النوع والفحص معًا؛ المكتبة الأشهر Zod: <code>const User = z.object({ id: z.number(), name: z.string() })</code> و<code>type User = z.infer&lt;typeof User&gt;</code> ثم <code>User.safeParse(data)</code> يُرجع Result. وفي الدرس نبني نسخة صغيرة بأنفسنا لنفهم الفكرة.</p>",
        "<p>Types are erased, so they do not protect against corrupt data from an API, localStorage or a form. The solution: validate at run time at the boundary then trust the type inside. You define one <em>schema</em> that generates the type and the check together; the most popular library is Zod: <code>const User = z.object({ id: z.number(), name: z.string() })</code> and <code>type User = z.infer&lt;typeof User&gt;</code> then <code>User.safeParse(data)</code> returns a Result. In the lesson we build a small version ourselves to understand the idea.</p>"]],
    ],
    key: ["catch يعطي unknown فتحقق منه، واجعل الأخطاء المتوقعة جزءًا من النوع، وتحقق من كل بيانات خارجية بمخطط واحد يولّد النوع.", "catch gives unknown so check it, make expected errors part of the type, and validate all external data with one schema that generates the type."],
    code: `class AppError extends Error {
  constructor(public readonly code: "NOT_FOUND" | "INVALID", message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "AppError";
  }
}

function load(id: number): string {
  if (id !== 1) throw new AppError("NOT_FOUND", "no item " + id);
  return "item-1";
}
try {
  load(2);
} catch (e) {                       // e is unknown
  if (e instanceof AppError) console.log(e.code, "-", e.message);
  else throw e;
}
try {
  try { load(9); } catch (e) { throw new Error("load failed", { cause: e }); }
} catch (e) {
  console.log(e instanceof Error && e.cause instanceof AppError ? "cause kept" : "lost");
}

type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
function parseAge(input: unknown): Result<number> {
  if (typeof input !== "number" || !Number.isInteger(input)) return { ok: false, error: "age must be an integer" };
  if (input < 0 || input > 150) return { ok: false, error: "age out of range" };
  return { ok: true, value: input };
}
for (const raw of [30, -1, "x"]) {
  const r = parseAge(raw);
  console.log(r.ok ? "age " + r.value : "error: " + r.error);
}

// A tiny schema library: one definition gives the check and the type.
type Parser<T> = (v: unknown) => T;
const str: Parser<string> = (v) => { if (typeof v !== "string") throw new TypeError("string expected"); return v; };
const num: Parser<number> = (v) => { if (typeof v !== "number") throw new TypeError("number expected"); return v; };
function object<S extends Record<string, Parser<unknown>>>(shape: S): Parser<{ [K in keyof S]: ReturnType<S[K]> }> {
  return (v) => {
    if (typeof v !== "object" || v === null) throw new TypeError("object expected");
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(shape)) out[key] = shape[key]!((v as Record<string, unknown>)[key]);
    return out as { [K in keyof S]: ReturnType<S[K]> };
  };
}
const User = object({ id: num, name: str });
type User = ReturnType<typeof User>;          // { id: number; name: string }
const u: User = User(JSON.parse('{"id":1,"name":"Sara","extra":true}'));
console.log(u);
try { User({ id: "1", name: "x" }); } catch (e) { console.log((e as Error).message); }`,
    out: "NOT_FOUND - no item 2\ncause kept\nage 30\nerror: age out of range\nerror: age must be an integer\n{ id: 1, name: 'Sara' }\nnumber expected",
    exp: [
      "<p><code>AppError</code> يحمل رمزًا ثابتًا، والـ <code>catch</code> يتلقى <code>unknown</code> فنفحصه بـ <code>instanceof</code>. الخيار <code>cause</code> يحفظ الخطأ الأصلي. <code>Result</code> يُلزم المستدعي بفحص <code>ok</code>. وفي النهاية مخطط مصغّر: <code>object({ id: num, name: str })</code> يبني محلِّلًا ونوعًا مشتقًّا معًا بـ <code>ReturnType</code>، فالبيانات الإضافية <code>extra</code> تُستبعد والنوع الخاطئ يُرفض وقت التشغيل.</p>",
      "<p><code>AppError</code> carries a stable code, and <code>catch</code> receives <code>unknown</code> so we check with <code>instanceof</code>. The <code>cause</code> option keeps the original error. <code>Result</code> obliges the caller to check <code>ok</code>. Finally a mini schema: <code>object({ id: num, name: str })</code> builds a parser and a derived type together using <code>ReturnType</code>, so the extra data <code>extra</code> is dropped and the wrong type is rejected at run time.</p>",
    ],
    prompt: ["أضف محلِّلًا <code>bool</code> للمخطط الصغير وعرّف <code>Settings</code> بحقل <code>dark</code> منطقي، ثم حلل <code>{dark:true}</code>.", "Add a <code>bool</code> parser to the mini schema and define <code>Settings</code> with a boolean <code>dark</code> field, then parse <code>{dark:true}</code>."],
    starter: `type Parser<T> = (v: unknown) => T;
const bool: Parser<boolean> = (v) => {
  if (typeof v !== "boolean") throw new TypeError("boolean expected");
  return v;
};

const dark = bool(JSON.parse('{"dark":true}').dark);
console.log({ dark });`,
    q: [
      [["لماذا نوع المتغير في <code>catch</code> هو <code>unknown</code>؟", "Why is the <code>catch</code> variable <code>unknown</code>?"], [["لأن أي قيمة يمكن رميها", "Because any value can be thrown"], ["لأن الأخطاء دائمًا نصوص", "Because errors are always strings"], ["لأن TypeScript لا يعرف Error", "Because TypeScript does not know Error"], ["لتسريع الترجمة", "To speed compilation"]], 0],
      [["متى يناسب نمط Result؟", "When does the Result pattern fit?"], [["للأخطاء المتوقعة مثل التحقق وعدم الوجود", "For expected errors such as validation and not found"], ["لأخطاء الذاكرة", "For memory errors"], ["لكل سطر كود", "For every line of code"], ["لا يناسب أبدًا", "It never fits"]], 0],
      [["لماذا لا تكفي الأنواع لحماية بيانات API؟", "Why are types not enough to protect API data?"], [["لأنها تُمحى ولا تتحقق وقت التشغيل", "Because they are erased and do not check at run time"], ["لأن API لا يدعم الأنواع", "Because the API does not support types"], ["لأن JSON ممنوع", "Because JSON is forbidden"], ["لأنها بطيئة", "Because they are slow"]], 0],
    ],
  },
];
