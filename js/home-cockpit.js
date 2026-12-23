/* Signed-in home: activity map (last 18 weeks) + streak / level / XP / today's goal, from the learner's own Supabase rows
   (lesson completions, game solves, XP ledger via js/engine/cloud.js). Nothing is mocked: offline or signed out it shows an honest empty state. */
import { activityStamps, hudStats } from "/js/engine/cloud.js";

const WEEKS = 18;
const TXT = {
  ar: { k: "نشاطك", title: "آخر 18 أسبوعًا", streak: "أيام متتالية", level: "المستوى", xp: "نقطة خبرة", active: "يوم نشط", goal: "هدف اليوم", goalOpen: "أنجز درسًا أو تحديًا واحدًا", goalDone: "أحسنت — حققت هدف اليوم", less: "أقل", more: "أكثر", none: "لا نشاط", n: "{n} نشاط", off: "تعذّر تحميل نشاطك الآن. سيظهر هنا عند الاتصال بحسابك.", sum: "{a} يومًا نشطًا في آخر {w} أسبوعًا", empty: "ابدأ درسًا اليوم وستظهر أول خانة هنا." },
  en: { k: "Your activity", title: "Last 18 weeks", streak: "Day streak", level: "Level", xp: "XP", active: "Active days", goal: "Today's goal", goalOpen: "Finish one lesson or challenge", goalDone: "Nice — today's goal is done", less: "Less", more: "More", none: "No activity", n: "{n} activities", off: "Couldn't load your activity right now. It will appear here once your account is reachable.", sum: "{a} active days in the last {w} weeks", empty: "Start a lesson today and your first square appears here." },
};
const lang = () => (document.documentElement.lang || "ar").startsWith("en") ? "en" : "ar";
const T = (k, v = {}) => (TXT[lang()][k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? "");
const nf = () => new Intl.NumberFormat(lang() === "en" ? "en" : "ar-EG");
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

let data = null, state = "idle"; // state: idle | loading | ready | off

function levelOf(n) { return n >= 4 ? 4 : n >= 3 ? 3 : n >= 2 ? 2 : n >= 1 ? 1 : 0; }

function cells() {
  const counts = new Map();
  (data?.stamps || []).forEach((t) => { const d = new Date(t); if (!isNaN(d)) counts.set(dayKey(d), (counts.get(dayKey(d)) || 0) + 1); });
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const startOffset = (today.getDay() + 1) % 7; // week starts Saturday (Arabic calendar convention); 0 = Saturday
  const total = WEEKS * 7, first = new Date(today); first.setDate(today.getDate() - (total - 1 - (6 - startOffset)));
  const list = [];
  for (let i = 0; i < total; i++) { const d = new Date(first); d.setDate(first.getDate() + i); list.push({ d, n: counts.get(dayKey(d)) || 0, future: d > today }); }
  return { list, counts, todayN: counts.get(dayKey(today)) || 0 };
}

function render() {
  const box = document.getElementById("hmAct"); if (!box) return;
  const F = window.FAYAD, user = F && F.user && F.user();
  if (!user) { box.hidden = true; return; }
  box.hidden = false; box.textContent = "";
  const head = el("div", "hm-act-head"); head.append(el("p", "hm-act-k", T("k")), el("h2", "hm-act-t", T("title"))); box.appendChild(head);

  const grid = el("div", "hm-act-grid");
  const { list, counts, todayN } = cells(), activeDays = [...counts.values()].filter((n) => n > 0).length;
  const map = el("div", "hm-act-map"); map.setAttribute("role", "img");
  map.setAttribute("aria-label", state === "ready" ? T("sum", { a: nf().format(activeDays), w: WEEKS }) : T("off"));
  const hmap = el("div", "hm-act-cells"); if (state === "loading") hmap.classList.add("is-loading");
  list.forEach((c) => { const s = el("i"); s.dataset.l = c.future ? "x" : String(levelOf(c.n)); if (!c.future && state === "ready") s.title = `${c.d.toLocaleDateString(lang() === "en" ? "en" : "ar-EG", { day: "numeric", month: "short" })} · ${c.n ? T("n", { n: nf().format(c.n) }) : T("none")}`; hmap.appendChild(s); });
  map.appendChild(hmap);
  const legend = el("div", "hm-act-legend"); legend.setAttribute("aria-hidden", "true"); legend.append(el("span", null, T("less")));
  [0, 1, 2, 3, 4].forEach((l) => { const s = el("i"); s.dataset.l = String(l); legend.appendChild(s); }); legend.append(el("span", null, T("more")));
  map.appendChild(legend);
  if (state === "off") map.appendChild(el("p", "hm-act-note", T("off"))); else if (state === "ready" && !activeDays) map.appendChild(el("p", "hm-act-note", T("empty")));

  const me = data?.hud?.me || {};
  const stats = el("ul", "hm-act-stats");
  [[me.streak_days, T("streak"), "streak"], [me.level, T("level"), "level"], [me.xp_total, T("xp"), "xp"], [state === "ready" ? activeDays : null, T("active"), "days"]].forEach(([v, l, k]) => {
    const li = el("li"); li.dataset.k = k; li.append(el("b", null, v == null ? "—" : nf().format(v)), el("span", null, l)); stats.appendChild(li);
  });
  const done = todayN > 0, goal = el("div", "hm-act-goal"); goal.dataset.done = done ? "1" : "0";
  goal.append(el("span", "hm-act-ring"), (() => { const w = el("div"); w.append(el("strong", null, T("goal")), el("span", null, state === "ready" ? (done ? T("goalDone") : T("goalOpen")) : T("goalOpen"))); return w; })());
  const side = el("div", "hm-act-side"); side.append(stats, goal);
  grid.append(map, side); box.appendChild(grid);
}

async function load() {
  if (!(window.FAYAD && window.FAYAD.user && window.FAYAD.user())) { render(); return; }
  state = "loading"; render();
  const [stamps, hud] = await Promise.all([activityStamps(WEEKS * 7 + 7), hudStats()]);
  data = { stamps: stamps || [], hud }; state = stamps ? "ready" : "off"; render();
}

window.addEventListener("fayad:langchange", render);
window.addEventListener("fayad-auth-changed", load);
window.addEventListener("pageshow", (e) => { if (e.persisted) load(); });
load();
