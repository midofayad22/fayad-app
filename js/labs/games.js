// Reusable lab mechanics: classification game, ordering game and a simulated shell. Nothing here touches the real device.
import { kit } from "./kit.js";

/** cats: [[key, {ar,en}]], items: [[{ar,en}, key]] — one card at a time; wrong picks keep the card until it is right. */
export function sortGame(host, ctx, cats, items) {
  const { H, T } = kit(ctx); const queue = items.map((x, i) => i).sort(() => Math.random() - 0.5); let wrong = 0, solved = 0;
  const card = H("div", { class: "fx-card", "aria-live": "polite" }), opts = H("div", { class: "fx-opts" }), msg = H("p", { class: "fx-cap", "aria-live": "polite" }), prog = H("div", { class: "fx-meter" }, H("i", {}));
  function next() {
    prog.firstChild.style.width = (solved / items.length * 100) + "%";
    if (!queue.length) { card.textContent = "🎉 " + T("أحسنت!", "Well done!"); opts.textContent = ""; msg.textContent = T(`أنهيت ${items.length} عناصر بـ ${wrong} محاولة خاطئة.`, `Sorted ${items.length} items with ${wrong} wrong tries.`); ctx.done(); return; }
    const it = items[queue[0]]; card.textContent = ctx.L(it[0]); msg.textContent = T(`${solved} من ${items.length}`, `${solved} of ${items.length}`);
  }
  cats.forEach(([k, label]) => opts.append(H("button", { type: "button", class: "fx-btn", on: { click: () => {
    if (!queue.length) return; const it = items[queue[0]];
    if (it[1] === k) { queue.shift(); solved++; card.classList.remove("shake"); next(); } else { wrong++; card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); msg.textContent = T("ليس هذا التصنيف، حاول مرة أخرى.", "Not that category — try again."); }
  } } }, ctx.L(label))));
  host.append(prog, card, opts, msg); next();
}

/** items in the CORRECT order; shown shuffled. */
export function orderGame(host, ctx, items) {
  const { H, btn, T } = kit(ctx); let n = 0, wrong = 0; let idx = items.map((_, i) => i);
  do { idx.sort(() => Math.random() - 0.5); } while (idx.every((v, i) => v === i) && items.length > 1);
  const list = H("div", { class: "fx-order" }), msg = H("p", { class: "fx-cap", "aria-live": "polite" }), steps = H("ol", { class: "fx-prog" });
  const tiles = idx.map((i) => H("button", { type: "button", class: "fx-tile", on: { click: (e) => {
    if (e.currentTarget.disabled) return;
    if (i === n) { e.currentTarget.disabled = true; e.currentTarget.classList.add("ok"); steps.append(H("li", { class: "past" }, ctx.L(items[i]))); n++; msg.textContent = n === items.length ? T(`ممتاز! الترتيب صحيح (أخطاء: ${wrong}).`, `Correct order! (mistakes: ${wrong}).`) : T(`صحيح. اختر الخطوة رقم ${n + 1}.`, `Right. Pick step ${n + 1}.`); if (n === items.length) ctx.done(); }
    else { wrong++; e.currentTarget.classList.add("bad"); setTimeout(() => e.currentTarget.classList.remove("bad"), 500); msg.textContent = T(`ليست هذه الخطوة رقم ${n + 1}. فكّر فيما يسبقها.`, `That is not step ${n + 1}. Think about what must come first.`); }
  } } }, ctx.L(items[i])));
  tiles.forEach((t) => list.append(t)); msg.textContent = T("اختر الخطوة رقم 1.", "Pick step 1.");
  host.append(list, msg, steps, H("div", { class: "fx-row" }, btn(T("↺ إعادة", "↺ Restart"), () => { host.textContent = ""; orderGame(host, ctx, items); })));
}

/** Simulated POSIX-like shell with a virtual file system and a task checklist. */
export function terminal(host, ctx, tasks) {
  const { H, T } = kit(ctx);
  const D = (kids = {}) => ({ t: "d", kids }), F = (data = "", mode = "644") => ({ t: "f", data, mode });
  const root = D({ home: D({ user: D({ "readme.txt": F("Welcome to FAYBIT!\n"), "todo.txt": F("1. learn the shell\n"), "secret.txt": F("top secret\n"), "script.sh": F("echo hi\n"), docs: D() }) }), etc: D({ hosts: F("127.0.0.1 localhost\n") }) });
  let cwd = ["home", "user"]; const hist = []; const done = new Set();
  const split = (p) => p.split("/").filter(Boolean);
  const walk = (path, base = cwd) => { const parts = path.startsWith("/") ? split(path) : [...base, ...split(path)]; const out = []; for (const x of parts) { if (x === ".") continue; if (x === "..") out.pop(); else out.push(x); } return out; };
  const nodeAt = (parts) => { let n = root; for (const x of parts) { if (!n || n.t !== "d" || !n.kids[x]) return null; n = n.kids[x]; } return n; };
  const abs = (p) => "/" + walk(p).join("/");
  const sym = (m) => [...m].map((d) => "" + ((+d & 4) ? "r" : "-") + ((+d & 2) ? "w" : "-") + ((+d & 1) ? "x" : "-")).join("");
  const S = {
    get cwd() { return "/" + cwd.join("/"); },
    isDir: (p) => nodeAt(walk(p, []))?.t === "d", isFile: (p) => nodeAt(walk(p, []))?.t === "f", read: (p) => nodeAt(walk(p, []))?.data ?? null,
    mode: (p) => nodeAt(walk(p, []))?.mode ?? null, modeSym: (p) => sym(nodeAt(walk(p, []))?.mode ?? "000"),
    ran: (c) => hist.some((h) => h === c || h.startsWith(c + " ")),
  };
  const screen = H("div", { class: "fx-term-out", dir: "ltr", role: "log", "aria-live": "polite" });
  const inp = H("input", { type: "text", class: "fx-term-in", dir: "ltr", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": T("أمر الطرفية", "Terminal command") });
  const prompt = H("span", { class: "fx-prompt", dir: "ltr" });
  const list = H("ul", { class: "fx-tasks" });
  const say = (t, cls = "") => screen.append(H("div", { class: cls }, t));
  const parent = (parts) => nodeAt(parts.slice(0, -1));
  function tokens(line) { const out = []; const re = /"([^"]*)"|'([^']*)'|(\S+)/g; let m; while ((m = re.exec(line))) out.push(m[1] ?? m[2] ?? m[3]); return out; }
  function exec(line) {
    const parts = tokens(line); if (!parts.length) return; let redirect = null, mode = ">";
    const ri = parts.findIndex((x) => x === ">" || x === ">>"); if (ri > -1) { mode = parts[ri]; redirect = parts[ri + 1]; parts.splice(ri); }
    const [cmd, ...a] = parts; const flags = a.filter((x) => x.startsWith("-")), args = a.filter((x) => !x.startsWith("-"));
    const need = (p) => { const n = nodeAt(walk(p)); if (!n) say(`${cmd}: ${p}: ${T("لا يوجد ملف أو مجلد بهذا الاسم", "No such file or directory")}`, "err"); return n; };
    switch (cmd) {
      case "help": say("help pwd ls [-l] cd mkdir [-p] touch cat echo [>|>>] rm [-r] cp mv chmod whoami ps clear"); break;
      case "pwd": say(S.cwd); break;
      case "whoami": say("user"); break;
      case "clear": screen.textContent = ""; break;
      case "ps": say("  PID TTY      CMD\n    1 ?        systemd\n  214 pts/0    bash\n  377 pts/0    ps"); break;
      case "ls": { const n = args[0] ? need(args[0]) : nodeAt(cwd); if (!n) break; if (n.t === "f") { say(args[0]); break; } const names = Object.keys(n.kids).sort(); if (flags.some((f) => f.includes("l"))) names.forEach((k) => { const c = n.kids[k]; say(`${c.t === "d" ? "d" : "-"}${sym(c.mode || "755")} user ${String((c.data || "").length).padStart(4)} ${k}`); }); else say(names.map((k) => (n.kids[k].t === "d" ? k + "/" : k)).join("  ") || T("(فارغ)", "(empty)")); break; }
      case "cd": { const p = walk(args[0] || "/home/user"); const n = nodeAt(p); if (!n) say(`cd: ${args[0]}: ${T("لا يوجد مجلد بهذا الاسم", "No such directory")}`, "err"); else if (n.t !== "d") say(`cd: ${args[0]}: ${T("ليس مجلدًا", "Not a directory")}`, "err"); else cwd = p; break; }
      case "mkdir": for (const a1 of args) { const p = walk(a1); if (flags.includes("-p")) { let n = root; for (const x of p) { n.kids[x] = n.kids[x] || D(); n = n.kids[x]; } } else { const par = parent(p); if (!par || par.t !== "d") say(`mkdir: ${a1}: ${T("المسار غير موجود (جرّب -p)", "no such path (try -p)")}`, "err"); else if (par.kids[p.at(-1)]) say(`mkdir: ${a1}: ${T("موجود مسبقًا", "already exists")}`, "err"); else par.kids[p.at(-1)] = D(); } } break;
      case "touch": for (const a1 of args) { const p = walk(a1); const par = parent(p); if (!par) say(`touch: ${a1}: ${T("المسار غير موجود", "no such path")}`, "err"); else if (!par.kids[p.at(-1)]) par.kids[p.at(-1)] = F(); } break;
      case "cat": for (const a1 of args) { const n = need(a1); if (n) say(n.t === "f" ? n.data.replace(/\n$/, "") : `cat: ${a1}: ${T("هذا مجلد", "Is a directory")}`, n.t === "f" ? "" : "err"); } break;
      case "echo": { const txt = args.join(" "); if (redirect) { const p = walk(redirect), par = parent(p); if (!par) say(`echo: ${redirect}: ${T("المسار غير موجود", "no such path")}`, "err"); else { const k = p.at(-1); if (!par.kids[k]) par.kids[k] = F(); par.kids[k].data = mode === ">>" ? par.kids[k].data + txt + "\n" : txt + "\n"; } } else say(txt); break; }
      case "rm": for (const a1 of args) { const p = walk(a1), par = parent(p), n = nodeAt(p); if (!n) say(`rm: ${a1}: ${T("غير موجود", "not found")}`, "err"); else if (n.t === "d" && !flags.some((f) => f.includes("r"))) say(`rm: ${a1}: ${T("مجلد (استخدم -r)", "is a directory (use -r)")}`, "err"); else delete par.kids[p.at(-1)]; } break;
      case "cp": case "mv": { if (args.length < 2) { say(`${cmd}: ${T("المصدر والوجهة مطلوبان", "source and destination required")}`, "err"); break; } const sp = walk(args[0]), src = nodeAt(sp); if (!src) { say(`${cmd}: ${args[0]}: ${T("غير موجود", "not found")}`, "err"); break; } let dp = walk(args[1]); const dn = nodeAt(dp); if (dn?.t === "d") dp = [...dp, sp.at(-1)]; const dpar = parent(dp); if (!dpar) { say(`${cmd}: ${args[1]}: ${T("المسار غير موجود", "no such path")}`, "err"); break; } dpar.kids[dp.at(-1)] = cmd === "cp" ? JSON.parse(JSON.stringify(src)) : src; if (cmd === "mv") delete parent(sp).kids[sp.at(-1)]; break; }
      case "chmod": { const m = args[0]; const n = args[1] && need(args[1]); if (!n) break; if (/^[0-7]{3}$/.test(m)) n.mode = m; else { const g = /^([ugoa]*)([+-])([rwx]+)$/.exec(m || ""); if (!g) { say(`chmod: ${T("صيغة غير صالحة", "invalid mode")}: ${m}`, "err"); break; } const who = g[1] || "a"; const bit = [...g[3]].reduce((x, c) => x | ({ r: 4, w: 2, x: 1 })[c], 0); n.mode = [...(n.mode || "644")].map((d, i) => { const hit = who.includes("a") || who.includes("ugo"[i]); return hit ? String(g[2] === "+" ? (+d | bit) : (+d & ~bit)) : d; }).join(""); } break; }
      default: say(`${cmd}: ${T("أمر غير معروف. اكتب help", "command not found. Type help")}`, "err");
    }
  }
  function paint() { prompt.textContent = `user@faybit:${S.cwd.replace("/home/user", "~")}$ `; list.textContent = ""; let all = true; for (const t of tasks) { const ok = (() => { try { return t.check(S); } catch { return false; } })(); if (ok) done.add(t.id); const d = done.has(t.id); all = all && d; list.append(H("li", { class: d ? "ok" : "" }, H("span", {}, d ? "✓" : "○"), ctx.L(t.text))); } if (all) ctx.done(); }
  const log = []; let hi = 0;
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const line = inp.value.trim(); inp.value = ""; if (!line) return; log.push(line); hi = log.length; say(prompt.textContent + line, "cmd"); try { exec(line); } catch (err) { say(String(err.message), "err"); } hist.push(line.replace(/\s+/g, " ")); paint(); screen.scrollTop = screen.scrollHeight; }
    else if (e.key === "ArrowUp") { if (hi > 0) inp.value = log[--hi]; e.preventDefault(); } else if (e.key === "ArrowDown") { inp.value = hi < log.length - 1 ? log[++hi] : ""; hi = Math.min(hi, log.length); e.preventDefault(); }
  });
  host.append(list, H("div", { class: "fx-term", dir: "ltr", on: { click: () => inp.focus() } }, screen, H("div", { class: "fx-term-line" }, prompt, inp)), H("p", { class: "fx-hint" }, T("محاكاة داخل الصفحة فقط. اضغط ↑ لاستدعاء الأوامر السابقة.", "In-page simulation only. Press ↑ to recall previous commands.")));
  say(T("اكتب help لقائمة الأوامر.", "Type help for the command list.")); paint();
}
