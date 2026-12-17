/*
  Layout Lab — the simulator inside Layout Harbor. Pick the layout visually, read the generated CSS, copy it.
  Nothing here runs learner code: every value comes from a <select>, a stepper or a click on a cell, and tracks are validated before use.
  Output style: one declaration per line, 2-space indent, only the properties that differ from the defaults, with a short comment per line.
*/
const F = window.FAYAD;
const lang = () => (F?.i18n?.lang === "en" ? "en" : "ar");

const DICT = {
  ar: {
    "lab.t": "المحاكي", "lab.flex": "Flexbox", "lab.grid": "Grid", "lab.sub": "اختر التخطيط الذي تريده وشاهده يتحرك، ثم انسخ الكود النظيف الجاهز.",
    "lab.dir": "الاتجاه (flex-direction)", "lab.wrap": "اللف (flex-wrap)", "lab.jc": "التوزيع على المحور الرئيسي (justify-content)", "lab.ai": "المحاذاة على المحور المتقاطع (align-items)", "lab.ac": "توزيع الأسطر (align-content)", "lab.gap": "المسافة (gap)", "lab.n": "عدد العناصر",
    "lab.cols": "الأعمدة", "lab.rows": "الصفوف", "lab.add": "إضافة", "lab.del": "حذف", "lab.ji": "محاذاة أفقية داخل الخلية (justify-items)", "lab.ali": "محاذاة رأسية داخل الخلية (align-items)", "lab.preset": "قوالب جاهزة",
    "lab.paint": "ارسم منطقة: اضغط خلية البداية ثم خلية النهاية", "lab.areas": "استعمال grid-template-areas (أسماء المناطق)", "lab.clear": "مسح المناطق", "lab.name": "اسم المنطقة",
    "lab.copy": "نسخ الكود", "lab.copied": "تم النسخ ✓", "lab.css": "CSS", "lab.html": "HTML", "lab.auto": "تلقائي", "lab.cell": "الخلية",
    "p.equal": "عمودان متساويان", "p.sidebar": "شريط جانبي + محتوى", "p.cards": "بطاقات متجاوبة", "p.grail": "الكأس المقدسة", "p.gallery": "معرض 3 أعمدة",
    "lab.hint.pick": "اضغط خلية ثانية لإكمال المنطقة", "lab.default": "القيمة الافتراضية",
  },
  en: {
    "lab.t": "Simulator", "lab.flex": "Flexbox", "lab.grid": "Grid", "lab.sub": "Pick the layout you want, watch it move, then copy the clean, ready-made code.",
    "lab.dir": "Direction (flex-direction)", "lab.wrap": "Wrapping (flex-wrap)", "lab.jc": "Main-axis distribution (justify-content)", "lab.ai": "Cross-axis alignment (align-items)", "lab.ac": "Row distribution (align-content)", "lab.gap": "Gap", "lab.n": "Number of items",
    "lab.cols": "Columns", "lab.rows": "Rows", "lab.add": "Add", "lab.del": "Remove", "lab.ji": "Horizontal alignment in the cell (justify-items)", "lab.ali": "Vertical alignment in the cell (align-items)", "lab.preset": "Presets",
    "lab.paint": "Draw an area: click the start cell then the end cell", "lab.areas": "Use grid-template-areas (named areas)", "lab.clear": "Clear areas", "lab.name": "Area name",
    "lab.copy": "Copy code", "lab.copied": "Copied ✓", "lab.css": "CSS", "lab.html": "HTML", "lab.auto": "auto", "lab.cell": "Cell",
    "p.equal": "Two equal columns", "p.sidebar": "Sidebar + content", "p.cards": "Responsive cards", "p.grail": "Holy grail", "p.gallery": "3-column gallery",
    "lab.hint.pick": "Click a second cell to finish the area", "lab.default": "default",
  },
};
F?.i18n?.extend?.({ ar: DICT.ar, en: DICT.en });
const T = (k) => DICT[lang()][k] ?? k;

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v); }
  for (const c of kids.flat()) if (c != null) n.append(c.nodeType ? c : document.createTextNode(c));
  return n;
};

/* ---------- code view: highlighted, copyable ---------- */
function codeView(title) {
  const pre = el("pre", { class: "lab-code", dir: "ltr", tabindex: "0" });
  const btn = el("button", { type: "button", class: "fqg-btn ghost lab-copy" }, T("lab.copy"));
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(pre.textContent); } catch { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand?.("copy"); s.removeAllRanges(); }
    btn.textContent = T("lab.copied"); setTimeout(() => (btn.textContent = T("lab.copy")), 1400);
  });
  const root = el("div", { class: "lab-codebox" }, el("div", { class: "lab-codebar" }, el("b", {}, title), btn), pre);
  const span = (cls, txt) => { const n = el("span", { class: cls }); n.textContent = txt; return n; };
  const set = (lines) => {
    pre.textContent = "";
    lines.forEach((l, i) => {
      const m = /^(\s*)([\w-]+)(:\s*)(.*?)(;)(\s*\/\*.*\*\/)?$/.exec(l);
      if (m) pre.append(m[1], span("lc-p", m[2]), m[3], span("lc-v", m[4]), m[5], m[6] ? span("lc-c", m[6]) : "");
      else if (l.trim().startsWith("/*") || /^\s*<!--/.test(l)) pre.append(span("lc-c", l));
      else if (/^\s*grid-template-areas:/.test(l)) { const [a, ...r] = l.split("/*"); pre.append(span("lc-p", a.trimEnd()), r.length ? span("lc-c", "  /*" + r.join("/*")) : ""); }
      else if (/^\s*"/.test(l)) pre.append(span("lc-v", l));
      else if (/^\s*<\/?\w/.test(l)) pre.append(l.replace(/^(\s*)(<\/?)(\w+)(.*?)(>)(.*)$/, "$1$2$3$4$5$6") === l ? span("lc-t", l) : span("lc-t", l));
      else pre.append(span("lc-s", l));
      if (i < lines.length - 1) pre.append("\n");
    });
  };
  return { root, set, btn };
}
const decl = (prop, val, note) => `  ${prop}: ${val};${note ? `  /* ${note} */` : ""}`;

/* ---------- Flexbox simulator ---------- */
function flexLab() {
  const S = { dir: "row", wrap: "nowrap", jc: "flex-start", ai: "stretch", ac: "normal", gap: 0, n: 5 };
  const sizes = [[56, 40], [70, 64], [48, 48], [84, 36], [60, 56], [52, 44], [76, 50], [58, 62]];
  const colors = ["#22d3ee", "#f4c95d", "#f472b6", "#a3e635", "#fb923c", "#c4b5fd", "#5eead4", "#fda4af"];
  const stage = el("div", { class: "lab-stage lab-flexstage", role: "img" });
  const code = codeView("CSS"), html = codeView("HTML");
  const sel = (key, label, opts) => { const s = el("select", { id: `lf-${key}` }, opts.map((o) => el("option", { value: o }, o))); s.value = S[key]; s.addEventListener("change", () => { S[key] = s.value; paint(); }); return el("label", { class: "lab-f" }, el("span", {}, label), s); };
  const rng = (key, label, min, max) => { const o = el("output", {}, String(S[key])); const r = el("input", { type: "range", min, max, value: S[key] }); r.addEventListener("input", () => { S[key] = +r.value; o.textContent = r.value + (key === "gap" ? "px" : ""); paint(); }); return el("label", { class: "lab-f" }, el("span", {}, label), el("div", { class: "lab-rng" }, r, o)); };
  const controls = el("div", { class: "lab-controls" },
    sel("dir", T("lab.dir"), ["row", "row-reverse", "column", "column-reverse"]), sel("wrap", T("lab.wrap"), ["nowrap", "wrap", "wrap-reverse"]),
    sel("jc", T("lab.jc"), ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"]), sel("ai", T("lab.ai"), ["stretch", "flex-start", "center", "flex-end", "baseline"]),
    sel("ac", T("lab.ac"), ["normal", "flex-start", "center", "flex-end", "space-between", "space-around", "stretch"]), rng("gap", T("lab.gap"), 0, 32), rng("n", T("lab.n"), 1, 8));
  function paint() {
    stage.textContent = "";
    Object.assign(stage.style, { display: "flex", flexDirection: S.dir, flexWrap: S.wrap, justifyContent: S.jc, alignItems: S.ai, alignContent: S.ac === "normal" ? "" : S.ac, gap: S.gap + "px" });
    for (let i = 0; i < S.n; i++) { const [w, h] = sizes[i]; const b = el("div", { class: "lab-box" }, "ABCDEFGH"[i]); b.style.cssText = `background:${colors[i]};` + (S.ai === "stretch" && S.dir.startsWith("row") ? `width:${w}px;` : S.ai === "stretch" ? `height:${h}px;` : `width:${w}px;height:${h}px;`); stage.append(b); }
    const lines = [".container {", decl("display", "flex", "flex container")];
    if (S.dir !== "row") lines.push(decl("flex-direction", S.dir, "main axis direction"));
    if (S.wrap !== "nowrap") lines.push(decl("flex-wrap", S.wrap, "allow multiple lines"));
    if (S.jc !== "flex-start") lines.push(decl("justify-content", S.jc, "along the main axis"));
    if (S.ai !== "stretch") lines.push(decl("align-items", S.ai, "along the cross axis"));
    if (S.ac !== "normal" && S.wrap !== "nowrap") lines.push(decl("align-content", S.ac, "between rows"));
    if (S.gap) lines.push(decl("gap", S.gap + "px", "space between items"));
    lines.push("}"); code.set(lines);
    html.set(['<div class="container">', ...Array.from({ length: S.n }, (_, i) => `  <div class="item">${"ABCDEFGH"[i]}</div>`), "</div>"]);
  }
  paint();
  return { root: el("div", { class: "lab-pane" }, el("div", { class: "lab-left" }, controls), el("div", { class: "lab-right" }, stage, code.root, html.root)), repaint: () => { code.btn.textContent = T("lab.copy"); html.btn.textContent = T("lab.copy"); } };
}

/* ---------- Grid simulator: pick the table, draw areas, read the code ---------- */
const UNITS = ["fr", "px", "%", "auto", "minmax"];
const trackCss = (t) => (t.u === "auto" ? "auto" : t.u === "minmax" ? `minmax(${t.v}px, 1fr)` : `${t.v}${t.u}`);
const PRESETS = {
  equal: { cols: [{ v: 1, u: "fr" }, { v: 1, u: "fr" }], rows: [{ v: 1, u: "fr" }, { v: 1, u: "fr" }], gap: 8, areas: [] },
  sidebar: { cols: [{ v: 90, u: "px" }, { v: 1, u: "fr" }], rows: [{ v: 1, u: "fr" }], gap: 8, areas: [{ n: "side", r1: 0, c1: 0, r2: 0, c2: 0 }, { n: "main", r1: 0, c1: 1, r2: 0, c2: 1 }] },
  cards: { cols: [{ v: 90, u: "minmax" }, { v: 90, u: "minmax" }, { v: 90, u: "minmax" }], rows: [{ v: 1, u: "fr" }, { v: 1, u: "fr" }], gap: 8, areas: [] },
  grail: { cols: [{ v: 60, u: "px" }, { v: 1, u: "fr" }, { v: 60, u: "px" }], rows: [{ v: 34, u: "px" }, { v: 1, u: "fr" }, { v: 34, u: "px" }], gap: 6, areas: [{ n: "head", r1: 0, c1: 0, r2: 0, c2: 2 }, { n: "nav", r1: 1, c1: 0, r2: 1, c2: 0 }, { n: "main", r1: 1, c1: 1, r2: 1, c2: 1 }, { n: "side", r1: 1, c1: 2, r2: 1, c2: 2 }, { n: "foot", r1: 2, c1: 0, r2: 2, c2: 2 }] },
  gallery: { cols: [{ v: 1, u: "fr" }, { v: 1, u: "fr" }, { v: 1, u: "fr" }], rows: [{ v: 50, u: "px" }, { v: 50, u: "px" }, { v: 50, u: "px" }], gap: 8, areas: [{ n: "hero", r1: 0, c1: 0, r2: 1, c2: 1 }] },
};
const PALETTE = ["#22d3ee", "#f4c95d", "#f472b6", "#a3e635", "#fb923c", "#c4b5fd", "#5eead4", "#fda4af"];
const safeName = (s) => String(s).toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/^[^a-z]+/, "").slice(0, 16) || "area";

function gridLab() {
  const S = { cols: [{ v: 1, u: "fr" }, { v: 1, u: "fr" }, { v: 1, u: "fr" }], rows: [{ v: 1, u: "fr" }, { v: 1, u: "fr" }], gap: 8, ji: "stretch", ai: "stretch", areas: [], useAreas: true, pick: null };
  const stage = el("div", { class: "lab-stage lab-gridstage" }), code = codeView("CSS"), html = codeView("HTML");
  const hint = el("p", { class: "lab-hint", role: "status" });
  const trackEditor = (key, label) => {
    const list = el("div", { class: "lab-tracks" }), root = el("div", { class: "lab-f" }, el("span", {}, label), list);
    const draw = () => {
      list.textContent = "";
      S[key].forEach((t, i) => {
        const num = el("input", { type: "number", min: 1, max: 999, value: t.v, "aria-label": `${label} ${i + 1}`, disabled: t.u === "auto" });
        const un = el("select", { "aria-label": `${label} ${i + 1}` }, UNITS.map((u) => el("option", { value: u }, u === "auto" ? T("lab.auto") : u === "minmax" ? "minmax(px,1fr)" : u))); un.value = t.u;
        num.addEventListener("input", () => { t.v = Math.max(1, Math.min(999, +num.value || 1)); paint(); }); un.addEventListener("change", () => { t.u = un.value; draw(); paint(); });
        const rm = el("button", { type: "button", class: "lab-x", "aria-label": T("lab.del") }, "×"); rm.disabled = S[key].length <= 1;
        rm.addEventListener("click", () => { S[key].splice(i, 1); S.areas = S.areas.filter((a) => a.r2 < S.rows.length && a.c2 < S.cols.length); draw(); paint(); });
        list.append(el("div", { class: "lab-track" }, el("i", {}, String(i + 1)), num, un, rm));
      });
      const add = el("button", { type: "button", class: "fqg-btn ghost lab-add" }, "+ " + T("lab.add")); add.disabled = S[key].length >= 6;
      add.addEventListener("click", () => { S[key].push({ v: 1, u: "fr" }); draw(); paint(); }); list.append(add);
    };
    return { root, draw };
  };
  const cols = trackEditor("cols", T("lab.cols")), rows = trackEditor("rows", T("lab.rows"));
  const sel = (key, label) => { const s = el("select", {}, ["stretch", "start", "center", "end"].map((o) => el("option", { value: o }, o))); s.value = S[key]; s.addEventListener("change", () => { S[key] = s.value; paint(); }); return el("label", { class: "lab-f" }, el("span", {}, label), s); };
  const gapR = el("input", { type: "range", min: 0, max: 24, value: S.gap }), gapO = el("output", {}, S.gap + "px"); gapR.addEventListener("input", () => { S.gap = +gapR.value; gapO.textContent = S.gap + "px"; paint(); });
  const useA = el("input", { type: "checkbox", checked: true, id: "lg-areas" }); useA.addEventListener("change", () => { S.useAreas = useA.checked; paint(); });
  const clear = el("button", { type: "button", class: "fqg-btn ghost" }, T("lab.clear")); clear.addEventListener("click", () => { S.areas = []; S.pick = null; paint(); });
  const presets = el("div", { class: "lab-presets", role: "group", "aria-label": T("lab.preset") }, Object.keys(PRESETS).map((k) => {
    const b = el("button", { type: "button", class: "lab-chip", "data-p": k }, T("p." + k));
    b.addEventListener("click", () => { const p = PRESETS[k]; S.cols = p.cols.map((x) => ({ ...x })); S.rows = p.rows.map((x) => ({ ...x })); S.gap = p.gap; gapR.value = p.gap; gapO.textContent = p.gap + "px"; S.areas = p.areas.map((a) => ({ ...a })); S.pick = null; cols.draw(); rows.draw(); paint(); });
    return b;
  }));
  const controls = el("div", { class: "lab-controls" }, el("div", { class: "lab-f" }, el("span", {}, T("lab.preset")), presets), cols.root, rows.root,
    el("label", { class: "lab-f" }, el("span", {}, T("lab.gap")), el("div", { class: "lab-rng" }, gapR, gapO)), sel("ji", T("lab.ji")), sel("ai", T("lab.ali")),
    el("label", { class: "lab-check" }, useA, el("span", {}, T("lab.areas"))), clear);

  const areaAt = (r, c) => { for (let i = S.areas.length - 1; i >= 0; i--) { const a = S.areas[i]; if (r >= a.r1 && r <= a.r2 && c >= a.c1 && c <= a.c2) return a; } return null; };
  function addArea(p, q) {
    const r1 = Math.min(p.r, q.r), r2 = Math.max(p.r, q.r), c1 = Math.min(p.c, q.c), c2 = Math.max(p.c, q.c);
    let n = 1; const used = new Set(S.areas.map((a) => a.n)); while (used.has("area" + n)) n++;
    S.areas.push({ n: "area" + n, r1, c1, r2, c2 });
    S.areas = S.areas.filter((a) => { for (let r = a.r1; r <= a.r2; r++) for (let c = a.c1; c <= a.c2; c++) if (areaAt(r, c) === a) return true; return false; });
  }
  function paint() {
    const nr = S.rows.length, nc = S.cols.length;
    stage.textContent = ""; stage.style.cssText = `display:grid;grid-template-columns:${S.cols.map(trackCss).join(" ")};grid-template-rows:${S.rows.map(trackCss).join(" ")};gap:${S.gap}px;justify-items:${S.ji};align-items:${S.ai}`;
    const idx = new Map(S.areas.map((a, i) => [a, i])), seen = new Set();
    for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
      const a = areaAt(r, c);
      if (a && seen.has(a)) continue;
      const b = el("button", { type: "button", class: "lab-cell" + (a ? " is-area" : ""), "aria-label": `${T("lab.cell")} ${r + 1},${c + 1}` + (a ? ` ${a.n}` : "") }, a ? a.n : `${r + 1},${c + 1}`);
      if (a) { seen.add(a); b.style.gridArea = `${a.r1 + 1} / ${a.c1 + 1} / ${a.r2 + 2} / ${a.c2 + 2}`; b.style.background = PALETTE[idx.get(a) % PALETTE.length]; } else b.style.gridArea = `${r + 1} / ${c + 1}`;
      if (S.pick && S.pick.r === r && S.pick.c === c) b.classList.add("is-pick");
      b.addEventListener("click", () => { if (S.pick) { addArea(S.pick, { r, c }); S.pick = null; } else S.pick = { r, c }; paint(); });
      stage.append(b);
    }
    hint.textContent = S.pick ? T("lab.hint.pick") : T("lab.paint");
    /* generated code */
    const lines = [".container {", decl("display", "grid", "grid container"), decl("grid-template-columns", S.cols.map(trackCss).join(" "), "column tracks"), decl("grid-template-rows", S.rows.map(trackCss).join(" "), "row tracks")];
    if (S.gap) lines.push(decl("gap", S.gap + "px", "space between cells"));
    if (S.ji !== "stretch") lines.push(decl("justify-items", S.ji, "horizontal alignment in each cell"));
    if (S.ai !== "stretch") lines.push(decl("align-items", S.ai, "vertical alignment in each cell"));
    const named = S.useAreas && S.areas.length;
    if (named) {
      const names = S.areas.map((a) => safeName(a.n)); const rowsTxt = [];
      for (let r = 0; r < nr; r++) { const row = []; for (let c = 0; c < nc; c++) { const a = areaAt(r, c); row.push(a ? safeName(a.n) : "."); } rowsTxt.push(row.join(" ")); }
      lines.push(decl("grid-template-areas", "", "name every region")); lines.pop(); lines.push("  grid-template-areas:  /* name every region */"); rowsTxt.forEach((t, i) => lines.push(`    "${t}"${i === rowsTxt.length - 1 ? ";" : ""}`));
      void names;
    }
    lines.push("}");
    S.areas.forEach((a) => { lines.push("", `.${safeName(a.n)} {`); lines.push(named ? decl("grid-area", safeName(a.n)) : decl("grid-area", `${a.r1 + 1} / ${a.c1 + 1} / ${a.r2 + 2} / ${a.c2 + 2}`, "row-start / col-start / row-end / col-end")); lines.push("}"); });
    code.set(lines);
    html.set(['<div class="container">', ...(S.areas.length ? S.areas.map((a) => `  <div class="${safeName(a.n)}">${safeName(a.n)}</div>`) : [`  <!-- ${nr * nc} items flow into the ${nc} × ${nr} cells -->`, "  <div>…</div>"]), "</div>"]);
  }
  cols.draw(); rows.draw(); paint();
  const root = el("div", { class: "lab-pane" }, el("div", { class: "lab-left" }, controls), el("div", { class: "lab-right" }, hint, stage, code.root, html.root));
  return { root, repaint: () => { code.btn.textContent = T("lab.copy"); html.btn.textContent = T("lab.copy"); hint.textContent = S.pick ? T("lab.hint.pick") : T("lab.paint"); } };
}

export function mountLab(host) {
  host.textContent = "";
  const panes = { flex: flexLab(), grid: gridLab() }; let cur = "flex";
  const tabs = el("div", { class: "lab-tabs", role: "tablist" }, ["flex", "grid"].map((k) => el("button", { type: "button", role: "tab", class: "lab-tab", "data-k": k, "aria-selected": String(k === cur) }, T("lab." + k))));
  const body = el("div", { class: "lab-body" }, panes.flex.root, panes.grid.root);
  const show = (k) => { cur = k; tabs.querySelectorAll(".lab-tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.k === k))); panes.flex.root.hidden = k !== "flex"; panes.grid.root.hidden = k !== "grid"; };
  tabs.addEventListener("click", (e) => { const t = e.target.closest(".lab-tab"); if (t) show(t.dataset.k); });
  show("flex"); host.append(el("p", { class: "lab-sub" }, T("lab.sub")), tabs, body);
  return { show, repaint: () => { tabs.querySelectorAll(".lab-tab").forEach((t) => (t.textContent = T("lab." + t.dataset.k))); host.querySelector(".lab-sub").textContent = T("lab.sub"); Object.values(panes).forEach((p) => p.repaint()); } };
}
