/* Browser / installed-app notifications (opt-in). Uses the Notification API through the service worker, so it also works when the
   site is installed as an app (Android Chrome, desktop, and iPhone/iPad home-screen apps on iOS 16.4+).
   Scope: a system notification is shown when a NEW notification is found while the site is open or running in the background
   (page or installed app still alive). Delivery while the app is fully closed needs a push server and is not part of this file.
   The permission prompt is only ever shown after a tap on "Enable". */
const KEY = "fayad-notif-browser";
const lang = () => (document.documentElement.lang === "en" ? "en" : "ar");
const store = { get() { try { return localStorage.getItem(KEY); } catch { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch {} } };
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

/** "unsupported" | "needs-install" (iOS in a normal tab) | "denied" | "default" | "on" | "off" */
export function state() {
  if (!("Notification" in window)) return isIOS() && !standalone() ? "needs-install" : "unsupported";
  if (Notification.permission === "denied") return "denied";
  if (Notification.permission === "granted") return store.get() === "off" ? "off" : "on";
  return "default";
}
export async function enable() {
  if (!("Notification" in window)) return state();
  const p = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
  if (p === "granted") { store.set("on"); await show({ title: lang() === "en" ? "Notifications are on" : "تم تفعيل الإشعارات", body: lang() === "en" ? "You will see new FAYBIT notifications here." : "ستظهر لك إشعارات FAYBIT الجديدة هنا.", id: "welcome", url: "/settings/notifications.html" }); }
  return state();
}
export function disable() { store.set("off"); return state(); }

export async function show({ title, body, id, url }) {
  if (state() !== "on") return false;
  const opts = { body: body || "", icon: "/icons/icon-192.png", badge: "/icons/icon-192.png", tag: "fayad-" + (id || Date.now()), lang: lang(), dir: lang() === "ar" ? "rtl" : "ltr", data: { url: url || "/settings/notifications.html" } };
  try {
    const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : null;
    if (reg && reg.showNotification) { await reg.showNotification(title, opts); return true; }
    const n = new Notification(title, opts); n.onclick = () => { window.focus(); location.href = opts.data.url; n.close(); }; return true;
  } catch { return false; }
}

const T = { ar: { t: "إشعارات المتصفح", d: "تصلك على جهازك وأنت في تبويب آخر أو داخل التطبيق المثبّت.", denied: "الإشعارات محظورة لهذا الموقع. فعّلها من إعدادات المتصفح ثم أعد تحميل الصفحة.", unsupported: "هذا المتصفح لا يدعم إشعارات المواقع.", install: "على iPhone/iPad ثبّت الموقع أولًا: زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»، ثم افتحه من الأيقونة وفعّل الإشعارات.", note: "تصل الإشعارات أثناء فتح الموقع أو التطبيق (حتى لو في الخلفية). لا يتم إرسال إشعارات والتطبيق مغلق تمامًا." },
  en: { t: "Browser notifications", d: "Shown on your device while you are in another tab or in the installed app.", denied: "Notifications are blocked for this site. Allow them in your browser settings, then reload.", unsupported: "This browser doesn't support website notifications.", install: "On iPhone/iPad, install the site first: Share, then “Add to Home Screen”, open it from the icon, then enable notifications.", note: "Notifications arrive while the site or app is open (even in the background). Nothing is sent while the app is fully closed." } };

/** A self-contained card for settings pages; classes match the settings design system (st-*). */
export function card() {
  const box = document.createElement("section"); box.className = "st-card st-push";
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const paint = () => {
    const t = T[lang()], s = state(), able = s === "on" || s === "off" || s === "default"; box.textContent = "";
    const h = el("h2", "", t.t); h.id = "stPushT";
    const text = el("div", "st-push-t"); text.append(h, el("p", "st-desc", t.d));
    const row = el("div", "st-push-row"); row.append(text);
    if (able) {
      const sw = el("input", "st-switch"); sw.type = "checkbox"; sw.setAttribute("role", "switch"); sw.setAttribute("aria-labelledby", "stPushT"); sw.checked = s === "on";
      sw.addEventListener("change", async () => { sw.disabled = true; if (sw.checked) await enable(); else disable(); paint(); box.querySelector(".st-switch")?.focus(); });
      row.append(sw);
    }
    box.append(row);
    if (!able) { const why = el("p", "st-hint st-push-why", s === "denied" ? t.denied : s === "needs-install" ? t.install : t.unsupported); why.setAttribute("role", "status"); box.append(why); }
    box.append(el("p", "st-hint st-push-note", t.note));
  };
  paint(); window.addEventListener("fayad:langchange", paint); return box;
}
