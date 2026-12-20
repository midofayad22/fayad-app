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
];
