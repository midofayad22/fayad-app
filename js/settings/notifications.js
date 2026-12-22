import { extend, T, el, mount, card, status, F } from "/js/settings/ui.js";
import * as N from "/js/notifications.js";
import { card as pushCard } from "/js/notif-push.js";
extend({
  ar: { "nt.fAll": "الكل", "nt.fUnread": "غير المقروءة", "nt.today": "اليوم", "nt.yest": "أمس", "nt.earlier": "أقدم", "nt.emptyU": "لا توجد إشعارات غير مقروءة.", "nt.prefsLink": "اختيار أنواع الإشعارات",
    "nt.prefs": "أنواع الإشعارات", "nt.prefsD": "اختر ما تريد استلامه. الإيقاف يمنع إنشاء هذا النوع من الإشعارات مستقبلًا.", "nt.center": "مركز الإشعارات", "nt.unread": "غير مقروء", "nt.empty": "لا توجد إشعارات بعد. ستظهر هنا عند حدوث نشاط حقيقي مثل إنهاء درس أو كورس أو الوصول إلى نقاط جديدة.",
    "nt.markAll": "تعليم الكل كمقروء", "nt.clear": "مسح السجل", "nt.confirmClear": "سيتم حذف كل الإشعارات نهائيًا. متابعة؟", "nt.del": "حذف", "nt.read": "تعليم كمقروء", "nt.more": "عرض المزيد", "nt.open": "فتح",
    "nt.note": "الإشعارات تظهر داخل المنصة، ويمكنك تفعيل إشعارات المتصفح أو التطبيق المثبّت من الأعلى. لا يوجد إرسال بالبريد.", "nt.guestH": "سجّل الدخول لتصلك الإشعارات", "nt.now": "الآن",
    "nc.reminder": "تذكير بالتعلّم", "nc.incomplete": "تقدّم غير مكتمل", "nc.points": "النقاط", "nc.achievement": "الإنجازات", "nc.completion": "إنهاء الكورسات", "nc.milestone": "محطات التعلّم", "nc.announcement": "إعلانات المنصة",
    "nd.reminder": "عند الانقطاع عن التعلّم 3 أيام أو أكثر (مرة أسبوعيًا كحد أقصى)", "nd.incomplete": "كورس بدأته ولم تتابعه منذ أسبوع (مرة شهريًا لكل كورس)", "nd.points": "عند الوصول إلى 100 و250 و500 و1000 نقطة وما بعدها", "nd.achievement": "أول درس وأول تحدٍّ تحلّه",
    "nd.completion": "عند إكمال كل دروس كورس", "nd.milestone": "عند إكمال 10 و25 و50 و100 درس", "nd.announcement": "أخبار مهمة من المنصة" },
  en: { "nt.fAll": "All", "nt.fUnread": "Unread", "nt.today": "Today", "nt.yest": "Yesterday", "nt.earlier": "Earlier", "nt.emptyU": "No unread notifications.", "nt.prefsLink": "Choose notification types",
    "nt.prefs": "Notification types", "nt.prefsD": "Choose what you want to receive. Turning a type off stops new notifications of that type from being created.", "nt.center": "Notification center", "nt.unread": "unread", "nt.empty": "No notifications yet. They appear here when something real happens, such as finishing a lesson or course or reaching new points.",
    "nt.markAll": "Mark all as read", "nt.clear": "Clear history", "nt.confirmClear": "All notifications will be permanently deleted. Continue?", "nt.del": "Delete", "nt.read": "Mark as read", "nt.more": "Show more", "nt.open": "Open",
    "nt.note": "Notifications appear inside the platform, and you can turn on browser or installed-app notifications above. There is no email.", "nt.guestH": "Sign in to receive notifications", "nt.now": "Just now",
    "nc.reminder": "Learning reminders", "nc.incomplete": "Unfinished progress", "nc.points": "Points", "nc.achievement": "Achievements", "nc.completion": "Course completion", "nc.milestone": "Learning milestones", "nc.announcement": "Platform announcements",
    "nd.reminder": "When you have been away for 3 days or more (at most once a week)", "nd.incomplete": "A course you started but haven't touched for a week (once a month per course)", "nd.points": "When you reach 100, 250, 500, 1000 points and beyond", "nd.achievement": "Your first lesson and first solved challenge",
    "nd.completion": "When you finish every lesson of a course", "nd.milestone": "When you complete 10, 25, 50 and 100 lessons", "nd.announcement": "Important news from the platform" },
});

const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  reminder: P('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M5 3.5 2.5 6M19 3.5 21.5 6"/>'),
  incomplete: P('<path d="M4 19V5a2 2 0 012-2h12v16H6a2 2 0 00-2 2zM4 19a2 2 0 002 2h12M9 8h6M9 12h4"/>'),
  points: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5C9.5 8.4 10.6 8 12 8s2.5.6 2.5 1.7c0 2.3-5 1.3-5 3.6C9.5 14.4 10.6 15 12 15s2.5-.4 2.5-1.5"/>'),
  achievement: P('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>'),
  completion: P('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>'),
  milestone: P('<path d="M5 21V4M5 4h13l-2.5 4L18 12H5"/>'),
  announcement: P('<path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>'),
};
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
  let prefs = (await N.getPrefs()) || {}, items = [], done = false;
  const listEl = el("ul", { class: "st-notifs" }); const more = el("button", { type: "button", class: "st-btn st-btn-ghost", hidden: true }, T("nt.more"));
  const count = el("span", { class: "st-count", role: "status" });
  const tell = () => window.dispatchEvent(new CustomEvent("fayad:notifchange"));
  let filter = "all";
  const tabs = el("div", { class: "nt-tabs", role: "tablist" });
  const tabBtn = (k, label) => el("button", { type: "button", role: "tab", class: "nt-tab", "data-f": k, "aria-selected": String(k === filter), onclick: () => { filter = k; paint(); } }, label);
  const skeleton = () => { listEl.textContent = ""; listEl.classList.add("is-loading"); for (let i = 0; i < 4; i++) listEl.append(el("li", { class: "nt-skel", "aria-hidden": "true" }, el("i", {}), el("div", {}, el("b", {}), el("s", {})))); };
  const paint = () => {
    listEl.classList.remove("is-loading"); listEl.textContent = ""; const unread = items.filter((n) => !n.read_at).length; count.textContent = unread ? `${unread} ${T("nt.unread")}` : "";
    tabs.textContent = ""; tabs.append(tabBtn("all", T("nt.fAll")), tabBtn("unread", T("nt.fUnread") + (unread ? " (" + unread + ")" : "")));
    const shown = filter === "unread" ? items.filter((n) => !n.read_at) : items;
    if (!shown.length) { listEl.append(el("li", { class: "st-empty nt-empty" }, (() => { const i = el("span", { class: "nt-empty-ic", "aria-hidden": "true" }); i.innerHTML = ICONS.announcement; return i; })(), el("p", {}, filter === "unread" && items.length ? T("nt.emptyU") : T("nt.empty")))); }
    let group = "";
    for (const n of shown) {
      const g = dayKey(n.created_at);
      if (g !== group) { group = g; listEl.append(el("li", { class: "nt-day", role: "presentation" }, T(g))); }
      const r = N.render(n, lang(), n.ann);
      const ic = el("span", { class: "nt-ic", "aria-hidden": "true" }); ic.innerHTML = ICONS[n.category] || ICONS.announcement;
      const li = el("li", { class: "st-notif nt-item" + (n.read_at ? "" : " unread"), "data-id": n.id, "data-cat": n.category }, ic,
        el("div", { class: "st-notif-b" }, el("strong", {}, r.title), r.body ? el("p", {}, r.body) : null,
          el("small", {}, el("span", { class: "nt-cat" }, T("nc." + n.category)), el("time", { datetime: n.created_at, title: new Date(n.created_at).toLocaleString() }, when(n.created_at)))),
        el("div", { class: "st-notif-a" },
          r.href && r.href !== "/" ? el("a", { class: "st-btn st-btn-ghost", href: r.href, onclick: () => { if (!n.read_at) N.markRead([n.id]); } }, T("nt.open")) : null,
          n.read_at ? null : el("button", { type: "button", class: "st-btn st-btn-ghost", "data-act": "read" }, T("nt.read")),
          el("button", { type: "button", class: "st-btn st-btn-ghost", "data-act": "del" }, T("nt.del"))));
      listEl.append(li);
    }
    more.hidden = done; markAll.disabled = !unread; clear.disabled = !items.length;
  };
  const load = async (more_) => {
    try { const rows = await N.list({ limit: PAGE, before: more_ && items.length ? items[items.length - 1].created_at : null }); items = more_ ? items.concat(rows) : rows; done = rows.length < PAGE; st.clear(); }
    catch { st.err(T("st.offline")); }
    paint();
  };
  listEl.addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-act]"); if (!b) return; const id = b.closest("li").dataset.id; b.disabled = true;
    const ok = b.dataset.act === "read" ? await N.markRead([id]) : await N.remove([id]);
    if (!ok) { st.err(); b.disabled = false; return; }
    if (b.dataset.act === "read") items.find((n) => n.id === id).read_at = new Date().toISOString(); else items = items.filter((n) => n.id !== id);
    st.clear(); paint(); tell();
  });
  const markAll = el("button", { type: "button", class: "st-btn st-btn-ghost", onclick: async () => { if (await N.markAllRead()) { const t = new Date().toISOString(); items.forEach((n) => (n.read_at = n.read_at || t)); paint(); tell(); } else st.err(); } }, T("nt.markAll"));
  const clear = el("button", { type: "button", class: "st-btn st-btn-ghost st-btn-danger", onclick: async () => { if (!confirm(T("nt.confirmClear"))) return; if (await N.clearAll()) { items = []; done = true; paint(); tell(); } else st.err(); } }, T("nt.clear"));
  more.addEventListener("click", () => load(true));

  const back = el("a", { class: "st-btn st-btn-ghost", href: "/settings/index.html#notif" }, T("nt.prefsLink"));
  skeleton();
  body.append(pushCard(), card(null, null, el("div", { class: "st-actions st-actions-tight" }, count, markAll, clear)), tabs, listEl, more, st.node, el("div", { class: "st-actions" }, back));
  await load(false);
});
