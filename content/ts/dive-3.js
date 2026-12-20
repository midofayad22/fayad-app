// Deep-dive layer for the TypeScript track, lessons 15-21 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D } from "../_deep.js";

const TSH = "https://www.typescriptlang.org/docs/handbook/";
const M = "https://developer.mozilla.org/en-US/docs/";
const W = "https://www.w3schools.com/typescript/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const ts = (path, ar, en) => ({ s: "TS", u: "https://www.typescriptlang.org/" + path, t: D(ar, en) });
const mdn = (path, ar, en) => ({ s: "MDN", u: M + path, t: D(ar, en) });
const w3s = (page, ar, en) => ({ s: "W3S", u: W + page, t: D(ar, en) });
const nd = (path, ar, en) => ({ s: "NODE", u: "https://nodejs.org/api/" + path, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

export const DEEP = {
  "ts-15": E(
    [dp("ماذا يبقى من الكلاس بعد المحو؟", "What survives erasure of a class?",
      [`المترجم يمحو: المعدّلات <code>public/private/protected/readonly</code>، والكلمة <code>abstract</code>، وإعلانات الحقول بلا قيمة (حسب <code>useDefineForClassFields</code>)، والأنواع. ويبقى: <code>#fields</code>، و<code>static</code>، والـ getters/setters، وتوليد الإسناد لـ parameter properties.`,
        pre("class A { private a = 1; #b = 2; static s = 3; constructor(readonly c: number) {} }\n// emitted (ES2022): fields a and #b, static s, and this.c = c in the constructor"),
        `الخلاصة التطبيقية: لا تبنِ أمانًا على <code>private</code>. هو أداة تصميم لمنع الاستخدام الخاطئ داخل الفريق، لا حدّ أمني.`],
      [`The compiler erases: the modifiers <code>public/private/protected/readonly</code>, the keyword <code>abstract</code>, bare field declarations (depending on <code>useDefineForClassFields</code>) and types. What stays: <code>#fields</code>, <code>static</code>, getters/setters and the generated assignment for parameter properties.`,
        pre("class A { private a = 1; #b = 2; static s = 3; constructor(readonly c: number) {} }\n// emitted (ES2022): fields a and #b, static s, and this.c = c in the constructor"),
        `The practical conclusion: never build security on <code>private</code>. It is a design tool that prevents misuse inside a team, not a security boundary.`]),
     dp("ترتيب التهيئة وفخ الاستدعاء من المُنشئ", "Initialization order and the constructor-call trap",
      [`في كلاس بلا وراثة: تُهيّأ الحقول بترتيب كتابتها ثم يُنفَّذ جسم المُنشئ. في كلاس يرث: يعمل مُنشئ الأب أولًا وبعد عودة <code>super()</code> تُهيّأ حقول الابن. لذلك أي دالة يستدعيها الأب وتتجاوزها الابن ترى حقول الابن غير مهيأة.`,
        `النمط الآمن: المُنشئ يهيّئ الحالة فقط، وأي سلوك قابل للتجاوز يُستدعى من دالة منفصلة (<code>start()</code>) بعد الإنشاء. المترجم لا يحذّرك من هذا لأن النوع صحيح.`],
      [`In a class without inheritance, fields are initialized in the order written and then the constructor body runs. In a derived class the base constructor runs first, and the subclass fields are initialized after <code>super()</code> returns. So any method the base calls and the subclass overrides sees uninitialized subclass fields.`,
        `The safe pattern: constructors only set up state, and overridable behavior is triggered from a separate method (<code>start()</code>) after construction. The compiler does not warn you because the types are correct.`])],
    [iq("junior", "ما الفرق بين <code>private</code> و <code>#private</code>؟", "What is the difference between <code>private</code> and <code>#private</code>?",
        "الأولى فحص ترجمة يُمحى والحقل يبقى خاصية عادية. الثانية ميزة JavaScript تعطي خصوصية حقيقية وقت التشغيل ولا تظهر في المفاتيح ولا يراها الأبناء.",
        "The first is a compile-time check that is erased, and the field stays an ordinary property. The second is a JavaScript feature giving real runtime privacy; it does not show up in keys and subclasses cannot see it."),
      iq("junior", "ما هي parameter properties ولماذا تُستخدم؟", "What are parameter properties and why use them?",
        "هي باراميترات المُنشئ التي يسبقها معدّل فتتحول إلى حقول وتُسند تلقائيًا، فتختصر الكود المتكرر. عيبها أنها لا تعمل مع <code>erasableSyntaxOnly</code>.",
        "They are constructor parameters prefixed with a modifier, which become fields and are assigned automatically, removing boilerplate. Their drawback is that they do not work with <code>erasableSyntaxOnly</code>."),
      iq("mid", "متى تختار <code>abstract class</code> بدل <code>interface</code>؟", "When do you pick an <code>abstract class</code> over an <code>interface</code>?",
        "عندما تريد مشاركة كود فعلي (دوال مكتملة وحالة) مع فرض أجزاء على الأبناء، أو تحتاج فحص <code>instanceof</code> وقت التشغيل. الواجهة تُمحى فلا يمكن فحصها، وهي الأفضل لوصف الشكل فقط.",
        "When you want to share real code (complete methods and state) while forcing parts on subclasses, or you need a runtime <code>instanceof</code> check. An interface is erased and cannot be tested at runtime; it is best for describing shape only."),
      iq("senior", "كلاس مجرد يستدعي دالة مجردة من مُنشئه ويقرأ حقلًا من الابن: ما المشكلة؟", "An abstract class calls an abstract method from its constructor and the subclass reads its own field there: what is the problem?",
        "حقول الابن لا تُهيّأ إلا بعد <code>super()</code>، فتُقرأ <code>undefined</code> رغم أن الأنواع لا تشتكي. الحل: لا تستدعِ دوالًا قابلة للتجاوز من المُنشئ، أو مرّر القيم كباراميترات، أو استخدم دالة <code>init</code> صريحة بعد الإنشاء.",
        "Subclass fields are initialized only after <code>super()</code>, so they are read as <code>undefined</code> even though the types raise no complaint. Fix: do not call overridable methods from a constructor, pass values as parameters, or use an explicit <code>init</code> method after construction.")],
    [ts("docs/handbook/2/classes.html", "الكلاسات في الـ Handbook", "Classes in the Handbook"),
      mdn("Web/JavaScript/Reference/Classes/Private_elements", "عناصر الكلاس الخاصة (#) في MDN", "Private elements (#) in MDN"),
      w3s("typescript_classes.php", "الكلاسات في W3Schools", "Classes in W3Schools"),
      ts("tsconfig/#erasableSyntaxOnly", "الخيار erasableSyntaxOnly", "The erasableSyntaxOnly option")]),
};
