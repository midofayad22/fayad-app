/* Settings: ONE page. Account · Appearance & language · Learning · Notifications · Security.
   Everything here is wired to something real (prefs.js, Supabase profile/auth, the notifications table). */
import { extend, T, el, mount, card, segmented, status, storageNote, F } from "/js/settings/ui.js";
import { renderAccount } from "/js/settings/profile.js";
import { renderSecurity } from "/js/settings/security.js";
import * as N from "/js/notifications.js";

extend({
  ar: {
    "sx.account": "الحساب", "sx.look": "المظهر واللغة", "sx.learn": "التعلّم", "sx.notif": "الإشعارات", "sx.sec": "الأمان", "sx.jump": "أقسام الإعدادات",
    "sx.theme": "الثيم", "sx.themeD": "«حسب النظام» يتبع إعداد جهازك.", "sx.light": "فاتح", "sx.dark": "داكن", "sx.system": "حسب النظام",
    "sx.lang": "لغة الواجهة", "sx.langD": "تغيّر القوائم والأزرار واتجاه الصفحة في كل المنصة.", "sx.ar": "العربية", "sx.en": "English",
    "sx.explain": "لغة شرح الدروس", "sx.explainD": "لغة نص الدروس والأسئلة، منفصلة عن لغة الواجهة.", "sx.auto": "مثل الواجهة",
    "sx.editor": "ثيم المحرر والأكواد", "sx.editorD": "يُطبَّق على محرر الشيفرة وأمثلة الكود في الدروس.",
    "sx.nt": "ما الذي تريد أن يصلك؟", "sx.ntD": "إيقاف نوع يمنع إنشاء إشعاراته مستقبلًا.", "sx.inbox": "فتح مركز الإشعارات", "sx.unread": "غير مقروء",
    "sx.guestA": "سجّل الدخول لإدارة حسابك وإشعاراتك وأمانك", "sx.guestAD": "إعدادات المظهر واللغة والتعلّم تُحفظ على هذا الجهاز دون حساب.",
    "sx.reset": "إعادة الضبط الافتراضي", "sx.saved": "تُحفظ التغييرات تلقائيًا",
    "nc.reminder": "تذكير بالتعلّم", "nc.incomplete": "تقدّم غير مكتمل", "nc.points": "النقاط", "nc.achievement": "الإنجازات", "nc.completion": "إنهاء الكورسات", "nc.milestone": "محطات التعلّم", "nc.announcement": "إعلانات المنصة",
    "nd.reminder": "عند الانقطاع 3 أيام أو أكثر (مرة أسبوعيًا كحد أقصى)", "nd.incomplete": "كورس بدأته ولم تتابعه منذ أسبوع", "nd.points": "عند بلوغ 100 و250 و500 و1000 نقطة", "nd.achievement": "أول درس وأول تحدٍّ تحلّه",
    "nd.completion": "عند إكمال كل دروس كورس", "nd.milestone": "عند إكمال 10 و25 و50 و100 درس", "nd.announcement": "أخبار مهمة من المنصة",
  },
  en: {
    "sx.account": "Account", "sx.look": "Appearance & language", "sx.learn": "Learning", "sx.notif": "Notifications", "sx.sec": "Security", "sx.jump": "Settings sections",
    "sx.theme": "Theme", "sx.themeD": "“System” follows your device setting.", "sx.light": "Light", "sx.dark": "Dark", "sx.system": "System",
    "sx.lang": "Interface language", "sx.langD": "Changes menus, buttons and page direction across the platform.", "sx.ar": "العربية", "sx.en": "English",
    "sx.explain": "Lesson language", "sx.explainD": "The language of lesson text and questions, separate from the interface.", "sx.auto": "Same as interface",
    "sx.editor": "Editor and code theme", "sx.editorD": "Applies to the code editor and code examples in lessons.",
    "sx.nt": "What do you want to receive?", "sx.ntD": "Turning a type off stops new notifications of that type.", "sx.inbox": "Open notification center", "sx.unread": "unread",
    "sx.guestA": "Sign in to manage your account, notifications and security", "sx.guestAD": "Appearance, language and learning settings are saved on this device without an account.",
    "sx.reset": "Reset to defaults", "sx.saved": "Changes save automatically",
    "nc.reminder": "Learning reminders", "nc.incomplete": "Unfinished progress", "nc.points": "Points", "nc.achievement": "Achievements", "nc.completion": "Course completion", "nc.milestone": "Learning milestones", "nc.announcement": "Platform announcements",
    "nd.reminder": "After 3+ days away (at most weekly)", "nd.incomplete": "A course you started but left for a week", "nd.points": "At 100, 250, 500, 1000 points", "nd.achievement": "Your first lesson and first solved challenge",
    "nd.completion": "When you finish every lesson of a course", "nd.milestone": "At 10, 25, 50 and 100 lessons", "nd.announcement": "Important news from the platform",
  },
});

const P = F.prefs;
const sec = (id, title, ...kids) => el("section", { class: "st-sec", id, "aria-labelledby": id + "-h" }, el("h2", { class: "st-sec-h", id: id + "-h" }, title), ...kids);

async function renderNotifPrefs(body, { user }) {
  const st = status(); let prefs = {}; try { prefs = (await N.getPrefs()) || {}; } catch { /* offline */ }
  let unread = 0; try { unread = (await N.list({ limit: 50 })).filter((n) => !n.read_at).length; } catch { /* offline */ }
  const list = el("div", { class: "st-toggles" });
  for (const c of N.CATEGORIES) {
    const id = "np-" + c; const cb = el("input", { type: "checkbox", id, role: "switch", checked: prefs[c] !== false });
    cb.addEventListener("change", async () => { cb.disabled = true; const ok = await N.setPref(c, cb.checked); if (!ok) { cb.checked = !cb.checked; st.err(); } else st.ok(); cb.disabled = false; });
    list.append(el("label", { class: "st-toggle", for: id }, el("span", { class: "st-toggle-t" }, el("strong", {}, T("nc." + c)), el("small", {}, T("nd." + c))), cb));
  }
  body.append(card(T("sx.nt"), T("sx.ntD"), list, st.node),
    el("a", { class: "st-btn st-btn-ghost st-inbox", href: "/settings/notifications.html" }, T("sx.inbox"), unread ? el("b", { class: "st-pill" }, `${unread} ${T("sx.unread")}`) : null));
}

mount("index", async (body, account) => {
  const { user } = account;
  const A = el("div", { class: "st-stack" }), L = el("div", { class: "st-stack" }), E = el("div", { class: "st-stack" }), NN = el("div", { class: "st-stack" }), S = el("div", { class: "st-stack" });
  const chips = (user ? [["account", "sx.account"]] : []).concat([["look", "sx.look"], ["learn", "sx.learn"]], user ? [["notif", "sx.notif"], ["sec", "sx.sec"]] : []);
  if (!user) body.append(card(T("sx.guestA"), T("sx.guestAD"), el("p", {}, el("a", { class: "st-btn", href: "/login.html" }, T("st.signin")))));
  body.append(el("nav", { class: "st-chips", "aria-label": T("sx.jump") }, chips.map(([id, k]) => el("a", { href: "#" + id }, T(k)))),
    ...(user ? [sec("account", T("sx.account"), A)] : []), sec("look", T("sx.look"), L), sec("learn", T("sx.learn"), E), ...(user ? [sec("notif", T("sx.notif"), NN), sec("sec", T("sx.sec"), S)] : []));
  if (user) await Promise.all([renderAccount(A, account), renderNotifPrefs(NN, account), renderSecurity(S, account)]);

  /* Appearance + language: apply instantly, nothing to confirm */
  const theme = segmented({ label: T("sx.theme"), value: P.all.themeMode, onChange: (v) => P.set({ themeMode: v }), options: [{ value: "light", label: T("sx.light") }, { value: "dark", label: T("sx.dark") }, { value: "system", label: T("sx.system") }] });
  const lang = segmented({ label: T("sx.lang"), value: P.lang, onChange: (v) => P.setLang(v), options: [{ value: "ar", label: T("sx.ar") }, { value: "en", label: T("sx.en") }] });
  L.append(card(T("sx.theme"), T("sx.themeD"), theme), card(T("sx.lang"), T("sx.langD"), lang));

  /* Learning: only the two preferences that change what you read and write in lessons */
  const explain = segmented({ label: T("sx.explain"), value: P.all.explainLang, onChange: (v) => P.set({ explainLang: v }), options: [{ value: "auto", label: T("sx.auto") }, { value: "ar", label: T("sx.ar") }, { value: "en", label: T("sx.en") }] });
  const ed = segmented({ label: T("sx.editor"), value: P.all.editorTheme, onChange: (v) => P.set({ editorTheme: v }), options: [{ value: "dark", label: T("sx.dark") }, { value: "light", label: T("sx.light") }] });
  E.append(card(T("sx.explain"), T("sx.explainD"), explain), card(T("sx.editor"), T("sx.editorD"), ed));

  body.append(el("div", { class: "st-foot" }, el("p", { class: "st-note" }, user ? T("st.syncNote") : T("st.guest")), el("button", { type: "button", class: "st-btn st-btn-ghost", onclick: () => { P.set({ themeMode: P.defaults.themeMode, explainLang: P.defaults.explainLang, editorTheme: P.defaults.editorTheme }, { touch: true }); location.reload(); } }, T("sx.reset"))));
  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
});
