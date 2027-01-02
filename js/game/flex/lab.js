/*
  Layout Lab — the simulator inside Layout Harbor. Pick the layout visually, read the generated CSS, copy it.
  Nothing here runs learner code: every value comes from an option button, a slider, a stepper or a click on a cell, and tracks are validated before use.
  Output style: one declaration per line, 2-space indent, only the properties that differ from the defaults, with a short comment per line.
*/
const F = window.FAYAD;
const lang = () => (F?.i18n?.lang === "en" ? "en" : "ar");

const DICT = {
  ar: {
    "lab.t": "المحاكي", "lab.flex": "Flexbox", "lab.grid": "Grid", "lab.sub": "اضغط على الشكل الذي تريده، شاهد النتيجة فورًا، ثم انسخ الكود.",
    "lab.dir": "الاتجاه", "lab.wrap": "لف العناصر لسطر جديد", "lab.jc": "التوزيع على المحور الرئيسي", "lab.ai": "المحاذاة على المحور المتقاطع", "lab.ac": "توزيع الأسطر", "lab.gap": "المسافة بين العناصر", "lab.n": "عدد العناصر",
    "lab.per": "العناصر في كل سطر أو عمود", "lab.natural": "طبيعي", "lab.grow": "يتمدد", "lab.h": "ارتفاع الحاوية", "lab.reset": "إعادة الضبط", "lab.acOff": "تعمل عند تفعيل flex-wrap",
    "lab.cols": "الأعمدة", "lab.rows": "الصفوف", "lab.more": "زيادة", "lab.less": "إنقاص", "lab.allfr": "الكل 1fr", "lab.del": "حذف", "lab.ji": "محاذاة أفقية داخل الخلية", "lab.ali": "محاذاة رأسية داخل الخلية", "lab.preset": "قوالب جاهزة",
    "lab.areasT": "المناطق", "lab.paint": "اضغط خلية البداية ثم خلية النهاية (أو اسحب بالفأرة)", "lab.areas": "استعمال grid-template-areas (أسماء المناطق)", "lab.clear": "مسح المناطق", "lab.name": "اسم المنطقة",
    "lab.copy": "نسخ الكود", "lab.copied": "تم النسخ ✓", "lab.auto": "تلقائي", "lab.cell": "الخلية", "lab.live": "المعاينة",
    "p.equal": "عمودان متساويان", "p.sidebar": "شريط جانبي", "p.cards": "بطاقات متجاوبة", "p.grail": "الكأس المقدسة", "p.gallery": "معرض صور", "p.twelve": "12 عمودًا",
    "lab.hint.pick": "اختر الخلية الثانية لإكمال المنطقة",
  },
  en: {
    "lab.t": "Simulator", "lab.flex": "Flexbox", "lab.grid": "Grid", "lab.sub": "Tap the shape you want, see it instantly, then copy the code.",
    "lab.dir": "Direction", "lab.wrap": "Wrap onto new lines", "lab.jc": "Main-axis distribution", "lab.ai": "Cross-axis alignment", "lab.ac": "Line distribution", "lab.gap": "Gap between items", "lab.n": "Number of items",
    "lab.per": "Items per row or column", "lab.natural": "Natural", "lab.grow": "Grow", "lab.h": "Container height", "lab.reset": "Reset", "lab.acOff": "Works when flex-wrap is on",
    "lab.cols": "Columns", "lab.rows": "Rows", "lab.more": "Add", "lab.less": "Remove", "lab.allfr": "All 1fr", "lab.del": "Remove", "lab.ji": "Horizontal alignment in the cell", "lab.ali": "Vertical alignment in the cell", "lab.preset": "Presets",
    "lab.areasT": "Areas", "lab.paint": "Click the start cell, then the end cell (or drag with the mouse)", "lab.areas": "Use grid-template-areas (named areas)", "lab.clear": "Clear areas", "lab.name": "Area name",
    "lab.copy": "Copy code", "lab.copied": "Copied ✓", "lab.auto": "auto", "lab.cell": "Cell", "lab.live": "Preview",
    "p.equal": "Two equal columns", "p.sidebar": "Sidebar", "p.cards": "Responsive cards", "p.grail": "Holy grail", "p.gallery": "Gallery", "p.twelve": "12 columns",
    "lab.hint.pick": "Pick the second cell to finish the area",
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
const COLORS = ["#2dd4bf", "#f4c95d", "#f472b6", "#a3e635", "#fb923c", "#c4b5fd", "#7dd3fc", "#fda4af"];

/* ---------- code view: CSS / HTML tabs in one box, highlighted and copyable ---------- */
const span = (cls, txt) => { const n = el("span", { class: cls }); n.textContent = txt; return n; };
function highlight(pre, lines) {
  pre.textContent = "";
  lines.forEach((l, i) => {
    const row = el("span", { class: "lab-ln" });
    const m = /^(\s*)([\w-]+)(:\s*)(.*?)(;)(\s*\/\*.*\*\/)?$/.exec(l);
    if (m) row.append(m[1], span("lc-p", m[2]), m[3], span("lc-v", m[4]), m[5], m[6] ? span("lc-c", m[6]) : "");
    else if (/^\s*(\/\*|<!--)/.test(l)) row.append(span("lc-c", l));
    else if (/^\s*grid-template-areas:/.test(l)) { const [a, ...r] = l.split("/*"); row.append(span("lc-p", a.trimEnd()), r.length ? span("lc-c", "  /*" + r.join("/*")) : ""); }
    else if (/^\s*"/.test(l)) row.append(span("lc-v", l));
    else if (/^\s*<\/?\w/.test(l)) row.append(span("lc-t", l));
    else row.append(span("lc-s", l));
    pre.append(row);
    if (i < lines.length - 1) pre.append("\n");
  });
}
function codeView(S) {
  const pres = { css: el("pre", { class: "lab-code", dir: "ltr", tabindex: "0" }), html: el("pre", { class: "lab-code", dir: "ltr", tabindex: "0" }) };
  const btn = el("button", { type: "button", class: "lab-copy" }, T("lab.copy"));
  const tabs = ["css", "html"].map((k) => el("button", { type: "button", class: "lab-ctab", "data-c": k, onclick: () => show(k) }, k.toUpperCase()));
  function show(k) { S.code = k; tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.c === k))); pres.css.hidden = k !== "css"; pres.html.hidden = k !== "html"; }
  btn.addEventListener("click", async () => {
    const pre = pres[S.code || "css"];
    try { await navigator.clipboard.writeText(pre.textContent); } catch { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand?.("copy"); s.removeAllRanges(); }
    btn.textContent = T("lab.copied"); setTimeout(() => (btn.textContent = T("lab.copy")), 1400);
  });
  show(S.code || "css");
  return { root: el("div", { class: "lab-codebox" }, el("div", { class: "lab-codebar", dir: "ltr" }, el("div", { class: "lab-ctabs" }, tabs), el("span", { class: "lab-file" }, "layout"), btn), pres.css, pres.html), set: (css, html) => { highlight(pres.css, css); highlight(pres.html, html); } };
}
const decl = (prop, val, note) => `  ${prop}: ${val};${note ? `  /* ${note} */` : ""}`;

/* ---------- shared controls ---------- */
const card = (title, prop, ...kids) => el("div", { class: "lab-card" }, el("div", { class: "lab-head" }, el("span", {}, title), prop ? el("code", { dir: "ltr" }, prop) : null), ...kids);
/* a tiny live flex/grid drawing of what a value does */
function mini(style, sizes) {
  const m = el("span", { class: "lab-mini", "aria-hidden": "true", dir: "ltr" }, sizes.map(([w, h]) => { const i = el("i"); if (w) i.style.width = w + "px"; if (h) i.style.height = h + "px"; return i; }));
  Object.assign(m.style, style); return m;
}
/* a group of visual option buttons; returns the element and a sync() that re-marks the selected one */
function choices(prop, values, get, set, draw, label = (v) => v) {
  const buttons = values.map((v) => el("button", { type: "button", class: "lab-opt", "data-prop": prop, "data-v": v, onclick: () => { set(v); sync(); } }, draw ? draw(v) : null, el("code", { dir: "auto" }, label(v))));
  const sync = () => buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === String(get()))));
  sync();
  return { root: el("div", { class: "lab-opts" + (draw ? "" : " is-text"), role: "group", "aria-label": prop, "data-count": values.length }, buttons), sync, buttons };
}
function slider(label, min, max, get, set, unit = "") {
  const out = el("output", { dir: "ltr" }), r = el("input", { type: "range", min, max, "aria-label": label, dir: "ltr" });
  const sync = () => { r.value = get(); out.textContent = get() + unit; };
  const move = (v) => { set(Math.max(min, Math.min(max, v))); sync(); };
  r.addEventListener("input", () => move(+r.value)); sync();
  const step = (d, sym, name) => el("button", { type: "button", class: "lab-step", "aria-label": `${name}: ${label}`, onclick: () => move(get() + d) }, sym);
  return { root: el("div", { class: "lab-slider", dir: "ltr" }, step(-1, "−", T("lab.less")), r, step(1, "+", T("lab.more")), out), sync };
}

/* ---------- Flexbox simulator ---------- */
const FLEX0 = { dir: "row", wrap: "nowrap", jc: "flex-start", ai: "stretch", ac: "stretch", gap: 10, n: 6, per: "natural", h: 300 };
const SIZES = [[56, 44], [70, 64], [48, 52], [84, 40], [60, 56], [52, 48], [76, 60], [58, 68]];
const MAX_ITEMS = 30;

function flexLab(S) {
  const stage = el("div", { class: "lab-stage lab-flexstage", role: "img", "aria-label": T("lab.live") });
  const code = codeView(S);
  const isCol = () => S.dir.startsWith("column");
  const perCount = () => (/^\d+$/.test(S.per) ? +S.per : 0);
  const basis = () => { const k = perCount(), g = (k - 1) * S.gap; return g ? `calc((100% - ${g}px) / ${k})` : `calc(100% / ${k})`; };
  const change = (key) => (v) => { S[key] = v; if (key === "per" && v !== "natural" && v !== "grow" && S.wrap === "nowrap") { S.wrap = "wrap"; groups.wrap.sync(); } paint(); };
  const get = (key) => () => S[key];
  const bars = (n, a, b) => Array.from({ length: n }, () => [a, b]);
  const groups = {
    dir: choices("dir", ["row", "row-reverse", "column", "column-reverse"], get("dir"), change("dir"), (v) => mini({ flexDirection: v }, v.startsWith("row") ? [[7, 18], [7, 12], [7, 15]] : [[22, 5], [14, 5], [18, 5]])),
    wrap: choices("wrap", ["nowrap", "wrap", "wrap-reverse"], get("wrap"), change("wrap"), (v) => mini({ flexWrap: v, alignContent: "center" }, bars(5, 11, 9))),
    jc: choices("jc", ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"], get("jc"), change("jc"), (v) => mini({ justifyContent: v, alignItems: "center" }, bars(3, 6, 18))),
    ai: choices("ai", ["stretch", "flex-start", "center", "flex-end", "baseline"], get("ai"), change("ai"), (v) => mini({ alignItems: v, justifyContent: "center" }, v === "stretch" ? [[8, 0], [8, 0], [8, 0]] : [[8, 12], [8, 22], [8, 17]])),
    ac: choices("ac", ["stretch", "flex-start", "center", "flex-end", "space-between", "space-around"], get("ac"), change("ac"), (v) => mini({ flexWrap: "wrap", alignContent: v, justifyContent: "center" }, v === "stretch" ? bars(6, 14, 0) : bars(6, 14, 7))),
    per: choices("per", ["natural", "grow", "2", "3", "4", "6"], get("per"), change("per"), null, (v) => (v === "natural" ? T("lab.natural") : v === "grow" ? T("lab.grow") : v)),
  };
  const n = slider(T("lab.n"), 1, MAX_ITEMS, get("n"), change("n"));
  const gap = slider(T("lab.gap"), 0, 40, get("gap"), change("gap"), "px");
  const h = slider(T("lab.h"), 200, 520, get("h"), change("h"), "px");
  const acNote = el("p", { class: "lab-note" }, T("lab.acOff"));
  const acCard = card(T("lab.ac"), "align-content", groups.ac.root, acNote);
  const controls = el("div", { class: "lab-controls" },
    card(T("lab.n"), "", n.root), card(T("lab.dir"), "flex-direction", groups.dir.root), card(T("lab.wrap"), "flex-wrap", groups.wrap.root),
    card(T("lab.jc"), "justify-content", groups.jc.root), card(T("lab.ai"), "align-items", groups.ai.root), acCard,
    card(T("lab.per"), "flex", groups.per.root), card(T("lab.gap"), "gap", gap.root), card(T("lab.h"), "height", h.root),
    el("button", { type: "button", class: "lab-btn lab-reset", onclick: () => { Object.assign(S, FLEX0); Object.values(groups).forEach((g) => g.sync()); n.sync(); gap.sync(); h.sync(); paint(); } }, T("lab.reset")));
  function paint() {
    stage.textContent = "";
    Object.assign(stage.style, { flexDirection: S.dir, flexWrap: S.wrap, justifyContent: S.jc, alignItems: S.ai, alignContent: S.ac, gap: S.gap + "px" });
    stage.style.setProperty("--h", S.h + "px");
    const scale = S.n > 18 ? 0.7 : S.n > 10 ? 0.85 : 1;
    for (let i = 0; i < S.n; i++) {
      const [w, ht] = SIZES[i % SIZES.length].map((v) => Math.round(v * scale));
      const b = el("div", { class: "lab-box" }, String(i + 1)); b.style.background = COLORS[i % COLORS.length];
      const stretch = S.ai === "stretch";
      if (!(stretch && isCol())) b.style.width = w + "px";
      if (!(stretch && !isCol())) b.style.height = ht + "px";
      if (S.per === "grow") b.style.flex = `1 1 ${isCol() ? ht : w}px`;
      else if (perCount()) b.style.flex = `0 0 ${basis()}`;
      stage.append(b);
    }
    const off = S.wrap === "nowrap"; acCard.classList.toggle("is-off", off); acNote.hidden = !off;
    const lines = [".container {", decl("display", "flex", "flex container")];
    if (S.dir !== "row") lines.push(decl("flex-direction", S.dir, "main axis direction"));
    if (S.wrap !== "nowrap") lines.push(decl("flex-wrap", S.wrap, "allow multiple lines"));
    if (S.jc !== "flex-start") lines.push(decl("justify-content", S.jc, "along the main axis"));
    if (S.ai !== "stretch") lines.push(decl("align-items", S.ai, "along the cross axis"));
    if (S.ac !== "stretch" && !off) lines.push(decl("align-content", S.ac, "between lines"));
    if (S.gap) lines.push(decl("gap", S.gap + "px", "space between items"));
    if (S.h !== FLEX0.h || isCol()) lines.push(decl("height", S.h + "px", "container height"));
    lines.push("}");
    if (S.per === "grow") lines.push("", ".container > * {", decl("flex", `1 1 ${isCol() ? 48 : 64}px`, "grow to fill the line"), "}");
    else if (perCount()) lines.push("", ".container > * {", decl("flex", `0 0 ${basis()}`, `${perCount()} per ${isCol() ? "column" : "row"}`), "}");
    code.set(lines, ['<div class="container">', ...Array.from({ length: S.n }, (_, i) => `  <div class="item">${i + 1}</div>`), "</div>"]);
  }
  paint();
  return el("div", { class: "lab-pane" }, el("div", { class: "lab-view" }, el("div", { class: "lab-screen" }, stage), code.root), controls);
}

/* ---------- Grid simulator: pick the table, draw areas, read the code ---------- */
const UNITS = ["fr", "px", "%", "auto", "minmax"];
const MAX_TRACKS = 12;
const trackCss = (t) => (t.u === "auto" ? "auto" : t.u === "minmax" ? `minmax(${t.v}px, 1fr)` : `${t.v}${t.u}`);
const fr = (n) => Array.from({ length: n }, () => ({ v: 1, u: "fr" }));
const px = (v) => ({ v, u: "px" });
const PRESETS = {
  equal: { cols: fr(2), rows: fr(2), gap: 8, areas: [] },
  sidebar: { cols: [px(90), ...fr(1)], rows: fr(1), gap: 8, areas: [{ n: "side", r1: 0, c1: 0, r2: 0, c2: 0 }, { n: "main", r1: 0, c1: 1, r2: 0, c2: 1 }] },
  cards: { cols: Array.from({ length: 3 }, () => ({ v: 90, u: "minmax" })), rows: fr(2), gap: 8, areas: [] },
  grail: { cols: [px(60), ...fr(1), px(60)], rows: [px(40), ...fr(1), px(40)], gap: 6, areas: [{ n: "head", r1: 0, c1: 0, r2: 0, c2: 2 }, { n: "nav", r1: 1, c1: 0, r2: 1, c2: 0 }, { n: "main", r1: 1, c1: 1, r2: 1, c2: 1 }, { n: "side", r1: 1, c1: 2, r2: 1, c2: 2 }, { n: "foot", r1: 2, c1: 0, r2: 2, c2: 2 }] },
  gallery: { cols: fr(4), rows: [px(60), px(60), px(60)], gap: 8, areas: [{ n: "hero", r1: 0, c1: 0, r2: 1, c2: 1 }] },
  twelve: { cols: fr(12), rows: [px(48), ...fr(1)], gap: 4, areas: [{ n: "head", r1: 0, c1: 0, r2: 0, c2: 11 }, { n: "side", r1: 1, c1: 0, r2: 1, c2: 2 }, { n: "main", r1: 1, c1: 3, r2: 1, c2: 11 }] },
};
const GRID0 = () => ({ cols: fr(3), rows: fr(2), gap: 8, ji: "stretch", ai: "stretch", areas: [], useAreas: true, pick: null });
const safeName = (s) => String(s).toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/^[^a-z]+/, "").slice(0, 16) || "area";

function gridLab(S) {
  const stage = el("div", { class: "lab-stage lab-gridstage" }), code = codeView(S);
  const hint = el("p", { class: "lab-hint", role: "status" });
  const areaList = el("div", { class: "lab-arealist", dir: "ltr" });
  const copyTracks = (a) => a.map((x) => ({ ...x }));
  const clip = () => { S.areas = S.areas.filter((a) => a.r2 < S.rows.length && a.c2 < S.cols.length); S.pick = null; };
  const trackEditor = (key, label) => {
    const list = el("div", { class: "lab-tracks", dir: "ltr" });
    const count = slider(label, 1, MAX_TRACKS, () => S[key].length, (v) => { while (S[key].length < v) S[key].push({ v: 1, u: "fr" }); S[key].length = v; clip(); draw(); paint(); });
    const draw = () => {
      list.textContent = "";
      S[key].forEach((t, i) => {
        const num = el("input", { type: "number", min: 1, max: 999, value: t.v, "aria-label": `${label} ${i + 1}`, disabled: t.u === "auto", inputmode: "numeric" });
        const un = el("select", { "aria-label": `${label} ${i + 1}` }, UNITS.map((u) => el("option", { value: u }, u === "auto" ? T("lab.auto") : u))); un.value = t.u;
        num.addEventListener("input", () => { t.v = Math.max(1, Math.min(999, +num.value || 1)); paint(); });
        un.addEventListener("change", () => { t.u = un.value; if (t.u === "fr") t.v = 1; else if (t.u === "%") t.v = Math.min(100, Math.round(100 / S[key].length)); else if (t.v < 20) t.v = 90; draw(); paint(); });
        list.append(el("div", { class: "lab-track", dir: "ltr" }, el("i", {}, String(i + 1)), num, un));
      });
      count.sync();
    };
    const all = el("button", { type: "button", class: "lab-btn", onclick: () => { S[key] = fr(S[key].length); draw(); paint(); } }, T("lab.allfr"));
    return { root: card(label, key === "cols" ? "grid-template-columns" : "grid-template-rows", count.root, list, all), draw };
  };
  const cols = trackEditor("cols", T("lab.cols")), rows = trackEditor("rows", T("lab.rows"));
  const cells = (prop, v) => { const m = el("span", { class: "lab-mini lab-minigrid", "aria-hidden": "true", dir: "ltr" }, el("b", {}, el("i")), el("b", {}, el("i"))); m.querySelectorAll("b").forEach((b) => (b.style[prop] = v)); m.dataset.stretch = v === "stretch" ? prop : ""; return m; };
  const opts = ["stretch", "start", "center", "end"];
  const ji = choices("ji", opts, () => S.ji, (v) => { S.ji = v; paint(); }, (v) => cells("justifyItems", v));
  const ai = choices("gai", opts, () => S.ai, (v) => { S.ai = v; paint(); }, (v) => cells("alignItems", v));
  const gap = slider(T("lab.gap"), 0, 32, () => S.gap, (v) => { S.gap = v; paint(); }, "px");
  const useA = el("input", { type: "checkbox", id: "lg-areas" }); useA.checked = S.useAreas; useA.addEventListener("change", () => { S.useAreas = useA.checked; paint(); });
  const clear = el("button", { type: "button", class: "lab-btn", onclick: () => { S.areas = []; S.pick = null; paint(); } }, T("lab.clear"));
  const load = (p) => { S.cols = copyTracks(p.cols); S.rows = copyTracks(p.rows); S.gap = p.gap; S.areas = copyTracks(p.areas); S.pick = null; gap.sync(); cols.draw(); rows.draw(); paint(); };
  const thumb = (p) => {
    const t = el("span", { class: "lab-thumb", "aria-hidden": "true", dir: "ltr" });
    const size = (a) => a.map((x) => (x.u === "px" ? (x.v < 45 ? ".5fr" : ".7fr") : "1fr")).join(" ");
    t.style.gridTemplateColumns = size(p.cols); t.style.gridTemplateRows = size(p.rows);
    for (let r = 0; r < p.rows.length; r++) for (let c = 0; c < p.cols.length; c++) {
      const a = p.areas.find((x) => r >= x.r1 && r <= x.r2 && c >= x.c1 && c <= x.c2);
      if (a && (r !== a.r1 || c !== a.c1)) continue;
      const i = el("i"); i.style.gridArea = a ? `${a.r1 + 1} / ${a.c1 + 1} / ${a.r2 + 2} / ${a.c2 + 2}` : `${r + 1} / ${c + 1}`; t.append(i);
    }
    return t;
  };
  const presets = el("div", { class: "lab-presets", role: "group", "aria-label": T("lab.preset") }, Object.entries(PRESETS).map(([k, p]) => el("button", { type: "button", class: "lab-chip", "data-p": k, onclick: () => load(p) }, thumb(p), el("span", {}, T("p." + k)))));
  const controls = el("div", { class: "lab-controls" }, card(T("lab.preset"), "", presets), cols.root, rows.root,
    card(T("lab.areasT"), "grid-area", areaList, el("label", { class: "lab-check" }, useA, el("span", {}, T("lab.areas"))), clear),
    card(T("lab.gap"), "gap", gap.root), card(T("lab.ji"), "justify-items", ji.root), card(T("lab.ali"), "align-items", ai.root),
    el("button", { type: "button", class: "lab-btn lab-reset", onclick: () => { Object.assign(S, GRID0()); useA.checked = true; ji.sync(); ai.sync(); gap.sync(); cols.draw(); rows.draw(); paint(); } }, T("lab.reset")));

  const areaAt = (r, c) => { for (let i = S.areas.length - 1; i >= 0; i--) { const a = S.areas[i]; if (r >= a.r1 && r <= a.r2 && c >= a.c1 && c <= a.c2) return a; } return null; };
  function addArea(p, q) {
    const r1 = Math.min(p.r, q.r), r2 = Math.max(p.r, q.r), c1 = Math.min(p.c, q.c), c2 = Math.max(p.c, q.c);
    let n = 1; const used = new Set(S.areas.map((a) => a.n)); while (used.has("area" + n)) n++;
    S.areas.push({ n: "area" + n, r1, c1, r2, c2 });
    S.areas = S.areas.filter((a) => { for (let r = a.r1; r <= a.r2; r++) for (let c = a.c1; c <= a.c2; c++) if (areaAt(r, c) === a) return true; return false; });
  }
  /* mouse drag draws an area in one gesture; taps and the keyboard keep the two-click way */
  let drag = null, dragged = false;
  const posOf = (node) => { const b = node?.closest?.(".lab-cell"); return b && stage.contains(b) ? { r: +b.dataset.r, c: +b.dataset.c, r2: +b.dataset.r2, c2: +b.dataset.c2 } : null; };
  const mark = (to) => stage.querySelectorAll(".lab-cell").forEach((b) => {
    const r1 = Math.min(drag.r, to.r), r2 = Math.max(drag.r, to.r), c1 = Math.min(drag.c, to.c), c2 = Math.max(drag.c, to.c), d = b.dataset;
    b.classList.toggle("is-range", +d.r <= r2 && +d.r2 >= r1 && +d.c <= c2 && +d.c2 >= c1);
  });
  stage.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch" || e.button !== 0) return; drag = posOf(e.target); dragged = false; });
  stage.addEventListener("pointermove", (e) => { if (!drag) return; const to = posOf(e.target); if (to && (to.r !== drag.r || to.c !== drag.c)) { dragged = true; e.preventDefault(); } if (to && dragged) mark(to); });
  const endDrag = (e) => { if (!drag) return; const from = drag, to = posOf(e.target); drag = null; if (dragged && to) { addArea(from, to); S.pick = null; paint(); } else stage.querySelectorAll(".is-range").forEach((b) => b.classList.remove("is-range")); };
  window.addEventListener("pointerup", endDrag);

  function paintAreas() {
    areaList.textContent = "";
    S.areas.forEach((a, i) => {
      const dot = el("i", { "aria-hidden": "true" }); dot.style.background = COLORS[i % COLORS.length];
      const name = el("input", { type: "text", value: a.n, dir: "ltr", maxlength: 16, spellcheck: "false", "aria-label": T("lab.name") });
      name.addEventListener("change", () => { let v = safeName(name.value), k = 2; const base = v; while (S.areas.some((x) => x !== a && x.n === v)) v = base + k++; a.n = v; paint(); });
      areaList.append(el("div", { class: "lab-area" }, dot, name, el("button", { type: "button", class: "lab-step", "aria-label": `${T("lab.del")} ${a.n}`, onclick: () => { S.areas.splice(i, 1); paint(); } }, "×")));
    });
  }
  function paint() {
    const nr = S.rows.length, nc = S.cols.length;
    stage.textContent = "";
    Object.assign(stage.style, { gridTemplateColumns: S.cols.map(trackCss).join(" "), gridTemplateRows: S.rows.map(trackCss).join(" "), gap: S.gap + "px", justifyItems: S.ji, alignItems: S.ai });
    stage.style.setProperty("--h", Math.max(300, nr * 42) + "px");
    stage.classList.toggle("is-dense", nc > 6 || nr > 6);
    const idx = new Map(S.areas.map((a, i) => [a, i])), seen = new Set();
    for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) {
      const a = areaAt(r, c);
      if (a && seen.has(a)) continue;
      const b = el("button", { type: "button", class: "lab-cell" + (a ? " is-area" : ""), "aria-label": `${T("lab.cell")} ${r + 1},${c + 1}` + (a ? ` ${a.n}` : ""), "data-r": a ? a.r1 : r, "data-c": a ? a.c1 : c, "data-r2": a ? a.r2 : r, "data-c2": a ? a.c2 : c }, el("span", {}, a ? a.n : `${r + 1},${c + 1}`));
      if (a) { seen.add(a); b.style.gridArea = `${a.r1 + 1} / ${a.c1 + 1} / ${a.r2 + 2} / ${a.c2 + 2}`; b.style.background = COLORS[idx.get(a) % COLORS.length]; } else b.style.gridArea = `${r + 1} / ${c + 1}`;
      if (S.pick && S.pick.r === r && S.pick.c === c) b.classList.add("is-pick");
      b.addEventListener("click", () => { if (dragged) { dragged = false; return; } if (S.pick) { addArea(S.pick, { r, c }); S.pick = null; } else S.pick = { r, c }; paint(); });
      stage.append(b);
    }
    hint.textContent = S.pick ? T("lab.hint.pick") : T("lab.paint");
    paintAreas();
    /* generated code */
    const list = (a) => { const s = a.map(trackCss); return s.length > 2 && s.every((x) => x === s[0]) ? `repeat(${s.length}, ${s[0]})` : s.join(" "); };
    const lines = [".container {", decl("display", "grid", "grid container"), decl("grid-template-columns", list(S.cols), "column tracks"), decl("grid-template-rows", list(S.rows), "row tracks")];
    if (S.gap) lines.push(decl("gap", S.gap + "px", "space between cells"));
    if (S.ji !== "stretch") lines.push(decl("justify-items", S.ji, "horizontal alignment in each cell"));
    if (S.ai !== "stretch") lines.push(decl("align-items", S.ai, "vertical alignment in each cell"));
    const named = S.useAreas && S.areas.length;
    if (named) {
      lines.push("  grid-template-areas:  /* name every region */");
      for (let r = 0; r < nr; r++) { const row = []; for (let c = 0; c < nc; c++) { const a = areaAt(r, c); row.push(a ? safeName(a.n) : "."); } lines.push(`    "${row.join(" ")}"${r === nr - 1 ? ";" : ""}`); }
    }
    lines.push("}");
    S.areas.forEach((a) => { lines.push("", `.${safeName(a.n)} {`); lines.push(named ? decl("grid-area", safeName(a.n)) : decl("grid-area", `${a.r1 + 1} / ${a.c1 + 1} / ${a.r2 + 2} / ${a.c2 + 2}`, "row-start / col-start / row-end / col-end")); lines.push("}"); });
    code.set(lines, ['<div class="container">', ...(S.areas.length ? S.areas.map((a) => `  <div class="${safeName(a.n)}">${safeName(a.n)}</div>`) : [`  <!-- ${nr * nc} items flow into the ${nc} × ${nr} cells -->`, "  <div>…</div>"]), "</div>"]);
  }
  cols.draw(); rows.draw(); paint();
  const root = el("div", { class: "lab-pane" }, el("div", { class: "lab-view" }, el("div", { class: "lab-screen" }, hint, stage), code.root), controls);
  return { root, dispose: () => window.removeEventListener("pointerup", endDrag) };
}

export function mountLab(host) {
  const state = { flex: { ...FLEX0, code: "css" }, grid: { ...GRID0(), code: "css" } };
  let cur = "flex", disposeGrid = null;
  function render() {
    disposeGrid?.(); host.textContent = "";
    const grid = gridLab(state.grid); disposeGrid = grid.dispose;
    const panes = { flex: flexLab(state.flex), grid: grid.root };
    const tabs = el("div", { class: "lab-tabs", role: "tablist" }, ["flex", "grid"].map((k) => el("button", { type: "button", role: "tab", class: "lab-tab", "data-k": k, onclick: () => show(k) }, T("lab." + k))));
    host.append(el("div", { class: "lab-top" }, tabs, el("p", { class: "lab-sub" }, T("lab.sub"))), panes.flex, panes.grid);
    function show(k) { cur = k; host.dataset.lab = k; tabs.querySelectorAll(".lab-tab").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.k === k))); panes.flex.hidden = k !== "flex"; panes.grid.hidden = k !== "grid"; }
    show(cur);
    return show;
  }
  let show = render();
  return { show: (k) => show(k), repaint: () => { show = render(); } };
}
