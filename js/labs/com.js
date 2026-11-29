// Computer-track labs. Each: { title, intro, build(host, ctx) }.  ctx = { lang, doc, L, h, done }.
import { kit, stepper } from "./kit.js";
import { sortGame, orderGame, terminal } from "./games.js";

const P = (ar, en) => ({ ar, en });

/* ---------- binary / bytes ---------- */
const bits = {
  title: P("مفاتيح البتّات: حوّل بين الثنائي والعشري والحرف", "Bit switches: binary, decimal and characters"),
  intro: P("اضغط على أي بِت لقلبه بين 0 و1. كل بِت له وزن (128، 64، 32 …). الهدف: كوّن الحرف A (القيمة 65) ثم جرّب كتابة نص ورؤية بايتاته.", "Click a bit to flip it. Each bit has a weight (128, 64, 32 …). Goal: build the letter A (value 65), then type text and see its bytes."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const w = [128, 64, 32, 16, 8, 4, 2, 1]; const v = Array(8).fill(0);
    const row = H("div", { class: "fx-bits", dir: "ltr" }), out = H("div", { class: "fx-out" });
    const cells = w.map((x, i) => { const b = H("button", { type: "button", class: "fx-bit", "aria-pressed": "false", on: { click: () => { v[i] ^= 1; paint(); } } }, H("small", {}, String(x)), H("b", {}, "0")); row.append(b); return b; });
    function paint() {
      const n = v.reduce((a, b, i) => a + b * w[i], 0);
      cells.forEach((c, i) => { c.querySelector("b").textContent = v[i]; c.classList.toggle("on", !!v[i]); c.setAttribute("aria-pressed", String(!!v[i])); });
      const ch = n >= 32 && n < 127 ? String.fromCharCode(n) : "·";
      out.textContent = ""; out.append(H("span", {}, T("عشري: ", "Decimal: "), H("b", {}, n)), H("span", {}, "Hex: ", H("b", {}, n.toString(16).toUpperCase().padStart(2, "0"))), H("span", {}, T("الحرف: ", "Char: "), H("b", {}, ch)));
      if (n === 65) ctx.done();
    }
    const inp = H("input", { type: "text", class: "fx-input", maxlength: "12", value: "Hi", dir: "ltr", "aria-label": T("نص لتحويله", "Text to encode") });
    const bytes = H("div", { class: "fx-bytes", dir: "ltr" });
    const show = () => { bytes.textContent = ""; for (const c of new TextEncoder().encode(inp.value)) bytes.append(H("code", {}, c.toString(2).padStart(8, "0") + " = " + c)); };
    inp.addEventListener("input", show); paint(); show();
    host.append(row, out, H("p", { class: "fx-hint" }, T("حاول: 01000001 = 65 = A", "Try: 01000001 = 65 = A")), H("label", { class: "fx-lbl" }, T("اكتب نصًا (إنجليزي) لترى بايتاته UTF-8:", "Type text to see its UTF-8 bytes:"), inp), bytes);
  },
};

/* ---------- CPU fetch-decode-execute ---------- */
const cpu = {
  title: P("معالج مصغّر: دورة جلب – فك – تنفيذ", "A tiny CPU: the fetch–decode–execute cycle"),
  intro: P("برنامج من 4 تعليمات يجمع 5 + 7 ويخزّن الناتج. اضغط «خطوة» وراقب المسجّلات والذاكرة ومرحلة الدورة.", "A 4-instruction program adds 5 + 7 and stores the result. Press “Step” and watch the registers, memory and cycle phase."),
  build(host, ctx) {
    const { H, btn, T } = kit(ctx);
    const prog = ["LOAD A, 5", "LOAD B, 7", "ADD A, B", "STORE A → [10]"];
    let pc = 0, phase = 0, A = 0, B = 0, mem = Array(12).fill(0), ir = "—"; const phases = [T("جلب (Fetch)", "Fetch"), T("فك (Decode)", "Decode"), T("تنفيذ (Execute)", "Execute")];
    const box = H("div", { class: "fx-cpu", dir: "ltr" }), note = H("p", { class: "fx-cap", "aria-live": "polite" });
    const status = H("div", { class: "fx-phases" });
    function paint() {
      box.textContent = "";
      const list = H("ol", { class: "fx-prog" }, prog.map((p, i) => H("li", { class: i === pc && pc < prog.length ? "cur" : i < pc ? "past" : "" }, p)));
      const reg = H("div", { class: "fx-regs" }, [["PC", pc], ["IR", ir], ["A", A], ["B", B]].map(([k, val]) => H("div", {}, H("small", {}, k), H("b", {}, String(val)))));
      const m = H("div", { class: "fx-mem" }, mem.map((x, i) => H("span", { class: x ? "on" : "" }, H("small", {}, i), String(x))));
      box.append(H("div", { class: "fx-col" }, H("h4", {}, T("البرنامج", "Program")), list), H("div", { class: "fx-col" }, H("h4", {}, T("المسجّلات", "Registers")), reg, H("h4", {}, T("الذاكرة", "Memory")), m));
      status.textContent = ""; phases.forEach((p, i) => status.append(H("span", { class: i === phase && pc < prog.length ? "cur" : "" }, p)));
    }
    function step() {
      if (pc >= prog.length) { note.textContent = T("انتهى البرنامج. الناتج 12 في الخانة 10.", "Program finished. The result 12 is stored in cell 10."); return; }
      const ins = prog[pc];
      if (phase === 0) { ir = ins; note.textContent = T(`جلب: قرأ المعالج التعليمة «${ins}» من الذاكرة إلى سجل التعليمات IR.`, `Fetch: the CPU copies “${ins}” from memory into the instruction register IR.`); }
      else if (phase === 1) note.textContent = T("فك: وحدة التحكم تحدد العملية المطلوبة والمعاملات.", "Decode: the control unit works out the operation and its operands.");
      else {
        if (pc === 0) A = 5; else if (pc === 1) B = 7; else if (pc === 2) A = A + B; else mem[10] = A;
        note.textContent = T("تنفيذ: أنجزت وحدة الحساب والمنطق (ALU) العملية وتحدّث المسجّل أو الذاكرة.", "Execute: the ALU performs the operation and a register or memory cell is updated.");
        pc++; if (pc >= prog.length) ctx.done();
      }
      phase = (phase + 1) % 3; paint();
    }
    const reset = () => { pc = 0; phase = 0; A = 0; B = 0; mem = Array(12).fill(0); ir = "—"; note.textContent = ""; paint(); };
    paint(); host.append(box, status, note, H("div", { class: "fx-row" }, btn(T("خطوة ▶", "Step ▶"), step, "is-primary"), btn(T("↺ إعادة", "↺ Reset"), reset)));
  },
};

/* ---------- RAM ---------- */
const ram = {
  title: P("ذاكرة RAM: افتح البرامج وراقب الامتلاء", "RAM: open programs and watch it fill"),
  intro: P("جهازك فيه 8 GB من RAM. افتح برامج حتى تتجاوز السعة وشاهد ما يحدث (التبديل إلى القرص)، ثم أغلق بعضها. الهدف: تسبّب في تجاوز السعة ثم أعد الجهاز إلى وضع سليم.", "Your PC has 8 GB of RAM. Open programs until you exceed capacity and see what happens (swapping to disk), then close some. Goal: overflow it once, then recover."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const CAP = 8;
    const apps = [["Browser", 2.1], ["Code editor", 1.2], ["Video call", 1.6], ["Game", 4], ["Photo editor", 3.2]]; const on = new Set(); let over = false, ok = false;
    const bar = H("div", { class: "fx-meter", role: "meter", "aria-valuemin": "0", "aria-valuemax": String(CAP) }, H("i", {})), txt = H("p", { class: "fx-cap", "aria-live": "polite" });
    const list = H("div", { class: "fx-apps" });
    const used = () => [...on].reduce((a, n) => a + apps.find((x) => x[0] === n)[1], 0);
    function paint() {
      const u = used(); const pct = Math.min(100, u / CAP * 100);
      bar.firstChild.style.width = pct + "%"; bar.classList.toggle("bad", u > CAP); bar.setAttribute("aria-valuenow", u.toFixed(1));
      txt.textContent = u > CAP ? T(`⚠ ${u.toFixed(1)} GB مطلوبة وRAM ${CAP} GB فقط: النظام ينقل أجزاء إلى القرص (Swap) فيصبح بطيئًا جدًا.`, `⚠ ${u.toFixed(1)} GB needed but only ${CAP} GB of RAM: the OS moves pages to disk (swap) and everything slows down.`) : T(`${u.toFixed(1)} من ${CAP} GB مستخدمة. كل شيء سريع.`, `${u.toFixed(1)} of ${CAP} GB used. Everything is fast.`);
      if (u > CAP) over = true; if (over && u <= CAP) ok = true; if (ok) ctx.done();
      list.querySelectorAll("button").forEach((b) => b.classList.toggle("on", on.has(b.dataset.n)));
    }
    apps.forEach(([n, g]) => list.append(H("button", { type: "button", class: "fx-app", "data-n": n, on: { click: () => { on.has(n) ? on.delete(n) : on.add(n); paint(); } } }, H("b", {}, n), H("small", {}, g + " GB"))));
    host.append(list, bar, txt); paint();
  },
};

/* ---------- storage speed race ---------- */
const storage = {
  title: P("سباق التخزين: HDD مقابل SSD مقابل NVMe", "Storage race: HDD vs SSD vs NVMe"),
  intro: P("اختر حجم ملف وراقب الوقت التقريبي لقراءته من كل نوع تخزين (قيم نموذجية تقريبية). الهدف: جرّب ثلاثة أحجام مختلفة.", "Pick a file size and compare how long each storage type takes to read it (typical, approximate figures). Goal: try three different sizes."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const types = [["HDD", 120, 12, "var(--fy-warn, #d97706)"], ["SSD (SATA)", 520, 0.1, "var(--fy-brand)"], ["NVMe", 3200, 0.02, "var(--fy-accent, #6366f1)"]];
    const sizes = [1, 50, 500, 4000, 20000]; const tried = new Set();
    const out = H("div", { class: "fx-race" }), sel = H("div", { class: "fx-seg", role: "group" });
    const fmt = (ms) => ms < 1000 ? ms.toFixed(ms < 10 ? 1 : 0) + " ms" : (ms / 1000).toFixed(ms < 10000 ? 1 : 0) + " s";
    function show(mb) {
      tried.add(mb); out.textContent = ""; const times = types.map(([n, mbs, seek]) => [n, seek + mb / mbs * 1000]); const max = Math.max(...times.map((t) => t[1]));
      times.forEach(([n, ms], i) => out.append(H("div", { class: "fx-race-row" }, H("span", { dir: "ltr" }, n), H("div", { class: "fx-race-bar" }, H("i", { style: `width:${Math.max(3, ms / max * 100)}%;background:${types[i][3]}` })), H("b", { dir: "ltr" }, fmt(ms)))));
      sel.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.mb === mb)); if (tried.size >= 3) ctx.done();
    }
    sizes.forEach((mb) => sel.append(H("button", { type: "button", class: "fx-pill", "data-mb": mb, on: { click: () => show(mb) } }, mb >= 1000 ? mb / 1000 + " GB" : mb + " MB")));
    host.append(H("p", { class: "fx-lbl" }, T("حجم الملف:", "File size:")), sel, out, H("p", { class: "fx-hint" }, T("القرص الدوّار يخسر وقتًا في «البحث» الميكانيكي، لذلك الفرق كبير خاصة للملفات الصغيرة الكثيرة.", "A spinning disk loses time on mechanical seeks, so the gap is largest for many small files.")));
    show(50);
  },
};

/* ---------- network journey ---------- */
const netSteps = [
  [P("1. تكتب العنوان", "1. You type the address"), P("تكتب example.com في المتصفح. المتصفح يعرف الاسم لكنه لا يعرف أين يوجد الخادم.", "You type example.com. The browser knows the name but not where the server lives."), "🧑‍💻 → 🌐"],
  [P("2. DNS: ما رقم هذا الاسم؟", "2. DNS: what is this name's number?"), P("يسأل جهازك خادم DNS فيرد بعنوان IP مثل 93.184.216.34، مثل دليل الهاتف.", "Your device asks a DNS server, which answers with an IP address such as 93.184.216.34 — like a phone book."), "🖥 ❓ → 📒 → 93.184.216.34"],
  [P("3. اتصال TCP", "3. TCP connection"), P("مصافحة ثلاثية (SYN, SYN-ACK, ACK) تُنشئ قناة موثوقة بين جهازك والخادم.", "A three-way handshake (SYN, SYN-ACK, ACK) opens a reliable channel between you and the server."), "SYN → ← SYN-ACK → ACK"],
  [P("4. تشفير TLS", "4. TLS encryption"), P("يتحقق المتصفح من شهادة الموقع ويتفق الطرفان على مفتاح تشفير، فيظهر القفل 🔒 (HTTPS).", "The browser verifies the site's certificate and both sides agree on an encryption key, giving you the 🔒 (HTTPS)."), "🔑 ⇄ 🔒"],
  [P("5. طلب HTTP", "5. HTTP request"), P("يرسل المتصفح GET / ويحدد ما يريده. الطلب يمر عبر الراوتر ومزوّد الإنترنت إلى مراكز البيانات.", "The browser sends GET / saying what it wants. The request hops through your router and ISP to the data center."), "GET / HTTP/1.1 →"],
  [P("6. الاستجابة", "6. The response"), P("يرد الخادم بكود الحالة 200 وملف HTML، ثم يطلب المتصفح ملفات CSS وJS والصور.", "The server replies 200 OK with HTML, then the browser requests the CSS, JS and images."), "← 200 OK <html>…"],
  [P("7. العرض", "7. Rendering"), P("يبني المتصفح شجرة DOM ويطبّق CSS ويشغّل JS ثم يرسم الصفحة على الشاشة.", "The browser builds the DOM, applies CSS, runs JS and paints the page."), "HTML + CSS + JS → 🖼"],
].map(([title, text, art]) => ({ title, text, art }));
const net = {
  title: P("رحلة طلب صفحة ويب خطوة بخطوة", "A web request, step by step"),
  intro: P("تابع ما يحدث من لحظة كتابة العنوان حتى ظهور الصفحة. اعبر كل الخطوات السبع.", "Follow what happens from typing an address until the page appears. Walk through all seven steps."),
  build(host, ctx) { const { H } = kit(ctx); stepper(ctx, host, { steps: netSteps, render: (stage, s) => stage.append(H("div", { class: "fx-art", dir: "ltr" }, s.art)) }); },
};

/* ---------- password strength + hashing ---------- */
const pass = {
  title: P("قوة كلمة المرور وبصمة SHA-256", "Password strength and SHA-256 fingerprints"),
  intro: P("اكتب كلمة مرور لترى تقدير زمن تخمينها (تقريبي وللتعليم فقط) وبصمتها. الهدف: ابنِ كلمة مرور بدرجة «قوية». لا تكتب كلمة مرورك الحقيقية.", "Type a password to see an estimated guessing time (rough, educational) and its fingerprint. Goal: build a “strong” one. Do not type your real password."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const inp = H("input", { type: "text", class: "fx-input", dir: "ltr", autocomplete: "off", spellcheck: "false", placeholder: "correct horse battery", "aria-label": T("كلمة مرور تجريبية", "Practice password") });
    const meter = H("div", { class: "fx-meter" }, H("i", {})), verdict = H("p", { class: "fx-cap", "aria-live": "polite" }), hashEl = H("code", { class: "fx-hash", dir: "ltr" }, "—");
    const COMMON = ["password", "123456", "qwerty", "admin", "letmein", "111111", "iloveyou", "welcome", "12345678", "abc123"];
    const humanize = (s) => s < 1 ? T("لحظي", "instant") : s < 60 ? Math.round(s) + T(" ثانية", " sec") : s < 3600 ? Math.round(s / 60) + T(" دقيقة", " min") : s < 86400 ? Math.round(s / 3600) + T(" ساعة", " h") : s < 3.15e7 ? Math.round(s / 86400) + T(" يوم", " days") : s < 3.15e9 ? Math.round(s / 3.15e7) + T(" سنة", " years") : T("قرون", "centuries");
    async function upd() {
      const v = inp.value; let pool = 0; if (/[a-z]/.test(v)) pool += 26; if (/[A-Z]/.test(v)) pool += 26; if (/\d/.test(v)) pool += 10; if (/[^A-Za-z0-9]/.test(v)) pool += 32;
      const common = COMMON.includes(v.toLowerCase()); const bitsE = common || !v ? 0 : v.length * Math.log2(pool || 1); const secs = Math.pow(2, bitsE) / 1e10;
      const lvl = !v ? 0 : bitsE < 28 ? 1 : bitsE < 50 ? 2 : bitsE < 70 ? 3 : 4; meter.firstChild.style.width = lvl * 25 + "%"; meter.dataset.lvl = lvl;
      const names = [T("اكتب شيئًا", "Type something"), T("ضعيفة جدًا", "Very weak"), T("ضعيفة", "Weak"), T("جيدة", "Good"), T("قوية", "Strong")];
      verdict.textContent = `${names[lvl]}${v ? " — " + T("تخمينها بالقوة الغاشمة ≈ ", "brute-force time ≈ ") + humanize(secs) : ""}${common ? T(" (شائعة جدًا!)", " (extremely common!)") : ""}`;
      if (lvl === 4) ctx.done();
      try { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)); hashEl.textContent = [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 40) + "…"; } catch { hashEl.textContent = "(SHA-256 unavailable)"; }
    }
    inp.addEventListener("input", upd); upd();
    host.append(inp, meter, verdict, H("p", { class: "fx-lbl" }, T("بصمة SHA-256 (أول 40 خانة): تغيّر حرفًا واحدًا فتتغير البصمة كلها، ولا يمكن استرجاع الكلمة منها.", "SHA-256 fingerprint (first 40 hex): change one letter and everything changes; the password cannot be recovered from it.")), hashEl, H("p", { class: "fx-hint" }, T("نصيحة: الطول أهم من الرموز؛ عبارة من 4 كلمات عشوائية أقوى وأسهل حفظًا.", "Tip: length beats symbols; four random words are stronger and easier to remember.")));
  },
};

/* ---------- CPU scheduling ---------- */
const sched = {
  title: P("جدولة المعالج: FCFS وSJF وRound Robin", "CPU scheduling: FCFS, SJF and Round Robin"),
  intro: P("أربع عمليات تصل معًا بأزمنة تنفيذ مختلفة. اختر الخوارزمية وشاهد مخطط Gantt ومتوسط الانتظار. الهدف: جرّب الخوارزميات الثلاث وتعرّف على الأقل انتظارًا.", "Four processes arrive together with different burst times. Pick an algorithm and read the Gantt chart and average wait. Goal: try all three and find the lowest wait."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const procs = [["P1", 8], ["P2", 3], ["P3", 5], ["P4", 2]]; const tried = new Set(); let q = 2;
    const out = H("div", { class: "fx-gantt", dir: "ltr" }), info = H("p", { class: "fx-cap", "aria-live": "polite" }), seg = H("div", { class: "fx-seg", role: "group" });
    const qSel = H("label", { class: "fx-lbl" }, T("كمّ الوقت (Quantum): ", "Quantum: "), H("input", { type: "number", class: "fx-input fx-num", min: "1", max: "6", value: "2", on: { input: (e) => { q = Math.max(1, Math.min(6, +e.target.value || 1)); run("rr"); } } }));
    function simulate(kind) {
      const rem = Object.fromEntries(procs); const wait = Object.fromEntries(procs.map(([n]) => [n, 0])); const seq = []; let t = 0; const done = new Set();
      const order = kind === "sjf" ? [...procs].sort((a, b) => a[1] - b[1]).map((p) => p[0]) : procs.map((p) => p[0]);
      if (kind === "rr") { const queue = procs.map((p) => p[0]); while (queue.length) { const n = queue.shift(); const d = Math.min(q, rem[n]); seq.push([n, d]); for (const [m] of procs) if (m !== n && rem[m] > 0) wait[m] += d; rem[n] -= d; t += d; if (rem[n] > 0) queue.push(n); } }
      else for (const n of order) { const d = rem[n]; seq.push([n, d]); for (const [m] of procs) if (m !== n && !done.has(m) && rem[m] > 0) wait[m] += d; rem[n] = 0; done.add(n); t += d; }
      return { seq, avg: Object.values(wait).reduce((a, b) => a + b, 0) / procs.length, total: t };
    }
    const colors = ["#14b8a6", "#f59e0b", "#6366f1", "#ef4444"];
    function run(kind) {
      tried.add(kind); const r = simulate(kind); out.textContent = "";
      r.seq.forEach(([n, d]) => out.append(H("span", { class: "fx-g", style: `flex:${d};background:${colors[+n[1] - 1]}`, title: n + " · " + d }, n, H("small", {}, String(d)))));
      info.textContent = T(`متوسط زمن الانتظار = ${r.avg.toFixed(2)} وحدة، الزمن الكلي ${r.total}.`, `Average waiting time = ${r.avg.toFixed(2)} units, total time ${r.total}.`);
      seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.k === kind)); qSel.hidden = kind !== "rr"; if (tried.size >= 3) ctx.done();
    }
    [["fcfs", T("الأول وصولًا (FCFS)", "First come, first served")], ["sjf", T("الأقصر أولًا (SJF)", "Shortest job first")], ["rr", "Round Robin"]].forEach(([k, l]) => seg.append(H("button", { type: "button", class: "fx-pill", "data-k": k, on: { click: () => run(k) } }, l)));
    host.append(H("p", { class: "fx-lbl", dir: "ltr" }, procs.map(([n, b]) => `${n}: ${b}`).join("  ·  ")), seg, qSel, out, info); qSel.hidden = true; run("fcfs");
  },
};

/* ---------- virtual memory ---------- */
const vmem = {
  title: P("الذاكرة الافتراضية: ترجمة العناوين", "Virtual memory: address translation"),
  intro: P("حجم الصفحة 4 KB (12 بت للإزاحة). عنوان افتراضي = رقم صفحة + إزاحة. أدخل عنوانًا بالست عشري لترى إطار الذاكرة الفعلي أو خطأ الصفحة (page fault). الهدف: جرّب عنوانًا موجودًا وآخر يسبّب page fault.", "Page size is 4 KB (12 offset bits). A virtual address is a page number + an offset. Enter a hex address to see the physical frame or a page fault. Goal: try one mapped and one unmapped address."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const table = { 0: 5, 1: 2, 2: null, 3: 7, 4: 1 }; let hit = false, miss = false;
    const inp = H("input", { type: "text", class: "fx-input", dir: "ltr", value: "0x1A3C", "aria-label": T("عنوان افتراضي", "Virtual address") }), out = H("div", { class: "fx-out", "aria-live": "polite" });
    const tbl = H("table", { class: "fx-table", dir: "ltr" }, H("tr", {}, H("th", {}, T("صفحة", "Page")), H("th", {}, T("إطار", "Frame"))), Object.entries(table).map(([p, f]) => H("tr", {}, H("td", {}, p), H("td", {}, f === null ? T("— على القرص", "— on disk") : String(f)))));
    function calc() {
      const n = parseInt(inp.value.replace(/^0x/i, ""), 16); out.textContent = "";
      if (!Number.isFinite(n) || n < 0 || n > 0xFFFFF) { out.textContent = T("أدخل عنوانًا ست عشريًا صحيحًا (حتى 0xFFFFF).", "Enter a valid hex address (up to 0xFFFFF)."); return; }
      const page = n >> 12, off = n & 0xFFF, f = table[page];
      out.append(H("span", {}, T("الصفحة: ", "Page: "), H("b", {}, page)), H("span", {}, T("الإزاحة: ", "Offset: "), H("b", {}, "0x" + off.toString(16).toUpperCase())));
      if (f === undefined || f === null) { out.append(H("span", { class: "bad" }, T("⚠ Page fault: الصفحة ليست في RAM؛ سيجلبها النظام من القرص.", "⚠ Page fault: the page is not in RAM; the OS loads it from disk."))); miss = true; }
      else { out.append(H("span", { class: "ok" }, T("العنوان الفعلي = ", "Physical address = "), H("b", {}, "0x" + ((f << 12) | off).toString(16).toUpperCase()))); hit = true; }
      if (hit && miss) ctx.done();
    }
    inp.addEventListener("input", calc); calc(); host.append(H("label", { class: "fx-lbl" }, T("عنوان افتراضي (hex):", "Virtual address (hex):"), inp), out, H("p", { class: "fx-lbl" }, T("جدول الصفحات:", "Page table:")), tbl, H("p", { class: "fx-hint" }, T("جرّب 0x1A3C ثم 0x2010.", "Try 0x1A3C and then 0x2010.")));
  },
};

/* ---------- permissions ---------- */
const perm = {
  title: P("حاسبة صلاحيات chmod", "chmod permission calculator"),
  intro: P("فعّل صلاحيات القراءة (r) والكتابة (w) والتنفيذ (x) لكل فئة. الهدف: اضبط الملف على 640 (المالك يقرأ ويكتب، المجموعة تقرأ، الآخرون لا شيء).", "Toggle read (r), write (w) and execute (x) for each class. Goal: set the file to 640 (owner read+write, group read, others nothing)."),
  build(host, ctx) {
    const { H, T } = kit(ctx); const cls = [T("المالك (u)", "Owner (u)"), T("المجموعة (g)", "Group (g)"), T("الآخرون (o)", "Others (o)")]; const v = [[1, 1, 1], [1, 0, 1], [1, 0, 1]];
    const out = H("div", { class: "fx-out", dir: "ltr" }), grid = H("div", { class: "fx-perm", dir: "ltr" });
    const cells = v.map((r, i) => r.map((_, j) => { const b = H("button", { type: "button", class: "fx-bit", "aria-label": cls[i] + " " + "rwx"[j], on: { click: () => { v[i][j] ^= 1; paint(); } } }, "rwx"[j]); return b; }));
    function paint() {
      grid.textContent = ""; cells.forEach((r, i) => { grid.append(H("span", { class: "fx-permlab", dir: "auto" }, cls[i]), ...r.map((b, j) => { b.classList.toggle("on", !!v[i][j]); b.setAttribute("aria-pressed", String(!!v[i][j])); return b; })); });
      const oct = v.map(([r, w, x]) => r * 4 + w * 2 + x).join(""); const sym = v.map(([r, w, x]) => (r ? "r" : "-") + (w ? "w" : "-") + (x ? "x" : "-")).join("");
      out.textContent = ""; out.append(H("span", {}, "chmod ", H("b", {}, oct), " file.txt"), H("span", {}, "-" + sym)); if (oct === "640") ctx.done();
    }
    paint(); host.append(grid, out, H("p", { class: "fx-hint" }, T("القيم: r=4، w=2، x=1، وتُجمع لكل فئة.", "Values: r=4, w=2, x=1, summed per class.")));
  },
};

/* ---------- games & terminal specs ---------- */
const sortLab = (title, intro, cats, items) => ({ title, intro, build: (host, ctx) => sortGame(host, ctx, cats, items) });
const orderLab = (title, intro, items) => ({ title, intro, build: (host, ctx) => orderGame(host, ctx, items) });

const IPO = sortLab(P("صنّف: إدخال أم معالجة أم إخراج أم تخزين؟", "Sort: input, processing, output or storage?"), P("لكل عنصر اختر المرحلة الأنسب في دورة الحاسوب.", "Pick the right stage of the computer cycle for each item."),
  [["in", P("إدخال", "Input")], ["pr", P("معالجة", "Processing")], ["out", P("إخراج", "Output")], ["st", P("تخزين", "Storage")]],
  [[P("الضغط على لوحة المفاتيح", "Pressing a keyboard key"), "in"], [P("جمع رقمين", "Adding two numbers"), "pr"], [P("عرض صورة على الشاشة", "Showing an image on screen"), "out"], [P("حفظ ملف على القرص", "Saving a file to disk"), "st"], [P("التقاط صورة بالكاميرا", "Taking a photo with the camera"), "in"], [P("ترتيب قائمة أسماء", "Sorting a list of names"), "pr"], [P("تشغيل صوت في السماعة", "Playing sound through a speaker"), "out"], [P("نسخة احتياطية على فلاش", "A backup on a flash drive"), "st"]]);
const HWSW = sortLab(P("صنّف: عتاد أم برمجيات؟", "Sort: hardware or software?"), P("العتاد ما تلمسه، والبرمجيات تعليمات تعمل عليه.", "Hardware is what you can touch; software is instructions that run on it."),
  [["hw", P("عتاد", "Hardware")], ["sw", P("برمجيات", "Software")]],
  [[P("الشاشة", "Monitor"), "hw"], [P("متصفح Chrome", "Chrome browser"), "sw"], [P("المعالج", "Processor"), "hw"], [P("نظام Windows", "Windows OS"), "sw"], [P("ذاكرة RAM", "RAM stick"), "hw"], [P("لعبة", "A game"), "sw"], [P("الفأرة", "Mouse"), "hw"], [P("تطبيق واتساب", "A chat app"), "sw"], [P("برنامج تشغيل الطابعة (Driver)", "A printer driver"), "sw"]]);
const MB = sortLab(P("وظيفة كل مكوّن", "What does each component do?"), P("اربط كل مكوّن بوظيفته الأساسية.", "Match each component to its main job."),
  [["proc", P("ينفّذ التعليمات", "Executes instructions")], ["fast", P("ذاكرة سريعة مؤقتة", "Fast temporary memory")], ["perm", P("تخزين دائم", "Permanent storage")], ["link", P("يربط المكوّنات", "Connects components")]],
  [[P("CPU", "CPU"), "proc"], [P("RAM", "RAM"), "fast"], [P("SSD", "SSD"), "perm"], [P("اللوحة الأم (Buses)", "Motherboard buses"), "link"], [P("ذاكرة التخزين المؤقت Cache", "Cache"), "fast"], [P("قرص HDD", "HDD"), "perm"], [P("شريحة المقبس PCIe", "PCIe slot"), "link"], [P("ALU", "ALU"), "proc"]]);
const GPU = sortLab(P("CPU أم GPU؟", "CPU or GPU?"), P("أي معالج يناسب كل مهمة أكثر؟", "Which processor suits each job better?"),
  [["cpu", P("CPU (قليل من النوى القوية)", "CPU (few strong cores)")], ["gpu", P("GPU (آلاف النوى البسيطة)", "GPU (thousands of simple cores)")]],
  [[P("تشغيل نظام التشغيل وجدولة العمليات", "Running the OS and scheduling processes"), "cpu"], [P("رسم ملايين البكسلات في اللعبة", "Drawing millions of game pixels"), "gpu"], [P("منطق متفرّع معقّد (if كثيرة)", "Branch-heavy logic (many ifs)"), "cpu"], [P("تدريب شبكة عصبية (ضرب مصفوفات)", "Training a neural net (matrix math)"), "gpu"], [P("فك ضغط ملف ZIP متسلسل", "Sequential ZIP decompression"), "cpu"], [P("معالجة فيديو وتأثيرات", "Video effects"), "gpu"]]);
const IO = sortLab(P("أجهزة الإدخال والإخراج", "Input and output devices"), P("صنّف كل جهاز. بعض الأجهزة تجمع الاثنين.", "Classify each device. Some do both."),
  [["in", P("إدخال", "Input")], ["out", P("إخراج", "Output")], ["both", P("إدخال وإخراج", "Both")]],
  [[P("لوحة المفاتيح", "Keyboard"), "in"], [P("الطابعة", "Printer"), "out"], [P("شاشة اللمس", "Touchscreen"), "both"], [P("الميكروفون", "Microphone"), "in"], [P("السماعات", "Speakers"), "out"], [P("مودم الإنترنت", "Network modem"), "both"], [P("الماسح الضوئي", "Scanner"), "in"], [P("جهاز العرض (Projector)", "Projector"), "out"]]);
const MODERN = sortLab(P("محلي أم سحابي؟", "Local or cloud?"), P("أين يعمل كل مثال أساسًا؟", "Where does each example mainly run?"),
  [["loc", P("على جهازك", "On your device")], ["cld", P("في السحابة", "In the cloud")]],
  [[P("محرر نصوص بدون إنترنت", "An offline text editor"), "loc"], [P("مشاهدة Netflix", "Streaming Netflix"), "cld"], [P("تعديل صورة في تطبيق مثبت", "Editing a photo in an installed app"), "loc"], [P("Google Docs مشترك مع فريق", "A shared Google Doc"), "cld"], [P("نسخ احتياطي على Drive", "A Drive backup"), "cld"], [P("لعبة مثبّتة بلا اتصال", "An installed offline game"), "loc"]]);
const KSPACE = sortLab(P("فضاء النواة أم فضاء المستخدم؟", "Kernel space or user space?"), P("أين يعمل كل مكوّن؟ تذكّر أن التطبيقات لا تصل للعتاد مباشرة.", "Where does each run? Remember applications do not touch hardware directly."),
  [["k", P("فضاء النواة", "Kernel space")], ["u", P("فضاء المستخدم", "User space")]],
  [[P("مدير الذاكرة", "Memory manager"), "k"], [P("متصفح الويب", "A web browser"), "u"], [P("مشغّل القرص (Driver)", "A disk driver"), "k"], [P("محرر أكواد", "A code editor"), "u"], [P("جدولة العمليات", "Process scheduler"), "k"], [P("الـ Shell", "The shell"), "u"], [P("مكدس الشبكة TCP/IP", "The TCP/IP stack"), "k"]]);

const HISTORY = orderLab(P("رتّب محطات تاريخ الحوسبة", "Order the milestones of computing history"), P("اضغط الأحداث بترتيبها الزمني من الأقدم إلى الأحدث.", "Click the events from oldest to newest."),
  [P("آلة بابيج التحليلية (1837)", "Babbage's Analytical Engine (1837)"), P("ENIAC أول حاسوب إلكتروني عام (1945)", "ENIAC, an early electronic computer (1945)"), P("الترانزستور (1947)", "The transistor (1947)"), P("المعالج الدقيق Intel 4004 (1971)", "The Intel 4004 microprocessor (1971)"), P("الويب على يد تيم برنرز-لي (1989)", "The Web by Tim Berners-Lee (1989)"), P("الهاتف الذكي الحديث (2007)", "The modern smartphone (2007)")]);
const INTERRUPT = orderLab(P("رتّب معالجة المقاطعة", "Order how an interrupt is handled"), P("عند ضغط مفتاح، ما التسلسل الصحيح؟", "When a key is pressed, what is the correct sequence?"),
  [P("الجهاز يرسل إشارة مقاطعة إلى المعالج", "The device raises an interrupt signal"), P("المعالج يحفظ حالته الحالية", "The CPU saves its current state"), P("يُستدعى معالج المقاطعة (ISR) من جدول المقاطعات", "The ISR is looked up and run"), P("يقرأ الـ Driver الحرف ويضعه في الطابور", "The driver reads the key and queues it"), P("تُستعاد الحالة ويُكمل البرنامج المقاطَع", "State is restored and the program resumes")]);
const BOOT = orderLab(P("رتّب خطوات إقلاع الحاسوب", "Order the boot sequence"), P("من ضغطة زر التشغيل حتى شاشة الدخول.", "From pressing the power button to the login screen."),
  [P("تشغيل الطاقة وبدء البرنامج الثابت (UEFI/BIOS)", "Power on; firmware (UEFI/BIOS) starts"), P("فحص POST للمكوّنات", "POST checks the hardware"), P("البحث عن جهاز الإقلاع وتحميل محمّل الإقلاع", "Find the boot device and load the bootloader"), P("تحميل نواة النظام إلى الذاكرة", "The kernel is loaded into memory"), P("بدء أول عملية (init/systemd) والخدمات", "The first process (init/systemd) and services start"), P("ظهور شاشة تسجيل الدخول", "The login screen appears")]);
const PIPE = orderLab(P("من الكود إلى التنفيذ", "From code to execution"), P("رتّب مراحل تحويل البرنامج إلى شيء يعمل.", "Order the stages that turn a program into something running."),
  [P("كتابة الكود المصدري", "Write source code"), P("المترجم/المفسّر يحلّل الكود", "The compiler/interpreter parses it"), P("توليد لغة آلة أو Bytecode", "Machine code or bytecode is produced"), P("يحمّل النظام البرنامج في الذاكرة", "The OS loads it into memory"), P("المعالج ينفّذ التعليمات", "The CPU executes the instructions")]);

const T_BASIC = [
  { id: "mk", text: P("أنشئ مجلدًا اسمه projects (mkdir projects)", "Create a folder named projects (mkdir projects)"), check: (s) => s.isDir("/home/user/projects") },
  { id: "cd", text: P("ادخل إليه (cd projects)", "Enter it (cd projects)"), check: (s) => s.cwd === "/home/user/projects" },
  { id: "tc", text: P("أنشئ ملفًا notes.txt (touch notes.txt)", "Create notes.txt (touch notes.txt)"), check: (s) => s.isFile("/home/user/projects/notes.txt") },
  { id: "ec", text: P('اكتب فيه نصًا: echo "hello" > notes.txt', 'Write text into it: echo "hello" > notes.txt'), check: (s) => (s.read("/home/user/projects/notes.txt") || "").includes("hello") },
];
const T_FILES = [
  { id: "ls", text: P("اعرض محتويات المجلد الحالي (ls)", "List the current folder (ls)"), check: (s) => s.ran("ls") },
  { id: "mk", text: P("أنشئ المجلدين docs/backup معًا (mkdir -p docs/backup)", "Create docs/backup in one go (mkdir -p docs/backup)"), check: (s) => s.isDir("/home/user/docs/backup") },
  { id: "cp", text: P("انسخ readme.txt إلى docs/backup (cp)", "Copy readme.txt into docs/backup (cp)"), check: (s) => s.isFile("/home/user/docs/backup/readme.txt") },
  { id: "mv", text: P("انقل todo.txt إلى docs (mv todo.txt docs)", "Move todo.txt into docs (mv todo.txt docs)"), check: (s) => s.isFile("/home/user/docs/todo.txt") && !s.isFile("/home/user/todo.txt") },
];
const T_SHELL = [
  { id: "who", text: P("اعرف المستخدم الحالي (whoami)", "Find the current user (whoami)"), check: (s) => s.ran("whoami") },
  { id: "pw", text: P("اعرف مكانك (pwd)", "Print where you are (pwd)"), check: (s) => s.ran("pwd") },
  { id: "ps", text: P("اعرض العمليات الجارية (ps)", "List running processes (ps)"), check: (s) => s.ran("ps") },
  { id: "ct", text: P("اقرأ ملف readme.txt (cat readme.txt)", "Read readme.txt (cat readme.txt)"), check: (s) => s.ran("cat") },
];
const T_PERM = [
  { id: "ll", text: P("اعرض الصلاحيات (ls -l)", "Show permissions (ls -l)"), check: (s) => s.ran("ls -l") },
  { id: "ch", text: P("اجعل secret.txt قراءة وكتابة للمالك فقط (chmod 600 secret.txt)", "Make secret.txt owner-only read/write (chmod 600 secret.txt)"), check: (s) => s.mode("/home/user/secret.txt") === "600" },
  { id: "ex", text: P("اجعل script.sh قابلًا للتنفيذ (chmod +x script.sh)", "Make script.sh executable (chmod +x script.sh)"), check: (s) => /x/.test(s.modeSym("/home/user/script.sh")) },
];
const term = (title, intro, tasks) => ({ title, intro, build: (host, ctx) => terminal(host, ctx, tasks) });

export const COM = {
  "com-01": IPO, "com-02": cpu, "com-03": HWSW, "com-04": cpu, "com-05": ram, "com-06": storage, "com-07": MB, "com-08": GPU, "com-09": IO,
  "com-10": term(P("طرفية تجريبية: أول أوامرك", "Practice terminal: your first commands"), P("هذه طرفية محاكاة آمنة (لا تمس جهازك). نفّذ المهام الأربع. اكتب help لقائمة الأوامر.", "A safe simulated terminal (it never touches your device). Complete the four tasks. Type help for the commands."), T_BASIC),
  "com-11": term(P("مدير ملفات بالأوامر", "A file manager, by command"), P("تحرّك بين المجلدات وانسخ وانقل الملفات داخل نظام ملفات افتراضي.", "Move around folders and copy/move files in a virtual file system."), T_FILES),
  "com-12": bits, "com-13": bits, "com-14": PIPE, "com-15": net, "com-16": net, "com-17": pass, "com-18": HISTORY, "com-19": MODERN,
  "com-21": KSPACE, "com-22": term(P("الـ Shell: وسيط بينك وبين النواة", "The shell: your interface to the kernel"), P("نفّذ أوامر تستدعي النظام نيابةً عنك.", "Run commands that call the system on your behalf."), T_SHELL),
  "com-23": sched, "com-24": sched, "com-25": vmem, "com-26": term(P("استكشاف نظام الملفات", "Exploring a file system"), P("أنشئ هيكلًا من المجلدات ونفّذ العمليات الأساسية.", "Build a folder structure and run the basic operations."), T_FILES),
  "com-27": INTERRUPT, "com-28": BOOT, "com-29": perm, "com-30": term(P("مختبر: صلاحيات الملفات", "Lab: file permissions"), P("طبّق ما تعلمته: اقرأ الصلاحيات ثم غيّرها.", "Apply what you learned: read the permissions, then change them."), T_PERM),
};
