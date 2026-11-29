/*
  Turns a long authored lesson body into a scannable, collapsible layout (presentation only: the authored HTML,
  ids, quizzes and progress are untouched). Objectives and the summary stay visible; each content section becomes
  a <details> (the first one is open), with a numbered "map" bar on top (chips jump to and open a section).
*/
const T = {
  ar: { map: "خريطة الدرس", all: "فتح الكل", none: "طيّ الكل", min: (n) => `قراءة ≈ ${n} د`, sec: (n) => `${n} أقسام` },
  en: { map: "Lesson map", all: "Expand all", none: "Collapse all", min: (n) => `~${n} min read`, sec: (n) => `${n} sections` },
};
const SKIP = ["doc-objectives", "doc-prereq", "doc-summary", "doc-refs"];

export function structureLesson(root, lang = "ar", doc = document) {
  if (!root || root.querySelector(".fx-map")) return;
  const l = T[lang] || T.ar;
  const secs = [...root.querySelectorAll(":scope > section.lesson-section")].filter((s) => !SKIP.some((c) => s.classList.contains(c)) && s.querySelector(":scope > h3"));
  if (secs.length < 3) return;
  const words = (root.textContent || "").trim().split(/\s+/).length;
  const items = secs.map((s, i) => {
    const h = s.querySelector(":scope > h3");
    const d = doc.createElement("details");
    d.className = "fx-sec lesson-section"; d.id = d.id || `fx-s${i + 1}`;
    if (i === 0) d.open = true;
    const sm = doc.createElement("summary");
    const n = doc.createElement("span"); n.className = "fx-n"; n.textContent = String(i + 1);
    const t = doc.createElement("span"); t.className = "fx-t"; t.textContent = h.textContent;
    sm.append(n, t); h.remove();
    const body = doc.createElement("div"); body.className = "fx-body";
    while (s.firstChild) body.appendChild(s.firstChild);
    d.append(sm, body); s.replaceWith(d);
    return { d, title: t.textContent };
  });
  const map = doc.createElement("nav"); map.className = "fx-map"; map.setAttribute("aria-label", l.map);
  const head = doc.createElement("div"); head.className = "fx-map-h";
  const lab = doc.createElement("strong"); lab.textContent = l.map;
  const meta = doc.createElement("span"); meta.textContent = `${l.sec(items.length)} · ${l.min(Math.max(2, Math.round(words / 180)))}`;
  const tog = doc.createElement("button"); tog.type = "button"; tog.className = "fx-tog"; tog.textContent = l.all;
  head.append(lab, meta, tog);
  const chips = doc.createElement("div"); chips.className = "fx-chips";
  items.forEach((it, i) => {
    const b = doc.createElement("button"); b.type = "button"; b.className = "fx-chip"; b.textContent = `${i + 1}. ${it.title}`;
    b.addEventListener("click", () => { it.d.open = true; it.d.scrollIntoView?.({ behavior: "smooth", block: "start" }); });
    chips.appendChild(b);
  });
  let allOpen = false;
  tog.addEventListener("click", () => { allOpen = !allOpen; items.forEach((it) => { it.d.open = allOpen; }); tog.textContent = allOpen ? l.none : l.all; });
  map.append(head, chips);
  root.insertBefore(map, items[0].d.previousElementSibling && SKIP.some((c) => items[0].d.previousElementSibling.classList.contains(c)) ? items[0].d : items[0].d);
}
