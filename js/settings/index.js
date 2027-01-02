/* Settings: ONE page. Account · Appearance & language · Learning · Notifications · Security.
   Everything here is wired to something real (prefs.js, Supabase profile/auth, the notifications table). */
import { extend, T, el, mount, card, segmented, range, status, storageNote, F } from "/js/settings/ui.js";
import { renderAccount } from "/js/settings/profile.js";
import { renderSecurity } from "/js/settings/security.js";
import * as N from "/js/notifications.js";
import { card as pushCard } from "/js/notif-push.js";

extend({
  ar: {
    "sx.account": "الحساب", "sx.look": "المظهر واللغة", "sx.learn": "التعلّم", "sx.notif": "الإشعارات", "sx.sec": "الأمان", "sx.jump": "أقسام الإعدادات",
    "sx.theme": "الثيم", "sx.themeD": "«حسب النظام» يتبع إعداد جهازك.", "sx.light": "فاتح", "sx.dark": "داكن", "sx.system": "حسب النظام",
    "sx.lang": "لغة الواجهة", "sx.langD": "تغيّر القوائم والأزرار واتجاه الصفحة في كل المنصة.", "sx.ar": "العربية", "sx.en": "English",
    "sx.explain": "لغة شرح الدروس", "sx.explainD": "لغة نص الدروس والأسئلة، منفصلة عن لغة الواجهة.", "sx.auto": "مثل الواجهة",
    "sx.editor": "ستايل الكود", "sx.editorD": "اختر ألوان المحرر كما تفعل في VS Code. يُطبَّق على المحرر وكل أمثلة الكود.",
    "sx.nt": "ما الذي تريد أن يصلك؟", "sx.ntD": "إيقاف نوع يمنع إنشاء إشعاراته مستقبلًا.", "sx.inbox": "فتح مركز الإشعارات", "sx.unread": "غير مقروء",
    "sx.guestA": "سجّل الدخول لإدارة حسابك وإشعاراتك وأمانك", "sx.guestAD": "إعدادات المظهر واللغة والتعلّم تُحفظ على هذا الجهاز دون حساب.",
    "sx.primary": "اللون الأساسي", "sx.primaryD": "لون الأزرار والروابط والتمييز في كل المنصة.", "sx.secondary": "اللون الثانوي", "sx.secondaryD": "لون الشارات والإبراز الثانوي. «تلقائي» يستخدم ألوان FAYBIT الأصلية.",
    "sx.auto2": "تلقائي", "sx.custom": "لون مخصص", "sx.c.teal": "تيل", "sx.c.blue": "أزرق", "sx.c.violet": "بنفسجي", "sx.c.rose": "وردي", "sx.c.amber": "كهرماني", "sx.c.slate": "رمادي", "sx.c.gold": "ذهبي",
    "sx.size": "حجم النص", "sx.sizeD": "يكبّر نص الدروس والصفحات. يمكنك الرجوع إلى 100% في أي وقت.",
    "sx.preview": "معاينة حيّة", "sx.previewD": "هكذا تبدو المنصة بإعداداتك الحالية.", "sx.pv.title": "درس: المتغيرات", "sx.pv.chip": "قيد التعلّم", "sx.pv.text": "المتغير صندوق يحمل قيمة، ويمكنك تغييرها لاحقًا.", "sx.pv.btn": "ابدأ الدرس", "sx.pv.btn2": "حفظ",
    "sx.reading": "كثافة القراءة", "sx.readingD": "المسافات بين أسطر وبطاقات الدروس.", "sx.comfy": "مريحة", "sx.compact": "مضغوطة",
    "sx.edSize": "حجم خط المحرر", "sx.edSizeD": "حجم الكود في المحرر وأمثلة الدروس.",
    "sx.motion": "الحركة", "sx.motionD": "قلّل الحركة إن كانت تزعجك. «حسب النظام» يتبع جهازك.", "sx.reduce": "أقل", "sx.full": "كاملة",
    "sx.contrast": "تباين عالٍ", "sx.contrastD": "ألوان أوضح وحدود أقوى للنصوص والأزرار.",
    "sx.saving": "جارٍ الحفظ…", "sx.savedDevice": "تم الحفظ على هذا الجهاز", "sx.savedLocal": "تم الحفظ، وتتم المزامنة مع حسابك", "sx.synced": "تمت المزامنة مع حسابك ✓", "sx.pending": "محفوظ هنا، وسيُزامَن عند عودة الاتصال", "sx.local": "تُحفظ تغييراتك فورًا على هذا الجهاز", "sx.resetDone": "أُعيدت الإعدادات الافتراضية",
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
    "sx.editor": "Code style", "sx.editorD": "Pick editor colours as you would in VS Code. Applies to the editor and every code example.",
    "sx.nt": "What do you want to receive?", "sx.ntD": "Turning a type off stops new notifications of that type.", "sx.inbox": "Open notification center", "sx.unread": "unread",
    "sx.guestA": "Sign in to manage your account, notifications and security", "sx.guestAD": "Appearance, language and learning settings are saved on this device without an account.",
    "sx.primary": "Primary colour", "sx.primaryD": "Buttons, links and highlights across the platform.", "sx.secondary": "Secondary colour", "sx.secondaryD": "Badges and secondary emphasis. “Auto” keeps the original FAYBIT colours.",
    "sx.auto2": "Auto", "sx.custom": "Custom colour", "sx.c.teal": "Teal", "sx.c.blue": "Blue", "sx.c.violet": "Violet", "sx.c.rose": "Rose", "sx.c.amber": "Amber", "sx.c.slate": "Slate", "sx.c.gold": "Gold",
    "sx.size": "Text size", "sx.sizeD": "Scales lesson and page text. You can return to 100% any time.",
    "sx.preview": "Live preview", "sx.previewD": "This is how the platform looks with your settings.", "sx.pv.title": "Lesson: Variables", "sx.pv.chip": "In progress", "sx.pv.text": "A variable is a box that holds a value you can change later.", "sx.pv.btn": "Start lesson", "sx.pv.btn2": "Save",
    "sx.reading": "Reading density", "sx.readingD": "Spacing between lines and cards in lessons.", "sx.comfy": "Comfortable", "sx.compact": "Compact",
    "sx.edSize": "Editor font size", "sx.edSizeD": "Code size in the editor and lesson examples.",
    "sx.motion": "Motion", "sx.motionD": "Reduce motion if it bothers you. “System” follows your device.", "sx.reduce": "Reduced", "sx.full": "Full",
    "sx.contrast": "High contrast", "sx.contrastD": "Clearer colours and stronger borders for text and buttons.",
    "sx.saving": "Saving…", "sx.savedDevice": "Saved on this device", "sx.savedLocal": "Saved, syncing to your account", "sx.synced": "Synced to your account ✓", "sx.pending": "Saved here, will sync when you are back online", "sx.local": "Your changes are saved instantly on this device", "sx.resetDone": "Defaults restored",
    "sx.reset": "Reset to defaults", "sx.saved": "Changes save automatically",
    "nc.reminder": "Learning reminders", "nc.incomplete": "Unfinished progress", "nc.points": "Points", "nc.achievement": "Achievements", "nc.completion": "Course completion", "nc.milestone": "Learning milestones", "nc.announcement": "Platform announcements",
    "nd.reminder": "After 3+ days away (at most weekly)", "nd.incomplete": "A course you started but left for a week", "nd.points": "At 100, 250, 500, 1000 points", "nd.achievement": "Your first lesson and first solved challenge",
    "nd.completion": "When you finish every lesson of a course", "nd.milestone": "At 10, 25, 50 and 100 lessons", "nd.announcement": "Important news from the platform",
  },
});

const P = F.prefs;
const ICONS = { account: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>', look: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>', learn: '<path d="M3 8l9-4 9 4-9 4zM7 10.5V15c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5"/>', notif: '<path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>', sec: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>' };
const icon = (id) => { const i = el("i", { class: "st-ico", "aria-hidden": "true" }); i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + ICONS[id] + "</svg>"; return i; };
const sec = (id, title, ...kids) => el("section", { class: "st-sec", id, "data-sec": id, "aria-labelledby": id + "-h" }, el("h2", { class: "st-sec-h", id: id + "-h" }, icon(id), title), ...kids);

async function renderNotifPrefs(body, { user }) {
  const st = status(); let prefs = {}; try { prefs = (await N.getPrefs()) || {}; } catch { /* offline */ }
  let unread = 0; try { unread = (await N.list({ limit: 50 })).filter((n) => !n.read_at).length; } catch { /* offline */ }
  const list = el("div", { class: "st-toggles" });
  for (const c of N.CATEGORIES) {
    const id = "np-" + c; const cb = el("input", { type: "checkbox", id, role: "switch", checked: prefs[c] !== false });
    cb.addEventListener("change", async () => { cb.disabled = true; const ok = await N.setPref(c, cb.checked); if (!ok) { cb.checked = !cb.checked; st.err(); } else st.ok(); cb.disabled = false; });
    list.append(el("label", { class: "st-toggle", for: id }, el("span", { class: "st-toggle-t" }, el("strong", {}, T("nc." + c)), el("small", {}, T("nd." + c))), cb));
  }
  body.append(pushCard(), card(T("sx.nt"), T("sx.ntD"), list, st.node),
    el("a", { class: "st-btn st-btn-ghost st-inbox", href: "/settings/notifications.html" }, T("sx.inbox"), unread ? el("b", { class: "st-pill" }, `${unread} ${T("sx.unread")}`) : null));
}

mount("index", async (body, account) => {
  const { user } = account;
  const A = el("div", { class: "st-stack" }), L = el("div", { class: "st-stack" }), NN = el("div", { class: "st-stack" }), S = el("div", { class: "st-stack" });
  if (!user) { const g = card(T("sx.guestA"), T("sx.guestAD"), el("p", {}, el("a", { class: "st-btn", href: "/login.html" }, T("st.signin")))); g.classList.add("st-guest"); body.append(g); }
  body.append(sec("look", T("sx.look"), L), ...(user ? [sec("account", T("sx.account"), A), sec("notif", T("sx.notif"), NN), sec("sec", T("sx.sec"), S)] : []));
  if (user) await Promise.all([renderAccount(A, account), renderNotifPrefs(NN, account), renderSecurity(S, account)]);

  /* ---------- Appearance studio: every control writes the real preference (prefs.js), applies instantly and syncs to the account ---------- */
  const THEMES = [["light", "sx.light"], ["dark", "sx.dark"], ["system", "sx.system"]];
  const theme = segmented({ label: T("sx.theme"), value: P.all.themeMode, onChange: (v) => P.set({ themeMode: v }), cls: "st-seg-cards",
    options: THEMES.map(([v, k]) => ({ value: v, label: T(k), thumb: v })) });
  const lang = segmented({ cls: "st-lang", label: T("sx.lang"), value: P.lang, onChange: (v) => P.setLang(v), options: [{ value: "ar", label: T("sx.ar") }, { value: "en", label: T("sx.en") }] });

  const PRESETS = { teal: "#14b8a6", blue: "#3b82f6", violet: "#8b5cf6", rose: "#f43f5e", amber: "#f59e0b", slate: "#64748b" };
  const SECONDARY = { gold: "#d9a21b", blue: "#3b82f6", violet: "#8b5cf6", rose: "#e11d48", teal: "#14b8a6", slate: "#64748b" };
  /* one swatch row: presets + (optional) "automatic" + a custom colour picker */
  function swatches({ key, hexKey, presets, auto, label }) {
    const g = el("div", { class: "st-sw-row", role: "radiogroup", "aria-label": label });
    const btns = [];
    const mark = () => { const cur = P.all[key]; btns.forEach((b) => b.setAttribute("aria-checked", String(b.dataset.v === cur))); };
    const add = (v, bg, name) => { const b = el("button", { type: "button", role: "radio", class: "st-sw-b", "data-v": v, "aria-label": name, title: name, style: `--sw:${bg}` }, el("i", { "aria-hidden": "true" })); b.addEventListener("click", () => { P.set({ [key]: v }); mark(); }); btns.push(b); g.append(b); };
    if (auto) { const b = el("button", { type: "button", role: "radio", class: "st-sw-b st-sw-auto", "data-v": "auto", "aria-label": T("sx.auto2"), title: T("sx.auto2") }, el("i", { "aria-hidden": "true" })); b.addEventListener("click", () => { P.set({ [key]: "auto" }); mark(); }); btns.push(b); g.append(b); }
    for (const [v, bg] of Object.entries(presets)) add(v, bg, T("sx.c." + v));
    const cur = P.all[hexKey] || "#14b8a6";
    const pick = el("input", { type: "color", class: "st-sw-pick", value: cur, "aria-label": T("sx.custom") });
    const cb = el("label", { class: "st-sw-b st-sw-custom", "data-v": "custom", role: "radio", title: T("sx.custom"), style: `--sw:${cur}` }, el("i", { "aria-hidden": "true" }), pick);
    pick.addEventListener("input", () => { cb.style.setProperty("--sw", pick.value); P.set({ [key]: "custom", [hexKey]: pick.value }); mark(); });
    btns.push(cb); g.append(cb); mark();
    return g;
  }
  const primary = swatches({ key: "accent", hexKey: "accentHex", presets: PRESETS, label: T("sx.primary") });
  const secondary = swatches({ key: "accent2", hexKey: "accent2Hex", presets: SECONDARY, auto: true, label: T("sx.secondary") });

  /* live preview: a miniature lesson that uses the very same tokens as the site, so it always shows the truth */
  const prev = el("div", { class: "st-prev", "aria-hidden": "true" },
    el("div", { class: "st-prev-top" }, el("b", {}, T("sx.pv.title")), el("span", { class: "st-prev-chip" }, T("sx.pv.chip"))),
    el("p", {}, T("sx.pv.text")),
    el("div", { class: "st-prev-bar" }, el("i", {})),
    el("pre", { class: "st-prev-code", dir: "ltr" }, el("b", {}, "const"), " level ", el("em", {}, "="), " ", el("u", {}, "3"), ";"),
    el("div", { class: "st-prev-row" }, el("span", { class: "st-prev-btn" }, T("sx.pv.btn")), el("span", { class: "st-prev-btn2" }, T("sx.pv.btn2"))));

  /* language: interface + lesson text */
  const explain = segmented({ label: T("sx.explain"), value: P.all.explainLang, onChange: (v) => P.set({ explainLang: v }), options: [{ value: "auto", label: T("sx.auto") }, { value: "ar", label: T("sx.ar") }, { value: "en", label: T("sx.en") }] });

  /* code style, like picking a theme in VS Code: every card previews the real colours */
  const ED = [["auto", "Auto"], ["dark", "Dark+"], ["light", "Light+"], ["one-dark", "One Dark"], ["dracula", "Dracula"], ["monokai", "Monokai"], ["night-owl", "Night Owl"], ["github-light", "GitHub Light"], ["solarized", "Solarized Light"]];
  const edGrid = el("div", { class: "st-ed-grid", role: "radiogroup", "aria-label": T("sx.editor") });
  const markEd = () => edGrid.querySelectorAll(".st-ed").forEach((b) => { const on = b.dataset.ed === P.all.editorTheme; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
  for (const [v, name] of ED) {
    const pre = el("pre", { "aria-hidden": "true" }); pre.innerHTML = '<em>// FAYBIT</em>\n<s>const</s> <i>name</i> = <u>"Byte"</u>;\n&lt;<b>h1</b>&gt;Hi&lt;/<b>h1</b>&gt;';
    edGrid.append(el("button", { type: "button", role: "radio", class: "st-ed", "data-ed": v, onclick: () => { P.set({ editorTheme: v }); markEd(); } }, pre, el("span", {}, name)));
  }
  edGrid.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return; e.preventDefault();
    const all = [...edGrid.children], rtl = document.documentElement.dir === "rtl" && /Left|Right/.test(e.key) ? -1 : 1;
    const next = all[(all.indexOf(document.activeElement) + step * rtl + all.length) % all.length]; next.focus(); next.click();
  });
  markEd();
  const edSize = range({ id: "stEdSize", label: T("sx.edSize"), min: 11, max: 22, step: 1, value: P.all.editorSize, fmt: (v) => v + "px", onInput: (v) => P.set({ editorSize: Number(v) }) });
  const codeCard = card(T("sx.editor"), T("sx.editorD"), edGrid, edSize);
  codeCard.classList.add("st-code-card"); codeCard.id = "code";

  L.className = "st-stack st-bento st-bento-look";
  L.append(
    card(T("sx.theme"), T("sx.themeD"), theme),
    card(T("sx.primary"), T("sx.primaryD"), primary),
    card(T("sx.secondary"), T("sx.secondaryD"), secondary),
    card(T("sx.lang"), T("sx.langD"), lang, el("div", { class: "st-sub" }, el("strong", {}, T("sx.explain")), el("small", {}, T("sx.explainD")), explain)),
    card(T("sx.preview"), T("sx.previewD"), prev),
    codeCard);

  /* save bar: preferences are saved the moment they change (this device always, the account when signed in) */
  const note = el("span", { class: "st-save-t", role: "status", "aria-live": "polite" });
  const dot = el("i", { class: "st-save-dot", "aria-hidden": "true" });
  const setSave = (kind, msg) => { bar.dataset.kind = kind; note.textContent = msg; };
  const bar = el("div", { class: "st-savebar", "data-kind": "idle" }, dot, note,
    el("button", { type: "button", class: "st-btn st-btn-ghost", onclick: () => { P.reset(); setSave("ok", T("sx.resetDone")); window.dispatchEvent(new Event("fayad:langchange")); } }, T("sx.reset")));
  setSave("idle", user ? T("st.syncNote") : T("sx.local"));
  const onChange = () => { setSave("busy", T("sx.saving")); setTimeout(() => setSave("ok", user ? T("sx.savedLocal") : T("sx.savedDevice")), 250); };
  const onPushed = (e) => { if (!user) return; setSave(e.detail?.ok ? "ok" : "warn", e.detail?.ok ? T("sx.synced") : T("sx.pending")); };
  window.addEventListener("fayad:prefschange", onChange); window.addEventListener("fayad:prefspushed", onPushed);
  document.addEventListener("fayad:langchange", () => { window.removeEventListener("fayad:prefschange", onChange); window.removeEventListener("fayad:prefspushed", onPushed); }, { once: true });
  body.append(bar);
  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
});
