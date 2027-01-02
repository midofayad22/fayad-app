/*
  Code drills at the end of a lesson, made from the lesson's own example so every answer is the authored code:
  drag (or tap) words into blanks, type the missing word, and put the lines back in order. Practice only: nothing is saved.
*/
const STR = {
  ar: { title: "تمرين على الكود", sub: "من مثال الدرس نفسه", fill: "أكمل", type: "اكتب", order: "رتّب",
    fillQ: "اسحب كل كلمة لمكانها أو اضغط عليها.", typeQ: "اكتب الكلمة الناقصة في كل فراغ.", orderQ: "اضغط على سطرين عشان تبدّل مكانهم، أو اسحب السطر.",
    check: "تأكيد الإجابة", next: "التمرين التالي ←", finish: "إنهاء التمرين ✓", done: "خلّصت تمارين الدرس", doneSub: "جاهز للاختبار اللي تحت.", of: (a, b) => `تمرين ${a} من ${b}`, again: "من الأول", show: "اعرض الحل", ok: "إجابة صحيحة", okSub: "كل حاجة في مكانها، كمّل للتمرين اللي بعده.", bad: "محتاج مراجعة", close: "قربت جدًا", badSub: (n, t) => `${n} من ${t} في مكانها الصح. عدّل المعلَّم بالأحمر وجرّب تاني.`, empty: "لسه ما خلصتش", emptySub: "املا كل الفراغات الأول وبعدها تحقّق.", shown: "ده الحل", shownSub: "اقرأه كويس، وبعدها جرّب تحلّه بنفسك.", retry: "جرّب بنفسك", blank: (i) => `فراغ ${i}` },
  en: { title: "Code exercise", sub: "Built from this lesson's example", fill: "Fill", type: "Type", order: "Order",
    fillQ: "Drag each word into place, or tap it.", typeQ: "Type the missing word into each blank.", orderQ: "Tap two lines to swap them, or drag a line.",
    check: "Submit answer", next: "Next exercise →", finish: "Finish ✓", done: "All exercises done", doneSub: "You are ready for the quiz below.", of: (a, b) => `Exercise ${a} of ${b}`, again: "Start over", show: "Show answer", ok: "Correct", okSub: "Everything is in place. Move on to the next one.", bad: "Needs another look", close: "Very close", badSub: (n, t) => `${n} of ${t} in the right place. Fix the red ones and try again.`, empty: "Not finished yet", emptySub: "Fill every blank first, then check.", shown: "Here is the answer", shownSub: "Read it through, then try it yourself.", retry: "Try it myself", blank: (i) => `Blank ${i}` },
};

const MARKUP = ["html", "bs", "tw", "vue", "angular"];
const mask = (code, re) => code.replace(re, (m) => m.replace(/[^\n]/g, " "));

export function candidates(code, track) {
  const found = [];
  const add = (text, re, group = 0) => { for (const m of text.matchAll(re)) { const word = m[group]; found.push({ at: m.index + m[0].indexOf(word), word }); } };
  let src = mask(code, /<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g);
  if (MARKUP.includes(track)) {
    add(src, /<\/?([a-z][a-z0-9-]*)/g, 1);
    add(src, /\s([a-zA-Z:@*#[(][\w:.@*#\-[\]()]*)=["']/g, 1);
    if (track === "bs" || track === "tw") for (const m of src.matchAll(/class="([^"]*)"/g)) for (const c of m[1].matchAll(/[^\s]+/g)) found.push({ at: m.index + 7 + c.index, word: c[0] });
  }
  if (track === "css") {
    add(src, /[{;]\s*([a-z-]+)\s*:(?!:)/g, 1);
    add(src, /[a-z-]\s*:\s*([a-z][a-z-]+|-?[\d.]+(?:px|rem|em|%|fr|s|ms|vh|vw|ch)?)(?=\s*[;}])/g, 1);
  }
  if (["js", "ajs", "ts", "react", "vue", "angular"].includes(track)) {
    const js = mask(mask(src, /(^|[^:])\/\/.*$/gm), /(["'`])(?:\\.|(?!\1)[^\\\n])*\1/g);
    add(js, /(?<![\w.<\/-])(const|let|function|return|await|async|class|new|import|export|from|interface|type|extends|for|of|if|else|try|catch|throw)(?![\w-])(?!=)/g, 1);
    add(js, /\.([a-zA-Z_]\w*)\s*\(/g, 1);
    add(js, /(?<![\w.])(use[A-Z]\w*|signal|computed|effect|ref|reactive)\s*[(<]/g, 1);
  }
  found.sort((a, b) => a.at - b.at);
  return found.filter((c, i) => !i || c.at >= found[i - 1].at + found[i - 1].word.length);
}

// up to n spans spread over the code, preferring different words
function spread(list, n, taken = new Set()) {
  const free = list.filter((c) => !taken.has(c.at));
  const picked = [];
  const words = new Set();
  const step = Math.max(1, free.length / n);
  for (let k = 0; k < n && k * step < free.length; k++) {
    let i = Math.floor(k * step);
    while (i < free.length && (words.has(free[i].word) || picked.includes(free[i]))) i++;
    if (i < free.length) { picked.push(free[i]); words.add(free[i].word); }
  }
  return picked.sort((a, b) => a.at - b.at);
}

// deterministic shuffle: the same lesson always presents the same order, and never the solved one
function shuffle(items) {
  const key = (s, i) => [...String(s)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, i * 131 + 7);
  const out = items.map((v, i) => ({ v, k: key(v, i) })).sort((a, b) => a.k - b.k).map((o) => o.v);
  if (out.length > 1 && out.every((v, i) => v === items[i])) out.push(out.shift());
  return out;
}

// a tag name left readable in its closing tag gives the answer away, so both ends are blanked together
function withClosers(picked, all, code) {
  const out = new Set(picked);
  for (const c of picked) {
    if (code[c.at - 1] !== "<") continue;
    let depth = 0;
    for (const d of all) {
      if (d.at <= c.at || d.word !== c.word) continue;
      if (code[d.at - 1] === "<") depth++;
      else if (code.slice(d.at - 2, d.at) === "</") { if (!depth) { out.add(d); break; } depth--; }
    }
  }
  return [...out].sort((a, b) => a.at - b.at);
}

export function buildDrills(code, track) {
  const clean = String(code || "").replace(/\s+$/, "");
  if (!clean) return [];
  const all = candidates(clean, track);
  const out = [];
  const fill = withClosers(spread(all.filter((c) => clean.slice(c.at - 2, c.at) !== "</"), MARKUP.includes(track) ? 3 : 4), all, clean);
  if (fill.length >= 2) {
    const words = fill.map((c) => c.word);
    const extra = [...new Set(all.map((c) => c.word))].filter((w) => !words.includes(w)).slice(0, 2);
    out.push({ kind: "fill", code: clean, blanks: fill, bank: shuffle([...words, ...extra]) });
  }
  const typed = withClosers(spread(all.filter((c) => clean.slice(c.at - 2, c.at) !== "</"), 2, new Set(fill.map((c) => c.at))), all, clean);
  if (typed.length) out.push({ kind: "type", code: clean, blanks: typed });
  const lines = clean.split("\n").filter((l) => l.trim());
  if (lines.length >= 3 && lines.length <= 10) out.push({ kind: "order", lines, start: shuffle(lines) });
  return out;
}

// one token class per character, so the code can be cut anywhere (around blanks) and stay coloured
export function paint(code, track) {
  const cls = new Array(code.length).fill("");
  const mark = (re, name, group = 0) => {
    for (const m of code.matchAll(re)) {
      const at = m.index + m[0].indexOf(m[group]);
      if (!cls[at]) cls.fill(name, at, at + m[group].length);
    }
  };
  mark(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, "cmt");
  if (!["html", "bs", "tw", "css"].includes(track)) mark(/(?<![:\\])\/\/.*$/gm, "cmt");
  mark(/(["'`])(?:\\.|(?!\1)[^\\\n])*\1/g, "str");
  if (MARKUP.includes(track) || track === "react") { mark(/<\/?([A-Za-z][\w-]*)/g, "tag", 1); mark(/\s([\w@*#:.\-[\]()]+)=/g, "attr", 1); }
  if (track === "css") { mark(/[{;]\s*([a-z-]+)\s*:/g, "attr", 1); mark(/([^{}\n;]+?)\s*\{/g, "tag", 1); mark(/#[0-9a-fA-F]{3,8}\b|-?\b\d+(?:\.\d+)?(?:px|rem|em|%|fr|s|ms|vh|vw|ch)?/g, "num"); }
  if (["js", "ajs", "ts", "react", "vue", "angular"].includes(track)) {
    mark(/\b(const|let|var|function|return|await|async|class|new|import|export|from|interface|type|extends|for|of|in|if|else|try|catch|throw|this)\b/g, "kw");
    mark(/\b([a-zA-Z_]\w*)\s*\(/g, "fn", 1);
    mark(/\b(true|false|null|undefined|\d+(?:\.\d+)?)\b/g, "num");
  }
  return cls;
}

export function mountDrills({ doc, before, code, track, lang }) {
  doc.getElementById("drillCard")?.remove();
  const drills = buildDrills(code, track);
  if (!drills.length || !before) return;
  const S = STR[lang] || STR.ar;
  const el = (tag, cls, text) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const button = (cls, text, fn) => { const b = el("button", cls, text); b.type = "button"; b.addEventListener("click", fn); return b; };
  // coloured copy of code[from..to], appended to the current numbered line
  const writer = (box, source) => {
    const cls = paint(source, track);
    let line = el("span", "dl"); box.append(line);
    return {
      text(from, to) {
        for (let i = from; i < to;) {
          if (source[i] === "\n") { line = el("span", "dl"); box.append(line); i++; continue; }
          let j = i + 1;
          while (j < to && source[j] !== "\n" && cls[j] === cls[i]) j++;
          line.append(cls[i] ? el("span", `tk-${cls[i]}`, source.slice(i, j)) : source.slice(i, j));
          i = j;
        }
      },
      add(node) { line.append(node); },
    };
  };

  const card = el("section", "drill-card"); card.id = "drillCard";
  // one exercise on screen at a time: answer, submit, move on
  const head = el("div", "drill-head");
  const count = el("p", "drill-count");
  const tabs = el("div", "drill-tabs"); tabs.setAttribute("role", "tablist");
  const again = button("drill-again", "↺", () => open(current)); again.title = S.again; again.setAttribute("aria-label", S.again);
  head.append(el("h2", "", S.title), count, again, tabs);
  const body = el("div", "drill-body");
  card.append(head, body);
  let current = 0;
  const solved = drills.map(() => false);

  function open(i) {
    current = i;
    [...tabs.children].forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.classList.toggle("is-done", solved[k]); });
    count.textContent = S.of(i + 1, drills.length);
    render(drills[i]);
  }
  function finish() {
    body.textContent = ""; body.className = "drill-body is-done";
    body.append(el("p", "drill-done", S.done), el("p", "drill-q", S.doneSub), button("drill-check", S.again, () => { solved.fill(false); open(0); }));
    [...tabs.children].forEach((t) => t.setAttribute("aria-selected", "false"));
  }

  function render(drill) {
    body.textContent = "";
    body.className = "drill-body";
    body.append(el("p", "drill-q", S[drill.kind + "Q"]));
    // result panel: icon, short verdict, one line of guidance and one pip per blank or line
    const status = el("div", "drill-result"); status.setAttribute("role", "status");
    const clear = () => { status.textContent = ""; status.removeAttribute("data-state"); };
    const report = (state, title, sub, marks) => {
      clear(); status.dataset.state = state;
      const mark = el("span", "drill-mark", { ok: "✓", part: "!", empty: "…", shown: "i" }[state]); mark.setAttribute("aria-hidden", "true");
      const text = el("div", "drill-verdict"); text.append(el("strong", "", title), el("span", "", sub));
      if (marks) { const pips = el("div", "drill-pips"); pips.setAttribute("aria-hidden", "true"); marks.forEach((ok) => pips.append(el("i", ok ? "is-on" : ""))); text.append(pips); }
      status.append(mark, text);
    };
    let check, solve;

    if (drill.kind === "order") {
      const list = el("div", "drill-code drill-lines"); list.dir = "ltr";
      const source = drill.lines.join("\n");
      let order = [...drill.start], picked = null, dragged = null;
      const swap = (a, b) => { [order[a], order[b]] = [order[b], order[a]]; picked = null; clear(); draw(); };
      const draw = () => {
        list.textContent = "";
        order.forEach((line, i) => {
          const row = button("dl drill-row", "", () => { if (picked === null) { picked = i; draw(); list.children[i].focus(); } else if (picked === i) { picked = null; draw(); } else swap(picked, i); });
          row.draggable = true; row.setAttribute("aria-pressed", String(picked === i));
          row.addEventListener("dragstart", (e) => { dragged = i; e.dataTransfer.setData("text/plain", line); });
          row.addEventListener("dragover", (e) => e.preventDefault());
          row.addEventListener("drop", (e) => { e.preventDefault(); if (dragged !== null && dragged !== i) swap(dragged, i); dragged = null; });
          const cls = paint(source, track), start = drill.lines.slice(0, drill.lines.indexOf(line)).join("\n").length + (drill.lines.indexOf(line) ? 1 : 0);
          for (let a = 0; a < line.length;) { let b = a + 1; while (b < line.length && cls[start + b] === cls[start + a]) b++; row.append(cls[start + a] ? el("span", `tk-${cls[start + a]}`, line.slice(a, b)) : line.slice(a, b)); a = b; }
          list.append(row);
        });
      };
      draw(); body.append(list);
      check = () => {
        let right = 0;
        [...list.children].forEach((row, i) => { const ok = order[i] === drill.lines[i]; if (ok) right++; row.classList.add(ok ? "is-right" : "is-wrong"); });
        return { right, total: order.length };
      };
      solve = () => { order = [...drill.lines]; picked = null; draw(); };
    } else {
      const pre = el("pre", "drill-code"); pre.dir = "ltr";
      const out = writer(pre, drill.code);
      const slots = [];
      let last = 0;
      drill.blanks.forEach((b, i) => {
        out.text(last, b.at); last = b.at + b.word.length;
        let slot;
        if (drill.kind === "type") {
          slot = el("input", "drill-slot"); slot.type = "text"; slot.autocomplete = "off"; slot.spellcheck = false; slot.autocapitalize = "off";
          slot.size = Math.max(3, b.word.length + 1); slot.addEventListener("input", () => { slot.classList.remove("is-right", "is-wrong"); clear(); });
          slot.addEventListener("keydown", (e) => { if (e.key === "Enter") verify(); });
        } else {
          slot = button("drill-slot", "", () => put(slot, ""));
          slot.style.minWidth = `${Math.max(4, b.word.length + 1)}ch`;
          slot.addEventListener("dragover", (e) => e.preventDefault());
          slot.addEventListener("drop", (e) => { e.preventDefault(); put(slot, e.dataTransfer.getData("text/plain")); });
        }
        slot.setAttribute("aria-label", S.blank(i + 1));
        slots.push(slot); out.add(slot);
      });
      out.text(last, drill.code.length);
      body.append(pre);
      const value = (s) => (drill.kind === "type" ? s.value.trim() : s.textContent);
      const set = (s, v) => { if (drill.kind === "type") s.value = v; else s.textContent = v; s.classList.remove("is-right", "is-wrong"); };
      let chips = [];
      // a word of the bank is used up once it sits in a blank
      const sync = () => {
        const used = {};
        slots.forEach((s) => { const v = value(s); if (v) used[v] = (used[v] || 0) + 1; });
        chips.forEach((c) => { const w = c.textContent; c.disabled = used[w] > 0; if (used[w]) used[w]--; });
      };
      function put(slot, word) { set(slot, word); clear(); sync(); }
      if (drill.kind === "fill") {
        const bank = el("div", "drill-bank"); bank.dir = "ltr";
        chips = drill.bank.map((w) => {
          const c = button("drill-chip", w, () => { const empty = slots.find((s) => !s.textContent); if (empty) put(empty, w); });
          c.draggable = true; c.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", w));
          bank.append(c); return c;
        });
        body.append(bank);
      }
      check = () => {
        if (slots.some((s) => !value(s))) return null;
        let right = 0;
        slots.forEach((s, i) => { const ok = value(s) === drill.blanks[i].word; if (ok) right++; s.classList.toggle("is-right", ok); s.classList.toggle("is-wrong", !ok); });
        return { right, total: slots.length };
      };
      solve = () => { slots.forEach((s, i) => set(s, drill.blanks[i].word)); sync(); };
    }

    // the answer is offered only after a real attempt; a correct answer turns the button into "next"
    const show = button("drill-show", S.show, () => { solve(); report("shown", S.shown, S.shownSub); show.hidden = true; submit.hidden = true; retry.hidden = false; });
    show.hidden = true;
    const retry = button("drill-check", S.retry, () => open(current));
    retry.hidden = true;
    const last = current === drills.length - 1;
    const next = button("drill-next", last ? S.finish : S.next, () => (last ? finish() : open(current + 1)));
    next.hidden = true;
    const submit = button("drill-check", S.check, verify);
    function verify() {
      const r = check();
      const ok = !!r && r.right === r.total;
      if (!r) report("empty", S.empty, S.emptySub);
      else if (ok) report("ok", S.ok, S.okSub);
      else report("part", r.right * 2 >= r.total ? S.close : S.bad, S.badSub(r.right, r.total), [...body.querySelectorAll(".drill-slot, .drill-row")].map((n) => n.classList.contains("is-right")));
      show.hidden = !r || ok;
      submit.hidden = ok; next.hidden = !ok;
      if (ok) { solved[current] = true; tabs.children[current].classList.add("is-done"); next.focus({ preventScroll: true }); }
    }
    const foot = el("div", "drill-foot"), actions = el("div", "drill-actions");
    actions.append(show, submit, retry, next);
    foot.append(status, actions);
    body.append(foot);
  }

  drills.forEach((d, i) => {
    const t = button("drill-tab", S[d.kind], () => open(i));
    t.setAttribute("role", "tab"); tabs.append(t);
  });
  open(0);
  before.before(card);
}
