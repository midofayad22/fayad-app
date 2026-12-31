/*
  Code drills at the end of a lesson, made from the lesson's own example so every answer is the authored code:
  drag (or tap) words into blanks, type the missing word, and put the lines back in order. Practice only: nothing is saved.
*/
const STR = {
  ar: { title: "تمرين على الكود", sub: "من مثال الدرس نفسه", fill: "اسحب الكلمة", type: "اكتب بإيدك", order: "رتّب السطور",
    fillQ: "اسحب كل كلمة لمكانها، أو اضغط عليها. اضغط على الفراغ لو عايز تفضّيه.", typeQ: "اكتب الكلمة الناقصة في كل فراغ بنفسك.", orderQ: "رتّب السطور بنفس ترتيب مثال الدرس.",
    check: "تحقّق", again: "من الأول", show: "اعرض الحل", ok: "✓ صح كله، برافو.", bad: (n, t) => `✕ صح ${n} من ${t}. الغلط متعلّم بالأحمر.`, empty: "فيه فراغات لسه فاضية.", up: "لفوق", down: "لتحت", blank: (i) => `فراغ ${i}` },
  en: { title: "Code exercise", sub: "Built from this lesson's example", fill: "Drag the word", type: "Type it", order: "Order the lines",
    fillQ: "Drag each word into place, or tap it. Tap a blank to empty it.", typeQ: "Type the missing word into each blank yourself.", orderQ: "Put the lines in the same order as the lesson's example.",
    check: "Check", again: "Start over", show: "Show answer", ok: "✓ All correct, well done.", bad: (n, t) => `✕ ${n} of ${t} correct. Mistakes are marked in red.`, empty: "Some blanks are still empty.", up: "Move up", down: "Move down", blank: (i) => `Blank ${i}` },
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
  const fill = withClosers(spread(all.filter((c) => clean.slice(c.at - 2, c.at) !== "</"), 4), all, clean);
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

export function mountDrills({ doc, before, code, track, lang }) {
  doc.getElementById("drillCard")?.remove();
  const drills = buildDrills(code, track);
  if (!drills.length || !before) return;
  const S = STR[lang] || STR.ar;
  const el = (tag, cls, text) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const button = (cls, text, fn) => { const b = el("button", cls, text); b.type = "button"; b.addEventListener("click", fn); return b; };

  const card = el("section", "drill-card"); card.id = "drillCard";
  const head = el("div", "drill-head"); head.append(el("h2", "", S.title), el("p", "", S.sub));
  const tabs = el("div", "drill-tabs"); tabs.setAttribute("role", "tablist");
  const body = el("div", "drill-body");
  card.append(head, tabs, body);

  function render(drill) {
    body.textContent = "";
    body.append(el("p", "drill-q", S[drill.kind + "Q"]));
    const status = el("p", "drill-status"); status.setAttribute("role", "status");
    const actions = el("div", "drill-actions");
    let check, solve;

    if (drill.kind === "order") {
      const list = el("ol", "drill-lines"); list.dir = "ltr";
      let order = [...drill.start], dragged = null;
      const move = (from, to) => { if (to < 0 || to >= order.length || from === to) return; order.splice(to, 0, order.splice(from, 1)[0]); draw(); status.textContent = ""; };
      const draw = () => {
        list.textContent = "";
        order.forEach((line, i) => {
          const li = el("li"); li.draggable = true;
          li.addEventListener("dragstart", (e) => { dragged = i; e.dataTransfer.setData("text/plain", line); });
          li.addEventListener("dragover", (e) => e.preventDefault());
          li.addEventListener("drop", (e) => { e.preventDefault(); if (dragged !== null) move(dragged, i); dragged = null; });
          const up = button("drill-move", "▲", () => move(i, i - 1)), down = button("drill-move", "▼", () => move(i, i + 1));
          up.setAttribute("aria-label", S.up); down.setAttribute("aria-label", S.down); up.disabled = i === 0; down.disabled = i === order.length - 1;
          li.append(el("code", "", line), up, down); list.append(li);
        });
      };
      draw(); body.append(list);
      check = () => {
        let right = 0;
        [...list.children].forEach((li, i) => { const ok = order[i] === drill.lines[i]; if (ok) right++; li.className = ok ? "is-right" : "is-wrong"; });
        return { right, total: order.length };
      };
      solve = () => { order = [...drill.lines]; draw(); };
    } else {
      const pre = el("pre", "drill-code"); pre.dir = "ltr";
      const slots = [];
      let last = 0;
      drill.blanks.forEach((b, i) => {
        pre.append(drill.code.slice(last, b.at)); last = b.at + b.word.length;
        let slot;
        if (drill.kind === "type") {
          slot = el("input", "drill-slot"); slot.type = "text"; slot.autocomplete = "off"; slot.spellcheck = false; slot.autocapitalize = "off";
          slot.size = Math.max(3, b.word.length + 1); slot.addEventListener("input", () => { slot.classList.remove("is-right", "is-wrong"); status.textContent = ""; });
        } else {
          slot = button("drill-slot", "", () => put(slot, ""));
          slot.style.minWidth = `${Math.max(4, b.word.length + 2)}ch`;
          slot.addEventListener("dragover", (e) => e.preventDefault());
          slot.addEventListener("drop", (e) => { e.preventDefault(); put(slot, e.dataTransfer.getData("text/plain")); });
        }
        slot.setAttribute("aria-label", S.blank(i + 1));
        slots.push(slot); pre.append(slot);
      });
      pre.append(drill.code.slice(last));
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
      function put(slot, word) { set(slot, word); status.textContent = ""; sync(); }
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

    actions.append(
      button("drill-btn is-main", S.check, () => {
        const r = check();
        status.textContent = !r ? S.empty : r.right === r.total ? S.ok : S.bad(r.right, r.total);
        status.className = "drill-status " + (!r ? "" : r.right === r.total ? "is-right" : "is-wrong");
      }),
      button("drill-btn", S.again, () => render(drill)),
      button("drill-btn", S.show, () => { solve(); status.textContent = ""; }),
    );
    body.append(actions, status);
  }

  drills.forEach((d, i) => {
    const t = button("drill-tab", S[d.kind], () => { [...tabs.children].forEach((x) => x.setAttribute("aria-selected", String(x === t))); render(d); });
    t.setAttribute("role", "tab"); t.setAttribute("aria-selected", String(i === 0)); tabs.append(t);
  });
  render(drills[0]);
  before.before(card);
}
