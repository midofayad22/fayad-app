// TypeScript course, part 4: lessons ts-22..ts-28 (compact bilingual table, see docs/ts-authoring.md).
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const S = (ta, te, ha, he) => [[ta, te], [ha, he]];
const Z = (qa, qe, o, c) => [[qa, qe], o, c];
export const L = [
  {
    t: ["كتابة أنواع الـ APIs: fetch و JSON و DOM و Node", "Typing APIs: fetch, JSON, the DOM and Node"],
    d: ["كيف تتعامل مع البيانات القادمة من خارج برنامجك بأمان: استجابات الشبكة، عناصر الصفحة، وبيئة Node، مع type guards للبيانات غير الموثوقة.", "How to handle data that comes from outside your program safely: network responses, page elements and the Node environment, with type guards for untrusted data."],
    s: [
      S("حدود النظام: أين ينتهي ما يعرفه المترجم", "The system boundary: where the compiler's knowledge ends",
        `<p>الـ <code>TypeScript</code> يفحص الكود الذي كتبته أنت، لكنه لا يستطيع رؤية ما سيصل من الشبكة أو من ملف أو من <code>localStorage</code> وقت التشغيل. هذه البيانات تعبر "حدود النظام" وهناك تفقد الأنواع ضمانها. الدالة <code>res.json()</code> في <code>lib.dom</code> ترجع <code>Promise&lt;any&gt;</code>، و <code>JSON.parse</code> ترجع <code>any</code>، و <code>any</code> يطفئ الفحص في كل مكان يصله.</p><p>القاعدة العملية: أول سطر بعد القراءة يعطي القيمة النوع <code>unknown</code>، ثم تُضيّقه بفحص حقيقي وقت التشغيل. أما كتابة <code>as User</code> فهي وعد منك للمترجم لا فحص، فإن تغيّر شكل الاستجابة ستنهار الأخطاء بعيدًا عن مصدرها.</p>${pre("const data: unknown = await res.json(); // not any\nif (!isUser(data)) throw new TypeError(\"bad shape\");\ndata.name; // string, proven at run time")}`,
        `<p><code>TypeScript</code> checks the code you wrote, but it cannot see what will arrive from the network, a file or <code>localStorage</code> at run time. That data crosses the "system boundary", and types lose their guarantee there. In <code>lib.dom</code>, <code>res.json()</code> returns <code>Promise&lt;any&gt;</code> and <code>JSON.parse</code> returns <code>any</code>, and <code>any</code> switches checking off everywhere it flows.</p><p>The practical rule: on the first line after reading, give the value the type <code>unknown</code>, then narrow it with a real run-time check. Writing <code>as User</code> is a promise you make to the compiler, not a check, so when the response shape changes the failures show up far away from their source.</p>${pre("const data: unknown = await res.json(); // not any\nif (!isUser(data)) throw new TypeError(\"bad shape\");\ndata.name; // string, proven at run time")}`),
      S("Type guards لبيانات غير موثوقة", "Type guards for untrusted data",
        `<p>الـ type guard دالة ترجع <code>v is T</code>، وجسمها هو الذي يتحقق فعلًا. ابدأ بحارس صغير <code>isRecord</code> يؤكد أن القيمة كائن غير <code>null</code> وغير مصفوفة، ثم ابنِ عليه حراس الكائنات الأكبر. بعد <code>isRecord(v)</code> تصبح الخصائص من النوع <code>unknown</code> فتفحص كل واحدة بـ <code>typeof</code>.</p><ul><li>الحارس الكاذب (يرجع <code>true</code> بدون فحص) أخطر من عدم وجود حارس.</li><li>الدالة العامة <code>getJson&lt;T&gt;(url, guard)</code> تربط النوع الناتج بحارس فعلي بدل <code>as</code>.</li><li>للأشكال الكبيرة استخدم مكتبة تحقق مثل <code>Zod</code> أو <code>Valibot</code>: تعرّف المخطط مرة واحدة فتحصل على المحقق والنوع معًا (<code>z.infer</code>).</li><li>دوال التأكيد <code>asserts v is T</code> مناسبة حين تريد الرمي بدل إرجاع <code>boolean</code>.</li></ul>`,
        `<p>A type guard is a function that returns <code>v is T</code>, and its body is what actually verifies. Start with a small <code>isRecord</code> guard confirming the value is a non-<code>null</code>, non-array object, then build larger object guards on top. After <code>isRecord(v)</code> the properties are <code>unknown</code>, so you test each one with <code>typeof</code>.</p><ul><li>A lying guard (returns <code>true</code> without checking) is worse than having no guard.</li><li>A generic <code>getJson&lt;T&gt;(url, guard)</code> ties the result type to a real guard instead of <code>as</code>.</li><li>For big shapes use a validation library such as <code>Zod</code> or <code>Valibot</code>: you define the schema once and get both the validator and the type (<code>z.infer</code>).</li><li>Assertion functions <code>asserts v is T</code> fit when you want to throw rather than return a <code>boolean</code>.</li></ul>`),
      S("كتابة أنواع الـ DOM", "Typing the DOM",
        `<p>الأنواع الخاصة بالمتصفح تأتي من <code>lib.dom.d.ts</code>، فتأكد أن <code>lib</code> في <code>tsconfig</code> تتضمن <code>"DOM"</code> في مشاريع الواجهة. دوال البحث صريحة بأنها قد لا تجد شيئًا: <code>querySelector</code> ترجع <code>Element | null</code>، لذلك لا تستعمل نتيجتها قبل فحص <code>null</code>.</p><ul><li>مع اسم وسم مثل <code>"input"</code> تعرف <code>querySelector</code> النوع <code>HTMLInputElement</code> تلقائيًا.</li><li>مع محدد CSS عام مرّر نوعًا: <code>querySelector&lt;HTMLCanvasElement&gt;("#c")</code>. هذا تأكيد منك، فاتبعه بفحص.</li><li><code>event.target</code> نوعه <code>EventTarget | null</code>؛ ضيّقه بـ <code>instanceof HTMLInputElement</code>، أو استخدم <code>event.currentTarget</code> لأنه مطابق للعنصر المسجَّل عليه المستمع.</li><li>تجنب <code>!</code> إلا حين يضمن الـ HTML وجود العنصر فعلًا.</li></ul>${pre("const input = document.querySelector(\"input[name=q]\");\nif (input instanceof HTMLInputElement) {\n  console.log(input.value); // string\n}\nbutton.addEventListener(\"click\", (e) => e.currentTarget);")}`,
        `<p>Browser types come from <code>lib.dom.d.ts</code>, so make sure <code>lib</code> in <code>tsconfig</code> includes <code>"DOM"</code> in front-end projects. The lookup functions are honest that they may find nothing: <code>querySelector</code> returns <code>Element | null</code>, so do not use its result before checking for <code>null</code>.</p><ul><li>With a tag name such as <code>"input"</code>, <code>querySelector</code> infers <code>HTMLInputElement</code> by itself.</li><li>With a general CSS selector pass a type: <code>querySelector&lt;HTMLCanvasElement&gt;("#c")</code>. That is an assertion from you, so follow it with a check.</li><li><code>event.target</code> is <code>EventTarget | null</code>; narrow it with <code>instanceof HTMLInputElement</code>, or use <code>event.currentTarget</code>, which matches the element the listener is attached to.</li><li>Avoid <code>!</code> unless the HTML genuinely guarantees the element exists.</li></ul>${pre("const input = document.querySelector(\"input[name=q]\");\nif (input instanceof HTMLInputElement) {\n  console.log(input.value); // string\n}\nbutton.addEventListener(\"click\", (e) => e.currentTarget);")}`),
      S("كتابة أنواع Node", "Typing Node.js",
        `<p>أنواع Node لا تأتي مع اللغة بل من الحزمة <code>@types/node</code>: ثبّتها كـ <code>devDependency</code> ورقم إصدارها يجب أن يطابق نسخة Node التي تشغّل بها. في <code>TypeScript 6</code> لم تعد حزم <code>@types</code> تُحمَّل كلها تلقائيًا، فاكتب <code>"types": ["node"]</code> في <code>tsconfig</code> صراحة. اجعل <code>lib</code> بدون <code>DOM</code> في مشاريع الخادم حتى لا تظهر <code>window</code> و <code>document</code> كأنهما متاحتان.</p><ul><li><code>process.env.X</code> نوعه <code>string | undefined</code>؛ اقرأه عبر دالة تتحقق وترمي خطأ واضحًا عند غيابه.</li><li>استورد بالبادئة <code>node:</code> مثل <code>import { readFile } from "node:fs/promises"</code>.</li><li><code>readFile(path, "utf8")</code> ترجع <code>string</code> بينما بدون الترميز ترجع <code>Buffer</code>، وهذا يتم عبر overloads.</li><li>الـ <code>fetch</code> العامة في Node 18+ موصوفة في <code>@types/node</code>، فتعمل نفس قواعد <code>unknown</code> السابقة.</li></ul>`,
        `<p>Node's types do not ship with the language; they come from the <code>@types/node</code> package. Install it as a <code>devDependency</code> and keep its major version matching the Node you run. In <code>TypeScript 6</code> every <code>@types</code> package is no longer loaded automatically, so write <code>"types": ["node"]</code> in <code>tsconfig</code> explicitly. Leave <code>DOM</code> out of <code>lib</code> in server projects so <code>window</code> and <code>document</code> do not look available.</p><ul><li><code>process.env.X</code> is <code>string | undefined</code>; read it through a function that checks and throws a clear error when it is missing.</li><li>Import with the <code>node:</code> prefix, as in <code>import { readFile } from "node:fs/promises"</code>.</li><li><code>readFile(path, "utf8")</code> returns <code>string</code>, while without the encoding it returns <code>Buffer</code>, done with overloads.</li><li>The global <code>fetch</code> in Node 18+ is described by <code>@types/node</code>, so the same <code>unknown</code> rules apply.</li></ul>`),
    ],
    key: ["ما يصل من خارج البرنامج هو unknown حتى تثبت فحوصات وقت التشغيل عكس ذلك، و as ليست فحصًا.", "Anything that arrives from outside the program is unknown until a run-time check proves otherwise, and as is not a check."],
    code: `// A minimal fetch-like shape (the real fetch comes from lib.dom or @types/node)
interface HttpResponse {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
}
type Fetcher = (url: string) => Promise<HttpResponse>;

interface User {
  id: number;
  name: string;
  email: string | null;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function isUser(v: unknown): v is User {
  return isRecord(v) && typeof v.id === "number" && typeof v.name === "string" && (v.email === null || typeof v.email === "string");
}

class HttpError extends Error {
  status: number;
  constructor(status: number) {
    super("HTTP " + status);
    this.status = status;
  }
}

async function getJson<T>(fetcher: Fetcher, url: string, guard: (v: unknown) => v is T): Promise<T> {
  const res = await fetcher(url);
  if (!res.ok) throw new HttpError(res.status);
  const data: unknown = await res.json();
  if (!guard(data)) throw new TypeError("Unexpected response shape from " + url);
  return data;
}

const bodies: Record<string, unknown> = {
  "/users/1": { id: 1, name: "Layla", email: null },
  "/users/2": { id: "2", name: "Omar" },
};
const fake: Fetcher = async (url) => {
  const body = bodies[url];
  return { ok: body !== undefined, status: body !== undefined ? 200 : 404, json: async () => body };
};

const raw: unknown = JSON.parse('{"id":1}');
// @ts-expect-error unknown must be narrowed before use
console.log(raw.id);

async function main() {
  const user = await getJson(fake, "/users/1", isUser);
  console.log(user.name, user.email ?? "no email");
  for (const url of ["/users/2", "/users/9"]) {
    try {
      await getJson(fake, url, isUser);
    } catch (e) {
      if (e instanceof HttpError) console.log("http", e.status);
      else if (e instanceof Error) console.log(e.name + ": " + e.message);
    }
  }
}
main();`,
    out: "1\nLayla no email\nTypeError: Unexpected response shape from /users/2\nhttp 404",
    exp: ["<p>الدالة <code>getJson</code> لا تثق بالخادم: تقرأ الجسم كـ <code>unknown</code> ثم تمرره للحارس. الاستجابة <code>/users/2</code> نجحت شبكيًا (200) لكن <code>id</code> فيها نص، فيرفضها الحارس بـ <code>TypeError</code>، أما <code>/users/9</code> فتنتهي بـ <code>HttpError</code> بالحالة 404. السطر المسبوق بـ <code>@ts-expect-error</code> يثبت أن قراءة خاصية من <code>unknown</code> خطأ ترجمة (لكنه يعمل وقت التشغيل لأن JS لا تعرف الأنواع، ولذلك يظهر 1 أولًا).</p>", "<p><code>getJson</code> does not trust the server: it reads the body as <code>unknown</code> and hands it to the guard. <code>/users/2</code> succeeded at the network level (200) but its <code>id</code> is a string, so the guard rejects it with a <code>TypeError</code>, while <code>/users/9</code> ends in an <code>HttpError</code> with status 404. The line under <code>@ts-expect-error</code> proves that reading a property of <code>unknown</code> is a compile error (it still runs, since the types are erased, which is why 1 prints first).</p>"],
    prompt: ["اكتب حارسًا <code>isPost</code> لكائن فيه <code>id: number</code> و <code>title: string</code> و <code>tags: string[]</code>، ثم اختبره على قيمتين: واحدة صحيحة وواحدة فيها <code>tags</code> مصفوفة أرقام.", "Write a guard <code>isPost</code> for an object with <code>id: number</code>, <code>title: string</code> and <code>tags: string[]</code>, then test it on two values: a valid one and one whose <code>tags</code> is an array of numbers."],
    starter: `interface Post {
  id: number;
  title: string;
  tags: string[];
}

function isPost(v: unknown): v is Post {
  // TODO: check id, title and every tag at run time
  return false;
}

const good: unknown = { id: 1, title: "Hi", tags: ["a", "b"] };
const bad: unknown = { id: 2, title: "Oops", tags: [1, 2] };
console.log(isPost(good), isPost(bad));`,
    q: [
      Z("ما نوع النتيجة الأنسب لتخزين ما ترجعه JSON.parse قبل التحقق منه؟", "What is the best type for storing what JSON.parse returns before validating it?", [["unknown", "unknown"], ["any", "any"], ["object", "object"], ["never", "never"]], 0),
      Z("ماذا تعني as User على استجابة شبكة؟", "What does as User on a network response mean?", [["تأكيد منك للمترجم بلا أي فحص وقت التشغيل", "An assertion to the compiler with no run-time check at all"], ["فحص بنية الاستجابة وقت التشغيل", "A run-time check of the response shape"], ["تحويل الاستجابة إلى كائن User جديد", "A conversion of the response to a new User object"], ["رفض الاستجابة إن لم تطابق", "Rejecting the response if it does not match"]], 0),
      Z("ما نوع document.querySelector(\"#a\") عند استخدام lib.dom؟", "What is the type of document.querySelector(\"#a\") with lib.dom?", [["Element | null", "Element | null"], ["HTMLElement", "HTMLElement"], ["Element", "Element"], ["any", "any"]], 0),
    ],
  },
  {
    t: ["أنماط آمنة الأنواع: Branded وBuilder وحالات وأحداث", "Type-safe patterns: branded types, builders, state machines and events"],
    d: ["الأنواع الموسومة لمنع خلط المعرفات، وbuilder يفرض ترتيب الخطوات، وآلة حالات بانتقالات مفحوصة، وemitter بأحداث مكتوبة.", "Branded types to prevent mixing ids, a builder that enforces step order, a state machine with checked transitions, and an emitter with typed events."],
    s: [
      [["الأنواع الموسومة (Branded types)", "Branded types"], [
        "<p>لأن TypeScript بنيوي، يُقبل <code>OrderId</code> مكان <code>UserId</code> إن كان كلاهما <code>number</code>. الحل: <em>وسم</em> وهمي: <code>type UserId = number &amp; { readonly __brand: \"UserId\" }</code>. لا توجد خاصية <code>__brand</code> حقيقية، هي فقط تمنع التعيين الخاطئ. تُنشأ القيمة عبر دالة واحدة تتحقق وتؤكد النوع <code>as UserId</code>، وهكذا يُضمن أن كل <code>UserId</code> في النظام مرّ بالتحقق. وتفيد في الأموال والوحدات (<code>Meters</code> مقابل <code>Feet</code>) والروابط المعقّمة.</p>",
        "<p>Because TypeScript is structural, an <code>OrderId</code> is accepted in place of a <code>UserId</code> if both are <code>number</code>. The fix is a fake <em>brand</em>: <code>type UserId = number &amp; { readonly __brand: \"UserId\" }</code>. No real <code>__brand</code> property exists; it only prevents wrong assignment. The value is created through a single function that validates and asserts the type <code>as UserId</code>, so every <code>UserId</code> in the system is guaranteed to have passed validation. They help with money, units (<code>Meters</code> versus <code>Feet</code>) and sanitized URLs.</p>"]],
      [["Builder وآلات الحالات", "Builders and state machines"], [
        "<p>يمكن للأنواع أن تفرض <em>ترتيب</em> الاستدعاءات: builder يُرجع نوعًا جديدًا بعد كل خطوة فلا يظهر <code>build()</code> قبل ضبط الحقول المطلوبة. وآلة الحالات تُعرَّف بخريطة انتقالات <code>{ idle: \"loading\"; loading: \"ok\" | \"error\" }</code> ودالة <code>transition&lt;S extends State&gt;(from: S, to: Next[S])</code> فيُرفض أي انتقال غير مسموح وقت الترجمة. هكذا تتحول قواعد العمل إلى أنواع.</p>",
        "<p>Types can enforce the <em>order</em> of calls: a builder returns a new type after each step so <code>build()</code> does not appear before the required fields are set. A state machine is defined by a transitions map <code>{ idle: \"loading\"; loading: \"ok\" | \"error\" }</code> and a function <code>transition&lt;S extends State&gt;(from: S, to: Next[S])</code> so any disallowed transition is rejected at compile time. Business rules thus become types.</p>"]],
      [["Emitter بأحداث مكتوبة", "An emitter with typed events"], [
        "<p>تعريف خريطة أحداث <code>type Events = { login: { id: number }; logout: undefined }</code> ثم كلاس عام <code>Emitter&lt;E&gt;</code> بدوال <code>on&lt;K extends keyof E&gt;(name: K, fn: (p: E[K]) =&gt; void)</code> و<code>emit&lt;K extends keyof E&gt;(name: K, payload: E[K])</code>. فاسم الحدث الخاطئ أو نوع الحمولة غير المطابق يُرفضان. هذا النمط هو أساس أنظمة الأحداث والـ stores في مكتبات كثيرة.</p>",
        "<p>Define an event map <code>type Events = { login: { id: number }; logout: undefined }</code> then a generic class <code>Emitter&lt;E&gt;</code> with methods <code>on&lt;K extends keyof E&gt;(name: K, fn: (p: E[K]) =&gt; void)</code> and <code>emit&lt;K extends keyof E&gt;(name: K, payload: E[K])</code>. A wrong event name or a mismatched payload type is rejected. This pattern underlies the event systems and stores of many libraries.</p>"]],
    ],
    key: ["اجعل القواعد جزءًا من الأنواع: وسم للمعرفات، وانتقالات مفحوصة للحالات، وخريطة أحداث للمستمعين.", "Make rules part of the types: brands for ids, checked transitions for states, and an event map for listeners."],
    code: `type Brand<T, B extends string> = T & { readonly __brand: B };
type UserId = Brand<number, "UserId">;
type OrderId = Brand<number, "OrderId">;

function userId(n: number): UserId {
  if (!Number.isInteger(n) || n <= 0) throw new RangeError("invalid user id");
  return n as UserId;
}
function orderId(n: number): OrderId { return n as OrderId; }
function loadUser(id: UserId): string { return "user#" + id; }

console.log(loadUser(userId(7)));
// @ts-expect-error a plain number is not a UserId
loadUser(7);
// @ts-expect-error an OrderId is not a UserId
loadUser(orderId(7));

type Next = { idle: "loading"; loading: "ok" | "error"; ok: never; error: "loading" };
type State = keyof Next;
function transition<S extends State>(from: S, to: Next[S]): Next[S] {
  console.log(from + " -> " + to);
  return to;
}
transition("idle", "loading");
transition("loading", "ok");
// @ts-expect-error idle can only go to loading
transition("idle", "ok");

type Events = { login: { id: number }; logout: undefined };
class Emitter<E extends Record<string, unknown>> {
  private handlers: { [K in keyof E]?: Array<(p: E[K]) => void> } = {};
  on<K extends keyof E>(name: K, fn: (p: E[K]) => void): void {
    (this.handlers[name] ??= []).push(fn);
  }
  emit<K extends keyof E>(name: K, payload: E[K]): void {
    this.handlers[name]?.forEach((fn) => fn(payload));
  }
}
const bus = new Emitter<Events>();
bus.on("login", (p) => console.log("welcome", p.id));
bus.on("logout", () => console.log("bye"));
bus.emit("login", { id: 5 });
bus.emit("logout", undefined);
// @ts-expect-error payload must be { id: number }
bus.emit("login", { name: "x" });`,
    out: "user#7\nidle -> loading\nloading -> ok\nidle -> ok\nwelcome 5\nbye\nwelcome undefined",
    exp: [
      "<p><code>Brand&lt;T, B&gt;</code> يُنشئ أنواعًا مميزة؛ تعيين <code>7</code> أو <code>orderId(7)</code> إلى <code>UserId</code> يُرفض وقت الترجمة (ويعمل فعليًا لأن الوسم يُمحى). <code>transition</code> تقبل فقط الانتقالات المعرّفة في <code>Next</code>. و<code>Emitter&lt;Events&gt;</code> تستنتج نوع الحمولة من اسم الحدث، لذلك <code>p.id</code> رقم في المستمع.</p>",
      "<p><code>Brand&lt;T, B&gt;</code> creates distinct types; assigning <code>7</code> or <code>orderId(7)</code> to <code>UserId</code> is rejected at compile time (it still runs because the brand is erased). <code>transition</code> accepts only transitions defined in <code>Next</code>. And <code>Emitter&lt;Events&gt;</code> infers the payload type from the event name, so <code>p.id</code> is a number in the listener.</p>",
    ],
    prompt: ["عرّف نوعًا موسومًا <code>Email</code> ودالة <code>email(s)</code> تتحقق من وجود <code>@</code> ثم اطبع نتيجتها لـ <code>\"a@b.com\"</code>.", "Define a branded type <code>Email</code> and a function <code>email(s)</code> that checks for an <code>@</code> then print its result for <code>\"a@b.com\"</code>."],
    starter: `type Email = string & { readonly __brand: "Email" };

function email(s: string): Email {
  if (!s.includes("@")) throw new Error("invalid email");
  return s as Email;
}

console.log(email("a@b.com"));`,
    q: [
      [["ما الغرض من النوع الموسوم؟", "What is a branded type for?"], [["منع خلط قيم من نفس النوع الأساسي", "Preventing mixing values of the same base type"], ["تسريع البرنامج", "Speeding the program"], ["تشفير القيم", "Encrypting values"], ["حذف النوع", "Deleting the type"]], 0],
      [["هل الوسم <code>__brand</code> موجود وقت التشغيل؟", "Does the <code>__brand</code> exist at run time?"], [["لا، هو للمترجم فقط", "No, it is for the compiler only"], ["نعم كخاصية", "Yes as a property"], ["فقط في الوضع الصارم", "Only in strict mode"], ["فقط للأرقام", "Only for numbers"]], 0],
      [["كيف يمنع الـ Emitter المكتوب خطأ اسم الحدث؟", "How does a typed Emitter prevent a wrong event name?"], [["بقيد <code>K extends keyof Events</code>", "With the constraint <code>K extends keyof Events</code>"], ["بفحص وقت التشغيل", "With a run-time check"], ["بـ any", "With any"], ["لا يمنعه", "It does not"]], 0],
    ],
  },
  {
    t: ["الأدوات وجودة الشيفرة: ESLint وPrettier وVitest وCI", "Tooling and quality: ESLint, Prettier, Vitest and CI"],
    d: ["typescript-eslint وقواعدها المهمة، وPrettier، واختبار الشيفرة والأنواع بـ Vitest، وسكربتات package.json، وفحص <code>tsc --noEmit</code> في CI، وأدوات التشغيل tsx وNode.", "typescript-eslint and its key rules, Prettier, testing code and types with Vitest, package.json scripts, <code>tsc --noEmit</code> in CI, and runners like tsx and Node."],
    s: [
      [["ESLint وPrettier", "ESLint and Prettier"], [
        "<p><code>tsc</code> يفحص الأنواع، لكن <strong>typescript-eslint</strong> يفحص الجودة والأخطاء المنطقية مستعينًا بمعلومات الأنواع: <code>no-floating-promises</code> و<code>no-misused-promises</code> و<code>no-explicit-any</code> و<code>switch-exhaustiveness-check</code> و<code>consistent-type-imports</code>. تُفعّل المجموعات <code>strict</code> و<code>stylistic</code> الجاهزة. أما <strong>Prettier</strong> فمنسّق للشكل فقط (مسافات وفواصل) فلا تجادل فريقك في الأسلوب. القاعدة: ESLint للأخطاء، Prettier للشكل، ولا تخلط مهامهما.</p>",
        "<p><code>tsc</code> checks types, but <strong>typescript-eslint</strong> checks quality and logic bugs using type information: <code>no-floating-promises</code>, <code>no-misused-promises</code>, <code>no-explicit-any</code>, <code>switch-exhaustiveness-check</code> and <code>consistent-type-imports</code>. Enable the ready <code>strict</code> and <code>stylistic</code> sets. <strong>Prettier</strong> is a formatter for appearance only (spaces and commas) so you do not argue style with your team. The rule: ESLint for bugs, Prettier for format, and do not mix their jobs.</p>"]],
      [["الاختبار بـ Vitest", "Testing with Vitest"], [
        "<p>Vitest (أو Jest) يشغّل ملفات <code>*.test.ts</code> مباشرة. اكتب اختبارات للمنطق المهم: <code>expect(add(1,2)).toBe(3)</code>. وللأنواع نفسها استخدم <code>expectTypeOf</code> من Vitest أو الأداة <code>tsd</code> لاختبار أن نوعًا معينًا يُشتق كما تتوقع أو أن شيفرة معينة <em>لا</em> تترجم. وفي الاختبار نفسه تُكتب أنواع البيانات الوهمية (mocks) فتتأكد أن الاختبارات تتبع تغيّر الواجهات.</p>",
        "<p>Vitest (or Jest) runs <code>*.test.ts</code> files directly. Write tests for important logic: <code>expect(add(1,2)).toBe(3)</code>. For types themselves use <code>expectTypeOf</code> from Vitest or the <code>tsd</code> tool to test that a type is derived as you expect or that certain code does <em>not</em> compile. Mock data types are also written in the test so tests follow interface changes.</p>"]],
      [["السكربتات وCI والتشغيل", "Scripts, CI and running"], [
        "<p>في <code>package.json</code>: <code>\"typecheck\": \"tsc --noEmit\"</code> و<code>\"lint\": \"eslint .\"</code> و<code>\"test\": \"vitest run\"</code>، ويجمعها CI (مثل GitHub Actions) لكل طلب دمج فلا تُدمج شيفرة بأخطاء أنواع. للتشغيل السريع أثناء التطوير: <code>tsx file.ts</code> أو Node الحديثة مباشرة (<code>node file.ts</code>) التي تحذف الأنواع فقط بلا فحص. ولاحظ: تشغيل الملف لا يفحص الأنواع، فالفحص دائمًا بـ <code>tsc --noEmit</code>.</p>",
        "<p>In <code>package.json</code>: <code>\"typecheck\": \"tsc --noEmit\"</code>, <code>\"lint\": \"eslint .\"</code> and <code>\"test\": \"vitest run\"</code>, and CI (such as GitHub Actions) runs them for every pull request so code with type errors is not merged. For quick running in development: <code>tsx file.ts</code> or modern Node directly (<code>node file.ts</code>) which only strips types without checking. Note: running a file does not type-check, so checking is always <code>tsc --noEmit</code>.</p>"]],
    ],
    key: ["ثلاثة بوابات: tsc للأنواع، ESLint للأخطاء، Vitest للسلوك، وكلها في CI قبل الدمج.", "Three gates: tsc for types, ESLint for bugs, Vitest for behaviour, all in CI before merging."],
    code: `// Type-level tests: compile-time assertions with no run-time cost.
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

type Tests = [
  Expect<Equal<Awaited<Promise<string>>, string>>,
  Expect<Equal<Partial<{ a: number }>, { a?: number }>>,
  Expect<Equal<Parameters<(x: string, y: number) => void>, [x: string, y: number]>>,
];
// @ts-expect-error this assertion is false, so the type test fails to compile
type Broken = Expect<Equal<string, number>>;

// A tiny run-time test runner (Vitest gives you this with better reporting).
const results: string[] = [];
function test(name: string, fn: () => void): void {
  try { fn(); results.push("PASS " + name); }
  catch (e) { results.push("FAIL " + name + ": " + (e instanceof Error ? e.message : String(e))); }
}
function expectEqual<T>(actual: T, expected: T): void {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error("expected " + JSON.stringify(expected) + " got " + JSON.stringify(actual));
  }
}

const add = (a: number, b: number): number => a + b;
const slug = (s: string): string => s.trim().toLowerCase().replace(/\\s+/g, "-");

test("add", () => expectEqual(add(1, 2), 3));
test("slug", () => expectEqual(slug("  Hello TypeScript "), "hello-typescript"));
test("broken", () => expectEqual(add(1, 1), 3));
console.log(results.join("\\n"));

const scripts = {
  typecheck: "tsc --noEmit",
  lint: "eslint .",
  test: "vitest run",
} as const;
const ci = Object.values(scripts).join(" && ");
console.log(ci);
const keep: [Tests, Broken] | undefined = undefined;
console.log(keep);`,
    out: "PASS add\nPASS slug\nFAIL broken: expected 3 got 2\ntsc --noEmit && eslint . && vitest run\nundefined",
    exp: [
      "<p><code>Equal</code> و<code>Expect</code> يشكّلان اختبار أنواع: إن لم تتحقق المساواة فشلت الترجمة (والسطر <code>Broken</code> يُظهر ذلك). الاختبارات الثلاثة الأولى تؤكد سلوك <code>Awaited</code> و<code>Partial</code> و<code>Parameters</code>. بعد ذلك مشغّل اختبارات صغير يجمع النتائج؛ الاختبار الثالث يفشل عمدًا ليظهر التقرير. و<code>scripts</code> ثم <code>ci</code> يمثلان ما يشغّله CI بالترتيب.</p>",
      "<p><code>Equal</code> and <code>Expect</code> form a type test: if equality does not hold, compilation fails (the <code>Broken</code> line shows it). The first three tests confirm the behaviour of <code>Awaited</code>, <code>Partial</code> and <code>Parameters</code>. Then a small test runner collects results; the third test fails on purpose to show the report. The <code>scripts</code> and <code>ci</code> represent what CI runs in order.</p>",
    ],
    prompt: ["أضف اختبارًا باسم <code>mul</code> يتحقق أن <code>mul(2,3)</code> يساوي 6 ثم اطبع النتائج.", "Add a test named <code>mul</code> checking that <code>mul(2,3)</code> equals 6 then print the results."],
    starter: `const out: string[] = [];
function test(name: string, fn: () => void) {
  try { fn(); out.push("PASS " + name); }
  catch (e) { out.push("FAIL " + name); }
}

const mul = (a: number, b: number): number => a * b;
test("mul", () => { if (mul(2, 3) !== 6) throw new Error("bad"); });
console.log(out.join("\\n"));`,
    q: [
      [["ما الفرق بين <code>tsc</code> وESLint؟", "What is the difference between <code>tsc</code> and ESLint?"], [["tsc يفحص الأنواع وESLint يفحص الجودة والأخطاء المنطقية", "tsc checks types and ESLint checks quality and logic bugs"], ["لا فرق", "No difference"], ["ESLint ينسّق الشكل", "ESLint formats appearance"], ["tsc يشغّل الاختبارات", "tsc runs tests"]], 0],
      [["هل <code>tsx file.ts</code> يفحص الأنواع؟", "Does <code>tsx file.ts</code> type-check?"], [["لا، يشغّل بعد حذف الأنواع فقط", "No, it runs after stripping types only"], ["نعم دائمًا", "Yes always"], ["فقط مع strict", "Only with strict"], ["فقط في CI", "Only in CI"]], 0],
      [["ما وظيفة Prettier؟", "What does Prettier do?"], [["تنسيق الشكل تلقائيًا", "Automatic formatting of appearance"], ["اكتشاف الأخطاء المنطقية", "Detecting logic bugs"], ["ترجمة TypeScript", "Compiling TypeScript"], ["تشغيل الاختبارات", "Running tests"]], 0],
    ],
  },
  {
    t: ["TypeScript مع React", "TypeScript with React"],
    d: ["أنواع الـ props والمكوّنات العامة، وuseState وuseReducer وuseRef، وأنواع الأحداث، وقواعد الـ children، وReact 19، وكيف تُنمذج الحالات بالاتحادات المميَّزة.", "Typing props and generic components, useState, useReducer and useRef, event types, the children rules, React 19, and modelling state with discriminated unions."],
    s: [
      [["الـ props والمكوّنات", "Props and components"], [
        "<p>مكوّن React دالة تأخذ <code>props</code> وتُرجع JSX، فتكتب نوع الـ props بـ <code>interface</code> أو <code>type</code> وتعلنه معاملًا: <code>function Button({ label, onClick }: ButtonProps)</code>. لا تحتاج <code>React.FC</code> اليوم (لا فائدة منها وتخفي قدرات). المحتوى الداخلي: <code>children: React.ReactNode</code>. وخصائص HTML المرمَّرة تُشتق بـ <code>React.ComponentProps&lt;\"button\"&gt;</code> أو <code>React.ComponentPropsWithoutRef</code>، فيرث المكوّن كل خصائص الزر. وتستخدم الاتحادات المميَّزة للـ props التي تتغير حسب متغير (variant).</p>",
        "<p>A React component is a function that takes <code>props</code> and returns JSX, so you write the props type with an <code>interface</code> or <code>type</code> and declare it as the parameter: <code>function Button({ label, onClick }: ButtonProps)</code>. You do not need <code>React.FC</code> today (no benefit and it hides capabilities). Inner content: <code>children: React.ReactNode</code>. Forwarded HTML attributes are derived with <code>React.ComponentProps&lt;\"button\"&gt;</code> or <code>React.ComponentPropsWithoutRef</code>, so the component inherits every button attribute. Use discriminated unions for props that change by a variant.</p>"]],
      [["الـ hooks", "Hooks"], [
        "<p><code>useState(0)</code> يستنتج <code>number</code>؛ وللقيم التي تبدأ فارغة اكتب النوع: <code>useState&lt;User | null&gt;(null)</code>. <code>useReducer</code> مع اتحاد مميَّز للأفعال (actions) يعطي مخفّضًا (reducer) مفحوصًا بالكامل. <code>useRef&lt;HTMLInputElement&gt;(null)</code> يعطي <code>RefObject</code> يُملأ بعد العرض فتفحص <code>ref.current</code> قبل الاستخدام. و<code>useContext</code> مع قيمة افتراضية <code>null</code> يتطلب حارسًا داخل hook مخصص يرمي إن استُخدم خارج المزوّد. والـ hooks المخصصة تُرجع tuple بـ <code>as const</code> أو كائنًا.</p>",
        "<p><code>useState(0)</code> infers <code>number</code>; for values that start empty write the type: <code>useState&lt;User | null&gt;(null)</code>. <code>useReducer</code> with a discriminated union of actions gives a fully checked reducer. <code>useRef&lt;HTMLInputElement&gt;(null)</code> gives a <code>RefObject</code> filled after render so you check <code>ref.current</code> before use. <code>useContext</code> with a <code>null</code> default needs a guard inside a custom hook that throws if used outside the provider. Custom hooks return a tuple with <code>as const</code> or an object.</p>"]],
      [["الأحداث والمكوّنات العامة", "Events and generic components"], [
        "<p>معالجات الأحداث لها أنواع: <code>React.ChangeEvent&lt;HTMLInputElement&gt;</code> و<code>React.MouseEvent&lt;HTMLButtonElement&gt;</code> و<code>React.FormEvent&lt;HTMLFormElement&gt;</code>، ويمكن كتابة المعالج مضمّنًا فيُستنتج النوع من العنصر. والمكوّن العام <code>function List&lt;T&gt;({ items, render }: { items: T[]; render: (item: T) =&gt; ReactNode })</code> يربط نوع العنصر بدالة العرض. وفي React 19 صار <code>ref</code> معاملًا عاديًا للمكوّنات الدالية، وهناك <code>useActionState</code> و<code>use</code>. ومع Next.js وReact Server Components فاحرص أن أنواع الـ props المنقولة من الخادم للعميل قابلة للتسلسل.</p>",
        "<p>Event handlers have types: <code>React.ChangeEvent&lt;HTMLInputElement&gt;</code>, <code>React.MouseEvent&lt;HTMLButtonElement&gt;</code> and <code>React.FormEvent&lt;HTMLFormElement&gt;</code>, and you can write the handler inline so the type is inferred from the element. A generic component <code>function List&lt;T&gt;({ items, render }: { items: T[]; render: (item: T) =&gt; ReactNode })</code> ties the item type to the render function. In React 19 <code>ref</code> became a normal prop for function components, and there are <code>useActionState</code> and <code>use</code>. With Next.js and React Server Components make sure the prop types passed from server to client are serializable.</p>"]],
    ],
    key: ["اكتب props بنوع صريح، وحالة بالاتحاد المميَّز، وreducer بأفعال مفحوصة، ومكوّنات عامة لقوائم قابلة لإعادة الاستخدام.", "Write props with an explicit type, state with a discriminated union, a reducer with checked actions, and generic components for reusable lists."],
    code: `// We model React's ideas with plain functions so the types can run anywhere.
type ReactNode = string | number | null | ReactNode[];

interface ButtonProps {
  label: string;
  variant?: "primary" | "ghost";
  onClick?: (e: { type: "click" }) => void;
}
function Button({ label, variant = "primary", onClick }: ButtonProps): string {
  onClick?.({ type: "click" });
  return "<button class=" + variant + ">" + label + "</button>";
}
console.log(Button({ label: "Save", onClick: (e) => console.log("event:", e.type) }));
// @ts-expect-error variant must be "primary" | "ghost"
Button({ label: "x", variant: "danger" });

interface ListProps<T> { items: T[]; render: (item: T, index: number) => ReactNode }
function List<T>({ items, render }: ListProps<T>): string {
  return "<ul>" + items.map((it, i) => "<li>" + String(render(it, i)) + "</li>").join("") + "</ul>";
}
console.log(List({ items: [{ name: "Sara" }, { name: "Omar" }], render: (u) => u.name.toUpperCase() }));

type Action = { type: "add"; text: string } | { type: "toggle"; id: number } | { type: "clear" };
interface Todo { id: number; text: string; done: boolean }
function reducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "add": return [...state, { id: state.length + 1, text: action.text, done: false }];
    case "toggle": return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "clear": return [];
  }
}
let todos: Todo[] = [];
for (const a of [{ type: "add", text: "learn" }, { type: "add", text: "ship" }, { type: "toggle", id: 1 }] as Action[]) {
  todos = reducer(todos, a);
}
console.log(todos.map((t) => (t.done ? "[x] " : "[ ] ") + t.text).join(", "));

type Query<T> = { status: "loading" } | { status: "error"; message: string } | { status: "success"; data: T };
function view(q: Query<string[]>): string {
  if (q.status === "loading") return "spinner";
  if (q.status === "error") return "error: " + q.message;
  return q.data.length + " items";
}
console.log(view({ status: "loading" }), view({ status: "success", data: ["a"] }));

function useState<S>(initial: S): readonly [S, (next: S) => void] {
  let value = initial;
  return [value, (next) => { value = next; }] as const;
}
const [count] = useState(0);
console.log(count + 1);`,
    out: "event: click\n<button class=primary>Save</button>\n<ul><li>SARA</li><li>OMAR</li></ul>\n[x] learn, [ ] ship\nspinner 1 items\n1",
    exp: [
      "<p>أحاكي هنا أفكار React بدوال عادية لتعمل الأنواع في أي مكان. <code>ButtonProps</code> نوع الـ props مع variant اتحادي. <code>List&lt;T&gt;</code> مكوّن عام ينتقل نوع عنصره إلى <code>render</code> فيعرف المترجم أن <code>u.name</code> نص. <code>reducer</code> يعالج اتحاد أفعال مميَّزًا فيتحقق المترجم أن كل حالة تُرجع مصفوفة. و<code>Query&lt;T&gt;</code> يمثل حالات الطلب بلا تناقض. و<code>useState</code> المبسطة تُرجع tuple للقراءة فقط.</p>",
      "<p>Here I model React's ideas with plain functions so the types work anywhere. <code>ButtonProps</code> is the props type with a union variant. <code>List&lt;T&gt;</code> is a generic component whose item type flows into <code>render</code> so the compiler knows <code>u.name</code> is a string. <code>reducer</code> handles a discriminated union of actions so the compiler verifies each case returns an array. <code>Query&lt;T&gt;</code> represents request states without contradiction. The simplified <code>useState</code> returns a read-only tuple.</p>",
    ],
    prompt: ["أضف الفعل <code>{ type: \"remove\"; id: number }</code> إلى <code>Action</code> وعالجه في <code>reducer</code> ثم احذف المهمة 1 واطبع عدد المتبقي.", "Add the action <code>{ type: \"remove\"; id: number }</code> to <code>Action</code> and handle it in <code>reducer</code> then remove task 1 and print the remaining count."],
    starter: `type Action = { type: "add"; text: string } | { type: "remove"; id: number };
interface Todo { id: number; text: string }

function reducer(state: Todo[], a: Action): Todo[] {
  switch (a.type) {
    case "add": return [...state, { id: state.length + 1, text: a.text }];
    case "remove": return state.filter((t) => t.id !== a.id);
  }
}

let todos = reducer([], { type: "add", text: "a" });
todos = reducer(todos, { type: "add", text: "b" });
todos = reducer(todos, { type: "remove", id: 1 });
console.log(todos.length);`,
    q: [
      [["كيف تكتب نوع حالة تبدأ فارغة في <code>useState</code>؟", "How do you type state that starts empty in <code>useState</code>?"], [["<code>useState&lt;User | null&gt;(null)</code>", "<code>useState&lt;User | null&gt;(null)</code>"], ["<code>useState(null)</code> فقط", "Just <code>useState(null)</code>"], ["<code>useState&lt;any&gt;()</code>", "<code>useState&lt;any&gt;()</code>"], ["لا يمكن", "It cannot be done"]], 0],
      [["أي نوع يوصف به محتوى <code>children</code>؟", "Which type describes the content of <code>children</code>?"], [["<code>React.ReactNode</code>", "<code>React.ReactNode</code>"], ["<code>string</code>", "<code>string</code>"], ["<code>JSX</code>", "<code>JSX</code>"], ["<code>HTMLElement</code>", "<code>HTMLElement</code>"]], 0],
      [["لماذا يناسب الاتحاد المميَّز الـ reducer؟", "Why does a discriminated union suit the reducer?"], [["يعرف المترجم حمولة كل فعل داخل كل case", "The compiler knows each action's payload inside each case"], ["لأنه أسرع", "Because it is faster"], ["لأنه يمنع الحالة", "Because it blocks state"], ["لأنه يخفي الأخطاء", "Because it hides errors"]], 0],
    ],
  },
  {
    t: ["TypeScript مع Vue وAngular", "TypeScript with Vue and Angular"],
    d: ["Vue 3: <code>&lt;script setup lang=\"ts\"&gt;</code> وdefineProps وdefineEmits وref وcomputed وPinia، وAngular: الخدمات والحقن والـ signals والنماذج المكتوبة وRxJS، وvue-tsc وng build.", "Vue 3: <code>&lt;script setup lang=\"ts\"&gt;</code>, defineProps, defineEmits, ref, computed and Pinia, and Angular: services, injection, signals, typed forms and RxJS, plus vue-tsc and ng build."],
    s: [
      [["Vue 3 مع TypeScript", "Vue 3 with TypeScript"], [
        "<p>تضيف <code>lang=\"ts\"</code> إلى <code>&lt;script setup&gt;</code>. تعريف الـ props بنوع مباشر: <code>const props = defineProps&lt;{ title: string; count?: number }&gt;()</code> والأحداث <code>defineEmits&lt;{ (e: \"save\", id: number): void }&gt;()</code> فيُفحص اسم الحدث وحمولته. <code>ref&lt;number&gt;(0)</code> يعطي <code>Ref&lt;number&gt;</code> وتصل لقيمته بـ <code>.value</code> في السكربت، و<code>computed</code> يستنتج نوعه من الدالة. وفحص القوالب <code>&lt;template&gt;</code> يحتاج <code>vue-tsc</code> بدل <code>tsc</code> (يفهم ملفات <code>.vue</code>)، ولذلك يصبح سكربت الفحص <code>vue-tsc --noEmit</code>. وPinia stores مكتوبة بالأنواع بشكل كامل.</p>",
        "<p>You add <code>lang=\"ts\"</code> to <code>&lt;script setup&gt;</code>. Define props with a direct type: <code>const props = defineProps&lt;{ title: string; count?: number }&gt;()</code> and events <code>defineEmits&lt;{ (e: \"save\", id: number): void }&gt;()</code> so the event name and payload are checked. <code>ref&lt;number&gt;(0)</code> gives <code>Ref&lt;number&gt;</code> and you reach its value with <code>.value</code> in the script, and <code>computed</code> infers its type from the function. Checking <code>&lt;template&gt;</code> needs <code>vue-tsc</code> instead of <code>tsc</code> (it understands <code>.vue</code> files), so the check script becomes <code>vue-tsc --noEmit</code>. Pinia stores are fully typed.</p>"]],
      [["Angular: كتابة قوية افتراضيًا", "Angular: strongly typed by default"], [
        "<p>Angular مبنية بـ TypeScript ومشروعها الجديد يبدأ بـ <code>strict</code>. الخدمات كلاسات بـ <code>@Injectable</code> وتُحقن بـ <code>inject(MyService)</code> (أو المُنشئ) فيُستنتج النوع. <strong>Signals</strong> هي أسلوب التفاعل الحديث: <code>signal&lt;number&gt;(0)</code> و<code>computed(() =&gt; ...)</code> و<code>effect</code> وكلها عامة الأنواع. النماذج المكتوبة <code>FormControl&lt;string&gt;</code> تعطي قيمًا بنوعها الصحيح. والـ <code>HttpClient.get&lt;User[]&gt;(url)</code> يأخذ معامل نوع لكنه لا يتحقق وقت التشغيل. وRxJS عمادها <code>Observable&lt;T&gt;</code> مع المشغّلات <code>map</code> و<code>switchMap</code> التي تحفظ الأنواع. والقوالب تُفحص بأنواعها بـ <code>strictTemplates</code>.</p>",
        "<p>Angular is built with TypeScript and a new project starts with <code>strict</code>. Services are classes with <code>@Injectable</code> injected with <code>inject(MyService)</code> (or the constructor) so the type is inferred. <strong>Signals</strong> are the modern reactivity style: <code>signal&lt;number&gt;(0)</code>, <code>computed(() =&gt; ...)</code> and <code>effect</code>, all generic. Typed forms <code>FormControl&lt;string&gt;</code> give values with their correct type. <code>HttpClient.get&lt;User[]&gt;(url)</code> takes a type parameter but does not validate at run time. RxJS is built on <code>Observable&lt;T&gt;</code> with operators <code>map</code> and <code>switchMap</code> that preserve types. Templates are type-checked with <code>strictTemplates</code>.</p>"]],
      [["ما يجمع الإطارات", "What the frameworks share"], [
        "<p>المبادئ واحدة: (1) نوع صريح عند حدود المكوّن (props/inputs/emits/outputs). (2) حالة بالاتحاد المميَّز. (3) التحقق من بيانات الخادم وقت التشغيل مهما كان معامل النوع. (4) فحص الأنواع في CI بأداة الإطار (<code>vue-tsc</code> أو <code>ng build</code>). (5) اشتق الأنواع من مصدر واحد (مخطط API أو Zod). وإن كنت تتعلم إطارًا هنا فابدأ بدورة الإطار نفسه ثم عد لتقوية الأنواع.</p>",
        "<p>The principles are the same: (1) an explicit type at the component boundary (props/inputs/emits/outputs). (2) State as a discriminated union. (3) Validate server data at run time whatever the type parameter. (4) Type-check in CI with the framework's tool (<code>vue-tsc</code> or <code>ng build</code>). (5) Derive types from one source (an API schema or Zod). If you are learning a framework here, start with that framework's own course then come back to strengthen types.</p>"]],
    ],
    key: ["الأنواع عند حدود المكوّن، وأدوات فحص الإطار في CI، والتحقق من البيانات الخارجية بغض النظر عن معامل النوع.", "Types at the component boundary, the framework's checker in CI, and validating external data regardless of a type parameter."],
    code: `// Mini reactivity primitives that mirror Vue's ref/computed and Angular's signal.
interface Ref<T> { value: T }
function ref<T>(initial: T): Ref<T> { return { value: initial }; }
function computed<T>(getter: () => T): { readonly value: T } {
  return { get value() { return getter(); } };
}

const count = ref(1);                          // Ref<number>
const double = computed(() => count.value * 2);
count.value = 5;
console.log(double.value);
// @ts-expect-error count holds a number
count.value = "five";

// defineProps / defineEmits style: types carry the contract.
interface Props { title: string; count?: number }
type Emits = { save: [id: number]; cancel: [] };
function defineEmits<E extends Record<string, unknown[]>>() {
  const log: string[] = [];
  return {
    emit<K extends keyof E & string>(name: K, ...args: E[K]) { log.push(name + "(" + args.join(",") + ")"); },
    log,
  };
}
const emits = defineEmits<Emits>();
emits.emit("save", 7);
emits.emit("cancel");
// @ts-expect-error "save" needs a number
emits.emit("save", "7");
const props: Props = { title: "Panel" };
console.log(props.title, props.count ?? 0, emits.log);

// Angular-style typed signal with an injectable service token.
interface Signal<T> { (): T; set(v: T): void }
function signal<T>(initial: T): Signal<T> {
  let v = initial;
  const s = (() => v) as Signal<T>;
  s.set = (next) => { v = next; };
  return s;
}
class Token<T> { constructor(readonly name: string) {} declare readonly _type?: T; }
const registry = new Map<Token<unknown>, unknown>();
function provide<T>(token: Token<T>, value: T): void { registry.set(token, value); }
function inject<T>(token: Token<T>): T {
  if (!registry.has(token)) throw new Error("No provider for " + token.name);
  return registry.get(token) as T;
}
interface Api { users(): string[] }
const API = new Token<Api>("API");
provide(API, { users: () => ["Sara", "Omar"] });
const users = signal<string[]>([]);
users.set(inject(API).users());
console.log(users().length, users()[0]);`,
    out: "10\nPanel 0 [ 'save(7)', 'cancel()', 'save(7)' ]\n2 Sara",
    exp: [
      "<p>الأجزاء الأولى تحاكي <code>ref</code> و<code>computed</code> في Vue: <code>Ref&lt;number&gt;</code> يرفض نصًا. <code>defineEmits</code> تستخدم خريطة <code>Emits</code> بمصفوفات معاملات (tuples) فيُفحص اسم الحدث وحمولته بأسلوب Vue 3.3+. والجزء الأخير بأسلوب Angular: <code>signal&lt;T&gt;</code> وحقن بـ <code>Token&lt;T&gt;</code> يربط الرمز بنوع الخدمة، فـ <code>inject(API)</code> يعطي <code>Api</code> بلا تأكيد من المستدعي.</p>",
      "<p>The first parts mimic Vue's <code>ref</code> and <code>computed</code>: <code>Ref&lt;number&gt;</code> rejects a string. <code>defineEmits</code> uses the <code>Emits</code> map with parameter tuples so the event name and payload are checked, in the Vue 3.3+ style. The last part is Angular style: <code>signal&lt;T&gt;</code> and injection with <code>Token&lt;T&gt;</code> linking the token to the service type, so <code>inject(API)</code> gives <code>Api</code> without an assertion from the caller.</p>",
    ],
    prompt: ["أضف الحدث <code>delete: [id: number, soft: boolean]</code> إلى <code>Emits</code> وأطلقه بقيم صحيحة ثم اطبع السجل.", "Add the event <code>delete: [id: number, soft: boolean]</code> to <code>Emits</code> and emit it with valid values then print the log."],
    starter: `type Emits = { save: [id: number]; delete: [id: number, soft: boolean] };

function emitter<E extends Record<string, unknown[]>>() {
  const log: string[] = [];
  return {
    emit<K extends keyof E & string>(name: K, ...args: E[K]) { log.push(name + ":" + args.join("/")); },
    log,
  };
}

const em = emitter<Emits>();
em.emit("delete", 3, true);
console.log(em.log);`,
    q: [
      [["أي أداة تفحص أنواع ملفات <code>.vue</code>؟", "Which tool type-checks <code>.vue</code> files?"], [["<code>vue-tsc</code>", "<code>vue-tsc</code>"], ["<code>tsc</code> وحده", "<code>tsc</code> alone"], ["<code>eslint</code> فقط", "<code>eslint</code> only"], ["<code>prettier</code>", "<code>prettier</code>"]], 0],
      [["ما فائدة <code>defineProps&lt;{...}&gt;()</code>؟", "What is <code>defineProps&lt;{...}&gt;()</code> for?"], [["تعريف الـ props بنوع يُفحص وقت الترجمة", "Defining props with a type checked at compile time"], ["جلب البيانات من الخادم", "Fetching data from the server"], ["تحويل Vue إلى React", "Converting Vue to React"], ["إنشاء حالة عامة", "Creating global state"]], 0],
      [["هل يتحقق <code>http.get&lt;User[]&gt;(url)</code> من الرد وقت التشغيل؟", "Does <code>http.get&lt;User[]&gt;(url)</code> validate the response at run time?"], [["لا، هو معامل نوع فقط", "No, it is only a type parameter"], ["نعم دائمًا", "Yes always"], ["فقط في الوضع الصارم", "Only in strict mode"], ["فقط مع RxJS", "Only with RxJS"]], 0],
    ],
  },
  {
    t: ["ترحيل مشروع JavaScript إلى TypeScript", "Migrating a JavaScript project to TypeScript"],
    d: ["خطة تدريجية: allowJs وcheckJs وJSDoc، وإعادة تسمية الملفات واحدًا واحدًا، ومعالجة any الموروث، ورفع الصرامة، وأدوات مساعدة، وأخطاء الترحيل الشائعة.", "A gradual plan: allowJs, checkJs and JSDoc, renaming files one at a time, handling inherited any, raising strictness, helper tools, and common migration mistakes."],
    s: [
      [["لا تُعد الكتابة دفعة واحدة", "Do not rewrite everything at once"], [
        "<p>الترحيل الناجح تدريجي ويبقي المنتج يعمل طوال الوقت. الخطوات: (1) أضف <code>tsconfig.json</code> مع <code>allowJs: true</code> و<code>checkJs: false</code> و<code>noEmit: true</code> وثبّت <code>typescript</code>. (2) شغّل الفحص ليتأكد أن الأدوات تعمل. (3) أضف <code>@types/*</code> للمكتبات. (4) حوّل الملفات واحدًا واحدًا من <code>.js</code> إلى <code>.ts</code> بدءًا من الوحدات الطرفية (utils والنماذج) صعودًا نحو الأعلى. (5) في كل خطوة تبقى الاختبارات خضراء ويُدمج التغيير الصغير بسرعة.</p>",
        "<p>A successful migration is gradual and keeps the product working all the time. The steps: (1) add <code>tsconfig.json</code> with <code>allowJs: true</code>, <code>checkJs: false</code> and <code>noEmit: true</code> and install <code>typescript</code>. (2) run the check to make sure the tooling works. (3) add <code>@types/*</code> for libraries. (4) convert files one at a time from <code>.js</code> to <code>.ts</code> starting from leaf modules (utils and models) working upward. (5) at each step tests stay green and the small change is merged quickly.</p>"]],
      [["JSDoc وcheckJs: فحص بلا إعادة تسمية", "JSDoc and checkJs: checking without renaming"], [
        "<p>مع <code>checkJs: true</code> أو التعليق <code>// @ts-check</code> في أعلى الملف يفحص المترجم ملفات JavaScript مستعينًا بتعليقات JSDoc: <code>/** @param {string} name */</code> و<code>/** @type {import(\"./types\").User} */</code>. طريقة ممتازة لبدء الفائدة قبل التحويل الكامل، وبعض المشاريع تبقى بها دائمًا. ويمكن استيراد الأنواع من ملفات <code>.d.ts</code> إلى JSDoc بـ <code>@typedef</code>.</p>",
        "<p>With <code>checkJs: true</code> or the comment <code>// @ts-check</code> at the top of a file the compiler checks JavaScript files using JSDoc comments: <code>/** @param {string} name */</code> and <code>/** @type {import(\"./types\").User} */</code>. An excellent way to get value before full conversion, and some projects stay with it permanently. Types can be imported from <code>.d.ts</code> files into JSDoc with <code>@typedef</code>.</p>"]],
      [["الأخطاء الشائعة ورفع الصرامة", "Common pitfalls and raising strictness"], [
        "<p>(1) تحويل الكل بـ <code>any</code> ثم نسيانه: استخدم <code>unknown</code> للمجهول وسجّل المتبقي بـ <code>// TODO(types)</code>، وتتبّع عدد <code>any</code> بقاعدة lint. (2) إسكات الأخطاء بـ <code>@ts-ignore</code>: فضّل <code>@ts-expect-error</code> مع شرح لأنه يفشل حين يُصلح الخطأ. (3) البدء بـ strict كاملًا في مشروع ضخم فيغرق الفريق: ابدأ بـ <code>noImplicitAny</code> أو فعّل strict لكل مجلد جديد فقط. (4) كتابة أنواع تخالف الواقع: تحقق من البيانات القادمة من الخارج. (5) مقاومة الفريق: درّبهم وابدأ بنجاح صغير. والهدف النهائي: كل الملفات <code>.ts</code> و<code>strict: true</code> و<code>allowJs: false</code>.</p>",
        "<p>(1) Converting everything with <code>any</code> then forgetting it: use <code>unknown</code> for the unknown and record what is left with <code>// TODO(types)</code>, and track the count of <code>any</code> with a lint rule. (2) Silencing errors with <code>@ts-ignore</code>: prefer <code>@ts-expect-error</code> with an explanation since it fails when the error is fixed. (3) Starting with full strict on a huge project and overwhelming the team: start with <code>noImplicitAny</code> or enable strict for new folders only. (4) Writing types that contradict reality: validate data coming from outside. (5) Team resistance: train them and start with a small success. The end goal: all files <code>.ts</code>, <code>strict: true</code> and <code>allowJs: false</code>.</p>"]],
    ],
    key: ["رحّل تدريجيًا: allowJs ثم الملفات الطرفية أولًا، واستخدم @ts-expect-error وunknown، وارفع الصرامة على مراحل.", "Migrate gradually: allowJs then leaf files first, use @ts-expect-error and unknown, and raise strictness in stages."],
    code: `// BEFORE (JavaScript): function total(items) { return items.reduce((s, i) => s + i.price * i.qty, 0); }
// AFTER (TypeScript): the same logic with types at the boundary.
interface LineItem { price: number; qty: number }
function total(items: LineItem[]): number {
  return items.reduce((s, i) => s + i.price * i.qty, 0);
}
console.log(total([{ price: 5, qty: 2 }, { price: 3, qty: 1 }]));

// Data from outside (like an old JS module) arrives as unknown and is validated:
function isLineItem(v: unknown): v is LineItem {
  return typeof v === "object" && v !== null &&
    typeof (v as LineItem).price === "number" && typeof (v as LineItem).qty === "number";
}
function parseCart(raw: unknown): LineItem[] {
  if (!Array.isArray(raw)) throw new TypeError("cart must be an array");
  return raw.filter(isLineItem);
}
const legacy: unknown = JSON.parse('[{"price":10,"qty":1},{"price":"x","qty":2},{"price":4,"qty":3}]');
console.log(total(parseCart(legacy)));

// A legacy module typed loosely during migration:
const legacyApi = { format: (n: unknown) => "$" + Number(n).toFixed(2) } as const;
console.log(legacyApi.format(total(parseCart(legacy))));

// @ts-expect-error TODO(types): legacy callers still pass strings; remove when fixed
console.log(total([{ price: "9", qty: 1 }]));

type Migration = { file: string; status: "js" | "checked" | "ts" };
const plan: Migration[] = [
  { file: "utils.js", status: "ts" },
  { file: "cart.js", status: "checked" },
  { file: "app.js", status: "js" },
];
const done = plan.filter((m) => m.status === "ts").length;
console.log(done + "/" + plan.length + " converted");`,
    out: "13\n22\n$22.00\n9\n1/3 converted",
    exp: [
      "<p>الدالة <code>total</code> انتقلت من JavaScript بنفس المنطق مع نوع <code>LineItem</code> عند الحد. البيانات القديمة تدخل كـ <code>unknown</code> وتمر بـ <code>isLineItem</code> فيُستبعد العنصر الفاسد (<code>price</code> نص). السطر المعلَّم <code>@ts-expect-error</code> هو دين تقني موثّق: يعمل وقت التشغيل لأن الأنواع تُمحى (الضرب يحوّل النص <code>\"9\"</code> إلى رقم فيُطبع <code>9</code>)، ومتى أُصلح المستدعي ظهر خطأ يطالب بحذف التعليق. وآخر القطعة يقيس تقدم الترحيل.</p>",
      "<p>The <code>total</code> function moved from JavaScript with the same logic and a <code>LineItem</code> type at the boundary. Legacy data enters as <code>unknown</code> and passes through <code>isLineItem</code> so the corrupt item (<code>price</code> a string) is dropped. The line marked <code>@ts-expect-error</code> is documented technical debt: it runs at run time because types are erased (multiplication converts the string <code>\"9\"</code> to a number so <code>9</code> is printed), and once the caller is fixed an error appears asking you to remove the comment. The last part measures migration progress.</p>",
    ],
    prompt: ["حوّل هذه الدالة الـ JavaScript إلى TypeScript بنوع صريح: <code>function avg(xs) { return xs.reduce((a,b)=>a+b,0)/xs.length; }</code> ثم اطبع <code>avg([2,4])</code>.", "Convert this JavaScript function to TypeScript with explicit types: <code>function avg(xs) { return xs.reduce((a,b)=>a+b,0)/xs.length; }</code> then print <code>avg([2,4])</code>."],
    starter: `function avg(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

console.log(avg([2, 4]));`,
    q: [
      [["ما أفضل بداية لترحيل مشروع كبير؟", "What is the best start for migrating a large project?"], [["allowJs وتحويل الملفات الطرفية تدريجيًا", "allowJs and converting leaf files gradually"], ["إعادة كتابة كل شيء دفعة واحدة", "Rewriting everything at once"], ["إيقاف التطوير", "Stopping development"], ["تفعيل كل الأعلام فورًا", "Enabling every flag immediately"]], 0],
      [["لماذا <code>@ts-expect-error</code> أفضل من <code>@ts-ignore</code>؟", "Why is <code>@ts-expect-error</code> better than <code>@ts-ignore</code>?"], [["يفشل عندما لا يعود الخطأ موجودًا فيُذكّرك بحذفه", "It fails when the error no longer exists, reminding you to remove it"], ["أسرع", "Faster"], ["يخفي أكثر", "Hides more"], ["لا فرق", "No difference"]], 0],
      [["ما فائدة <code>// @ts-check</code>؟", "What is <code>// @ts-check</code> for?"], [["فحص ملف JavaScript بدون إعادة تسميته", "Checking a JavaScript file without renaming it"], ["حذف الأنواع", "Removing types"], ["تشغيل الاختبارات", "Running tests"], ["ضغط الملف", "Minifying the file"]], 0],
    ],
  },
  {
    t: ["التحضير للمقابلات والمشروع الختامي", "Interview preparation and the capstone"],
    d: ["أكثر أسئلة مقابلات TypeScript تكرارًا بإجاباتها، وأفخاخ الأنواع، وكيف تشرح قراراتك، ومشروع ختامي صغير يجمع Branded وGenerics وResult والاتحاد المميَّز والأنواع المساعدة.", "The most frequent TypeScript interview questions with answers, type traps, how to explain your decisions, and a small capstone combining branded types, generics, Result, discriminated unions and utility types."],
    s: [
      [["الأسئلة المتكررة", "The recurring questions"], [
        "<p>(1) <strong>type أم interface؟</strong> كلاهما للكائنات؛ interface يُدمج ويُورَّث، وtype للاتحادات والمشتقات. (2) <strong>any وunknown وnever؟</strong> إطفاء الفحص، أعلى نوع آمن يتطلب تضييقًا، وأدنى نوع بلا قيم. (3) <strong>ما الـ generics ولماذا؟</strong> ربط الأنواع ببعضها مع إعادة الاستخدام. (4) <strong>ما الأنواع البنيوية؟</strong> التوافق بالشكل لا بالاسم. (5) <strong>كيف تضيّق نوعًا؟</strong> typeof وinstanceof وin والاتحاد المميَّز وtype guards. (6) <strong>ما الأنواع المساعدة؟</strong> Partial وPick وOmit وRecord وReturnType وغيرها. (7) <strong>ما الفرق بين unknown وany؟</strong> الأول آمن. (8) <strong>ماذا تفعل أنواعك وقت التشغيل؟</strong> لا شيء، فهي تُمحى.</p>",
        "<p>(1) <strong>type or interface?</strong> Both for objects; interface merges and extends, type is for unions and derived types. (2) <strong>any, unknown and never?</strong> Turn checking off, the safe top type requiring narrowing, and the bottom type with no values. (3) <strong>What are generics and why?</strong> Relating types to each other with reuse. (4) <strong>What is structural typing?</strong> Compatibility by shape not name. (5) <strong>How do you narrow a type?</strong> typeof, instanceof, in, discriminated unions and type guards. (6) <strong>What are utility types?</strong> Partial, Pick, Omit, Record, ReturnType and others. (7) <strong>What is the difference between unknown and any?</strong> The first is safe. (8) <strong>What do your types do at run time?</strong> Nothing, they are erased.</p>"]],
      [["أسئلة متقدمة وأفخاخ", "Advanced questions and traps"], [
        "<p>(1) <strong>ما الـ conditional وmapped وtemplate literal types؟</strong> منطق على الأنواع، وحلقة على المفاتيح، ونصوص مولَّدة. (2) <strong>ماذا يفعل <code>satisfies</code>؟</strong> يتحقق دون توسيع. (3) <strong>كيف تمنع خلط المعرفات؟</strong> أنواع موسومة. (4) <strong>ما حدود <code>as</code>؟</strong> لا فحص وقت التشغيل، قد يكذب. (5) <strong>ماذا يعني <code>strict</code>؟</strong> مجموعة أعلام أهمها strictNullChecks وnoImplicitAny. (6) <strong>كيف تتحقق من بيانات API؟</strong> مخطط وقت التشغيل (Zod) يشتق النوع. (7) <strong>variance؟</strong> المعاملات contravariant والإرجاع covariant. (8) <strong>الفخ الشائع:</strong> <code>Object.keys(obj)</code> يُرجع <code>string[]</code> لا <code>(keyof T)[]</code> لأن الكائنات قد تحمل خصائص إضافية بنيويًا.</p>",
        "<p>(1) <strong>What are conditional, mapped and template literal types?</strong> Logic on types, a loop over keys, and generated strings. (2) <strong>What does <code>satisfies</code> do?</strong> Checks without widening. (3) <strong>How do you prevent mixing ids?</strong> Branded types. (4) <strong>What are the limits of <code>as</code>?</strong> No run-time check, it may lie. (5) <strong>What does <code>strict</code> mean?</strong> A group of flags, chiefly strictNullChecks and noImplicitAny. (6) <strong>How do you validate API data?</strong> A run-time schema (Zod) deriving the type. (7) <strong>Variance?</strong> Parameters are contravariant and returns covariant. (8) <strong>A common trap:</strong> <code>Object.keys(obj)</code> returns <code>string[]</code> not <code>(keyof T)[]</code> because objects may structurally carry extra properties.</p>"]],
      [["كيف تُجيب وتبرهن", "How to answer and demonstrate"], [
        "<p>أفضل إجابة: تعريف قصير ثم مثال صغير ثم <em>متى لا تستخدمه</em>. اكتب الشيفرة بصوت مسموع ووضّح المقايضات (قراءة مقابل صرامة). في الاختبارات العملية: ابدأ بالأنواع (نمذجة البيانات) ثم الدوال، وقيّد generics بقدر الحاجة، وتجنب <code>any</code>، واستخدم اتحادات مميَّزة للحالات. وفي مشروعك الشخصي أظهر: strict مفعّل، وlint، واختبارات، وتحقق من الحدود، وأنواع مشتقة من مصدر واحد. وهذا بالضبط ما يبنيه المثال الختامي أدناه.</p>",
        "<p>The best answer: a short definition then a small example then <em>when not to use it</em>. Write code aloud and explain trade-offs (readability versus strictness). In practical tests: start with the types (data modelling) then the functions, constrain generics only as needed, avoid <code>any</code>, and use discriminated unions for states. In your own project show: strict enabled, lint, tests, boundary validation, and types derived from one source. This is exactly what the capstone example below builds.</p>"]],
    ],
    key: ["عرّف ثم مثّل ثم اذكر متى لا تستخدمه؛ وأظهر في مشروعك strict وتحقق الحدود وأنواعًا مشتقة.", "Define, give an example, then say when not to use it; and show strict, boundary validation and derived types in your project."],
    code: `// Capstone: a small typed task service combining the course's key ideas.
type Brand<T, B extends string> = T & { readonly __brand: B };
type TaskId = Brand<number, "TaskId">;

const Priority = { Low: "low", High: "high" } as const;
type Priority = (typeof Priority)[keyof typeof Priority];

interface Task {
  id: TaskId;
  title: string;
  priority: Priority;
  done: boolean;
}
type NewTask = Omit<Task, "id" | "done">;
type TaskPatch = Partial<Omit<Task, "id">>;

type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const fail = (error: string): Result<never> => ({ ok: false, error });

interface Repo<T extends { id: number }> {
  add(item: T): void;
  get(id: T["id"]): T | undefined;
  all(): readonly T[];
}
class MemoryRepo<T extends { id: number }> implements Repo<T> {
  private items = new Map<number, T>();
  add(item: T): void { this.items.set(item.id, item); }
  get(id: T["id"]): T | undefined { return this.items.get(id); }
  all(): readonly T[] { return [...this.items.values()]; }
}

class TaskService {
  private nextId = 1;
  constructor(private repo: Repo<Task>) {}

  create(input: unknown): Result<Task> {
    if (typeof input !== "object" || input === null) return fail("input must be an object");
    const { title, priority } = input as Record<string, unknown>;
    if (typeof title !== "string" || title.trim() === "") return fail("title is required");
    if (priority !== Priority.Low && priority !== Priority.High) return fail("invalid priority");
    const draft: NewTask = { title: title.trim(), priority };
    const task: Task = { ...draft, id: this.nextId++ as TaskId, done: false };
    this.repo.add(task);
    return ok(task);
  }
  update(id: TaskId, patch: TaskPatch): Result<Task> {
    const current = this.repo.get(id);
    if (!current) return fail("task " + id + " not found");
    const next: Task = { ...current, ...patch };
    this.repo.add(next);
    return ok(next);
  }
}

const service = new TaskService(new MemoryRepo<Task>());
const a = service.create({ title: "  Learn TypeScript ", priority: "high" });
const b = service.create({ title: "", priority: "low" });
const c = service.create({ title: "x", priority: "urgent" });
console.log(a.ok ? a.value.title + " (" + a.value.priority + ")" : a.error);
console.log(b.ok ? "created" : b.error, "|", c.ok ? "created" : c.error);
if (a.ok) {
  const u = service.update(a.value.id, { done: true });
  console.log(u.ok ? "done=" + u.value.done : u.error);
}
// @ts-expect-error a plain number is not a TaskId
service.update(99, { done: true });`,
    out: "Learn TypeScript (high)\ntitle is required | invalid priority\ndone=true",
    exp: [
      "<p>المثال الختامي يجمع: نوعًا موسومًا <code>TaskId</code>، وثوابت <code>as const</code> يُشتق منها <code>Priority</code>، وأنواعًا مشتقة بـ <code>Omit</code> و<code>Partial</code>، ونمط <code>Result</code> بدل الاستثناءات، ومستودعًا عامًا مقيَّدًا، وتحققًا من مدخل مجهول <code>unknown</code> عند الحد. كل خطوة صغيرة لكن مجتمعة تعطي شيفرة يصعب إساءة استخدامها. اشرح هذه القرارات في مقابلتك.</p>",
      "<p>The capstone combines: a branded <code>TaskId</code>, <code>as const</code> constants from which <code>Priority</code> is derived, types derived with <code>Omit</code> and <code>Partial</code>, the <code>Result</code> pattern instead of exceptions, a constrained generic repository, and validation of an <code>unknown</code> input at the boundary. Each step is small but together they give code that is hard to misuse. Explain these decisions in your interview.</p>",
    ],
    prompt: ["أضف دالة <code>complete(id)</code> إلى الخدمة تُرجع Result وتضبط <code>done</code> إلى true، ثم اطبع نتيجتها لمهمة موجودة.", "Add a <code>complete(id)</code> method to the service returning a Result and setting <code>done</code> to true, then print its result for an existing task."],
    starter: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };
interface Task { id: number; title: string; done: boolean }

class Tasks {
  private items = new Map<number, Task>([[1, { id: 1, title: "Ship", done: false }]]);
  complete(id: number): Result<Task> {
    const t = this.items.get(id);
    if (!t) return { ok: false, error: "not found" };
    const next = { ...t, done: true };
    this.items.set(id, next);
    return { ok: true, value: next };
  }
}

const r = new Tasks().complete(1);
console.log(r.ok ? r.value.done : r.error);`,
    q: [
      [["ما أفضل شكل لإجابة سؤال تقني في مقابلة؟", "What is the best shape for answering a technical interview question?"], [["تعريف قصير ثم مثال ثم متى لا يُستخدم", "A short definition then an example then when not to use it"], ["إجابة من كلمة واحدة", "A one-word answer"], ["حفظ نص طويل", "Reciting a long text"], ["تجنب الأمثلة", "Avoiding examples"]], 0],
      [["لماذا يُرجع <code>Object.keys</code> النوع <code>string[]</code>؟", "Why does <code>Object.keys</code> return <code>string[]</code>?"], [["لأن الكائن قد يحمل خصائص إضافية بنيويًا", "Because an object may structurally carry extra properties"], ["خطأ في اللغة", "A language bug"], ["لأن المفاتيح دائمًا نصوص فقط", "Because keys are always only strings"], ["لأنه قديم", "Because it is old"]], 0],
      [["ما الذي يُظهر نضجك في مشروع TypeScript شخصي؟", "What shows your maturity in a personal TypeScript project?"], [["strict وlint واختبارات وتحقق من الحدود", "strict, lint, tests and boundary validation"], ["استخدام any في كل مكان", "Using any everywhere"], ["بلا اختبارات", "No tests"], ["أنواع طويلة معقدة", "Long complicated types"]], 0],
    ],
  },
];
