// Programming-track labs. Each: { title, intro, build(host, ctx) }.  ctx = { lang, doc, L, h, done }.
import { kit, stepper } from "./kit.js";
import { sortGame, orderGame } from "./games.js";
import { tokenize, parse, run, label, depth, MiniError } from "./mini.js";

const P = (ar, en) => ({ ar, en });

/* ---------- code tracer: steps = [line, vars, out, ar, en] ---------- */
const trace = (title, intro, code, rows) => ({ title, intro, build(host, ctx) {
  const { H } = kit(ctx);
  stepper(ctx, host, { steps: rows.map(([line, vars, out, ar, en], i) => ({ title: P(`السطر ${line + 1}`, `Line ${line + 1}`), text: P(ar, en), line, vars, out })),
    render(stage, s) {
      const pre = H("pre", { class: "fx-code", dir: "ltr" }); code.forEach((l, i) => pre.append(H("span", { class: "fx-ln" + (i === s.line ? " on" : "") }, l + "\n")));
      const vars = H("div", { class: "fx-vars", dir: "ltr" }, Object.keys(s.vars).length ? Object.entries(s.vars).map(([k, v]) => H("span", { class: "fx-var" }, H("small", {}, k), H("b", {}, String(v)))) : H("em", {}, ctx.lang === "en" ? "(no variables yet)" : "(لا متغيرات بعد)"));
      stage.append(pre, vars); if (s.out) stage.append(H("div", { class: "fx-outline", dir: "ltr" }, "▸ " + s.out));
    } });
} });

const T_RUN = trace(P("تتبّع تنفيذ البرنامج سطرًا بسطر", "Trace a program line by line"), P("اضغط «التالي» وراقب السطر المنفَّذ وقيم المتغيرات. الكمبيوتر ينفّذ تعليمة واحدة في كل مرة.", "Press Next and watch the running line and the variable values. The computer runs one instruction at a time."),
  ["let a = 2;", "let b = 3;", "let sum = a + b;", "console.log(sum);"],
  [[0, {}, "", "ننشئ المتغير a ونضع فيه 2.", "Create a and store 2."], [1, { a: 2 }, "", "ننشئ b بقيمة 3.", "Create b with 3."], [2, { a: 2, b: 3 }, "", "نحسب a + b (= 5) ونخزّنه في sum.", "Compute a + b (= 5) and store it in sum."], [3, { a: 2, b: 3, sum: 5 }, "5", "نطبع قيمة sum على الشاشة.", "Print sum to the screen."]]);
const T_VARS = trace(P("المتغيرات تتغير مع الزمن", "Variables change over time"), P("المتغير صندوق باسم؛ يمكن أن تتغير قيمته. تتبّع score.", "A variable is a named box whose value can change. Follow score."),
  ["let score = 0;", "score = score + 10;", "score = score * 2;", 'let name = "Sara";', "console.log(name, score);"],
  [[0, { score: 0 }, "", "score تبدأ بصفر.", "score starts at 0."], [1, { score: 10 }, "", "نقرأ القيمة القديمة (0) ونضيف 10 ثم نكتب النتيجة.", "Read the old value (0), add 10, write it back."], [2, { score: 20 }, "", "نضاعف القيمة الحالية.", "Double the current value."], [3, { score: 20, name: "Sara" }, "", "متغير نصي جديد.", "A new text variable."], [4, { score: 20, name: "Sara" }, "Sara 20", "نطبع القيمتين.", "Print both values."]]);
const T_IF = trace(P("الشرط: أي فرع سيُنفَّذ؟", "Conditions: which branch runs?"), P("لاحظ أن أحد الفرعين فقط يُنفَّذ. السطر المتخطّى لا يعمل أبدًا.", "Only one branch runs. The skipped line never executes."),
  ["let age = 17;", "if (age >= 18) {", '  console.log("adult");', "} else {", '  console.log("minor");', "}"],
  [[0, { age: 17 }, "", "age = 17.", "age = 17."], [1, { age: 17 }, "", "هل 17 >= 18؟ لا (false)، فنقفز إلى else.", "Is 17 >= 18? No (false), so jump to else."], [4, { age: 17 }, "minor", "نفّذنا فرع else فقط.", "Only the else branch ran."]]);
const T_LOOP = trace(P("الحلقة: التكرار خطوة بخطوة", "Loops: repetition step by step"), P("الحلقة تعيد نفس الكتلة حتى يصبح الشرط خاطئًا. تتبّع i و total.", "A loop repeats the same block until the condition turns false. Follow i and total."),
  ["let total = 0;", "for (let i = 1; i <= 3; i++) {", "  total = total + i;", "}", "console.log(total);"],
  [[0, { total: 0 }, "", "المجموع يبدأ من 0.", "The sum starts at 0."], [1, { total: 0, i: 1 }, "", "i = 1 والشرط i <= 3 صحيح.", "i = 1 and i <= 3 is true."], [2, { total: 1, i: 1 }, "", "total = 0 + 1.", "total = 0 + 1."], [1, { total: 1, i: 2 }, "", "i++ ثم نفحص الشرط: 2 <= 3.", "i++ then check: 2 <= 3."], [2, { total: 3, i: 2 }, "", "total = 1 + 2.", "total = 1 + 2."], [1, { total: 3, i: 3 }, "", "i = 3، ما زال الشرط صحيحًا.", "i = 3, still true."], [2, { total: 6, i: 3 }, "", "total = 3 + 3.", "total = 3 + 3."], [4, { total: 6 }, "6", "i = 4 فيفشل الشرط وتنتهي الحلقة. نطبع 6.", "i = 4 fails the condition; the loop ends. Print 6."]]);
const T_FUNC = trace(P("استدعاء دالة وعودتها بقيمة", "Calling a function and returning a value"), P("عند الاستدعاء ينتقل التنفيذ إلى جسم الدالة ثم يعود بالنتيجة.", "A call jumps into the function body, then comes back with the result."),
  ["function double(n) {", "  return n * 2;", "}", "let r = double(4);", "console.log(r);"],
  [[3, {}, "", "نستدعي double ونمرّر 4.", "Call double and pass 4."], [1, { n: 4 }, "", "داخل الدالة n = 4 فنحسب 4 * 2.", "Inside the function n = 4, so compute 4 * 2."], [3, { r: 8 }, "", "عادت القيمة 8 وخُزّنت في r.", "The value 8 came back and was stored in r."], [4, { r: 8 }, "8", "نطبع r.", "Print r."]]);
const T_PARAM = trace(P("المعاملات والوسائط", "Parameters and arguments"), P("المعامل اسم في تعريف الدالة، والوسيط قيمة تمرّرها عند الاستدعاء.", "A parameter is a name in the definition; an argument is the value you pass in the call."),
  ["function greet(name, times) {", "  return name.repeat(times);", "}", 'greet("ha", 3);'],
  [[3, {}, "", 'الوسيطان: "ha" و3.', 'The arguments: "ha" and 3.'], [0, { name: "ha", times: 3 }, "", 'ربطنا المعاملين: name = "ha" و times = 3.', 'Bound the parameters: name = "ha", times = 3.'], [1, { name: "ha", times: 3 }, "hahaha", 'تكرار "ha" ثلاث مرات.', 'Repeat "ha" three times.']]);
const T_SCOPE = trace(P("النطاق: x الداخلية ≠ x الخارجية", "Scope: inner x ≠ outer x"), P("المتغير داخل الدالة محلي. تغييره لا يمس المتغير الخارجي المختلف.", "A variable inside a function is local. Changing it never touches the outer one."),
  ["let x = 1;", "function f() {", "  let x = 2;", "  console.log(x);", "}", "f();", "console.log(x);"],
  [[0, { "x (global)": 1 }, "", "x عامّة = 1.", "Global x = 1."], [5, { "x (global)": 1 }, "", "نستدعي f.", "Call f."], [2, { "x (global)": 1, "x (local)": 2 }, "", "x جديدة محلية داخل f.", "A new local x inside f."], [3, { "x (global)": 1, "x (local)": 2 }, "2", "نطبع المحلية.", "Print the local one."], [6, { "x (global)": 1 }, "1", "خرجنا من f واختفت المحلية؛ نطبع العامّة.", "We left f, the local x is gone; print the global one."]]);
const T_ARR = trace(P("المصفوفة: عناصر وفهارس", "Arrays: items and indexes"), P("الفهرس يبدأ من 0. push يضيف في النهاية.", "Indexes start at 0. push adds at the end."),
  ["let a = [10, 20, 30];", "a.push(40);", "console.log(a[0]);", "console.log(a.length);"],
  [[0, { a: "[10, 20, 30]" }, "", "مصفوفة بثلاثة عناصر (الفهارس 0 و1 و2).", "Three items (indexes 0, 1, 2)."], [1, { a: "[10, 20, 30, 40]" }, "", "push تضيف 40 في النهاية.", "push appends 40."], [2, { a: "[10, 20, 30, 40]" }, "10", "a[0] هو العنصر الأول.", "a[0] is the first item."], [3, { a: "[10, 20, 30, 40]" }, "4", "الطول 4 (آخر فهرس = 3).", "Length is 4 (last index = 3)."]]);
const T_OBJ = trace(P("الكائن: مفاتيح وقيم", "Objects: keys and values"), P("الكائن يجمع بيانات مترابطة تحت أسماء.", "An object groups related data under names."),
  ['let user = { name: "Ali", age: 20 };', "user.age = 21;", "user.city = 'Cairo';", "console.log(user.name, user.age);"],
  [[0, { user: '{name:"Ali", age:20}' }, "", "كائن بخاصيتين.", "An object with two properties."], [1, { user: '{name:"Ali", age:21}' }, "", "تعديل قيمة خاصية موجودة.", "Update an existing property."], [2, { user: '{name:"Ali", age:21, city:"Cairo"}' }, "", "إضافة خاصية جديدة.", "Add a new property."], [3, { user: "…" }, "Ali 21", "قراءة خاصيتين.", "Read two properties."]]);

/* ---------- expression lab (uses the safe mini evaluator) ---------- */
const exprTasks = [
  { ar: "اكتب تعبيرًا ناتجه 14 (استخدم عملية حسابية)", en: "Write an expression that gives 14 (use an operator)", ok: (v) => v === 14 },
  { ar: "اكتب تعبيرًا ناتجه true باستخدام مقارنة", en: "Write an expression that gives true using a comparison", ok: (v) => v === true },
  { ar: 'اكتب تعبيرًا ناتجه النص "ab" (ادمج نصين)', en: 'Write an expression that gives the text "ab" (join two strings)', ok: (v) => v === "ab" },
];
const EXPR = { title: P("حاسبة التعابير: العوامل والأولويات", "Expression calculator: operators and precedence"), intro: P("اكتب تعبيرًا وشاهد ناتجه. جرّب 2 + 3 * 4 ثم (2 + 3) * 4. أنجز المهام الثلاث. المحرك داخل الصفحة ولا يستخدم eval.", "Type an expression and see its result. Try 2 + 3 * 4 then (2 + 3) * 4. Finish the three tasks. The engine runs in the page and never uses eval."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const okd = new Set(); const inp = H("input", { class: "fx-input", dir: "ltr", value: "2 + 3 * 4", "aria-label": T("تعبير", "Expression") }), out = H("div", { class: "fx-outline", dir: "ltr" });
    const list = H("ul", { class: "fx-tasks" }, exprTasks.map((t, i) => H("li", { "data-t": i }, ctx.L(t))));
    const upd = () => { const s = inp.value; try { const ast = parse(tokenize(s)); const v = run(s); out.textContent = "= " + (typeof v === "string" ? `"${v}"` : String(v)); out.className = "fx-outline"; if (ast.k !== "num" && ast.k !== "str" && ast.k !== "bool") exprTasks.forEach((t, i) => { if (t.ok(v)) { okd.add(i); list.children[i].classList.add("ok"); } }); if (okd.size === exprTasks.length) ctx.done(); } catch (e) { out.textContent = "✗ " + e.message; out.className = "fx-outline err"; } };
    inp.addEventListener("input", upd); host.append(inp, out, list, H("p", { class: "fx-hint", dir: "ltr" }, "+ - * / % **   == != < > <= >=   && || !")); upd();
  } };

/* ---------- tokenizer / parser labs ---------- */
const TOK = { title: P("المحلل المعجمي: النص إلى رموز", "Tokenizer: text to tokens"), intro: P("المحلل المعجمي يقطّع النص إلى رموز (أرقام، أسماء، عوامل). عدّل التعبير وشاهد الرموز. الهدف: أنتج 7 رموز أو أكثر.", "The tokenizer slices text into tokens (numbers, names, operators). Edit the expression and watch. Goal: produce 7 or more tokens."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const inp = H("input", { class: "fx-input", dir: "ltr", value: "x = 3 + 4", "aria-label": T("نص", "Source") }), out = H("div", { class: "fx-tokens", dir: "ltr" }); let edited = false;
    const upd = () => { out.textContent = ""; try { const t = tokenize(inp.value); t.forEach((k) => out.append(H("span", { class: "fx-tok t-" + k.t }, H("small", {}, k.t), H("b", {}, k.v)))); if (edited && t.length >= 7) ctx.done(); } catch (e) { out.append(H("span", { class: "fx-tok err" }, "✗ " + e.message)); } };
    inp.addEventListener("input", () => { edited = true; upd(); }); host.append(inp, out); upd();
  } };
const treeNode = (H, n) => H("li", {}, H("span", { class: "fx-node" }, label(n)), n.k === "bin" ? H("ul", {}, treeNode(H, n.l), treeNode(H, n.r)) : n.k === "un" ? H("ul", {}, treeNode(H, n.e)) : null);
const AST = (title) => ({ title, intro: P("المحلل النحوي يحوّل الرموز إلى شجرة تعبّر عن الأولويات. جرّب 1 + 2 * 3 ثم أضف أقواسًا. جرّب أيضًا كسر الصياغة (مثل 1 + ) ثم أصلحها.", "The parser turns tokens into a tree that encodes precedence. Try 1 + 2 * 3, then add parentheses. Also break it (like 1 + ) and then fix it."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const inp = H("input", { class: "fx-input", dir: "ltr", value: "1 + 2 * 3", "aria-label": T("تعبير", "Expression") }), out = H("div", { class: "fx-tree", dir: "ltr" }), res = H("div", { class: "fx-outline", dir: "ltr" }); let sawErr = false, deep = false;
    const upd = () => { out.textContent = ""; try { const ast = parse(tokenize(inp.value)); out.append(H("ul", {}, treeNode(H, ast))); let v = ""; try { v = "= " + run(inp.value); } catch (e) { v = "✗ " + e.message; } res.textContent = v; res.className = "fx-outline"; if (depth(ast) >= 4) deep = true; if (deep && sawErr) ctx.done(); } catch (e) { sawErr = true; out.append(H("div", { class: "fx-tok err" }, "✗ " + (e instanceof MiniError ? e.message : String(e)))); res.textContent = ""; } };
    inp.addEventListener("input", upd); host.append(inp, out, res, H("p", { class: "fx-hint" }, T("الهدف: ابنِ شجرة بعمق 4 على الأقل، وواجه خطأ صياغة مرة واحدة على الأقل.", "Goal: build a tree at least 4 levels deep, and hit a syntax error at least once."))); upd();
  } });

/* ---------- recursion call stack ---------- */
const frames = (n) => { const out = [{ stack: [], note: P("نستدعي fact(4).", "Call fact(4).") }]; for (let k = 4; k >= 1; k--) out.push({ stack: Array.from({ length: 5 - k }, (_, i) => `fact(${4 - i})`), note: P(`fact(${k}) تنتظر fact(${k - 1})${k === 1 ? " — لا، هذه حالة الأساس: ترجع 1." : "."}`, `fact(${k}) waits for fact(${k - 1})${k === 1 ? " — no, this is the base case: it returns 1." : "."}`) }); let acc = 1; for (let k = 2; k <= 4; k++) { acc *= k; out.push({ stack: Array.from({ length: 5 - k }, (_, i) => `fact(${4 - i})`), note: P(`fact(${k}) = ${k} * ${acc / k} = ${acc} وتُزال من المكدّس.`, `fact(${k}) = ${k} * ${acc / k} = ${acc}, then it is popped off the stack.`) }); } return out; };
const REC = { title: P("مكدّس الاستدعاءات في الدالة التراجعية", "The call stack of a recursive function"), intro: P("الدالة fact(n) = n * fact(n-1) وحالة الأساس fact(1) = 1. شاهد كيف يكبر المكدّس ثم ينكمش.", "fact(n) = n * fact(n-1) with the base case fact(1) = 1. Watch the stack grow, then shrink."),
  build(host, ctx) { const { H } = kit(ctx);
    stepper(ctx, host, { steps: frames().map((f, i) => ({ title: P(`خطوة ${i + 1}`, `Step ${i + 1}`), text: f.note, stack: f.stack })),
      render(stage, s) { const st = H("div", { class: "fx-stack", dir: "ltr" }); [...s.stack].reverse().forEach((x, i) => st.append(H("div", { class: "fx-frame" + (i === 0 ? " top" : "") }, x))); if (!s.stack.length) st.append(H("em", {}, ctx.lang === "en" ? "(empty stack)" : "(المكدّس فارغ)")); stage.append(st); } }); } };

/* ---------- stack & queue ---------- */
const DS = { title: P("Stack وQueue بيديك", "Stack and Queue, by hand"), intro: P("المكدّس: آخر داخل أول خارج (LIFO). الطابور: أول داخل أول خارج (FIFO). أضف 3 عناصر لكل منهما ثم أخرجها وقارن الترتيب.", "Stack: last in, first out (LIFO). Queue: first in, first out (FIFO). Add 3 items to each, then remove them and compare the order."),
  build(host, ctx) {
    const { H, btn, T } = kit(ctx); const st = [], q = []; let n = 0, popped = 0, deq = 0; const log = H("p", { class: "fx-cap", "aria-live": "polite" });
    const sv = H("div", { class: "fx-stack", dir: "ltr" }), qv = H("div", { class: "fx-queue", dir: "ltr" });
    const paint = () => { sv.textContent = ""; [...st].reverse().forEach((x, i) => sv.append(H("div", { class: "fx-frame" + (i === 0 ? " top" : "") }, x))); qv.textContent = ""; q.forEach((x) => qv.append(H("span", { class: "fx-frame" }, x))); if (popped >= 3 && deq >= 3) ctx.done(); };
    host.append(H("div", { class: "fx-cols" },
      H("div", {}, H("strong", {}, "Stack"), sv, H("div", { class: "fx-row" }, btn("push", () => { st.push("#" + ++n); log.textContent = T("push: أُضيف للقمة.", "push: added on top."); paint(); }), btn("pop", () => { if (!st.length) { log.textContent = T("المكدّس فارغ!", "Stack is empty!"); return; } const x = st.pop(); log.textContent = T(`pop أخرج ${x} (آخر عنصر أُضيف).`, `pop removed ${x} (the last one added).`); popped++; paint(); }))),
      H("div", {}, H("strong", {}, "Queue"), qv, H("div", { class: "fx-row" }, btn("enqueue", () => { q.push("#" + ++n); log.textContent = T("enqueue: أُضيف للنهاية.", "enqueue: added at the back."); paint(); }), btn("dequeue", () => { if (!q.length) { log.textContent = T("الطابور فارغ!", "Queue is empty!"); return; } const x = q.shift(); log.textContent = T(`dequeue أخرج ${x} (أقدم عنصر).`, `dequeue removed ${x} (the oldest).`); deq++; paint(); })))), log); paint();
  } };

/* ---------- Big-O ---------- */
const BIGO = { title: P("Big-O: كيف يكبر العمل مع حجم المدخلات", "Big-O: how work grows with input size"), intro: P("حرّك n وراقب عدد العمليات التقريبي لكل فئة. الهدف: اجعل n = 1000 أو أكثر وانظر الفرق الهائل بين O(n) وO(n²).", "Move n and watch the approximate operation count for each class. Goal: set n to 1000 or more and see the gap between O(n) and O(n²)."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const rng = H("input", { type: "range", min: "1", max: "1000", value: "10", "aria-label": "n" }), nv = H("b", { dir: "ltr" }, "10"), box = H("div", { class: "fx-bigo", dir: "ltr" });
    const cls = [["O(1)", () => 1], ["O(log n)", (n) => Math.log2(n)], ["O(n)", (n) => n], ["O(n log n)", (n) => n * Math.log2(Math.max(n, 2))], ["O(n²)", (n) => n * n]];
    const upd = () => { const n = +rng.value; nv.textContent = n; box.textContent = ""; const max = Math.log10(n * n + 10); cls.forEach(([name, f]) => { const v = Math.max(1, Math.round(f(n))); box.append(H("div", { class: "fx-brow" }, H("span", {}, name), H("i", { style: `width:${Math.max(2, Math.log10(v + 1) / max * 100)}%` }), H("code", {}, v.toLocaleString("en")))); }); if (n >= 1000) ctx.done(); };
    rng.addEventListener("input", upd); host.append(H("label", { class: "fx-lbl" }, "n = ", nv, rng), box, H("p", { class: "fx-hint" }, T("الأعمدة بمقياس لوغاريتمي كي تتسع كلها، فالفرق الحقيقي أكبر بكثير.", "Bars use a log scale so they all fit; the real gap is far larger."))); upd();
  } };

/* ---------- debugging ---------- */
const bug = (title, intro, puzzles) => ({ title, intro, build(host, ctx) {
  const { H, btn, T } = kit(ctx); let k = 0, solved = 0; const box = H("div", {}), msg = H("p", { class: "fx-cap", "aria-live": "polite" });
  const show = () => { box.textContent = ""; if (k >= puzzles.length) { msg.textContent = "🎉 " + T("وجدت كل الأخطاء!", "You found every bug!"); ctx.done(); return; } const p = puzzles[k]; box.append(H("p", {}, ctx.L(p.q)), H("div", { class: "fx-lines", dir: "ltr" }, p.code.map((l, i) => H("button", { type: "button", class: "fx-line", on: { click: (e) => { if (i === p.bug) { e.currentTarget.classList.add("ok"); msg.textContent = "✓ " + ctx.L(p.why); solved++; k++; box.append(btn(T("المسألة التالية ←", "Next puzzle →"), show, "is-primary")); box.querySelectorAll(".fx-line").forEach((b) => (b.disabled = true)); } else { e.currentTarget.classList.add("bad"); msg.textContent = T("ليس هذا السطر. اقرأ ما يفعله كل سطر.", "Not this line. Read what each line does."); } } } }, H("small", {}, String(i + 1)), H("code", {}, l))))); };
  host.append(box, msg); show();
} });
const BUG_ST = bug(P("صيّاد الأخطاء: أين الخلل؟", "Bug hunter: where is the fault?"), P("اضغط على السطر الذي فيه الخطأ. ثلاث مسائل.", "Click the line that contains the bug. Three puzzles."), [
  { q: P("الدالة يجب أن تجمع رقمين لكن ترجع قيمة خاطئة.", "The function should add two numbers but returns the wrong value."), code: ["function add(a, b) {", "  return a - b;", "}", "console.log(add(2, 3));"], bug: 1, why: P("استُخدم - بدل +.", "Used - instead of +.") },
  { q: P("الحلقة يجب أن تطبع 1 إلى 3 لكنها لا تنتهي أبدًا.", "The loop should print 1 to 3 but never ends."), code: ["let i = 1;", "while (i <= 3) {", "  console.log(i);", "}"], bug: 2, why: P("لا شيء يزيد i، فيبقى الشرط صحيحًا دائمًا. ينقص السطر i++.", "Nothing increments i, so the condition stays true forever. The line i++ is missing.") },
  { q: P("نريد طباعة «بالغ» لمن عمره 18 فأكثر، لكن من عمره 18 لا يُطبع له شيء.", "We want to print 'adult' for ages 18 and up, but 18 prints nothing."), code: ["let age = 18;", "if (age > 18) {", '  console.log("adult");', "}"], bug: 1, why: P("الصحيح >= لا >: الحدّ نفسه (18) يجب أن يُحتسب.", "It should be >=, not >: the boundary (18) must count.") },
]);
const BUG_SYN = bug(P("أخطاء الصياغة: اعثر على الخطأ النحوي", "Syntax errors: find the syntax mistake"), P("المفسّر يتوقف عند أول خطأ صياغة. أي سطر هو المخالف؟", "The interpreter stops at the first syntax error. Which line breaks the rules?"), [
  { q: P("قوس غير مغلق.", "An unclosed bracket."), code: ["let total = (2 + 3;", "console.log(total);"], bug: 0, why: P("القوس ( لم يُغلق بـ ).", "The ( is never closed by ).") },
  { q: P("علامة اقتباس ناقصة.", "A missing quote."), code: ['let name = "Sara;', "console.log(name);"], bug: 0, why: P("النص بدأ بعلامة اقتباس ولم يُغلق.", "The string opens a quote and never closes it.") },
  { q: P("كلمة محجوزة بدل اسم متغير.", "A reserved word used as a variable name."), code: ["let count = 1;", "let let = 2;", "console.log(count);"], bug: 1, why: P("let كلمة محجوزة لا تصلح اسمًا.", "let is a reserved word and cannot be a name.") },
]);

/* ---------- registry ---------- */
const sorter = (title, intro, cats, items) => ({ title, intro, build: (host, ctx) => sortGame(host, ctx, cats, items) });
const order = (title, intro, items) => ({ title, intro, build: (host, ctx) => orderGame(host, ctx, items) });

export const PRG = {
  "prg-01": order(P("رتّب خطوات تحويل فكرة إلى برنامج", "Order the steps from idea to program"), P("اختر الخطوات بترتيبها الصحيح.", "Pick the steps in the right order."), [P("حدّد المشكلة", "Define the problem"), P("اكتب خطوات الحل", "Write the solution steps"), P("حوّلها إلى كود", "Turn it into code"), P("شغّل البرنامج", "Run the program"), P("اختبر وأصلح الأخطاء", "Test and fix bugs")]),
  "prg-02": T_RUN,
  "prg-03": order(P("تفكير برمجي: حلّ مسألة بالتجزئة", "Computational thinking: break a problem down"), P("رتّب خطوات إعداد كوب شاي كخوارزمية.", "Order the steps for making tea as an algorithm."), [P("اغلِ الماء", "Boil the water"), P("ضع كيس الشاي في الكوب", "Put the tea bag in the cup"), P("اسكب الماء الساخن", "Pour in the hot water"), P("انتظر دقيقتين", "Wait two minutes"), P("أخرج الكيس وأضف السكر", "Remove the bag and add sugar")]),
  "prg-04": order(P("خوارزمية: أكبر رقم في قائمة", "Algorithm: the largest number in a list"), P("رتّب خطوات البحث عن أكبر رقم.", "Order the steps for finding the largest number."), [P("افترض أن أول عنصر هو الأكبر", "Assume the first item is the largest"), P("انتقل إلى العنصر التالي", "Move to the next item"), P("إن كان أكبر من الأكبر الحالي فاستبدله", "If it is larger than the current largest, replace it"), P("كرّر حتى نهاية القائمة", "Repeat until the list ends"), P("أرجع الأكبر", "Return the largest")]),
  "prg-05": sorter(P("صنّف لغات البرمجة حسب استخدامها الشائع", "Sort languages by typical use"), P("اختر المجال الأقرب لكل لغة.", "Pick the closest field for each language."), [["web", P("الويب", "Web")], ["sys", P("برمجة النظم", "Systems")], ["data", P("البيانات", "Data")]], [[P("JavaScript", "JavaScript"), "web"], [P("PHP", "PHP"), "web"], [P("C", "C"), "sys"], [P("Rust", "Rust"), "sys"], [P("SQL", "SQL"), "data"], [P("R", "R"), "data"]]),
  "prg-06": BUG_SYN,
  "prg-07": T_VARS,
  "prg-08": sorter(P("صنّف القيم حسب نوع البيانات", "Sort values by data type"), P("لكل قيمة، اختر نوعها.", "Pick the type of each value."), [["num", P("رقم", "Number")], ["str", P("نص", "String")], ["bool", P("منطقي", "Boolean")]], [[P("42", "42"), "num"], [P('"42"', '"42"'), "str"], [P("3.14", "3.14"), "num"], [P("true", "true"), "bool"], [P('"hello"', '"hello"'), "str"], [P("5 > 2", "5 > 2"), "bool"]]),
  "prg-09": EXPR,
  "prg-10": T_IF, "prg-11": T_LOOP, "prg-12": T_FUNC, "prg-13": T_PARAM, "prg-14": T_SCOPE, "prg-15": T_ARR, "prg-16": T_OBJ,
  "prg-17": BUG_ST,
  "prg-18": order(P("حلّ المشكلات: ترتيب منهجي", "Problem solving: a method"), P("رتّب مراحل حل أي مشكلة برمجية.", "Order the stages of solving any programming problem."), [P("افهم المطلوب والمدخلات والمخرجات", "Understand the goal, inputs and outputs"), P("قسّم المشكلة إلى أجزاء صغيرة", "Split it into small parts"), P("خطّط الحل قبل كتابة الكود", "Plan the solution before coding"), P("نفّذ جزءًا جزءًا", "Implement part by part"), P("اختبر بحالات عادية وحدّية", "Test normal and edge cases")]),
  "prg-19": order(P("دورة عمل Git الأساسية", "The basic Git workflow"), P("رتّب أوامر Git لحفظ تغييراتك ومشاركتها.", "Order the Git commands to save and share your work."), [P("git init  — أنشئ المستودع", "git init — create the repository"), P("عدّل الملفات", "Edit your files"), P("git add .  — جهّز التغييرات", "git add . — stage the changes"), P('git commit -m "msg"  — احفظ لقطة', 'git commit -m "msg" — save a snapshot'), P("git push  — شارك على السيرفر", "git push — share to the server")]),
  "prg-21": REC,
  "prg-22": DS,
  "prg-23": BIGO,
  "prg-24": sorter(P("صنّف الأساليب حسب النموذج البرمجي", "Sort ideas by programming paradigm"), P("اختر النموذج الأنسب لكل وصف.", "Pick the paradigm that fits each description."), [["proc", P("إجرائي", "Procedural")], ["oop", P("كائني", "Object-oriented")], ["fn", P("وظيفي", "Functional")]], [[P("سلسلة تعليمات تُنفَّذ بالترتيب", "A sequence of instructions run in order"), "proc"], [P("كائنات تجمع الحالة والسلوك", "Objects bundling state and behaviour"), "oop"], [P("دوال نقية بلا آثار جانبية", "Pure functions without side effects"), "fn"], [P("وراثة بين الأصناف", "Inheritance between classes"), "oop"], [P("تمرير الدوال كقيم", "Passing functions as values"), "fn"], [P("دوال تستدعي بعضها خطوة بخطوة", "Functions calling each other step by step"), "proc"]]),
  "prg-25": sorter(P("المترجم أم المفسّر؟", "Compiler or interpreter?"), P("اختر الأداة التي يصفها كل سطر.", "Pick the tool each line describes."), [["c", P("المترجم", "Compiler")], ["i", P("المفسّر", "Interpreter")]], [[P("يترجم البرنامج كله قبل التشغيل", "Translates the whole program before running"), "c"], [P("ينفّذ سطرًا بسطر أثناء القراءة", "Runs line by line while reading"), "i"], [P("ينتج ملفًا تنفيذيًا مستقلًا", "Produces a standalone executable"), "c"], [P("قد تظهر الأخطاء أثناء التشغيل في منتصف البرنامج", "Errors may surface mid-run"), "i"]]),
  "prg-26": TOK,
  "prg-27": AST(P("المحلل النحوي: من الرموز إلى شجرة AST", "Parser: from tokens to an AST")),
  "prg-28": EXPR,
  "prg-29": AST(P("الأخطاء النحوية: اكسر الصياغة ثم أصلحها", "Syntax errors: break it, then fix it")),
  "prg-30": AST(P("المفسّر: تقييم الشجرة", "The interpreter: evaluating the tree")),
};
