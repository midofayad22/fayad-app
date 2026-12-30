import { extend, T, el, mount, card, status, F } from "/js/settings/ui.js";
import * as N from "/js/notifications.js";
import { card as pushCard } from "/js/notif-push.js";
import { ICONS } from "/js/notif-icons.js";
extend({
  ar: { "nt.fAll": "الكل", "nt.fUnread": "غير المقروءة", "nt.today": "اليوم", "nt.yest": "أمس", "nt.earlier": "أقدم", "nt.emptyU": "لا توجد إشعارات غير مقروءة.", "nt.prefsLink": "اختيار أنواع الإشعارات",
    "nt.prefs": "أنواع الإشعارات", "nt.prefsD": "اختر ما تريد استلامه. الإيقاف يمنع إنشاء هذا النوع من الإشعارات مستقبلًا.", "nt.center": "مركز الإشعارات", "nt.unread": "غير مقروء", "nt.empty": "لا توجد إشعارات بعد. ستظهر هنا عند حدوث نشاط حقيقي مثل إنهاء درس أو كورس أو الوصول إلى نقاط جديدة.",
    "nt.markAll": "تعليم الكل كمقروء", "nt.clear": "مسح السجل", "nt.confirmClear": "سيتم حذف كل الإشعارات نهائيًا. متابعة؟", "nt.del": "حذف", "nt.read": "تعليم كمقروء", "nt.more": "عرض المزيد", "nt.open": "فتح", "nt.more1": "خيارات الإشعار", "nt.types": "إعدادات الإشعارات", "nt.opts": "خيارات",
    "nt.note": "الإشعارات تظهر داخل المنصة، ويمكنك تفعيل إشعارات المتصفح أو التطبيق المثبّت من الأعلى. لا يوجد إرسال بالبريد.", "nt.guestH": "سجّل الدخول لتصلك الإشعارات", "nt.now": "الآن", "nt.allRead": "قرأت كل الإشعارات",
    "nc.reminder": "تذكير بالتعلّم", "nc.incomplete": "تقدّم غير مكتمل", "nc.points": "النقاط", "nc.achievement": "الإنجازات", "nc.completion": "إنهاء الكورسات", "nc.milestone": "محطات التعلّم", "nc.announcement": "إعلانات المنصة",
    "nd.reminder": "عند الانقطاع عن التعلّم 3 أيام أو أكثر (مرة أسبوعيًا كحد أقصى)", "nd.incomplete": "كورس بدأته ولم تتابعه منذ أسبوع (مرة شهريًا لكل كورس)", "nd.points": "عند الوصول إلى 100 و250 و500 و1000 نقطة وما بعدها", "nd.achievement": "أول درس وأول تحدٍّ تحلّه",
    "nd.completion": "عند إكمال كل دروس كورس", "nd.milestone": "عند إكمال 10 و25 و50 و100 درس", "nd.announcement": "أخبار مهمة من المنصة" },
  en: { "nt.fAll": "All", "nt.fUnread": "Unread", "nt.today": "Today", "nt.yest": "Yesterday", "nt.earlier": "Earlier", "nt.emptyU": "No unread notifications.", "nt.prefsLink": "Choose notification types",
    "nt.prefs": "Notification types", "nt.prefsD": "Choose what you want to receive. Turning a type off stops new notifications of that type from being created.", "nt.center": "Notification center", "nt.unread": "unread", "nt.empty": "No notifications yet. They appear here when something real happens, such as finishing a lesson or course or reaching new points.",
    "nt.markAll": "Mark all as read", "nt.clear": "Clear history", "nt.confirmClear": "All notifications will be permanently deleted. Continue?", "nt.del": "Delete", "nt.read": "Mark as read", "nt.more": "Show more", "nt.open": "Open", "nt.more1": "Notification options", "nt.types": "Notification settings", "nt.opts": "Options",
    "nt.note": "Notifications appear inside the platform, and you can turn on browser or installed-app notifications above. There is no email.", "nt.guestH": "Sign in to receive notifications", "nt.now": "Just now", "nt.allRead": "You're all caught up",
    "nc.reminder": "Learning reminders", "nc.incomplete": "Unfinished progress", "nc.points": "Points", "nc.achievement": "Achievements", "nc.completion": "Course completion", "nc.milestone": "Learning milestones", "nc.announcement": "Platform announcements",
    "nd.reminder": "When you have been away for 3 days or more (at most once a week)", "nd.incomplete": "A course you started but haven't touched for a week (once a month per course)", "nd.points": "When you reach 100, 250, 500, 1000 points and beyond", "nd.achievement": "Your first lesson and first solved challenge",
    "nd.completion": "When you finish every lesson of a course", "nd.milestone": "When you complete 10, 25, 50 and 100 lessons", "nd.announcement": "Important news from the platform" },
});

const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const BELL = P('<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>');
const dayKey = (iso, now = new Date()) => { const d = new Date(iso), a = new Date(now.getFullYear(), now.getMonth(), now.getDate()), b = new Date(d.getFullYear(), d.getMonth(), d.getDate()); const n = Math.round((a - b) / 86400000); return n <= 0 ? "nt.today" : n === 1 ? "nt.yest" : "nt.earlier"; };
const lang = () => (document.documentElement.dataset.lang === "en" ? "en" : "ar");
export function when(iso, now = Date.now()) {
  const d = new Date(iso), s = Math.round((now - d.getTime()) / 1000), rtf = new Intl.RelativeTimeFormat(lang() === "en" ? "en" : "ar", { numeric: "auto" });
  if (s < 60) return T("nt.now"); if (s < 3600) return rtf.format(-Math.floor(s / 60), "minute"); if (s < 86400) return rtf.format(-Math.floor(s / 3600), "hour"); if (s < 86400 * 7) return rtf.format(-Math.floor(s / 86400), "day");
  return d.toLocaleDateString(lang() === "en" ? "en-GB" : "ar-EG", { dateStyle: "medium" });
}

mount("notifications", async (body, { client, user }) => {
  if (!user) { body.append(card(T("nt.guestH"), T("nt.note"), el("p", {}, el("a", { class: "st-btn", href: "/login.html" }, T("st.signin"))))); return; }
  const st = status(); const PAGE = 20;
  let items = [], done = false;
  const listEl = el("ul", { class: "st-notifs" }); const more = el("button", { type: "button", class: "nt-more", hidden: true }, T("nt.more"));
  const count = el("span", { class: "st-count", role: "status" });
  const tell = () => window.dispatchEvent(new CustomEvent("fayad:notifchange"));
  const icon = (svg, cls) => { const i = el("span", { class: cls, "aria-hidden": "true" }); i.innerHTML = svg; return i; };
  let filter = "all";
  const tabs = el("div", { class: "nt-tabs", role: "tablist" });
  const tabBtn = (k, label, n) => el("button", { type: "button", role: "tab", class: "nt-tab", "data-f": k, "aria-selected": String(k === filter), onclick: () => { filter = k; paint(); } }, label, n ? el("b", { class: "nt-n" }, String(n)) : null);
  const skeleton = () => { listEl.textContent = ""; listEl.classList.add("is-loading"); for (let i = 0; i < 4; i++) listEl.append(el("li", { class: "nt-skel", "aria-hidden": "true" }, el("i", {}), el("div", {}, el("b", {}), el("s", {})))); };
  const paint = () => {
    listEl.classList.remove("is-loading"); listEl.textContent = ""; const unread = items.filter((n) => !n.read_at).length; count.textContent = unread ? `${unread} ${T("nt.unread")}` : T("nt.allRead");
    tabs.textContent = ""; tabs.append(tabBtn("all", T("nt.fAll")), tabBtn("unread", T("nt.fUnread"), unread));
    const shown = filter === "unread" ? items.filter((n) => !n.read_at) : items;
    if (!shown.length) listEl.append(el("li", { class: "st-empty nt-empty" }, icon(BELL, "nt-empty-ic"), el("p", {}, filter === "unread" && items.length ? T("nt.emptyU") : T("nt.empty"))));
    let group = "";
    for (const n of shown) {
      const g = dayKey(n.created_at);
      if (g !== group) { group = g; listEl.append(el("li", { class: "nt-day", role: "presentation" }, T(g))); }
      const r = N.render(n, lang(), n.ann);
      const act = (name, label, svg) => { const b = el("button", { type: "button", role: "menuitem", class: "nt-act", "data-act": name }); b.innerHTML = svg; b.append(el("span", {}, label)); return b; };
      const href = r.href && r.href !== "/" ? r.href : null;
      const kebab = el("button", { type: "button", class: "nt-kebab", "aria-label": T("nt.more1"), title: T("nt.more1"), "aria-haspopup": "menu", "aria-expanded": "false" });
      kebab.innerHTML = P('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>');
      const menu = el("div", { class: "nt-menu", role: "menu", hidden: true }, n.read_at ? null : act("read", T("nt.read"), P('<path d="m4 12.5 5 5L20 6.5"/>')), act("del", T("nt.del"), P('<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>')));
      const main = el(href ? "a" : "div", href ? { class: "st-notif-b nt-main", href, onclick: () => { if (!n.read_at) N.markRead([n.id]); } } : { class: "st-notif-b nt-main" },
        el("strong", {}, r.title), r.body ? el("p", {}, r.body) : null,
        el("small", {}, el("time", { datetime: n.created_at, title: new Date(n.created_at).toLocaleString() }, when(n.created_at)), el("span", { class: "nt-cat" }, T("nc." + n.category))));
      listEl.append(el("li", { class: "st-notif nt-item" + (n.read_at ? "" : " unread"), "data-id": n.id, "data-cat": n.category }, icon(ICONS[n.category] || ICONS.announcement, "nt-ic"), main,
        el("div", { class: "st-notif-a" }, kebab, menu)));
    }
    more.hidden = done; markAll.disabled = !unread; clear.disabled = !items.length;
  };
  const load = async (more_) => {
    try { const rows = await N.list({ limit: PAGE, before: more_ && items.length ? items[items.length - 1].created_at : null }); items = more_ ? items.concat(rows) : rows; done = rows.length < PAGE; st.clear(); }
    catch { st.err(T("st.offline")); }
    paint();
  };
  const closeMenus = (keep) => listEl.querySelectorAll(".nt-kebab[aria-expanded=true]").forEach((k) => { if (k !== keep) { k.setAttribute("aria-expanded", "false"); k.nextElementSibling.hidden = true; } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".st-notif-a")) closeMenus(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const k = listEl.querySelector(".nt-kebab[aria-expanded=true]"); if (k) { closeMenus(); k.focus(); } } });
  listEl.addEventListener("click", async (e) => {
    const k = e.target.closest(".nt-kebab"); if (k) { const open = k.getAttribute("aria-expanded") !== "true"; closeMenus(k); k.setAttribute("aria-expanded", String(open)); k.nextElementSibling.hidden = !open; return; }
    const b = e.target.closest("button[data-act]"); if (!b) return; const id = b.closest("li").dataset.id; b.disabled = true;
    const ok = b.dataset.act === "read" ? await N.markRead([id]) : await N.remove([id]);
    if (!ok) { st.err(); b.disabled = false; return; }
    if (b.dataset.act === "read") items.find((n) => n.id === id).read_at = new Date().toISOString(); else items = items.filter((n) => n.id !== id);
    st.clear(); paint(); tell();
  });
  const markAll = el("button", { type: "button", class: "nt-btn", onclick: async () => { if (await N.markAllRead()) { const t = new Date().toISOString(); items.forEach((n) => (n.read_at = n.read_at || t)); paint(); tell(); } else st.err(); } }, icon(P('<path d="m2.5 12.5 4.5 4.5L17 7M12 16l1 1L22 8"/>'), "nt-bi"));
  markAll.setAttribute("aria-label", T("nt.markAll")); markAll.title = T("nt.markAll"); // double tick, same size as the ⋯ button
  const clear = el("button", { type: "button", class: "nt-btn is-danger", onclick: async () => { if (!confirm(T("nt.confirmClear"))) return; if (await N.clearAll()) { items = []; done = true; paint(); tell(); } else st.err(); } }, icon(P('<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>'), "nt-bi"), el("span", {}, T("nt.clear")));
  more.addEventListener("click", () => load(true));
  window.addEventListener("fayad:unread", (e) => { if (e.detail && e.detail.count > items.filter((n) => !n.read_at).length && listEl.isConnected) load(false); });

  markAll.className = "nt-all";
  const item = (node) => { node.classList.add("nt-act"); node.setAttribute("role", "menuitem"); return node; };
  clear.className = "is-danger"; item(clear);
  const types = item(el("a", { href: "/settings/index.html#notif" }, icon(P('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'), "nt-bi"), el("span", {}, T("nt.types"))));
  const optBtn = el("button", { type: "button", class: "nt-kebab nt-opts", "aria-label": T("nt.opts"), title: T("nt.opts"), "aria-haspopup": "menu", "aria-expanded": "false" });
  optBtn.innerHTML = P('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>');
  const optMenu = el("div", { class: "nt-menu", role: "menu", hidden: true }, clear, types);
  const setOpts = (open) => { optBtn.setAttribute("aria-expanded", String(open)); optMenu.hidden = !open; };
  optBtn.addEventListener("click", () => setOpts(optMenu.hidden));
  document.addEventListener("click", (e) => { if (!e.target.closest(".nt-head-a")) setOpts(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !optMenu.hidden) { setOpts(false); optBtn.focus(); } });
  optMenu.addEventListener("click", () => setOpts(false));
  const inbox = el("section", { class: "nt-inbox", "aria-label": T("nt.center") },
    el("div", { class: "nt-bar" }, tabs, el("div", { class: "nt-head-a" }, markAll, optBtn, optMenu)), count, listEl, more, st.node);
  skeleton();
  body.append(el("div", { class: "nt-page" }, inbox, pushCard()));
  await load(false);
});
