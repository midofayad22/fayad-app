/*
  Account pages: dashboard.html (progress dashboard) and profile.html.
  All numbers come from the learner's own `fayad-progress-v1` record (js/engine/progress.js) through
  js/engine/stats.js. Nothing is fabricated: a new learner sees zeros and an empty state.
  Strings are built with textContent only (no innerHTML with data).
*/
import { gamification, syncProgress } from "/js/engine/cloud.js";
import { createProgress } from "/js/engine/progress.js";
import { computeStats, POINTS } from "/js/engine/stats.js";

const F = window.FAYAD;
const i18n = F && F.i18n;
const tracks = (F && F.catalog && F.catalog.tracks) || [];
const page = document.body.dataset.page;
const $ = (id) => document.getElementById(id);
const T = (k, p) => (i18n ? i18n.t(k, p) : k);

const NAMES = { com: "Computer Fundamentals", prg: "Programming Fundamentals", html: "HTML", css: "CSS", js: "JavaScript", react: "React", vue: "Vue", angular: "Angular", ajs: "Advanced JavaScript", ts: "TypeScript", bs: "Bootstrap 5", tw: "Tailwind CSS" };

i18n?.extend({
  ar: {
    "ac.nav": "حسابي", "st.title": "الإعدادات", "pf.level": "المستوى", "pf.hearts": "القلوب", "pf.edit.avatar": "تغيير الصورة", "pf.ach.none": "لا إنجازات بعد", "pf.data.t": "بياناتك على هذا الجهاز", "ac.home": "الرئيسية", "ac.dashboard": "لوحة التقدم", "ac.profile": "الملف الشخصي",
    "dv2.sub.guest": "تقدمك محفوظ على هذا الجهاز. سجّل الدخول لتتزامن نقاطك وترتيبك بين أجهزتك.", "dv2.sub.user": "كل أرقامك هنا مرتبطة بحسابك وتتزامن بين أجهزتك.", "dv2.hello": "أهلًا {name}", "dv2.new": "ابدأ رحلتك",
    "dv2.sync.user": "متزامن مع حسابك", "dv2.sync.guest": "على هذا الجهاز فقط", "dv2.sync.pending": "جارٍ المزامنة…", "dv2.signin": "سجّل الدخول للمزامنة", "dv2.level": "المستوى", "dv2.lessons": "دروس", "dv2.ach.n": "{a} من {b}", "dv2.xp.guest": "سجّل الدخول لتكسب نقاط خبرة وتظهر في الترتيب الأسبوعي.", "dv2.all": "الكل", "dv2.showAll": "عرض كل الإنجازات", "dv2.showLess": "عرض أقل", "dv2.rank": "ترتيبك", "dv2.accuracy": "دقة الإجابات", "dv2.resumeIn": "تابع في {name}",
    "dv.recent": "آخر نشاط", "dv.continue": "تابع من حيث توقفت", "dv.resume": "متابعة", "dv.lesson": "الدرس {n}", "dv.norec": "سيظهر هنا نشاطك بعد أول درس.", "dv.rest": "المتبقي: {n} درسًا",
    "g.title": "مستواك ونقاط الخبرة", "g.level": "المستوى {n}", "g.xp": "{a} / {b} نقطة خبرة للمستوى التالي", "g.streak": "سلسلة الأيام", "g.days": "{n} يوم", "g.hearts": "القلوب", "g.week": "هذا الأسبوع", "g.board": "ترتيب هذا الأسبوع", "g.you": "أنت", "g.guest": "سجّل الدخول لتكسب نقاط خبرة تُحسب على الخادم، وتحافظ على سلسلة أيامك، وتظهر في ترتيب الأسبوع.", "g.noboard": "لا توجد نقاط هذا الأسبوع بعد. أكمل درسًا لتبدأ الترتيب.", "g.note": "تُحسب النقاط على الخادم من دروسك واختباراتك وألعابك المسجّلة، ولا يمكن تعديلها من المتصفح.", "g.next": "قلب جديد خلال {m} دقيقة",
    "d.title": "لوحة التقدم", "d.sub": "كل الأرقام هنا محسوبة من نشاطك الفعلي على هذا الجهاز.",
    "d.empty.t": "لم تبدأ أي درس بعد", "d.empty.p": "أكمل أول درس وستظهر هنا نقاطك وإنجازاتك وإحصاءاتك.", "h.cta": "ابدأ من الأساسيات",
    "d.stats": "إحصاءات التعلم", "d.tracks": "التقدم في كل مسار", "d.ach": "الإنجازات", "d.points": "كيف تُحسب النقاط",
    "s.points": "النقاط", "s.completed": "دروس مكتملة", "s.percent": "من إجمالي الدروس", "s.tracks": "مسارات مكتملة", "s.started": "مسارات بدأتها",
    "s.correct": "إجابات صحيحة في الاختبارات", "s.attempts": "محاولات الاختبارات", "s.accuracy": "دقة المحاولات", "s.assess": "تقييمات نهائية ناجحة", "s.last": "آخر نشاط",
    "t.lessons": "{done} من {total} درسًا", "t.quiz": "الاختبارات: {c} صحيحة / {a} محاولة", "t.assess": "التقييم النهائي: أفضل نتيجة {p}%", "t.assess.pass": "ناجح",
    "t.continue": "تابع", "t.open": "افتح", "t.done": "مكتمل", "t.none": "لم يبدأ",
    "a.first-lesson": "أول درس", "a.ten-lessons": "10 دروس", "a.fifty-lessons": "50 درسًا", "a.hundred-lessons": "100 درس",
    "a.first-track": "أول مسار مكتمل", "a.three-tracks": "3 مسارات مكتملة", "a.quiz-25": "25 إجابة صحيحة", "a.quiz-100": "100 إجابة صحيحة", "a.assessment": "نجاح في تقييم نهائي",
    "a.earned": "تم الإنجاز", "a.locked": "قيد التقدم",
    "dv2.pt.sub": "قواعد حساب نقاطك ومستواك", "dv2.pt.l": "درس مكتمل", "dv2.pt.c": "إجابة صحيحة", "dv2.pt.t": "مسار مكتمل", "dv2.pt.a": "تقييم نهائي ناجح", "dv2.pt.u": "نقطة", "dv2.pt.once": "مرة واحدة لكل سؤال", "d.points.note": "{l} نقاط لكل درس مكتمل، و{c} لكل سؤال أُجيب عنه صحيحًا (مرة واحدة لكل سؤال)، و{t} لكل مسار مكتمل، و{a} لكل تقييم نهائي ناجح.",
    "pf.nostart": "لم تبدأ أي مسار بعد.", "pf.browse": "تصفّح المسارات", "pf.more": "{n} مسارًا آخر متاحًا للبدء",
    "pf.courses": "التقدم في المسارات", "pf.details": "تفاصيل الحساب", "pf.edit": "تعديل الملف الشخصي", "pf.guest": "زائر", "pf.guestNote": "تعلّم بدون حساب؛ يُحفظ تقدمك على هذا الجهاز. أنشئ حسابًا لحفظ اسمك وصورتك.", "pf.signedIn": "تم تسجيل الدخول. اسمك وصورتك محفوظان في حسابك.", "pf.accuracy": "دقة الإجابات", "pf.none": "لم تبدأ بعد", "pf.last": "آخر نشاط", "pf.noact": "لا يوجد نشاط بعد", "pf.started": "قيد التقدم", "pf.mode": "نوع الحساب", "pf.modeGuest": "زائر (على هذا الجهاز)", "pf.modeUser": "حساب مسجّل",
    "p.title": "الملف الشخصي", "p.sub": "بيانات حسابك وتفضيلاتك.", "p.summary": "ملخص التعلم", "p.seeDash": "افتح لوحة التقدم",
    "p.data": "بيانات هذا الجهاز", "p.data.note": "يُحفظ تقدمك في متصفحك. يمكنك تنزيل نسخة منه أو مسحه بالكامل.", "p.export": "تنزيل نسخة من تقدمي", "p.reset": "مسح تقدمي على هذا الجهاز",
    "p.reset.confirm": "سيُمسح تقدمك على هذا الجهاز نهائيًا ولا يمكن التراجع. هل تريد المتابعة؟", "p.reset.done": "تم مسح التقدم على هذا الجهاز.", "p.export.done": "تم تنزيل النسخة.",
    "p.acc.title": "الحساب", "p.acc.out": "أنت غير مسجل الدخول. يعمل FAYBIT بالكامل بدون حساب، ويُحفظ تقدمك على هذا الجهاز.", "p.acc.signin": "تسجيل الدخول أو إنشاء حساب",
    "p.acc.name": "الاسم", "p.acc.email": "البريد الإلكتروني", "p.acc.signout": "تسجيل الخروج", "p.acc.sync": "مزامنة التقدم مع حسابك غير مفعّلة بعد؛ تقدمك محفوظ على هذا الجهاز فقط.", "p.acc.unavail": "تعذّر الاتصال بخدمة الحساب الآن.",
  },
  en: {
    "ac.nav": "My account", "st.title": "Settings", "pf.level": "Level", "pf.hearts": "Hearts", "pf.edit.avatar": "Change picture", "pf.ach.none": "No achievements yet", "pf.data.t": "Your data on this device", "ac.home": "Home", "ac.dashboard": "Progress", "ac.profile": "Profile",
    "dv2.sub.guest": "Your progress is saved on this device. Sign in to sync your points and ranking across devices.", "dv2.sub.user": "Every number here is tied to your account and syncs across your devices.", "dv2.hello": "Welcome, {name}", "dv2.new": "Start your journey",
    "dv2.sync.user": "Synced to your account", "dv2.sync.guest": "On this device only", "dv2.sync.pending": "Syncing…", "dv2.signin": "Sign in to sync", "dv2.level": "Level", "dv2.lessons": "lessons", "dv2.ach.n": "{a} of {b}", "dv2.xp.guest": "Sign in to earn XP and appear in the weekly ranking.", "dv2.all": "All", "dv2.showAll": "Show all achievements", "dv2.showLess": "Show less", "dv2.rank": "Your rank", "dv2.accuracy": "Answer accuracy", "dv2.resumeIn": "Continue in {name}",
    "dv.recent": "Recent activity", "dv.continue": "Continue where you left off", "dv.resume": "Resume", "dv.lesson": "Lesson {n}", "dv.norec": "Your activity appears here after your first lesson.", "dv.rest": "{n} lessons remaining",
    "g.title": "Your level and XP", "g.level": "Level {n}", "g.xp": "{a} / {b} XP to the next level", "g.streak": "Day streak", "g.days": "{n} days", "g.hearts": "Hearts", "g.week": "This week", "g.board": "This week's ranking", "g.you": "You", "g.guest": "Sign in to earn server-verified XP, keep a day streak and appear in the weekly ranking.", "g.noboard": "No XP this week yet. Complete a lesson to start the ranking.", "g.note": "XP is calculated on the server from your recorded lessons, assessments and games; it cannot be edited from the browser.", "g.next": "Next heart in {m} min",
    "d.title": "Progress dashboard", "d.sub": "Every number here is computed from your real activity on this device.",
    "d.empty.t": "You haven't started a lesson yet", "d.empty.p": "Complete your first lesson and your points, achievements and statistics will appear here.", "h.cta": "Start with the fundamentals",
    "d.stats": "Learning statistics", "d.tracks": "Progress by course", "d.ach": "Achievements", "d.points": "How points work",
    "s.points": "Points", "s.completed": "Lessons completed", "s.percent": "of all lessons", "s.tracks": "Courses completed", "s.started": "Courses started",
    "s.correct": "Correct quiz answers", "s.attempts": "Quiz attempts", "s.accuracy": "Attempt accuracy", "s.assess": "Final assessments passed", "s.last": "Last activity",
    "t.lessons": "{done} of {total} lessons", "t.quiz": "Quizzes: {c} correct / {a} attempts", "t.assess": "Final assessment: best {p}%", "t.assess.pass": "Passed",
    "t.continue": "Continue", "t.open": "Open", "t.done": "Completed", "t.none": "Not started",
    "a.first-lesson": "First lesson", "a.ten-lessons": "10 lessons", "a.fifty-lessons": "50 lessons", "a.hundred-lessons": "100 lessons",
    "a.first-track": "First course completed", "a.three-tracks": "3 courses completed", "a.quiz-25": "25 correct answers", "a.quiz-100": "100 correct answers", "a.assessment": "Passed a final assessment",
    "a.earned": "Earned", "a.locked": "In progress",
    "dv2.pt.sub": "The rules behind your points.", "dv2.pt.l": "Lesson completed", "dv2.pt.c": "Correct answer", "dv2.pt.t": "Course completed", "dv2.pt.a": "Final assessment passed", "dv2.pt.u": "pts", "dv2.pt.once": "Once per question", "d.points.note": "{l} points per completed lesson, {c} per quiz question answered correctly (once per question), {t} per completed course and {a} per passed final assessment.",
    "pf.nostart": "You have not started a course yet.", "pf.browse": "Browse courses", "pf.more": "{n} more courses available",
    "pf.courses": "Course progress", "pf.details": "Account details", "pf.edit": "Edit profile", "pf.guest": "Guest", "pf.guestNote": "You are learning without an account; progress stays on this device. Create an account to keep your name and picture.", "pf.signedIn": "Signed in. Your name and picture are saved to your account.", "pf.accuracy": "Answer accuracy", "pf.none": "Not started", "pf.last": "Last activity", "pf.noact": "No activity yet", "pf.started": "In progress", "pf.mode": "Account type", "pf.modeGuest": "Guest (this device)", "pf.modeUser": "Registered account",
    "p.title": "Profile", "p.sub": "Your account details and preferences.", "p.summary": "Learning summary", "p.seeDash": "Open the progress dashboard",
    "p.data": "Data on this device", "p.data.note": "Your progress is stored in your browser. You can download a copy or erase it completely.", "p.export": "Download a copy of my progress", "p.reset": "Erase my progress on this device",
    "p.reset.confirm": "This permanently erases your progress on this device and cannot be undone. Continue?", "p.reset.done": "Progress on this device was erased.", "p.export.done": "Copy downloaded.",
    "p.acc.title": "Account", "p.acc.out": "You are not signed in. FAYBIT works fully without an account and keeps your progress on this device.", "p.acc.signin": "Sign in or create an account",
    "p.acc.name": "Name", "p.acc.email": "Email", "p.acc.signout": "Sign out", "p.acc.sync": "Syncing progress to your account is not enabled yet; your progress is stored on this device only.", "p.acc.unavail": "The account service can't be reached right now.",
  },
});

const totals = Object.fromEntries(tracks.map((t) => [t.id, t.total]));
const progress = createProgress({ totals });
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const nf = () => new Intl.NumberFormat(document.documentElement.lang === "en" ? "en" : "ar-EG-u-nu-latn");

const KI = {
  pts: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>', les: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5zM4 19V5.5"/>',
  trk: '<path d="M5 21V4M5 5h11l-2 4 2 4H5"/>', acc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12l5-5"/>', cup: '<path d="M7 4h10v4a5 5 0 0 1-10 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8.5 21h7"/>',
  xp: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', fire: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>', heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
};
const svg = (k, cls) => { const i = el("i", cls || ""); i.setAttribute("aria-hidden", "true"); i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + KI[k] + "</svg>"; return i; };
function statCard(value, label, sub, icon) {
  const c = el("div", "ac-stat dv2-kpi");
  c.append(el("b", "", value), el("span", "", label));
  if (sub) c.append(el("small", "", sub));
  if (icon) c.append(svg(icon, "dv2-kpi-i"));
  return c;
}

function stats() { return computeStats(progress.snapshot(), tracks); }

const lessonHash = (cur) => { const m = /(\d+)\s*$/.exec(cur || ""); return m ? `#lesson-${Number(m[1])}` : ""; };
const SHORT = { com: "PC", prg: "{ }", html: "HTML", css: "CSS", js: "JS", ajs: "JS+", ts: "TS", react: "Re", vue: "Vue", angular: "Ng", bs: "B5", tw: "TW" };
const tile = (id) => { const t = el("span", "dv2-tile", SHORT[id] || id.toUpperCase()); t.setAttribute("aria-hidden", "true"); t.dataset.t = id; return t; };
function renderContinue(s, n) {
  const box = $("dContinue"); box.textContent = "";
  const t = [...s.perTrack].filter((x) => x.started && !x.done).sort((a, b) => b.updatedAt - a.updatedAt)[0];
  box.hidden = !t; if (!t) return;
  const meta = tracks.find((x) => x.id === t.id); if (!meta) return;
  const eyebrow = el("h2", "dv2-eyebrow", T("dv.continue")); eyebrow.id = "dContT";
  const body = el("div", "dv2-cont-b");
  const info = el("div", "dv2-cont-i");
  info.append(el("strong", "dv2-cont-n", NAMES[t.id] || t.id), el("small", "", (t.current ? T("dv.lesson", { n: n.format(Number((/(\d+)\s*$/.exec(t.current) || [0, 0])[1])) }) + " · " : "") + T("dv.rest", { n: n.format(t.total - t.completed) })));
  body.append(tile(t.id), info);
  const bar = el("span", "ac-bar"); bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-label", NAMES[t.id] || t.id); bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100"); bar.setAttribute("aria-valuenow", String(t.percent));
  const fill = el("span"); fill.style.width = `${t.percent}%`; bar.append(fill);
  const pct = el("b", "dv2-cont-p", `${n.format(t.percent)}%`);
  const go = el("a", "ac-btn ac-btn-primary dv2-go", T("dv.resume")); go.href = meta.path + lessonHash(t.current);
  const row = el("div", "dv2-cont-r"); row.append(bar, pct);
  box.append(eyebrow, body, row, go);
}
function renderRecent(s, n) {
  const ul = $("dRecent"); ul.textContent = "";
  const rows = s.perTrack.filter((x) => x.updatedAt).sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 5);
  if (!rows.length) { ul.append(el("li", "dv-rec-empty", T("dv.norec"))); return; }
  const loc = document.documentElement.lang === "en" ? "en" : "ar-EG-u-nu-latn";
  for (const t of rows) {
    const meta = tracks.find((x) => x.id === t.id); const li = el("li", "dv-rec dv2-rec"); const a = el("a", "", ""); a.href = meta ? meta.path + lessonHash(t.current) : "#";
    a.append(el("strong", "", NAMES[t.id] || t.id), el("small", "", T("t.lessons", { done: n.format(t.completed), total: n.format(t.total) })), el("time", "", new Date(t.updatedAt).toLocaleDateString(loc, { day: "numeric", month: "short" })));
    li.append(a); ul.append(li);
  }
}

let gameSeq = 0;
function ring(pct, label) {
  const R = 42, C = 2 * Math.PI * R, d = el("div", "dv2-ring");
  d.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${R}" class="rg-bg"/><circle cx="50" cy="50" r="${R}" class="rg-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - Math.min(100, pct) / 100)).toFixed(1)}"/></svg>`;
  d.append(el("b", "", label.v), el("small", "", label.l)); return d;
}
function setSync(kind) {
  const b = $("dSync"); if (!b) return; b.dataset.kind = kind; b.textContent = T(kind === "user" ? "dv2.sync.user" : kind === "pending" ? "dv2.sync.pending" : "dv2.sync.guest");
}
async function renderGame() {
  const box = $("dGame"), side = $("dBoardCard"); if (!box) return; box.textContent = ""; const seq = ++gameSeq;
  const n = nf(); const user = F.user && F.user();
  box.hidden = false;
  const h = el("h2", "dv2-eyebrow", T("g.title")); h.id = "dGameT"; box.append(h);
  if (!user) {
    setSync("guest"); if (side) side.hidden = true;
    const ln = el("div", "dv2-guest"); ln.append(el("p", "", T("dv2.xp.guest")));
    const a = el("a", "ac-btn ac-btn-primary", T("p.acc.signin")); a.href = "/login.html?next=" + encodeURIComponent("/dashboard.html"); ln.append(a); box.append(ln); return;
  }
  setSync("pending");
  const data = await gamification();
  if (seq !== gameSeq) return;   // a newer render started while we were waiting: let it own the block
  if (!data || !data.me) { setSync("guest"); box.append(el("p", "ac-note", T("p.acc.unavail"))); if (side) side.hidden = true; return; }
  setSync("user");
  const m = data.me, pct = m.xp_for_next ? Math.round((m.xp_in_level / m.xp_for_next) * 100) : 0;
  const top = el("div", "dv2-lvl");
  top.append(ring(pct, { v: n.format(m.level), l: T("dv2.level") }));
  const txt = el("div", "dv2-lvl-t"); txt.append(el("strong", "", T("g.level", { n: n.format(m.level) })), el("small", "", T("g.xp", { a: n.format(m.xp_in_level), b: n.format(m.xp_for_next) })));
  const bar = el("span", "ac-bar"); bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-label", T("g.level", { n: n.format(m.level) })); bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100"); bar.setAttribute("aria-valuenow", String(pct));
  const fill = el("span"); fill.style.width = `${Math.min(100, pct)}%`; bar.append(fill); txt.append(bar); top.append(txt); box.append(top);
  const chips = el("div", "dv2-chips");
  const chip = (icon, cls, v, l) => { const d = el("div", "dv2-chip " + cls); d.append(svg(icon, "dv2-chip-i")); const t = el("span"); t.append(el("b", "", v), el("small", "", l)); d.append(t); return d; };
  chips.append(chip("xp", "is-xp", n.format(m.xp_total), "XP"), chip("fire", "is-streak", T("g.days", { n: n.format(m.streak_days) }), T("g.streak")), chip("heart", "is-heart", `${n.format(data.hearts ? data.hearts.hearts : 5)} / 5`, (data.hearts && T("g.hearts")) || T("g.hearts")));
  box.append(chips);
  if (!side) return;
  side.textContent = ""; side.hidden = !data.board.length;
  const hd = el("div", "dv2-ch"); const hh = el("h2", "", T("g.board")); hh.id = "dBoardT"; hd.append(hh); side.append(hd);
  const ol = el("ol", "dv2-board");
  if (!data.board.length) ol.append(el("li", "dv-rec-empty", T("g.noboard")));
  for (const r of data.board.slice(0, 5)) { const li = el("li", r.is_me ? "is-me" : ""); li.append(el("span", "dv-rank", n.format(r.rank)), el("strong", "", r.is_me ? `${r.display_name} · ${T("g.you")}` : r.display_name), el("em", "", `${n.format(r.xp)} XP`)); ol.append(li); }
  side.append(ol);
}

function renderDashboard() {
  const s = stats(); const n = nf(); const g = s.totals;
  const empty = g.completed === 0 && g.quizAttempts === 0 && g.tracksStarted === 0;
  $("dEmpty").hidden = !empty;
  const user = F.user && F.user();
  const nm = user && (user.name || user.email) ? String(user.name || user.email).split(/[\s@]/)[0] : "";
  const h1 = document.querySelector(".dv2-head h1"); if (h1) h1.textContent = nm ? T("dv2.hello", { name: nm }) : T("d.title");
  const sub = $("dSub"); if (sub) sub.textContent = user ? T("dv2.sub.user") : T("dv2.sub.guest");
  const box = $("dStats"); box.textContent = "";
  box.append(
    statCard(n.format(s.points), T("s.points"), "", "pts"),
    statCard(n.format(g.completed), T("s.completed"), `${n.format(g.percent)}% ${T("s.percent")}`, "les"),
    statCard(`\u2066${n.format(g.tracksDone)} / ${n.format(g.tracks)}\u2069`, T("s.tracks"), `${n.format(g.tracksStarted)} ${T("s.started")}`, "trk"),
    statCard(g.accuracy === null ? "—" : `${n.format(g.accuracy)}%`, T("dv2.accuracy"), `${n.format(g.quizCorrect)} / ${n.format(g.quizAttempts)}`, "acc"),
    statCard(n.format(g.assessmentsPassed), T("s.assess"), s.lastActivityAt ? `${T("s.last")}: ${new Date(s.lastActivityAt).toLocaleDateString(document.documentElement.lang === "en" ? "en" : "ar-EG-u-nu-latn", { day: "numeric", month: "short" })}` : "", "cup"),
  );

  const list = $("dTracks"); list.textContent = "";
  const touched = (t) => t.started || t.quizAttempts || (t.assessment && t.assessment.attempts);
  const rank = (t) => (touched(t) && !t.done ? 0 : t.done ? 1 : 2);
  const ordered = [...s.perTrack].sort((a, b) => rank(a) - rank(b) || b.updatedAt - a.updatedAt);
  for (const t of ordered) {
    const meta = tracks.find((x) => x.id === t.id);
    const card = el("a", "ac-track dv2-row" + (t.done ? " is-done" : touched(t) ? " is-on" : " is-idle")); card.href = meta.path; card.dataset.course = t.id;
    const main = el("span", "dv2-row-m");
    const top = el("span", "ac-track-top");
    top.append(el("strong", "", NAMES[t.id] || t.id), el("em", "", t.done ? T("t.done") : t.started ? `${n.format(t.percent)}%` : T("t.none")));
    const bar = el("span", "ac-bar"); bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-label", NAMES[t.id] || t.id);
    bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100"); bar.setAttribute("aria-valuenow", String(t.percent));
    const fill = el("span"); fill.style.width = `${t.percent}%`; bar.append(fill);
    const meta2 = el("span", "dv2-row-s");
    meta2.append(el("small", "", T("t.lessons", { done: n.format(t.completed), total: n.format(t.total) })));
    if (t.quizAttempts) meta2.append(el("small", "", T("t.quiz", { c: n.format(t.quizCorrect), a: n.format(t.quizAttempts) })));
    if (t.assessment && t.assessment.attempts) meta2.append(el("small", "", T("t.assess", { p: n.format(t.assessment.bestPct) }) + (t.assessment.passed ? ` — ${T("t.assess.pass")}` : "")));
    main.append(top, bar, meta2);
    card.append(tile(t.id), main); list.append(card);
  }

  renderContinue(s, n); renderRecent(s, n); renderGame();
  const ach = $("dAch"); ach.textContent = ""; let earned = 0;
  const ratio = (x) => (x.earned ? 2 : x.target ? x.progress / x.target : 0);
  const sorted = [...s.achievements].sort((x, y) => ratio(y) - ratio(x));
  const SHOW = 3; const extra = [];
  sorted.forEach((a, i) => {
    if (a.earned) earned++;
    const li = el("li", "ac-ach-item" + (a.earned ? " is-earned" : "")); li.dataset.id = a.id;
    const ic = svg(a.earned ? "cup" : "pts", "dv2-ach-i");
    const tx = el("span", "dv2-ach-t"); tx.append(el("strong", "", T("a." + a.id)), el("small", "", a.earned ? T("a.earned") : `\u2066${n.format(a.progress)} / ${n.format(a.target)}\u2069`));
    li.append(ic, tx); if (i >= SHOW) { li.hidden = true; extra.push(li); } ach.append(li);
  });
  if (extra.length) {
    const more = el("button", "dv2-more", T("dv2.showAll")); more.type = "button"; more.setAttribute("aria-expanded", "false");
    more.addEventListener("click", () => { const open = more.getAttribute("aria-expanded") !== "true"; extra.forEach((x) => { x.hidden = !open; }); more.setAttribute("aria-expanded", String(open)); more.textContent = T(open ? "dv2.showLess" : "dv2.showAll"); });
    const li = el("li", "dv2-more-li"); li.append(more); ach.append(li);
  }
  const an = $("dAchN"); if (an) an.textContent = T("dv2.ach.n", { a: n.format(earned), b: n.format(s.achievements.length) });
  var pe = $("dPoints");
  if (pe) {
    var rows = [["l", POINTS.lesson, "book"], ["c", POINTS.correctAnswer, "check"], ["t", POINTS.trackComplete, "flag"], ["a", POINTS.assessmentPassed, "trophy"]];
    var pi = { book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>', check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>', flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 14v4M8 20h8"/>' };
    pe.innerHTML = '<ul class="dv2-pts">' + rows.map(function (r) {
      return '<li><span class="dv2-pt-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + pi[r[2]] + '</svg></span><span class="dv2-pt-tx"><b>' + T("dv2.pt." + r[0]) + '</b>' + (r[0] === "c" ? '<small>' + T("dv2.pt.once") + '</small>' : '') + '</span><span class="dv2-pt-n" dir="ltr">+' + r[1] + ' <small>' + T("dv2.pt.u") + '</small></span></li>';
    }).join("") + '</ul>';
  }
}

function avatarEl(u, big) {
  const a = el("span", "pf-avatar" + (big ? " pf-avatar-lg" : "")); a.setAttribute("aria-hidden", "true");
  const label = (u && (u.name || u.email) || "").trim();
  a.textContent = label ? [...label][0].toUpperCase() : "";
  if (u && u.avatar) { const im = new Image(); im.alt = ""; im.referrerPolicy = "no-referrer"; im.onload = () => { a.textContent = ""; a.append(im); }; im.src = u.avatar; }
  return a;
}

function addLast() {
  const dl = $("pDetails"); if (!dl) return; dl.querySelectorAll("[data-last]").forEach((x) => x.remove());
  const when = stats().lastActivityAt; const dt = el("dt", "", T("pf.last")), dd = el("dd", "", when ? new Date(when).toLocaleDateString(document.documentElement.lang === "en" ? "en" : "ar-EG-u-nu-latn") : T("pf.noact"));
  dt.dataset.last = "1"; dd.dataset.last = "1"; dl.append(dt, dd);
}

/** Level / XP / streak / hearts from the server (same read the navbar HUD uses); silently absent when offline or signed out. */
async function paintChips(text) {
  const d = await gamification(); if (!d || !d.me || !text.isConnected) return;
  const n = nf(), m = d.me, row = el("div", "pf-chips"); text.querySelector(".pf-chips")?.remove();
  const chip = (cls, v, l) => { const c = el("span", "pf-chip " + cls); c.append(el("b", "", v), el("small", "", l)); return c; };
  row.append(chip("is-lv", n.format(m.level), T("pf.level")), chip("is-xp", n.format(m.xp_total), "XP"), chip("is-st", n.format(m.streak_days), T("g.streak")));
  if (d.hearts) row.append(chip("is-ht", `${n.format(d.hearts.hearts)}/5`, T("pf.hearts")));
  text.querySelector(".pf-actions")?.before(row);
}

async function renderAccount() {
  const box = $("pAccount"), det = $("pDetails") || document.createElement("dl"); box.textContent = "";
  const A = window.FAYAD_AUTH;
  let user = null, unavailable = false;
  if (!A) unavailable = true;
  else { try { const { data } = await A.getSession(); user = data?.session?.user || null; } catch { unavailable = true; } }
  const cached = F.user && F.user();           // the shell's view of the stored session + profile row: works even when the auth service is unreachable
  const signedIn = !!user || !!cached;
  const name = (cached && cached.name) || (user && A.getUserDisplayName(user)) || "";
  const email = (cached && cached.email) || (user && A.getUserEmail(user)) || "";
  const text = el("div", "pf-id-text");
  if (signedIn) {
    text.append(el("h1", "", name || email), name ? el("p", "pf-email", email) : el("span"));
    text.append(el("p", "pf-note", unavailable ? T("p.acc.unavail") : T("pf.signedIn")));
    const row = el("div", "pf-actions");
    const edit = el("a", "ac-btn ac-btn-primary", T("pf.edit")); edit.href = "/settings/profile.html";
    const out = el("button", "ac-btn", T("p.acc.signout")); out.type = "button";
    out.addEventListener("click", async () => { try { await A?.signOut(); } catch { /* handled by auth module */ } renderAccount(); });
    row.append(edit, out); text.append(row);
    det.append(el("dt", "", T("p.acc.name")), el("dd", "", name || "—"), el("dt", "", T("p.acc.email")), el("dd", "", email), el("dt", "", T("pf.mode")), el("dd", "", T("pf.modeUser")));
  } else {
    text.append(el("h1", "", T("pf.guest")), el("p", "pf-note", unavailable && A ? T("p.acc.unavail") : T("pf.guestNote")));
    const row = el("div", "pf-actions"); const a = el("a", "ac-btn ac-btn-primary", T("p.acc.signin")); a.href = "/login.html"; row.append(a); text.append(row);
    det.append(el("dt", "", T("pf.mode")), el("dd", "", T("pf.modeGuest")));
  }
  const av = avatarEl(signedIn ? (cached || { name, email }) : null, true);
  let lead = av;
  if (signedIn) { lead = el("a", "pf-av-wrap"); lead.href = "/settings/profile.html"; lead.setAttribute("aria-label", T("pf.edit")); lead.title = T("pf.edit"); lead.append(av); const pen = el("i", "pf-av-pen"); pen.setAttribute("aria-hidden", "true"); pen.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'; lead.append(pen); }
  box.append(lead, text); addLast();
  if (signedIn && !unavailable) paintChips(text);
}

function renderProfile() {
  const s = stats(); const n = nf(); const g = s.totals; const en = document.documentElement.lang === "en";
  const box = $("pSummary"); box.textContent = "";
  const ICO = { a: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>', b: '<path d="M4 5h16v11H4zM8 20h8M12 16v4"/>', c: '<path d="M7 4h10v4a5 5 0 0 1-10 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8 20h8"/>', d: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/>' };
  const fig = (k, v, l) => { const d = el("div", "pf-fig is-" + k); const i = el("i"); i.setAttribute("aria-hidden", "true"); i.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + ICO[k] + "</svg>"; d.append(i, el("b", "", v), el("span", "", l)); return d; };
  box.append(fig("a", n.format(s.points), T("s.points")), fig("b", n.format(g.completed), T("s.completed")), fig("c", `\u2066${n.format(g.tracksDone)} / ${n.format(g.tracks)}\u2069`, T("s.tracks")), fig("d", g.accuracy === null ? "—" : `${n.format(g.accuracy)}%`, T("s.accuracy")));
  const list = $("pCourses"); list.textContent = "";
  const order = [...s.perTrack].filter((x) => x.started).sort((a, b) => b.percent - a.percent);   // never list courses the learner has not opened
  const unopened = s.perTrack.length - order.length;
  if (!order.length) { const li = el("li", "pf-empty"); li.append(el("span", "", T("pf.nostart"))); const a = el("a", "pf-more", T("pf.browse")); a.href = "/index.html#courses"; li.append(" ", a); list.append(li); }
  for (const t of order) {
    const meta = tracks.find((x) => x.id === t.id); if (!meta) continue;
    const li = el("li", "pf-course" + (t.started ? "" : " is-idle"));
    const a = el("a", "pf-course-link"); a.href = meta.path; a.dataset.course = t.id;
    const top = el("span", "pf-course-top"); top.append(el("strong", "", NAMES[t.id] || t.id), el("em", "", t.done ? T("t.done") : t.started ? `${n.format(t.percent)}%` : T("pf.none")));
    const bar = el("span", "ac-bar"); bar.setAttribute("role", "progressbar"); bar.setAttribute("aria-label", NAMES[t.id] || t.id); bar.setAttribute("aria-valuemin", "0"); bar.setAttribute("aria-valuemax", "100"); bar.setAttribute("aria-valuenow", String(t.percent));
    const fill = el("span"); fill.style.width = `${t.percent}%`; bar.append(fill);
    a.append(top, bar, el("small", "", T("t.lessons", { done: n.format(t.completed), total: n.format(t.total) }))); li.append(a); list.append(li);
  }
  if (order.length && unopened) { const li = el("li", "pf-empty"); const a = el("a", "pf-more", T("pf.more", { n: n.format(unopened) })); a.href = "/index.html#courses"; li.append(a); list.append(li); }
  const ach = $("pAch"); ach.textContent = "";
  for (const x of s.achievements) { const li = el("li", "pf-badge" + (x.earned ? " is-earned" : "")); li.dataset.id = x.id; li.append(el("strong", "", T("a." + x.id)), el("small", "", x.earned ? T("a.earned") : `\u2066${n.format(x.progress)} / ${n.format(x.target)}\u2069`)); ach.append(li); }
  addLast();
}

function wireProfile() {
  $("pExport").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(progress.snapshot(), null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "fayad-progress.json";
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    $("pMsg").textContent = T("p.export.done");
  });
  $("pReset").addEventListener("click", () => {
    if (!window.confirm(T("p.reset.confirm"))) return;
    for (const t of tracks) progress.reset(t.id);
    progress.reload(); renderProfile(); $("pMsg").textContent = T("p.reset.done");
  });
}

function render() { progress.reload(); if (page === "dashboard") renderDashboard(); else renderProfile(); }
if (window.FY_READY) window.FY_READY.need("page");
i18n?.apply();
document.addEventListener("fayad:xp", () => { if (page === "dashboard") renderGame(); });
// signed-in learners: merge with the account record once (also asks the server to credit XP), then repaint with the merged numbers
if (page === "dashboard") setTimeout(() => { if (F.user && F.user()) syncProgress().then((r) => { if (r && r.ok) { progress.reload(); render(); } }).catch(() => {}); }, 0);
if (page === "profile") wireProfile();
render();
if (page === "profile") renderAccount();
if (window.FY_READY) window.FY_READY.done("page");
window.addEventListener("fayad:langchange", render);
window.addEventListener("storage", render);
window.addEventListener("pageshow", render);
window.addEventListener("fayad-auth-changed", () => { if (page === "profile") renderAccount(); });
window.addEventListener("fayad-profile-changed", () => { if (page === "profile") renderAccount(); });
