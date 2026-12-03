// Deep-dive layer for the Advanced JavaScript track, lessons 12-22 (see content/_deep.js). Original explanations; references point to primary documentation.
import { D, Q } from "../_deep.js";

const M = "https://developer.mozilla.org/en-US/docs/Web/JavaScript/";
const J = "https://javascript.info/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pre = (c) => `<pre><code>${esc(c)}</code></pre>`;
const P = (x) => `<p>${x}</p>`;
const H = (a) => a.map((x) => (x.startsWith("<pre") ? x : P(x))).join("");
const dp = (ta, te, ar, en) => ({ t: D(ta, te), html: D(H(ar), H(en)) });
const iq = (lv, qa, qe, aa, ae) => ({ lv, q: D(qa, qe), a: D(P(aa), P(ae)) });
const mdn = (path, ar, en) => ({ s: "MDN", u: M + path, t: D(ar, en) });
const mdw = (path, ar, en) => ({ s: "MDN", u: "https://developer.mozilla.org/en-US/docs/" + path, t: D(ar, en) });
const jsi = (path, ar, en) => ({ s: "JSI", u: J + path, t: D(ar, en) });
const E = (deep, interview, refs, quiz) => ({ deep, interview, refs, quiz });

const C12 = pre(`function* ids() { let i = 0; while (true) yield i++; }   // infinite but lazy
const it = ids();
console.log(it.next().value, it.next().value);   // 0 1

function* talk() {
  const name = yield "name?";                     // value passed in by next(arg)
  try { yield "hi " + name; } finally { console.log("cleanup"); }
}
const t = talk();
console.log(t.next().value);                      // "name?"
console.log(t.next("Sara").value);                // "hi Sara"
console.log(t.return(99));                        // logs "cleanup", then { value: 99, done: true }

function* outer() { const r = yield* inner(); console.log(r); }
function* inner() { yield 1; return "done"; }
console.log([...outer()]);                        // logs "done", then [1]`);
const C13 = pre(`const m = new Map([[NaN, "a"]]);
console.log(m.get(NaN));                          // "a" (SameValueZero treats NaN as equal)
const k = {};
m.set(k, 1).set({}, 2);                           // object keys compare by identity
console.log(m.size, [...m.keys()][1] === k);      // 3 false

const s = new Set([1, 1, "1", 0, -0]);
console.log(s.size);                              // 3 (1, "1" and 0; -0 equals 0)

const meta = new WeakMap();
function tag(el) { meta.set(el, { seen: true }); } // entry dies with el, no manual cleanup
// meta.size, meta.keys() and iteration do not exist by design

let big = { data: new Array(1e6) };
const ref = new WeakRef(big);
big = null;
console.log(ref.deref() === undefined || typeof ref.deref()); // timing depends on GC, never rely on it`);
const C14 = pre(`const id = Symbol("id");
const o = { [id]: 1, name: "x" };
console.log(Object.keys(o), JSON.stringify(o));   // [ 'name' ] {"name":"x"}
console.log(Symbol("a") === Symbol("a"), Symbol.for("a") === Symbol.for("a")); // false true

class Temp { [Symbol.toPrimitive](hint) { return hint === "number" ? 21 : "21C"; } }
console.log(+new Temp(), \`\${new Temp()}\`);        // 21 21C

function html(strings, ...vals) {
  return strings.raw.reduce((out, s, i) => out + s + (i < vals.length ? String(vals[i]).replace(/</g, "&lt;") : ""), "");
}
const evil = "<b>";
console.log(html\`<p>\${evil}</p>\`);                // <p>&lt;b></p>`);
const C15 = pre(`console.log("1 sync");
setTimeout(() => console.log("5 macrotask"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
queueMicrotask(() => console.log("4 microtask"));
(async () => { console.log("2 sync inside async"); await null; console.log("4b after await"); })();
console.log("2b sync");
// order: 1 sync, 2 sync inside async, 2b sync, 3 microtask, 4 microtask, 4b after await, 5 macrotask`);
const C16 = pre(`const ok = (v, ms) => new Promise((r) => setTimeout(r, ms, v));
const no = (e, ms) => new Promise((_, j) => setTimeout(j, ms, new Error(e)));

console.log(await Promise.all([ok("a", 20), ok("b", 10)]));            // [ 'a', 'b' ] input order
console.log(await Promise.allSettled([ok("a", 5), no("x", 1)]));       // [{status:'fulfilled',value:'a'},{status:'rejected',reason:Error}]
console.log(await Promise.race([ok("slow", 30), no("fast", 5)]).catch((e) => e.message)); // "fast"
console.log(await Promise.any([no("x", 1), ok("y", 10)]));              // "y"
try { await Promise.any([no("x", 1), no("z", 2)]); }
catch (e) { console.log(e.constructor.name, e.errors.length); }        // AggregateError 2`);
const C17 = pre(`const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function seq(xs) { const out = []; for (const x of xs) out.push(await f(x)); return out; }   // N x latency
async function par(xs) { return Promise.all(xs.map(f)); }                                      // 1 x latency

async function retry(fn, n = 3, base = 100) {
  for (let i = 0; ; i++) {
    try { return await fn(i); }
    catch (e) { if (i >= n - 1) throw e; await wait(base * 2 ** i); }   // exponential backoff
  }
}
const withTimeout = (p, ms) => Promise.race([p, wait(ms).then(() => { throw new Error("timeout"); })]);
// forEach(async ...) is not awaited; the loop returns before the work ends
// return p inside try hands the rejection to the caller; return await p lets the local catch see it`);
const C18 = pre(`const ac = new AbortController();
const { signal } = ac;
const p = fetch("/api/slow", { signal }).catch((e) => e.name);   // "AbortError" after abort()
ac.abort();                                                      // or ac.abort(new Error("why"))
console.log(signal.aborted, signal.reason?.name);                // true AbortError

const timeoutSignal = AbortSignal.timeout(2000);                 // aborts itself with TimeoutError
const any = AbortSignal.any([signal, timeoutSignal]);            // aborts when either aborts

async function* pages(url, signal) {
  for (let n = 1; ; n++) {
    signal.throwIfAborted();
    const r = await fetch(url + "?page=" + n, { signal });
    const items = await r.json();
    if (!items.length) return;
    yield* items;
  }
}
// for await (const item of pages("/api/items", signal)) { ... }  // break calls return() on the generator`);
const C19 = pre(`class AppError extends Error {
  constructor(message, options) { super(message, options); this.name = new.target.name; }
}
class NotFoundError extends AppError {}

try {
  try { JSON.parse("{bad"); }
  catch (e) { throw new NotFoundError("config missing", { cause: e }); }  // keep the original
} catch (e) {
  console.log(e instanceof AppError, e.name, e.cause.name);               // true NotFoundError SyntaxError
}

Promise.reject(new AppError("x")).catch((e) => console.log(e.message));   // x
// catch only what you can handle; rethrow the rest: if (!(e instanceof NotFoundError)) throw e;`);
const C20 = pre(`const d = "2026-12-03".match(/(?<y>\\d{4})-(?<m>\\d{2})-(?<d>\\d{2})/).groups;
console.log(d.y, d.m, d.d);                                // 2026 12 03

console.log("a1 b22 c3".match(/[a-z](?=\\d{2})/g));          // [ 'b' ] lookahead
console.log("USD5 EUR7".match(/(?<=EUR)\\d/g));              // [ '7' ] lookbehind
console.log([..."k1=a;k2=b".matchAll(/(\\w+)=(\\w+)/g)].map((m) => m[2])); // [ 'a', 'b' ]
console.log("2026-12-03".replace(/(?<y>\\d+)-(?<m>\\d+)-(?<d>\\d+)/, "$<d>/$<m>/$<y>")); // 03/12/2026

const sticky = /a/y; sticky.lastIndex = 1;
console.log(sticky.test("ba"));                            // true (matches exactly at lastIndex)
// /(a+)+$/.test("aaaaaaaaaaaaaaaaaaaaaaaa!") backtracks catastrophically (ReDoS)`);
const C21 = pre(`class Emitter {
  #h = new Map();
  on(type, fn) {
    (this.#h.get(type) ?? this.#h.set(type, new Set()).get(type)).add(fn);
    return () => this.off(type, fn);                       // unsubscribe handle
  }
  off(type, fn) { this.#h.get(type)?.delete(fn); }
  emit(type, ...args) { for (const fn of [...(this.#h.get(type) ?? [])]) fn(...args); } // copy: safe if a handler unsubscribes
}
const bus = new Emitter();
const stop = bus.on("save", (x) => console.log("got", x));
bus.emit("save", 1);                                       // got 1
stop();
bus.emit("save", 2);                                       // nothing`);
const C22 = pre(`const arr = Array.from({ length: 1e5 }, (_, i) => i);
const slow = arr.filter((x) => arr.includes(x * 2));       // O(n^2): includes scans every time
const fastSet = new Set(arr);
const fast = arr.filter((x) => fastSet.has(x * 2));        // O(n): hash lookup

const t0 = performance.now();
fast.length;
console.log(performance.now() - t0 >= 0);                  // measure, do not guess

const cache = new Map();
function leaky(el) { cache.set(el, el.outerHTML); }        // strong key: element is never freed
const weakCache = new WeakMap();
function ok(el) { weakCache.set(el, el.outerHTML); }       // freed with the element
// leaks: forgotten timers/listeners, closures holding big data, unbounded caches, detached DOM`);

export const DEEP = {
  "ajs-12": E(
    [dp("كيف يعمل المولِّد: إيقاف واستئناف", "How a generator works: suspend and resume",
      [`استدعاء <code>function*</code> لا ينفّذ الجسم بل يعيد كائن مولِّد في حالة البداية. كل <code>next()</code> يشغّل الجسم حتى أول <code>yield</code> فيعيد <code>{ value, done: false }</code>، وعند <code>return</code> أو نهاية الجسم تصبح <code>done</code> قيمة <code>true</code>. والمولِّد قابل للتكرار فيعمل مع <code>for...of</code> والـ spread.`, C12,
        `الاتصال ثنائي الاتجاه: القيمة التي تمررها إلى <code>next(arg)</code> تصبح نتيجة تعبير <code>yield</code> السابق، و <code>throw()</code> يرمي استثناءً من داخل نقطة التوقف، و <code>return()</code> ينهي المولِّد مع تنفيذ كتل <code>finally</code>. أما <code>yield*</code> فيفوّض لمولِّد أو قابل للتكرار آخر ويأخذ قيمة <code>return</code> الخاصة به.`],
      [`Calling a <code>function*</code> does not run the body; it returns a generator object in its start state. Each <code>next()</code> runs the body up to the first <code>yield</code> and returns <code>{ value, done: false }</code>, and at <code>return</code> or the end of the body <code>done</code> becomes <code>true</code>. A generator is iterable, so it works with <code>for...of</code> and spread.`, C12,
        `Communication goes both ways: the value you pass to <code>next(arg)</code> becomes the result of the previous <code>yield</code> expression, <code>throw()</code> throws an exception from inside the suspension point, and <code>return()</code> ends the generator while running <code>finally</code> blocks. <code>yield*</code> delegates to another generator or iterable and receives its <code>return</code> value.`])],
    [iq("junior", "ما الذي يحدث عند استدعاء دالة مولِّد؟", "What happens when you call a generator function?",
        "لا يُنفَّذ أي سطر من الجسم. يُعاد كائن مولِّد يبدأ التنفيذ عند أول <code>next()</code>، ويتوقف عند كل <code>yield</code> محتفظًا بمتغيراته المحلية حتى الاستدعاء التالي.",
        "No line of the body runs. A generator object is returned, and execution starts at the first <code>next()</code>, pausing at each <code>yield</code> while keeping its local variables until the next call."),
      iq("junior", "كيف تنشئ تسلسلًا لا نهائيًا دون استهلاك الذاكرة؟", "How do you create an infinite sequence without consuming memory?",
        "نكتب مولِّدًا بحلقة <code>while (true)</code> تنتج قيمة بـ <code>yield</code> في كل دورة. لا تُحسب القيمة التالية إلا عند الطلب، فنأخذ ما نحتاج بـ <code>break</code> أو بدالة <code>take</code> دون تخزين التسلسل كله.",
        "Write a generator with a <code>while (true)</code> loop that produces a value with <code>yield</code> each turn. The next value is computed only on demand, so we take what we need with <code>break</code> or a <code>take</code> helper without storing the whole sequence."),
      iq("mid", "ما الفرق بين <code>yield</code> و <code>yield*</code>؟", "What is the difference between <code>yield</code> and <code>yield*</code>?",
        "<code>yield</code> يُخرج قيمة واحدة. <code>yield*</code> يفوّض إلى قابل للتكرار أو مولِّد آخر فيُخرج كل عناصره واحدًا واحدًا، ويكون ناتج التعبير هو قيمة <code>return</code> لذلك المولِّد الداخلي، وهذا مفيد لتركيب المولِّدات وللعودية.",
        "<code>yield</code> emits a single value. <code>yield*</code> delegates to another iterable or generator and emits all its items one by one, and the expression evaluates to the inner generator's <code>return</code> value, which is useful for composing generators and for recursion."),
      iq("mid", "ماذا تفعل <code>return()</code> و <code>throw()</code> على مولِّد متوقف؟", "What do <code>return()</code> and <code>throw()</code> do on a suspended generator?",
        "<code>return(v)</code> ينهي المولِّد عند نقطة التوقف كأن <code>return</code> كُتبت هناك، وتُنفَّذ كتل <code>finally</code>. <code>throw(e)</code> يرمي <code>e</code> داخل المولِّد عند <code>yield</code>، فيمكنه التقاطه بـ <code>try/catch</code> والمتابعة، وإلا انتشر الاستثناء إلى المستدعي.",
        "<code>return(v)</code> ends the generator at the suspension point as if a <code>return</code> were written there, running <code>finally</code> blocks. <code>throw(e)</code> throws <code>e</code> inside the generator at the <code>yield</code>, so it can catch it with <code>try/catch</code> and continue; otherwise the exception propagates to the caller."),
      iq("senior", "كيف تُستخدم المولِّدات لتنفيذ تدفق غير متزامن بأسلوب <code>async/await</code>؟", "How can generators implement async flow in the style of <code>async/await</code>?",
        "تُشغَّل دالة مشغّل (مثل مكتبة co) تستدعي <code>next()</code> وتتلقى الوعد الناتج عن <code>yield</code>، وتنتظره ثم تعيد قيمته بـ <code>next(value)</code> أو ترمي الخطأ بـ <code>throw()</code>. هذا بالضبط ما تعمل عليه <code>async/await</code> مفاهيميًا، والمولِّدات غير المتزامنة <code>async function*</code> تجمع الفكرتين.",
        "A driver function (like the co library) calls <code>next()</code>, receives the promise produced by <code>yield</code>, awaits it, then feeds the value back with <code>next(value)</code> or throws the error with <code>throw()</code>. This is conceptually what <code>async/await</code> does, and async generators (<code>async function*</code>) combine both ideas.")],
    [mdn("Reference/Statements/function*", "function* على MDN", "MDN: function*"), jsi("generators", "javascript.info: المولِّدات", "javascript.info: Generators")],
    [Q("ما ناتج <code>function* g() { const x = yield 1; console.log(x); } const it = g(); it.next(5); it.next(7);</code>؟", "What does <code>function* g() { const x = yield 1; console.log(x); } const it = g(); it.next(5); it.next(7);</code> log?",
      [["5", "5"], ["7", "7"], ["undefined", "undefined"], ["لا شيء", "Nothing"]], 1,
      "الاستدعاء الأول لا يملك <code>yield</code> سابقًا يستقبل القيمة فتُهمل 5، والثاني يجعل <code>yield 1</code> يساوي 7.",
      "The first call has no earlier <code>yield</code> to receive its value so 5 is discarded, and the second makes <code>yield 1</code> evaluate to 7."),
     Q("ماذا يحدث في <code>const it = (function* () { try { yield 1; } finally { console.log(&quot;f&quot;); } })(); it.next(); it.return();</code>؟", "What happens in <code>const it = (function* () { try { yield 1; } finally { console.log(&quot;f&quot;); } })(); it.next(); it.return();</code>?",
      [["لا شيء يُطبع", "Nothing is logged"], ["يُطبع f", "f is logged"], ["يُرمى استثناء", "An exception is thrown"], ["يُطبع f مرتين", "f is logged twice"]], 1,
      "<code>return()</code> على مولِّد متوقف داخل <code>try</code> ينفّذ كتلة <code>finally</code> قبل الإنهاء.",
      "<code>return()</code> on a generator suspended inside <code>try</code> runs the <code>finally</code> block before finishing.")]),

  "ajs-13": E(
    [dp("المساواة والمفاتيح والمراجع الضعيفة", "Equality, keys and weak references",
      [`<code>Map</code> و <code>Set</code> يستخدمان مساواة SameValueZero: تُعد <code>NaN</code> مساوية لنفسها وكذلك <code>0</code> و <code>-0</code>، ولا تُحوَّل الأنواع فالرقم 1 يختلف عن النص <code>"1"</code>. مفاتيح الكائنات تُقارن بالهوية لا بالمحتوى، ويحفظ الاثنان ترتيب الإدراج ولهما <code>size</code> بخلاف الكائن العادي.`, C13,
        `<code>WeakMap</code> و <code>WeakSet</code> يقبلان كائنات (أو رموزًا غير مسجّلة) فقط كمفاتيح ولا يمنعان جمعها: إذا لم يبقَ مرجع قوي للمفتاح أُزيل الإدخال تلقائيًا. لهذا لا يوجد لهما <code>size</code> ولا تكرار، فنتيجتهما ستتغير بتوقيت جامع المهملات. وهما مناسبان لتخزين بيانات وصفية خاصة بعنصر دون تسريب.`,
        `<code>WeakRef</code> يعطيك مرجعًا ضعيفًا للكائن نفسه، و <code>deref()</code> يعيده أو <code>undefined</code> إن جُمع. استخدمه لذاكرة تخزين مؤقتة اختيارية فقط، ولا تبنِ منطقًا يعتمد على لحظة التنظيف لأنها غير مضمونة.`],
      [`<code>Map</code> and <code>Set</code> use SameValueZero equality: <code>NaN</code> equals itself and so do <code>0</code> and <code>-0</code>, and there is no type coercion, so the number 1 differs from the string <code>"1"</code>. Object keys are compared by identity, not content, and both keep insertion order and have <code>size</code>, unlike a plain object.`, C13,
        `<code>WeakMap</code> and <code>WeakSet</code> accept only objects (or non-registered symbols) as keys and do not prevent their collection: once no strong reference to the key remains, the entry is removed automatically. That is why they have no <code>size</code> and no iteration, since the result would change with garbage collector timing. They suit per-element metadata without leaks.`,
        `<code>WeakRef</code> gives you a weak reference to the object itself, and <code>deref()</code> returns it or <code>undefined</code> if it was collected. Use it only for optional caches, and never build logic on the moment of cleanup because it is not guaranteed.`])],
    [iq("junior", "متى تفضّل <code>Map</code> على كائن عادي؟", "When do you prefer a <code>Map</code> over a plain object?",
        "عندما تكون المفاتيح غير نصية أو ديناميكية أو كثيرة التغيّر، وحين تحتاج <code>size</code> مباشرًا وترتيب إدراج مضمونًا وتكرارًا مباشرًا، ولتجنب تعارض مفاتيح مثل <code>__proto__</code> و <code>toString</code> مع النموذج.",
        "When keys are non-string, dynamic or change often, when you need a direct <code>size</code>, guaranteed insertion order and direct iteration, and to avoid clashes of keys like <code>__proto__</code> and <code>toString</code> with the prototype."),
      iq("junior", "كيف تزيل المكررات من مصفوفة؟", "How do you remove duplicates from an array?",
        "<code>[...new Set(arr)]</code>. يحافظ <code>Set</code> على أول ظهور ويعامل <code>NaN</code> كقيمة واحدة. لكن الكائنات تُقارن بالهوية، فلإزالة مكررات كائنات بمحتوى متساوٍ نحتاج مفتاحًا نصيًا مع <code>Map</code>.",
        "<code>[...new Set(arr)]</code>. A <code>Set</code> keeps the first occurrence and treats <code>NaN</code> as a single value. Objects compare by identity though, so removing duplicate objects with equal content needs a string key with a <code>Map</code>."),
      iq("mid", "لماذا لا يملك <code>WeakMap</code> أسلوب <code>size</code> أو التكرار؟", "Why does <code>WeakMap</code> have no <code>size</code> or iteration?",
        "لأن محتواه يعتمد على لحظة عمل جامع المهملات، وهي غير حتمية. كشف العدد أو القائمة يجعل البرنامج يلاحظ التنظيف ويتصرف بنتائج مختلفة بين تشغيل وآخر. الواجهة تسمح فقط بـ <code>get</code> و <code>set</code> و <code>has</code> و <code>delete</code>.",
        "Because its content depends on when the garbage collector runs, which is non-deterministic. Exposing a count or a list would let a program observe cleanup and behave differently between runs. The API only allows <code>get</code>, <code>set</code>, <code>has</code> and <code>delete</code>."),
      iq("mid", "كيف تصنع ذاكرة تخزين مؤقتة دون تسريب ذاكرة؟", "How do you build a cache without leaking memory?",
        "إذا كان المفتاح كائنًا فاستخدم <code>WeakMap</code> ليُزال الإدخال مع المفتاح. وإن كانت المفاتيح نصوصًا فضع حدًا للحجم (سياسة LRU بترتيب إدراج <code>Map</code>) أو مدة صلاحية، أو خزّن قيمًا عبر <code>WeakRef</code> مع <code>FinalizationRegistry</code> لتنظيف المفاتيح الميتة.",
        "If the key is an object use a <code>WeakMap</code> so the entry goes with the key. For string keys, bound the size (an LRU policy using the insertion order of <code>Map</code>) or add an expiry, or store values through <code>WeakRef</code> with a <code>FinalizationRegistry</code> to clean dead keys."),
      iq("senior", "هل يمكن الاعتماد على <code>FinalizationRegistry</code> لتحرير الموارد؟", "Can you rely on <code>FinalizationRegistry</code> to release resources?",
        "لا. الاستدعاء قد يتأخر أو لا يحدث أبدًا (مثلًا عند إغلاق الصفحة)، لذا هو تحسين اختياري. تُحرَّر الموارد الحرجة صراحةً بـ <code>close()</code> أو <code>try/finally</code> أو <code>using</code>، ويُستخدم السجل فقط كشبكة أمان أو لتنظيف إدخالات ذاكرة مؤقتة.",
        "No. The callback may be delayed or never run (for example when the page closes), so it is an optional optimization. Critical resources are released explicitly with <code>close()</code>, <code>try/finally</code> or <code>using</code>, and the registry serves only as a safety net or for cleaning cache entries.")],
    [mdn("Reference/Global_Objects/WeakMap", "WeakMap على MDN", "MDN: WeakMap"), jsi("weakmap-weakset", "javascript.info: WeakMap و WeakSet", "javascript.info: WeakMap and WeakSet"), mdn("Reference/Global_Objects/Map", "Map على MDN", "MDN: Map")],
    [Q("ما قيمة <code>new Set([NaN, NaN, 0, -0, &quot;0&quot;]).size</code>؟", "What is <code>new Set([NaN, NaN, 0, -0, &quot;0&quot;]).size</code>?",
      [["5", "5"], ["4", "4"], ["3", "3"], ["2", "2"]], 2,
      "<code>NaN</code> تتكرر مرة واحدة، و <code>0</code> و <code>-0</code> متساويان، والنص <code>&quot;0&quot;</code> مختلف: ثلاث قيم.",
      "<code>NaN</code> collapses to one, <code>0</code> and <code>-0</code> are equal, and the string <code>&quot;0&quot;</code> differs: three values."),
     Q("أي سطر يرمي <code>TypeError</code>؟", "Which line throws a <code>TypeError</code>?",
      [["<code>new Map().set({}, 1)</code>", "<code>new Map().set({}, 1)</code>"], ["<code>new WeakMap().set({}, 1)</code>", "<code>new WeakMap().set({}, 1)</code>"], ["<code>new WeakMap().set(&quot;k&quot;, 1)</code>", "<code>new WeakMap().set(&quot;k&quot;, 1)</code>"], ["<code>new Set().add(null)</code>", "<code>new Set().add(null)</code>"]], 2,
      "مفاتيح <code>WeakMap</code> يجب أن تكون كائنات أو رموزًا غير مسجّلة، والنص قيمة أولية فيُرفض.",
      "<code>WeakMap</code> keys must be objects or non-registered symbols, and a string is a primitive so it is rejected.")]),

  "ajs-14": E(
    [dp("Symbols ومعالجة القوالب الموسومة", "Symbols and tagged template processing",
      [`<code>Symbol()</code> ينتج قيمة أولية فريدة دائمًا حتى مع الوصف نفسه، فيصلح مفتاحًا لا يتصادم. مفاتيح الرموز لا تظهر في <code>Object.keys</code> ولا <code>for...in</code> ولا <code>JSON.stringify</code>، لكنها ليست خاصة فعلًا: <code>Object.getOwnPropertySymbols</code> يكشفها. و <code>Symbol.for(key)</code> يستخدم سجلًا عامًا مشتركًا.`, C14,
        `الرموز المعروفة تتيح تخصيص سلوك اللغة: <code>Symbol.iterator</code> للتكرار، و <code>Symbol.toPrimitive</code> للتحويل، و <code>Symbol.hasInstance</code> لـ <code>instanceof</code>، و <code>Symbol.asyncIterator</code>. وفي القالب الموسوم <code>tag\`a\${x}b\`</code> تستلم الدالة مصفوفة النصوص الثابتة (ومعها خاصية <code>raw</code>) ثم القيم المقحمة كوسائط، ويمكنها إعادة أي قيمة وليس نصًا فقط.`],
      [`<code>Symbol()</code> always produces a unique primitive, even with the same description, so it works as a collision-free key. Symbol keys do not show up in <code>Object.keys</code>, <code>for...in</code> or <code>JSON.stringify</code>, but they are not truly private: <code>Object.getOwnPropertySymbols</code> reveals them. And <code>Symbol.for(key)</code> uses a shared global registry.`, C14,
        `Well-known symbols let you customize language behavior: <code>Symbol.iterator</code> for iteration, <code>Symbol.toPrimitive</code> for conversion, <code>Symbol.hasInstance</code> for <code>instanceof</code>, and <code>Symbol.asyncIterator</code>. In a tagged template <code>tag\`a\${x}b\`</code> the function receives the array of literal strings (with a <code>raw</code> property) and then the interpolated values as arguments, and it can return any value, not only a string.`])],
    [iq("junior", "لماذا نستخدم <code>Symbol</code> كمفتاح خاصية؟", "Why use a <code>Symbol</code> as a property key?",
        "لأنه فريد فلا يتصادم مع مفاتيح كود آخر أو مكتبة، ولا يظهر في التعداد العادي. يفيد لإضافة بيانات وصفية إلى كائن لا تملكه، أو لتعريف بروتوكولات مثل <code>Symbol.iterator</code>.",
        "Because it is unique, it cannot clash with keys from other code or a library, and it does not appear in normal enumeration. It helps add metadata to an object you do not own, or define protocols such as <code>Symbol.iterator</code>."),
      iq("junior", "ما الفرق بين <code>Symbol(&quot;a&quot;)</code> و <code>Symbol.for(&quot;a&quot;)</code>؟", "What is the difference between <code>Symbol(&quot;a&quot;)</code> and <code>Symbol.for(&quot;a&quot;)</code>?",
        "الأول ينتج رمزًا جديدًا في كل استدعاء ولو تطابق الوصف. الثاني يبحث في سجل عام بالمفتاح فيعيد الرمز نفسه لكل من يطلبه (حتى عبر الإطارات)، و <code>Symbol.keyFor</code> يعيد مفتاحه.",
        "The first creates a new symbol on every call even if the description matches. The second looks up a global registry by key and returns the same symbol to everyone who asks (even across frames), and <code>Symbol.keyFor</code> returns its key."),
      iq("mid", "ما الذي تستلمه دالة القالب الموسوم؟", "What does a tagged template function receive?",
        "وسيطها الأول مصفوفة الأجزاء النصية بين التعابير (مجمَّدة، ولها <code>raw</code> بدون معالجة الهروب)، والباقي هي القيم المحسوبة للتعابير. عدد الأجزاء دائمًا أكبر بواحد من عدد القيم، ويمكن للدالة إعادة كائن أو دالة أو نص.",
        "Its first argument is the array of string parts between expressions (frozen, with a <code>raw</code> property that skips escape processing), and the rest are the evaluated expression values. There is always one more part than values, and the function may return an object, a function or a string."),
      iq("mid", "كيف تمنع حقن HTML باستخدام قالب موسوم؟", "How can a tagged template prevent HTML injection?",
        "تبني الدالة النص من الأجزاء الثابتة كما كُتبت (موثوقة) وتهرّب القيم المقحمة فقط، فلا يستطيع المستخدم إدخال وسوم. هذا ما تفعله مكتبات مثل lit-html. ويُستحسن إعادة نوع خاص لتمييز الناتج الآمن حتى لا يُهرَّب مرتين.",
        "The function builds the string from the static parts exactly as written (trusted) and escapes only the interpolated values, so users cannot inject tags. Libraries like lit-html do this. Returning a dedicated type to mark safe output is wise so it is not escaped twice."),
      iq("senior", "كيف يستخدم المحرك <code>Symbol.toPrimitive</code> وما تلميحاته؟", "How does the engine use <code>Symbol.toPrimitive</code> and what are its hints?",
        "عند تحويل كائن إلى قيمة أولية يستدعي المحرك <code>obj[Symbol.toPrimitive](hint)</code> إن وُجد، والتلميح <code>&quot;number&quot;</code> أو <code>&quot;string&quot;</code> أو <code>&quot;default&quot;</code> (للمعامل <code>+</code> و <code>==</code>). إن لم يوجد جرّب <code>valueOf</code> و <code>toString</code> بترتيب يحدده التلميح. ويجب أن يعيد قيمة أولية وإلا رمى <code>TypeError</code>.",
        "When converting an object to a primitive the engine calls <code>obj[Symbol.toPrimitive](hint)</code> if present, with the hint <code>&quot;number&quot;</code>, <code>&quot;string&quot;</code> or <code>&quot;default&quot;</code> (for the <code>+</code> operator and <code>==</code>). If absent it tries <code>valueOf</code> and <code>toString</code> in an order set by the hint. It must return a primitive or a <code>TypeError</code> is thrown.")],
    [mdn("Reference/Global_Objects/Symbol", "Symbol على MDN", "MDN: Symbol"), mdn("Reference/Template_literals", "القوالب الحرفية والموسومة على MDN", "MDN: Template literals and tagged templates"), jsi("symbol", "javascript.info: Symbol", "javascript.info: Symbol type")],
    [Q("ما ناتج <code>const s = Symbol(&quot;k&quot;); const o = { [s]: 1, a: 2 }; JSON.stringify(o);</code>؟", "What does <code>const s = Symbol(&quot;k&quot;); const o = { [s]: 1, a: 2 }; JSON.stringify(o);</code> return?",
      [["{&quot;a&quot;:2}", "{&quot;a&quot;:2}"], ["{&quot;k&quot;:1,&quot;a&quot;:2}", "{&quot;k&quot;:1,&quot;a&quot;:2}"], ["{}", "{}"], ["يرمي TypeError", "It throws a TypeError"]], 0,
      "<code>JSON.stringify</code> يتجاهل الخصائص ذات مفاتيح الرموز.",
      "<code>JSON.stringify</code> ignores properties with symbol keys."),
     Q("ما طول المصفوفة الأولى في <code>tag\`a\${1}b\${2}\`</code>؟", "What is the length of the first array in <code>tag\`a\${1}b\${2}\`</code>?",
      [["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]], 1,
      "الأجزاء النصية هي <code>&quot;a&quot;</code> و <code>&quot;b&quot;</code> و <code>&quot;&quot;</code> أي ثلاثة، أكثر من عدد القيم بواحد.",
      "The string parts are <code>&quot;a&quot;</code>, <code>&quot;b&quot;</code> and <code>&quot;&quot;</code>, three of them, one more than the values.")]),

  "ajs-15": E(
    [dp("ترتيب التنفيذ في حلقة الأحداث", "Execution order in the event loop",
      [`يُنفَّذ الكود المتزامن على مكدس الاستدعاءات حتى يفرغ. بعده تُفرَّغ طابور الـ microtasks بالكامل (استدعاءات <code>then</code> و <code>queueMicrotask</code> وما بعد <code>await</code>)، ثم تُنفَّذ مهمة واحدة من الـ macrotasks (<code>setTimeout</code> وأحداث الواجهة و <code>MessageChannel</code>)، ثم تُفرَّغ الـ microtasks مجددًا، وهكذا. والمتصفح قد يرسم بين المهام.`, C15,
        `ينتج عن ذلك أن <code>setTimeout(fn, 0)</code> لا يعني فورًا بل بعد كل الـ microtasks. وإذا أضاف microtask نفسه باستمرار فلن تصل الحلقة إلى الـ macrotask ولا الرسم وتتجمد الصفحة. أما <code>await x</code> فيعلّق الدالة ويجدول متابعتها كـ microtask بعد تسوية <code>x</code>.`],
      [`Synchronous code runs on the call stack until it is empty. Then the microtask queue is drained completely (<code>then</code> callbacks, <code>queueMicrotask</code> and the code after <code>await</code>), then one macrotask runs (<code>setTimeout</code>, UI events, <code>MessageChannel</code>), then microtasks are drained again, and so on. The browser may render between tasks.`, C15,
        `It follows that <code>setTimeout(fn, 0)</code> does not mean immediately but after all microtasks. If a microtask keeps scheduling itself the loop never reaches the macrotask or rendering and the page freezes. And <code>await x</code> suspends the function and schedules its continuation as a microtask after <code>x</code> settles.`])],
    [iq("junior", "لماذا تُطبع <code>then</code> قبل <code>setTimeout(..., 0)</code>؟", "Why does <code>then</code> log before <code>setTimeout(..., 0)</code>?",
        "لأن استدعاءات الوعود microtasks تُنفَّذ فور انتهاء الكود الحالي وقبل أي macrotask، و <code>setTimeout</code> يضع مهمته في طابور المهام الذي لا يُقرأ إلا بعد تفريغ طابور الـ microtasks.",
        "Because promise callbacks are microtasks that run right after the current code and before any macrotask, while <code>setTimeout</code> puts its job in the task queue, which is read only after the microtask queue is drained."),
      iq("junior", "هل JavaScript أحادية الخيط؟ وكيف تتعامل مع عمليات الانتظار؟", "Is JavaScript single-threaded, and how does it handle waiting?",
        "ينفَّذ الكود على خيط واحد لكل بيئة (صفحة أو Worker)، أما الانتظار (الشبكة والمؤقتات) فتتولاه البيئة خارج هذا الخيط وتعيد النتيجة كمهمة في الطابور، فلا يتجمد الخيط أثناء الانتظار طالما لم نشغله بحساب ثقيل.",
        "Code runs on one thread per environment (a page or a Worker), while waiting (network, timers) is handled by the host outside that thread and delivered as a queued task, so the thread does not freeze while waiting as long as we do not occupy it with heavy computation."),
      iq("mid", "كيف يُجدول ما بعد <code>await</code>؟", "How is the code after <code>await</code> scheduled?",
        "تُعلَّق الدالة غير المتزامنة، ويُسجَّل استكمالها كاستدعاء <code>then</code> على الوعد المنتظَر. حتى <code>await</code> لقيمة غير وعد يأخذ دورة microtask واحدة على الأقل، لذلك لا يُنفَّذ ما بعده بشكل متزامن أبدًا.",
        "The async function is suspended and its continuation is registered as a <code>then</code> callback on the awaited promise. Even <code>await</code> on a non-promise value takes at least one microtask turn, so the code after it never runs synchronously."),
      iq("mid", "كيف تجنّب تجميد الواجهة أثناء حلقة حساب طويلة؟", "How do you avoid freezing the UI during a long computation loop?",
        "نقسّم العمل إلى دفعات صغيرة بين مهام macrotask (<code>setTimeout</code> أو <code>scheduler.yield()</code> أو <code>requestIdleCallback</code>) ليتاح الرسم والإدخال، أو ننقله إلى Web Worker. الـ microtasks لا تفيد هنا لأنها لا تتيح للمتصفح الرسم.",
        "Split the work into small batches between macrotasks (<code>setTimeout</code>, <code>scheduler.yield()</code> or <code>requestIdleCallback</code>) so rendering and input can happen, or move it to a Web Worker. Microtasks do not help here since they do not let the browser render."),
      iq("senior", "أين تقع <code>requestAnimationFrame</code> بالنسبة للمهام والـ microtasks؟", "Where does <code>requestAnimationFrame</code> fall relative to tasks and microtasks?",
        "هي ليست microtask ولا macrotask عادية: يستدعيها المتصفح في خطوة تحديث العرض قبل الرسم في كل إطار، بعد المهمة الحالية وتفريغ الـ microtasks. تُنفَّذ كل الاستدعاءات المسجلة في الإطار، وما يُسجَّل أثناءها يؤجَّل للإطار التالي، وتتوقف في التبويبات الخلفية.",
        "It is neither a microtask nor an ordinary macrotask: the browser calls it in the rendering update step before painting each frame, after the current task and microtask drain. All callbacks registered for the frame run, ones registered during that run are deferred to the next frame, and it pauses in background tabs.")],
    [mdw("Web/JavaScript/Event_loop", "نموذج حلقة الأحداث على MDN", "MDN: The event loop"), jsi("event-loop", "javascript.info: حلقة الأحداث", "javascript.info: Event loop"), jsi("microtask-queue", "javascript.info: طابور الـ Microtask", "javascript.info: Microtasks")],
    [Q("ما ترتيب الطباعة: <code>setTimeout(() =&gt; log(&quot;t&quot;)); Promise.resolve().then(() =&gt; log(&quot;p&quot;)); log(&quot;s&quot;);</code>؟", "What is the log order of <code>setTimeout(() =&gt; log(&quot;t&quot;)); Promise.resolve().then(() =&gt; log(&quot;p&quot;)); log(&quot;s&quot;);</code>?",
      [["t p s", "t p s"], ["s t p", "s t p"], ["s p t", "s p t"], ["p s t", "p s t"]], 2,
      "المتزامن أولًا (s)، ثم الـ microtask (p)، ثم الـ macrotask (t).",
      "Synchronous first (s), then the microtask (p), then the macrotask (t)."),
     Q("ماذا يحدث لو أعادت دالة <code>function loop() { Promise.resolve().then(loop); }</code> جدولة نفسها بلا نهاية؟", "What happens if <code>function loop() { Promise.resolve().then(loop); }</code> reschedules itself forever?",
      [["تُنفَّذ المؤقتات بينها بشكل طبيعي", "Timers still run between iterations"], ["تتجمد الصفحة لأن طابور الـ microtasks لا يفرغ", "The page freezes because the microtask queue never empties"], ["يرمي المحرك RangeError فورًا", "The engine throws a RangeError immediately"], ["تتحول إلى macrotask تلقائيًا", "It turns into a macrotask automatically"]], 1,
      "المحرك يفرّغ الـ microtasks بالكامل قبل الانتقال لأي مهمة أو رسم، فلا تصل الحلقة إليهما أبدًا.",
      "The engine drains microtasks completely before moving to any task or rendering, so the loop never reaches them.")]),

  "ajs-16": E(
    [dp("اختيار طريقة التنسيق الصحيحة", "Choosing the right combinator",
      [`<code>Promise.all</code> يتحقق بمصفوفة النتائج بترتيب المدخلات ويُرفض عند أول رفض (fail-fast) دون إلغاء بقية العمليات. <code>Promise.allSettled</code> ينتظر الجميع ويعيد كائنات <code>{ status, value | reason }</code> ولا يُرفض أبدًا. <code>Promise.race</code> يتبع أول وعد يُسوّى نجاحًا أو فشلًا. <code>Promise.any</code> يتحقق بأول نجاح، ويُرفض بـ <code>AggregateError</code> إذا فشل الجميع.`, C16,
        `قاعدة الاختيار: كل النتائج مطلوبة فـ <code>all</code>، وتقرير بما نجح وفشل فـ <code>allSettled</code>، ومهلة أو أسرع استجابة فـ <code>race</code>، وأول مصدر ناجح من عدة نسخ احتياطية فـ <code>any</code>. والمدخلات التي ليست وعودًا تُعامل كقيم متحققة، والمصفوفة الفارغة تُحقق <code>all</code> فورًا وترفض <code>any</code>.`],
      [`<code>Promise.all</code> fulfills with the results array in input order and rejects on the first rejection (fail-fast) without cancelling the other operations. <code>Promise.allSettled</code> waits for everything and returns <code>{ status, value | reason }</code> objects and never rejects. <code>Promise.race</code> follows the first promise to settle, success or failure. <code>Promise.any</code> fulfills with the first success and rejects with an <code>AggregateError</code> if all fail.`, C16,
        `Rule of thumb: all results required means <code>all</code>, a report of what succeeded and failed means <code>allSettled</code>, a timeout or fastest response means <code>race</code>, and the first working source among redundant copies means <code>any</code>. Non-promise inputs are treated as fulfilled values, and an empty array fulfills <code>all</code> immediately and rejects <code>any</code>.`])],
    [iq("junior", "ما الفرق بين <code>Promise.all</code> و <code>Promise.allSettled</code>؟", "What is the difference between <code>Promise.all</code> and <code>Promise.allSettled</code>?",
        "<code>all</code> يُرفض فور رفض أي وعد ويضيع باقي النتائج. <code>allSettled</code> ينتظر انتهاء الجميع ويعطيك حالة كل واحد ولا يُرفض أبدًا، فيناسب حين نريد معالجة النجاح والفشل لكل عملية على حدة.",
        "<code>all</code> rejects as soon as any promise rejects and the other results are lost. <code>allSettled</code> waits for all to finish and gives you each one's status and never rejects, so it suits handling success and failure for each operation separately."),
      iq("junior", "متى تستخدم <code>Promise.race</code>؟", "When do you use <code>Promise.race</code>?",
        "لتنفيذ مهلة زمنية بسباق بين العملية ووعد يُرفض بعد مدة، أو لأخذ أسرع استجابة. تذكر أن الخاسر لا يُلغى ويستمر بالعمل، فنقرنه بـ <code>AbortController</code> لإلغاء ما لم يعد مطلوبًا.",
        "To implement a timeout by racing the operation against a promise that rejects after a delay, or to take the fastest response. Remember the loser is not cancelled and keeps running, so pair it with <code>AbortController</code> to cancel what is no longer needed."),
      iq("mid", "ما الذي يحدث لبقية الوعود عندما يُرفض <code>Promise.all</code>؟", "What happens to the other promises when <code>Promise.all</code> rejects?",
        "تستمر في العمل حتى النهاية لأن الوعود لا تُلغى، لكن نتائجها تُهمل. وأي رفض لاحق منها لا يسبب <code>unhandledrejection</code> لأن <code>all</code> يعالجه داخليًا. لإيقاف العمل الفعلي نمرر إشارة <code>AbortSignal</code>.",
        "They keep running to completion because promises cannot be cancelled, but their results are ignored. Any later rejection from them does not cause <code>unhandledrejection</code> since <code>all</code> handles it internally. To actually stop the work pass an <code>AbortSignal</code>."),
      iq("mid", "ماذا يحمل <code>AggregateError</code>؟", "What does an <code>AggregateError</code> carry?",
        "يرمي <code>Promise.any</code> هذا الخطأ حين تُرفض كل الوعود، وتحمل خاصية <code>errors</code> مصفوفة أسباب الرفض بترتيب المدخلات، ورسالته عامة. يمكنك أيضًا إنشاءه يدويًا بـ <code>new AggregateError(errors, message)</code> لتجميع أخطاء متعددة.",
        "<code>Promise.any</code> throws it when every promise rejects, and its <code>errors</code> property holds the rejection reasons in input order, with a generic message. You can also create one manually with <code>new AggregateError(errors, message)</code> to bundle several errors."),
      iq("senior", "كيف تحدّ من التوازي عند معالجة آلاف الطلبات؟", "How do you limit concurrency when processing thousands of requests?",
        "<code>Promise.all(items.map(fn))</code> يطلق الجميع دفعة واحدة وقد يُغرق الخادم أو الذاكرة. نستخدم مجمّع عمّال: N مهام تسحب من طابور مشترك بحلقة <code>await</code>، أو نعالج دفعات بحجم ثابت، أو مكتبة مثل p-limit. ونقرر سياسة الخطأ (التوقف أو الجمع بـ <code>allSettled</code>).",
        "<code>Promise.all(items.map(fn))</code> launches everything at once and can overwhelm the server or memory. Use a worker pool: N tasks pulling from a shared queue in an <code>await</code> loop, or process fixed-size batches, or a library like p-limit. And decide the error policy (stop, or collect with <code>allSettled</code>).")],
    [mdn("Reference/Global_Objects/Promise/allSettled", "Promise.allSettled على MDN", "MDN: Promise.allSettled"), mdn("Reference/Global_Objects/Promise/any", "Promise.any على MDN", "MDN: Promise.any"), jsi("promise-api", "javascript.info: واجهة Promise", "javascript.info: Promise API")],
    [Q("ما نتيجة <code>await Promise.any([Promise.reject(1), Promise.reject(2)])</code>؟", "What is the outcome of <code>await Promise.any([Promise.reject(1), Promise.reject(2)])</code>?",
      [["يتحقق بـ undefined", "It fulfills with undefined"], ["يُرفض بالقيمة 1", "It rejects with 1"], ["يُرفض بـ AggregateError يحمل 1 و 2", "It rejects with an AggregateError holding 1 and 2"], ["يبقى معلقًا", "It stays pending"]], 2,
      "<code>any</code> يرفض فقط حين تُرفض كلها، بخطأ تجميعي في <code>errors</code>.",
      "<code>any</code> rejects only when all reject, with an aggregate error in <code>errors</code>."),
     Q("ماذا تعيد <code>Promise.all([])</code>؟", "What does <code>Promise.all([])</code> return?",
      [["وعدًا يتحقق فورًا بمصفوفة فارغة", "A promise fulfilled right away with an empty array"], ["وعدًا يبقى معلقًا للأبد", "A promise pending forever"], ["وعدًا مرفوضًا", "A rejected promise"], ["undefined", "undefined"]], 0,
      "بلا مدخلات لا يوجد ما يُنتظر، فيتحقق بمصفوفة فارغة، بينما <code>Promise.race([])</code> يبقى معلقًا.",
      "With no inputs there is nothing to wait for, so it fulfills with an empty array, while <code>Promise.race([])</code> stays pending.")]),

  "ajs-17": E(
    [dp("التسلسل والتوازي وإعادة المحاولة", "Sequential, parallel and retry",
      [`وضع <code>await</code> داخل حلقة يجعل العمليات متسلسلة فيساوي الزمن مجموعها. إذا كانت مستقلة فابدأها كلها ثم انتظر <code>Promise.all</code> فيساوي الزمن أطولها. لكن العمليات التي تعتمد على بعضها يجب أن تبقى متسلسلة. والخطأ الشائع <code>forEach(async ...)</code> لأنه لا ينتظر الوعود.`, C17,
        `إعادة المحاولة تحتاج حدًا أقصى للمحاولات وتأخيرًا متزايدًا (exponential backoff مع jitter عشوائي لتفادي تزامن العملاء)، ولا تُعاد إلا الأخطاء العابرة كانقطاع الشبكة أو 503 وليس 400. والمهلة بـ <code>Promise.race</code> لا تلغي العملية فاقرنها بـ <code>AbortSignal</code>. وفي <code>try</code> الفرق مهم بين <code>return p</code> و <code>return await p</code>.`],
      [`Putting <code>await</code> inside a loop makes operations sequential, so the time equals their sum. If they are independent, start them all and then await <code>Promise.all</code> so the time equals the longest. Dependent operations must stay sequential. The classic mistake is <code>forEach(async ...)</code> because it does not await the promises.`, C17,
        `Retry needs a maximum attempt count and growing delay (exponential backoff with random jitter to avoid synchronized clients), and only transient errors such as network drops or 503 should be retried, not 400. A timeout with <code>Promise.race</code> does not cancel the operation, so pair it with an <code>AbortSignal</code>. Inside <code>try</code>, the difference between <code>return p</code> and <code>return await p</code> matters.`])],
    [iq("junior", "لماذا لا يعمل <code>arr.forEach(async x =&gt; await f(x))</code> كما نتوقع؟", "Why does <code>arr.forEach(async x =&gt; await f(x))</code> not work as expected?",
        "لأن <code>forEach</code> يتجاهل القيمة المعادة من الدالة، فتبدأ كل الاستدعاءات دون انتظار ويكمل الكود بعده قبل انتهائها، ولا تُلتقط أخطاؤها. نستخدم <code>for...of</code> للتسلسل أو <code>Promise.all(arr.map(...))</code> للتوازي.",
        "Because <code>forEach</code> ignores the function's return value, so all calls start without being awaited and the following code continues before they finish, and their errors are not caught. Use <code>for...of</code> for sequential or <code>Promise.all(arr.map(...))</code> for parallel."),
      iq("junior", "متى يكون التسلسل هو الصحيح؟", "When is sequential execution the right choice?",
        "عندما تعتمد كل خطوة على نتيجة السابقة، أو يلزم ترتيب الآثار الجانبية (كتابات على المورد نفسه)، أو نريد تخفيف الضغط على خدمة محدودة المعدل. غير ذلك فالتوازي أسرع.",
        "When each step depends on the previous result, when the order of side effects matters (writes to the same resource), or when we want to reduce load on a rate-limited service. Otherwise parallel is faster."),
      iq("mid", "ما الفرق بين <code>return p</code> و <code>return await p</code> داخل <code>try/catch</code>؟", "What is the difference between <code>return p</code> and <code>return await p</code> inside <code>try/catch</code>?",
        "مع <code>return p</code> تخرج الدالة قبل تسوية الوعد فيذهب أي رفض إلى المستدعي ولا يلتقطه <code>catch</code> المحلي. مع <code>return await p</code> تنتظر الدالة داخل <code>try</code> فيلتقط <code>catch</code> الرفض. خارج <code>try</code> لا فرق عمليًا.",
        "With <code>return p</code> the function exits before the promise settles so any rejection goes to the caller and the local <code>catch</code> does not see it. With <code>return await p</code> the function waits inside <code>try</code> so <code>catch</code> handles the rejection. Outside <code>try</code> there is no practical difference."),
      iq("mid", "كيف تصمّم إعادة المحاولة بصورة آمنة؟", "How do you design retries safely?",
        "حدّ أقصى للمحاولات، وتأخير أسي مع jitter، وإعادة الأخطاء العابرة فقط، والتأكد أن العملية idempotent (أو استخدام مفتاح تكرار) حتى لا تُنفَّذ مرتين، واحترام <code>Retry-After</code>، وقابلية الإلغاء بـ <code>AbortSignal</code> أثناء الانتظار.",
        "A maximum attempt count, exponential delay with jitter, retrying only transient errors, making sure the operation is idempotent (or using an idempotency key) so it is not applied twice, honoring <code>Retry-After</code>, and being cancellable with an <code>AbortSignal</code> while waiting."),
      iq("senior", "كيف تتعامل مع أخطاء غير ملتقطة في تدفق <code>async</code> متوازٍ؟", "How do you handle uncaught errors in a parallel <code>async</code> flow?",
        "<code>Promise.all</code> يلتقط أول رفض ويُسقط الباقي، فنفحص الحاجة: إن أردنا كل النتائج استخدمنا <code>allSettled</code>. ووعد يُنشأ ثم لا يُنتظر قد ينتج <code>unhandledrejection</code> يُسقط العملية في Node، لذا نُرفق دائمًا معالجًا أو ننتظر كل وعد أنشأناه.",
        "<code>Promise.all</code> catches the first rejection and drops the rest, so we check the need: if we want every result we use <code>allSettled</code>. A promise that is created and never awaited can produce an <code>unhandledrejection</code> that crashes the process in Node, so we always attach a handler or await every promise we create.")],
    [mdn("Reference/Statements/async_function", "async function على MDN", "MDN: async function"), jsi("async-await", "javascript.info: async و await", "javascript.info: Async/await")],
    [Q("كم يستغرق <code>for (const ms of [100, 100, 100]) await wait(ms);</code> تقريبًا؟", "Roughly how long does <code>for (const ms of [100, 100, 100]) await wait(ms);</code> take?",
      [["100 مللي ثانية", "100 ms"], ["300 مللي ثانية", "300 ms"], ["لا شيء", "No time"], ["30 مللي ثانية", "30 ms"]], 1,
      "كل <code>await</code> داخل الحلقة ينتظر الانتهاء قبل بدء التالي فتتجمع الأزمنة.",
      "Each <code>await</code> in the loop finishes before the next begins, so the times add up."),
     Q("ما الذي يحدث: <code>async function f() { try { return Promise.reject(new Error(&quot;x&quot;)); } catch { return &quot;caught&quot;; } }</code> ثم <code>await f()</code>؟", "What happens with <code>async function f() { try { return Promise.reject(new Error(&quot;x&quot;)); } catch { return &quot;caught&quot;; } }</code> then <code>await f()</code>?",
      [["يعيد caught", "It returns caught"], ["يُرفض بالخطأ x", "It rejects with the error x"], ["يعيد undefined", "It returns undefined"], ["يرمي SyntaxError", "It throws a SyntaxError"]], 1,
      "بلا <code>await</code> يخرج <code>return</code> من <code>try</code> قبل التسوية، فيتجاوز الرفض كتلة <code>catch</code>.",
      "Without <code>await</code> the <code>return</code> leaves <code>try</code> before settlement, so the rejection bypasses the <code>catch</code> block.")]),

  "ajs-18": E(
    [dp("الإلغاء والتدفقات غير المتزامنة", "Cancellation and async streams",
      [`<code>AbortController</code> ينتج <code>signal</code> تُمرّره إلى <code>fetch</code> أو أي واجهة تدعمه، وعند <code>abort()</code> يصبح <code>signal.aborted</code> قيمة <code>true</code> ويُرفض الطلب بـ <code>AbortError</code> (أو بسبب مخصص في <code>signal.reason</code>). الإشارة تُستخدم مرة واحدة: بعد الإلغاء تبقى ملغاة. ومعها <code>AbortSignal.timeout</code> للمهلة و <code>AbortSignal.any</code> للجمع بين إشارات.`, C18,
        `المكرِّر غير المتزامن يعيد <code>next()</code> وعدًا، ويُستهلك بـ <code>for await...of</code>، وأسهل إنشاء له بـ <code>async function*</code>. الخروج المبكر بـ <code>break</code> يستدعي <code>return()</code> فتنفَّذ كتل <code>finally</code>. وتدفقات <code>fetch</code> (<code>response.body</code>) قابلة للتكرار بهذه الطريقة في المتصفحات الحديثة، ومعها نتحكم بالضغط الراجع لأن المنتج لا يتقدم إلا حين نطلب.`],
      [`<code>AbortController</code> produces a <code>signal</code> that you pass to <code>fetch</code> or any API that supports it, and on <code>abort()</code> the <code>signal.aborted</code> flag becomes <code>true</code> and the request rejects with an <code>AbortError</code> (or a custom reason in <code>signal.reason</code>). A signal is one-shot: once aborted it stays aborted. There is also <code>AbortSignal.timeout</code> for deadlines and <code>AbortSignal.any</code> to combine signals.`, C18,
        `An async iterator's <code>next()</code> returns a promise, it is consumed with <code>for await...of</code>, and the easiest way to create one is <code>async function*</code>. Early exit with <code>break</code> calls <code>return()</code> so <code>finally</code> blocks run. <code>fetch</code> streams (<code>response.body</code>) are iterable this way in modern browsers, and it gives us backpressure since the producer advances only when we ask.`])],
    [iq("junior", "كيف تلغي طلب <code>fetch</code> جاريًا؟", "How do you cancel an in-flight <code>fetch</code>?",
        "ننشئ <code>AbortController</code> ونمرر <code>controller.signal</code> في خيارات <code>fetch</code>، ثم نستدعي <code>controller.abort()</code>. يُرفض الوعد بـ <code>AbortError</code> فنميّزه عن الأخطاء الأخرى بفحص <code>e.name</code>.",
        "Create an <code>AbortController</code>, pass <code>controller.signal</code> in the <code>fetch</code> options, then call <code>controller.abort()</code>. The promise rejects with an <code>AbortError</code>, which we tell apart from other errors by checking <code>e.name</code>."),
      iq("junior", "ما الذي يميّز <code>for await...of</code>؟", "What is special about <code>for await...of</code>?",
        "يمر على مصدر غير متزامن: ينتظر وعد كل عنصر قبل تنفيذ الجسم، ويعمل مع المكرِّرات غير المتزامنة ومع القابلات للتكرار العادية التي تحوي وعودًا. يُستخدم داخل دالة <code>async</code> أو وحدة ذات <code>await</code> في المستوى الأعلى.",
        "It walks an asynchronous source: it awaits each element's promise before running the body, and works with async iterators as well as ordinary iterables containing promises. It is used inside an <code>async</code> function or a module with top-level <code>await</code>."),
      iq("mid", "كيف تضيف مهلة إلى <code>fetch</code>؟", "How do you add a timeout to <code>fetch</code>?",
        "الأبسط <code>fetch(url, { signal: AbortSignal.timeout(5000) })</code> فيُرفض بـ <code>TimeoutError</code>. وللدمج مع إلغاء المستخدم نستخدم <code>AbortSignal.any([userSignal, AbortSignal.timeout(ms)])</code>. وبدائل أقدم: <code>setTimeout</code> يستدعي <code>abort()</code> مع <code>clearTimeout</code> عند النجاح.",
        "The simplest is <code>fetch(url, { signal: AbortSignal.timeout(5000) })</code>, which rejects with a <code>TimeoutError</code>. To combine with user cancellation use <code>AbortSignal.any([userSignal, AbortSignal.timeout(ms)])</code>. The older alternative is a <code>setTimeout</code> that calls <code>abort()</code> with <code>clearTimeout</code> on success."),
      iq("mid", "ما الذي يحدث لكتل <code>finally</code> في مولِّد غير متزامن عند <code>break</code>؟", "What happens to <code>finally</code> blocks in an async generator on <code>break</code>?",
        "<code>for await</code> يستدعي <code>return()</code> على المكرِّر عند الخروج المبكر، فيستأنف المولِّد من نقطة <code>yield</code> كأن <code>return</code> وقعت هناك وتُنفَّذ كتل <code>finally</code>، وهي المكان الصحيح لإغلاق الاتصال أو الملف.",
        "<code>for await</code> calls <code>return()</code> on the iterator on early exit, so the generator resumes at its <code>yield</code> as if a <code>return</code> happened there and <code>finally</code> blocks run, which is the right place to close the connection or file."),
      iq("senior", "كيف تصمم واجهة قابلة للإلغاء في مكتبتك؟", "How do you design a cancellable API in your library?",
        "نقبل <code>{ signal }</code> في الخيارات، ونفحص <code>signal.throwIfAborted()</code> قبل البدء وبين الخطوات، ونستمع لحدث <code>abort</code> لإيقاف العمل الجاري وإزالة المستمع بعد الانتهاء، ونرفض بـ <code>signal.reason</code> ليبقى السبب الأصلي. ونمرر الإشارة نفسها إلى الاستدعاءات الداخلية.",
        "Accept <code>{ signal }</code> in the options, check <code>signal.throwIfAborted()</code> before starting and between steps, listen for the <code>abort</code> event to stop running work and remove the listener afterwards, and reject with <code>signal.reason</code> so the original cause is preserved. Pass the same signal to internal calls.")],
    [mdw("Web/API/AbortController", "AbortController على MDN", "MDN: AbortController"), jsi("async-iterators-generators", "javascript.info: المكرّرات والمولدات غير المتزامنة", "javascript.info: Async iterators and generators"), mdw("Web/API/AbortSignal/timeout_static", "AbortSignal.timeout على MDN", "MDN: AbortSignal.timeout")],
    [Q("ماذا يحدث لـ <code>fetch</code> مرّت إشارته إلى <code>abort()</code> بعد اكتمال الطلب؟", "What happens to a <code>fetch</code> whose signal gets <code>abort()</code> called after the request already completed?",
      [["يُعاد الطلب", "The request is retried"], ["لا تأثير على الاستجابة المكتملة، لكن قراءة الجسم غير المكتملة تُرفض", "No effect on the finished response, but an unfinished body read rejects"], ["يرمي abort() خطأ", "abort() throws"], ["تُحذف الاستجابة من الذاكرة المؤقتة", "The response is deleted from the cache"]], 1,
      "الوعد تحقق بالفعل فلا يتغير، لكن قراءة جسم الاستجابة ما زالت مرتبطة بالإشارة.",
      "The promise already fulfilled so it does not change, but reading the response body is still tied to the signal."),
     Q("ما ناتج <code>const s = AbortSignal.abort(); s.aborted</code>؟", "What does <code>const s = AbortSignal.abort(); s.aborted</code> evaluate to?",
      [["false", "false"], ["true", "true"], ["undefined", "undefined"], ["يرمي TypeError", "It throws a TypeError"]], 1,
      "<code>AbortSignal.abort()</code> يعيد إشارة ملغاة مسبقًا.",
      "<code>AbortSignal.abort()</code> returns a signal that is already aborted.")]),

  "ajs-19": E(
    [dp("أخطاء مخصصة بسبب أصلي", "Custom errors with a cause",
      [`الأخطاء المخصصة ترث من <code>Error</code> وتضبط <code>name</code> (غالبًا بـ <code>new.target.name</code>) ليظهر الاسم الصحيح وتعمل <code>instanceof</code>. والخيار <code>{ cause }</code> في المُنشئ يحفظ الخطأ الأصلي فلا نفقد المكدس عند التغليف. نضيف حقولًا مفيدة كرمز الخطأ وحالة HTTP لتتمكن الشيفرة من القرار دون تحليل نص الرسالة.`, C19,
        `قرار مكان الالتقاط: التقط حيث تستطيع التعامل (إعادة محاولة، قيمة بديلة، رسالة للمستخدم) وإلا فدع الخطأ يصعد. لا تبتلع الأخطاء بـ <code>catch</code> فارغة، وأعد الرمي بـ <code>throw e</code> لما لا تفهمه. وفي الوعود يلتقط <code>catch</code> أو <code>.catch</code> الرفض، وعلى المستوى الأعلى نسجّل بـ <code>unhandledrejection</code> و <code>error</code> كشبكة أمان لا كاستراتيجية.`],
      [`Custom errors extend <code>Error</code> and set <code>name</code> (often with <code>new.target.name</code>) so the right name shows up and <code>instanceof</code> works. The <code>{ cause }</code> option in the constructor keeps the original error so the stack is not lost when wrapping. Add useful fields such as an error code and HTTP status so code can decide without parsing the message text.`, C19,
        `Deciding where to catch: catch where you can handle it (retry, fallback value, user message), otherwise let it bubble. Do not swallow errors with an empty <code>catch</code>, and rethrow with <code>throw e</code> what you do not understand. With promises a <code>catch</code> or <code>.catch</code> handles the rejection, and at the top level we log with <code>unhandledrejection</code> and <code>error</code> as a safety net, not as a strategy.`])],
    [iq("junior", "لماذا ننشئ أخطاء مخصصة بدل <code>Error</code> العامة؟", "Why create custom errors instead of generic <code>Error</code>?",
        "لنفرّق بين الأنواع برمجيًا بـ <code>instanceof</code> أو حقل <code>code</code> فنتعامل مع كل حالة بما يناسبها (خطأ تحقق يختلف عن انقطاع شبكة)، بدل فحص نص الرسالة الهش.",
        "To tell types apart in code with <code>instanceof</code> or a <code>code</code> field so we handle each case appropriately (a validation error differs from a network failure), instead of fragile message text checks."),
      iq("junior", "ما الفرق بين <code>throw e</code> وإنشاء خطأ جديد داخل <code>catch</code>؟", "What is the difference between <code>throw e</code> and creating a new error inside <code>catch</code>?",
        "<code>throw e</code> يمرر الخطأ نفسه بمكدسه الأصلي. الخطأ الجديد يضيف سياقًا (ما كنا نحاول فعله) ولكن يجب تمرير الأصلي في <code>{ cause: e }</code> وإلا ضاع التتبع.",
        "<code>throw e</code> passes the same error with its original stack. A new error adds context (what we were trying to do) but the original must be passed in <code>{ cause: e }</code> or the trace is lost."),
      iq("mid", "ماذا يفعل <code>new.target.name</code> في مُنشئ خطأ مخصص؟", "What does <code>new.target.name</code> do in a custom error constructor?",
        "<code>new.target</code> هو الكلاس الذي استُدعي بـ <code>new</code> فعليًا، فيأخذ كل خطأ مشتق اسمه تلقائيًا دون إعادة كتابة <code>this.name</code> في كل كلاس. بدونه يبقى الاسم <code>Error</code> في الرسائل والسجلات.",
        "<code>new.target</code> is the class actually invoked with <code>new</code>, so each derived error gets its own name automatically without rewriting <code>this.name</code> in every class. Without it the name stays <code>Error</code> in messages and logs."),
      iq("mid", "ما الأخطاء التي تلتقطها <code>try/catch</code> ولا تلتقطها؟", "Which errors does <code>try/catch</code> catch and which does it not?",
        "تلتقط الاستثناءات المتزامنة وما يُنتظر بـ <code>await</code> داخلها. لا تلتقط رفضًا لوعد لم يُنتظر، ولا خطأ داخل استدعاء رجعي مؤجَّل (<code>setTimeout</code> أو مستمع حدث) لأنه يُنفَّذ لاحقًا خارج الكتلة. لهذه نعالج داخل الاستدعاء أو نربط <code>.catch</code>.",
        "It catches synchronous exceptions and whatever is waited on with <code>await</code> inside it. It does not catch a rejection of a promise that was not awaited, nor an error inside a deferred callback (<code>setTimeout</code> or an event listener) because it runs later outside the block. For those we handle inside the callback or attach <code>.catch</code>."),
      iq("senior", "كيف تصمّم استراتيجية أخطاء لتطبيق كامل؟", "How do you design an error strategy for a whole application?",
        "نفرّق بين أخطاء متوقعة (تحقق، غير موجود) تُعالج عند الحدود وتُعرض للمستخدم، وأخطاء برمجية تُسجَّل وتُبلَّغ. نستخدم تسلسلًا من الأنواع برموز ثابتة، ونغلّف أخطاء التبعيات مع <code>cause</code>، ونجمع الالتقاط في طبقات قليلة (معالج مسار وواجهة)، ونضيف معرّف تتبع للسجلات.",
        "Separate expected errors (validation, not found) that are handled at boundaries and shown to the user from programming bugs that are logged and reported. Use a hierarchy of types with stable codes, wrap dependency errors with <code>cause</code>, concentrate catching in a few layers (a route handler and the UI), and add a trace id to logs.")],
    [mdn("Reference/Global_Objects/Error/cause", "Error.cause على MDN", "MDN: Error cause"), jsi("custom-errors", "javascript.info: الأخطاء المخصصة والتوسيع", "javascript.info: Custom errors, extending Error"), mdn("Reference/Statements/try...catch", "try...catch على MDN", "MDN: try...catch")],
    [Q("ماذا يطبع <code>try { setTimeout(() =&gt; { throw new Error(&quot;x&quot;); }, 0); } catch { console.log(&quot;caught&quot;); }</code>؟", "What does <code>try { setTimeout(() =&gt; { throw new Error(&quot;x&quot;); }, 0); } catch { console.log(&quot;caught&quot;); }</code> do?",
      [["يطبع caught", "It logs caught"], ["لا يلتقطه <code>catch</code> ويصبح خطأ غير ملتقط لاحقًا", "<code>catch</code> misses it and it becomes an uncaught error later"], ["يُرفض وعد", "A promise rejects"], ["يرمي SyntaxError", "It throws a SyntaxError"]], 1,
      "الاستدعاء الرجعي يُنفَّذ بعد خروج الكود من كتلة <code>try</code>.",
      "The callback runs after the code has left the <code>try</code> block."),
     Q("ما قيمة <code>e.cause</code> في <code>new Error(&quot;a&quot;, { cause: 42 }).cause</code>؟", "What is the value of <code>e.cause</code> in <code>new Error(&quot;a&quot;, { cause: 42 }).cause</code>?",
      [["undefined", "undefined"], ["&quot;a&quot;", "&quot;a&quot;"], ["42", "42"], ["كائن Error", "An Error object"]], 2,
      "<code>cause</code> يقبل أي قيمة وليس أخطاء فقط، ويُخزَّن كما هو.",
      "<code>cause</code> accepts any value, not only errors, and is stored as is.")]),

  "ajs-20": E(
    [dp("أدوات التعابير النمطية الحديثة", "Modern regular expression tools",
      [`المجموعات المسماة <code>(?&lt;y&gt;\\d{4})</code> تنتج <code>match.groups.y</code> وتُستخدم في الاستبدال بـ <code>$&lt;y&gt;</code> وفي المراجع الخلفية <code>\\k&lt;y&gt;</code>. والنظر للأمام <code>(?=...)</code> و <code>(?!...)</code> والنظر للخلف <code>(?&lt;=...)</code> و <code>(?&lt;!...)</code> يفحص السياق دون استهلاكه فلا يدخل في النتيجة.`, C20,
        `<code>matchAll</code> يعيد مكرِّرًا لكل المطابقات بمجموعاتها ويتطلب العلم <code>g</code>. والعلم <code>y</code> (sticky) يطابق عند <code>lastIndex</code> بالضبط، و <code>d</code> يعطي مواضع المجموعات، و <code>u</code> أو <code>v</code> لدعم Unicode. احذر التراجع الكارثي (ReDoS) في أنماط مثل <code>(a+)+$</code> مع مدخلات المستخدم.`],
      [`Named groups <code>(?&lt;y&gt;\\d{4})</code> produce <code>match.groups.y</code> and are used in replacement with <code>$&lt;y&gt;</code> and in backreferences <code>\\k&lt;y&gt;</code>. Lookahead <code>(?=...)</code> and <code>(?!...)</code> and lookbehind <code>(?&lt;=...)</code> and <code>(?&lt;!...)</code> check context without consuming it, so it does not end up in the result.`, C20,
        `<code>matchAll</code> returns an iterator of all matches with their groups and requires the <code>g</code> flag. The <code>y</code> (sticky) flag matches exactly at <code>lastIndex</code>, <code>d</code> gives group indices, and <code>u</code> or <code>v</code> enable Unicode support. Beware of catastrophic backtracking (ReDoS) in patterns such as <code>(a+)+$</code> with user input.`])],
    [iq("junior", "لماذا نفضّل المجموعات المسماة؟", "Why prefer named groups?",
        "لأنها تجعل الكود مقروءًا (<code>groups.year</code> بدل <code>m[1]</code>) ولا تنكسر عند إضافة مجموعة جديدة تغيّر الترقيم، وتُستخدم في الاستبدال والمراجع الخلفية بالاسم.",
        "Because they make code readable (<code>groups.year</code> instead of <code>m[1]</code>), do not break when adding a new group that shifts the numbering, and can be used in replacement and backreferences by name."),
      iq("junior", "ما الفرق بين <code>match</code> بعلم <code>g</code> و <code>matchAll</code>؟", "What is the difference between <code>match</code> with the <code>g</code> flag and <code>matchAll</code>?",
        "<code>match</code> مع <code>g</code> يعيد مصفوفة النصوص المطابقة فقط دون المجموعات. أما <code>matchAll</code> فيعيد مكرِّرًا لكائنات مطابقة كاملة بمجموعاتها وفهارسها، ويرمي <code>TypeError</code> إن لم يكن العلم <code>g</code> موجودًا.",
        "<code>match</code> with <code>g</code> returns only an array of matched strings without groups. <code>matchAll</code> returns an iterator of full match objects with their groups and indexes, and throws a <code>TypeError</code> if the <code>g</code> flag is missing."),
      iq("mid", "ما الفرق بين النظر للأمام والمجموعة الملتقطة؟", "What is the difference between lookahead and a capturing group?",
        "المجموعة الملتقطة تستهلك النص وتدخل في المطابقة ويمكن استرجاعها. النظر للأمام يؤكد وجود نمط بعد الموضع الحالي (أو غيابه) دون استهلاكه، فلا يظهر في المطابقة، ويفيد لفرض شروط كقواعد كلمات المرور أو الفصل بين الآلاف.",
        "A capturing group consumes text, becomes part of the match and can be retrieved. Lookahead asserts that a pattern follows the current position (or does not) without consuming it, so it does not appear in the match, and is useful for enforcing conditions like password rules or thousand separators."),
      iq("mid", "ما سلوك <code>lastIndex</code> مع العلمين <code>g</code> و <code>y</code>؟", "How does <code>lastIndex</code> behave with the <code>g</code> and <code>y</code> flags?",
        "مع <code>g</code> أو <code>y</code> يحتفظ كائن التعبير بحالة <code>lastIndex</code> بين استدعاءات <code>test</code> و <code>exec</code>، فقد يعيد <code>test</code> نتائج متناوبة على النص نفسه إن أعدت استخدام الكائن. <code>g</code> يبحث من الموضع فصاعدًا و <code>y</code> يطابق عنده فقط، وتعود القيمة 0 بعد الفشل.",
        "With <code>g</code> or <code>y</code> the regex object keeps <code>lastIndex</code> state between <code>test</code> and <code>exec</code> calls, so <code>test</code> may give alternating results on the same text if you reuse the object. <code>g</code> searches from that position onward and <code>y</code> matches only at it, and the value resets to 0 after a failure."),
      iq("senior", "كيف تتفادى التراجع الكارثي (ReDoS)؟", "How do you avoid catastrophic backtracking (ReDoS)?",
        "نتجنب التكرارات المتداخلة والبدائل المتداخلة القابلة للتطابق على النص نفسه مثل <code>(a+)+</code>، ونحدد العدّادات والمواضع بـ <code>^</code> و <code>$</code>، ونستخدم أنماطًا أكثر تحديدًا أو نحلل النص يدويًا، ونحدّ طول المدخل، وننفذ المدخلات غير الموثوقة في Worker بمهلة. محرك RE2 ومثيلاته يضمنون زمنًا خطيًا.",
        "Avoid nested quantifiers and overlapping alternations that can match the same text such as <code>(a+)+</code>, bound counters and anchor with <code>^</code> and <code>$</code>, use more specific patterns or parse by hand, limit input length, and run untrusted input in a Worker with a timeout. Engines like RE2 guarantee linear time.")],
    [mdn("Guide/Regular_expressions", "دليل التعابير النمطية على MDN", "MDN: Regular expressions guide"), jsi("regexp-lookahead-lookbehind", "javascript.info: النظر للأمام والخلف", "javascript.info: Lookahead and lookbehind"), jsi("regexp-groups", "javascript.info: مجموعات الالتقاط", "javascript.info: Capturing groups")],
    [Q("ما ناتج <code>&quot;a1b2&quot;.match(/\\d(?=b)/g)</code>؟", "What does <code>&quot;a1b2&quot;.match(/\\d(?=b)/g)</code> return?",
      [["[&quot;1&quot;]", "[&quot;1&quot;]"], ["[&quot;1b&quot;]", "[&quot;1b&quot;]"], ["[&quot;1&quot;, &quot;2&quot;]", "[&quot;1&quot;, &quot;2&quot;]"], ["null", "null"]], 0,
      "الرقم 1 يليه b، والنظر للأمام لا يستهلك b فلا يدخل في الناتج.",
      "The digit 1 is followed by b, and the lookahead does not consume b so it is not in the result."),
     Q("ماذا يحدث لـ <code>&quot;x&quot;.matchAll(/x/)</code>؟", "What happens with <code>&quot;x&quot;.matchAll(/x/)</code>?",
      [["يعيد مكرِّرًا بمطابقة واحدة", "It returns an iterator with one match"], ["يعيد null", "It returns null"], ["يرمي TypeError لغياب العلم g", "It throws a TypeError because the g flag is missing"], ["يعيد مصفوفة فارغة", "It returns an empty array"]], 2,
      "<code>matchAll</code> يشترط العلم <code>g</code> وإلا رمى <code>TypeError</code>.",
      "<code>matchAll</code> requires the <code>g</code> flag or it throws a <code>TypeError</code>.")]),

  "ajs-21": E(
    [dp("مرسل الأحداث والتحكم في الاشتراكات", "An event emitter and subscription control",
      [`نمط Observer يربط موضوعًا مباشرة بمراقبيه، أما Pub/Sub فيضع وسيطًا (قناة أو ناقل) فلا يعرف الناشر المشتركين. كلاهما يفكّ الاعتماد المباشر بين الأجزاء. وأبسط تنفيذ في JavaScript هو <code>Map</code> من اسم الحدث إلى <code>Set</code> من الدوال مع <code>on</code> و <code>off</code> و <code>emit</code>.`, C21,
        `تفاصيل تصنع الفرق: إرجاع دالة إلغاء الاشتراك من <code>on</code> يمنع نسيانها، ونسخ المجموعة قبل التكرار في <code>emit</code> يمنع الأخطاء حين يلغي معالج اشتراكه أثناء الإرسال. وأخطر مشكلة هي التسرب: مستمع يُسجَّل ولا يُزال يبقي كائنه حيًا عبر المرجع. وفي المتصفح يتوفر <code>EventTarget</code> و <code>CustomEvent</code> جاهزان.`],
      [`The Observer pattern links a subject directly to its observers, while Pub/Sub places a broker (a channel or bus) between them so the publisher does not know the subscribers. Both remove direct dependency between parts. The simplest JavaScript implementation is a <code>Map</code> from event name to a <code>Set</code> of functions with <code>on</code>, <code>off</code> and <code>emit</code>.`, C21,
        `Details that make a difference: returning an unsubscribe function from <code>on</code> prevents forgetting it, and copying the set before iterating in <code>emit</code> avoids bugs when a handler unsubscribes during dispatch. The most dangerous problem is the leak: a listener that is registered and never removed keeps its object alive through the reference. In the browser <code>EventTarget</code> and <code>CustomEvent</code> are available out of the box.`])],
    [iq("junior", "ما الفرق بين Observer و Pub/Sub؟", "What is the difference between Observer and Pub/Sub?",
        "في Observer يعرف الموضوع مراقبيه ويستدعيهم مباشرة. في Pub/Sub يتواصل الطرفان عبر وسيط (قناة) بأسماء أحداث فلا يعرف أحدهما الآخر، فيكون الفصل أقوى ويمكن أن يكون عبر عمليات أو خوادم.",
        "In Observer the subject knows its observers and calls them directly. In Pub/Sub the two sides communicate through a broker (a channel) with event names so neither knows the other, giving stronger decoupling that can even cross processes or servers."),
      iq("junior", "لماذا يجب إزالة مستمعي الأحداث؟", "Why must event listeners be removed?",
        "لأن المستمع المسجَّل يُبقي دالته وكل ما تلتقطه الإغلاقات حيًا طالما بقي الموضوع حيًا، فيتسرب كائن أو مكوّن لم يعد مستخدمًا ويُنفَّذ كودٌ على عنصر ميت. نزيله في دورة التنظيف أو نستخدم <code>AbortSignal</code> مع <code>addEventListener</code>.",
        "Because a registered listener keeps its function and everything its closure captures alive as long as the subject lives, so an unused object or component leaks and code runs for a dead element. Remove it in the cleanup step or use an <code>AbortSignal</code> with <code>addEventListener</code>."),
      iq("mid", "لماذا ننسخ المستمعين قبل التكرار داخل <code>emit</code>؟", "Why copy the listeners before iterating in <code>emit</code>?",
        "لأن معالجًا قد يستدعي <code>off</code> على نفسه أو يضيف مستمعًا أثناء الإرسال. تعديل <code>Set</code> أثناء تكراره قد يتخطى معالجات أو يكرر استدعاء المضاف حديثًا في الدورة نفسها، والنسخة تثبّت قائمة الدورة الحالية.",
        "Because a handler may call <code>off</code> on itself or add a listener during dispatch. Mutating a <code>Set</code> while iterating can skip handlers or call a newly added one in the same round, and the copy fixes the list for the current round."),
      iq("mid", "كيف تتعامل مع خطأ داخل أحد المعالجات؟", "How do you handle an error inside one of the handlers?",
        "إن رمى معالج استثناءً في حلقة <code>emit</code> فلن يُستدعى الباقون. نلتقط لكل معالج على حدة ونسجّل الخطأ أو نجمعه ونرميه بعد انتهاء الحلقة (كـ <code>AggregateError</code>)، ونقرر هل يؤثر على مرسل الحدث أم لا.",
        "If a handler throws inside the <code>emit</code> loop the remaining ones are not called. Catch per handler and log the error, or collect and throw it after the loop (as an <code>AggregateError</code>), and decide whether it should affect the emitter."),
      iq("senior", "ما مخاطر ناقل الأحداث العام في تطبيق كبير؟", "What are the risks of a global event bus in a large app?",
        "يخفي تدفق البيانات فيصعب تتبع من يرسل ومن يستقبل، وتظهر اعتماديات ضمنية على أسماء نصية، وتتراكم التسريبات، وقد تتولد حلقات أحداث لا نهائية. نخفف ذلك بأحداث مكتوبة الأنواع، ونطاقات صغيرة، وتوثيق العقود، وأدوات تتبع وقت التطوير، أو بالحالة المشتركة الصريحة حين يكون الاتصال أحادي المصدر.",
        "It hides data flow so it is hard to trace who sends and who receives, creates implicit dependencies on string names, accumulates leaks, and can produce infinite event loops. Mitigate with typed events, small scopes, documented contracts, development-time tracing, or explicit shared state when a single source of truth is needed.")],
    [mdw("Web/API/EventTarget", "EventTarget على MDN", "MDN: EventTarget"), mdw("Web/API/CustomEvent", "CustomEvent على MDN", "MDN: CustomEvent"), jsi("dispatch-events", "javascript.info: إرسال الأحداث المخصصة", "javascript.info: Dispatching custom events")],
    [Q("في الباعث أعلاه، ما الذي يحدث لو نادى معالج <code>off</code> على نفسه أثناء <code>emit</code> مع تكرار نسخة من المجموعة؟", "In the emitter above, what happens if a handler calls <code>off</code> on itself during <code>emit</code> while a copy of the set is iterated?",
      [["يُتخطى المعالج التالي", "The next handler is skipped"], ["تكمل الدورة الحالية لكل المعالجين ويُزال هذا لما بعدها", "The current round still reaches all handlers and this one is removed for later rounds"], ["يرمي خطأ", "It throws an error"], ["يتوقف الإرسال فورًا", "Dispatch stops immediately"]], 1,
      "النسخة تثبّت قائمة الدورة، والإزالة تؤثر على الإرسالات اللاحقة فقط.",
      "The copy fixes the list for the round, and the removal affects only later dispatches."),
     Q("ما سبب تسرب الذاكرة في <code>el.addEventListener(&quot;click&quot;, () =&gt; use(bigData))</code> ثم إزالة <code>el</code> من الصفحة؟", "What can cause a memory leak in <code>el.addEventListener(&quot;click&quot;, () =&gt; use(bigData))</code> after <code>el</code> is removed from the page?",
      [["لا يمكن حدوث تسرب هنا أبدًا", "No leak is possible here at all"], ["بقاء مرجع آخر إلى el (مثل مخزن عام) يُبقي المستمع و bigData حيين", "Another reference to el (such as a global store) keeps the listener and bigData alive"], ["المتصفح لا يجمع العناصر المزالة أبدًا", "The browser never collects removed elements"], ["الدوال السهمية لا تُجمع", "Arrow functions are never collected"]], 1,
      "المستمع يموت مع العنصر إن لم يبقَ مرجع قوي للعنصر، أما مرجع خارجي فيُبقيه ومعه الإغلاق.",
      "The listener dies with the element if no strong reference to the element remains, but an external reference keeps it, and the closure with it.")]),

  "ajs-22": E(
    [dp("قِس قبل أن تحسّن: التعقيد والتسريبات", "Measure before you optimize: complexity and leaks",
      [`أكبر المكاسب تأتي من تغيير التعقيد: البحث في مصفوفة بـ <code>includes</code> يكلّف <code>O(n)</code> لكل استدعاء فتصبح الحلقة <code>O(n^2)</code>، بينما <code>Set</code> و <code>Map</code> يعطيان بحثًا بمتوسط <code>O(1)</code>. وبناء نص بالتجميع في مصفوفة ثم <code>join</code> أو ببساطة <code>+=</code> (المحركات تحسّنها) أفضل من بنى مكلفة. لكن لا تحسّن قبل القياس.`, C22,
        `القياس بـ <code>performance.now()</code> و <code>performance.mark</code> وأداة Performance في المتصفح، ويُكرَّر القياس لأن الأول يتأثر بالتسخين. أما تسريبات الذاكرة فمصادرها المعتادة: مؤقتات ومستمعون منسيون، وإغلاقات تحتفظ ببيانات كبيرة، وذاكرات مؤقتة بلا حد، وعناصر DOM منفصلة لا تزال مرجعًا في متغير. نكتشفها بلقطات الذاكرة (Heap snapshots) ومقارنتها قبل وبعد العملية.`],
      [`The biggest wins come from changing complexity: searching an array with <code>includes</code> costs <code>O(n)</code> per call so the loop becomes <code>O(n^2)</code>, while <code>Set</code> and <code>Map</code> give an average <code>O(1)</code> lookup. Building a string by collecting into an array then <code>join</code>, or simply <code>+=</code> (engines optimize it), beats costly structures. But never optimize before measuring.`, C22,
        `Measure with <code>performance.now()</code>, <code>performance.mark</code> and the browser Performance tool, and repeat since the first run is affected by warm-up. The usual sources of memory leaks are forgotten timers and listeners, closures that hold big data, unbounded caches, and detached DOM elements still referenced by a variable. Find them with heap snapshots, comparing before and after the operation.`])],
    [iq("junior", "لماذا لا نحسّن الأداء قبل القياس؟", "Why not optimize before measuring?",
        "لأن الاختناق الفعلي غالبًا ليس حيث نظن، والتحسين المبكر يعقّد الكود دون فائدة. نقيس لنجد النقطة الأبطأ، نحسّنها، ثم نقيس ثانية لنتأكد أن التحسن حقيقي وبحجم يستحق التعقيد.",
        "Because the real bottleneck is often not where we think, and early optimization complicates code for nothing. We measure to find the slowest point, optimize it, then measure again to confirm the gain is real and worth the complexity."),
      iq("junior", "ما التعقيد الزمني لـ <code>arr.includes(x)</code> داخل حلقة <code>filter</code>؟", "What is the time complexity of <code>arr.includes(x)</code> inside a <code>filter</code> loop?",
        "<code>O(n^2)</code>، لأن <code>includes</code> يمسح المصفوفة في كل دورة. نحوّل المصفوفة المرجعية إلى <code>Set</code> مرة واحدة فيصبح كل بحث <code>O(1)</code> تقريبًا والمجموع <code>O(n)</code>.",
        "<code>O(n^2)</code>, since <code>includes</code> scans the array on each iteration. Convert the reference array into a <code>Set</code> once so each lookup is about <code>O(1)</code> and the total is <code>O(n)</code>."),
      iq("mid", "ما أشهر مصادر تسرب الذاكرة في JavaScript؟", "What are the most common memory leak sources in JavaScript?",
        "مستمعو أحداث ومؤقتات (<code>setInterval</code>) لم تُزل، ومتغيرات عامة غير مقصودة، وإغلاقات تحتفظ ببيانات كبيرة، وذاكرات مؤقتة بلا حد، وعقد DOM منفصلة لا تزال مُشار إليها، و <code>Map</code> بمفاتيح كائنات بدل <code>WeakMap</code>.",
        "Event listeners and timers (<code>setInterval</code>) that were not removed, accidental globals, closures holding big data, unbounded caches, detached DOM nodes that are still referenced, and a <code>Map</code> with object keys instead of a <code>WeakMap</code>."),
      iq("mid", "كيف تشخّص تسرب ذاكرة في المتصفح؟", "How do you diagnose a memory leak in the browser?",
        "نأخذ لقطة Heap قبل تنفيذ العملية المشبوهة عدة مرات وبعدها (مع فرض جمع المهملات)، ونقارن الكائنات التي زادت، ونفحص مسار الاحتفاظ (Retainers) لنرى ما يُبقيها حية. كما يفيد مخطط Memory timeline لرؤية نمو لا ينخفض.",
        "Take a heap snapshot before running the suspect operation several times and after it (forcing garbage collection), compare the objects that grew, and inspect the retainers path to see what keeps them alive. A memory timeline also helps spot growth that never drops."),
      iq("senior", "كيف تتعامل مع حساب ثقيل يجمّد الواجهة؟", "How do you deal with heavy computation that freezes the UI?",
        "ننقله إلى Web Worker (مع نقل <code>ArrayBuffer</code> بدل نسخها)، أو نقسمه إلى دفعات تتخللها فرصة للمتصفح، أو نحسّن الخوارزمية، أو نحمّل ونحسب كسولًا. ونقيس بمؤشرات مثل INP و Long Tasks لنثبت التحسن على أجهزة ضعيفة لا على جهاز التطوير فقط.",
        "Move it to a Web Worker (transferring <code>ArrayBuffer</code> instead of copying), or split it into batches with chances for the browser to run, or improve the algorithm, or load and compute lazily. Measure with metrics like INP and Long Tasks to prove the gain on low-end devices, not only on the development machine.")],
    [mdw("Web/API/Performance/now", "performance.now على MDN", "MDN: performance.now"), mdw("Web/JavaScript/Memory_management", "إدارة الذاكرة على MDN", "MDN: Memory management"), mdw("Web/API/Web_Workers_API", "واجهة Web Workers على MDN", "MDN: Web Workers API")],
    [Q("أي تغيير يخفض أكثر تعقيد <code>a.filter(x =&gt; b.includes(x))</code> عندما يكون كل من a و b كبيرًا؟", "Which change most reduces the complexity of <code>a.filter(x =&gt; b.includes(x))</code> when both a and b are large?",
      [["استبدال filter بحلقة for", "Replace filter with a for loop"], ["إنشاء Set من b مرة واحدة واستخدام has", "Build a Set from b once and use has"], ["استخدام some بدل includes", "Use some instead of includes"], ["ترتيب a أولًا", "Sort a first"]], 1,
      "يتحول البحث من <code>O(m)</code> إلى متوسط <code>O(1)</code> فيصبح الكل <code>O(n + m)</code>.",
      "Lookup goes from <code>O(m)</code> to average <code>O(1)</code>, making the whole thing <code>O(n + m)</code>."),
     Q("أي حالة لا تسبب تسرب ذاكرة عادةً؟", "Which case does not usually cause a memory leak?",
      [["<code>setInterval</code> يلتقط مكونًا ولا يُمسح أبدًا", "<code>setInterval</code> captures a component and is never cleared"], ["ذاكرة مؤقتة <code>Map</code> بلا حد", "An unbounded <code>Map</code> cache"], ["متغير محلي يخرج من النطاق بعد انتهاء الدالة", "A local variable that goes out of scope when the function ends"], ["عنصر DOM منفصل محفوظ في مصفوفة عامة", "A detached DOM element kept in a global array"]], 2,
      "المتغير المحلي غير الملتقَط بإغلاق لا يملك مرجعًا يبقيه، فيُجمع تلقائيًا.",
      "A local variable not captured by a closure has no reference keeping it, so it is collected automatically.")]),
};
