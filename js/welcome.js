/* Phone home, guests: Byte's welcome screen (markup lives in index.html, styles in css/welcome.css). */
(function () {
  "use strict";
  var F = window.FAYAD, box = document.getElementById("mw");
  if (!box) return;
  if (F && F.i18n) F.i18n.extend({
    ar: { "mw.hi": "أهلًا بك! أنا بايت", "mw.title": "لنبدأ البرمجة معًا", "mw.text": "سجّل دخولك لنحفظ تقدّمك ونقاطك، وتكمل من آخر درس توقفت عنده.", "mw.in": "تسجيل الدخول أو إنشاء حساب", "mw.paths": "تصفّح المسارات", "mw.search": "ابحث عمّا تريد تعلّمه", "mw.more": "اكتشف المزيد" },
    en: { "mw.hi": "Hi there! I'm Byte", "mw.title": "Let's start coding together", "mw.text": "Sign in to save your progress and points, and pick up from your last lesson.", "mw.in": "Sign in or create an account", "mw.paths": "Browse the paths", "mw.search": "Search what you want to learn", "mw.more": "See more" }
  });
  var who = document.getElementById("mwByte");
  if (who && F && F.byteSprite) who.appendChild(F.byteSprite());
  if (F && F.i18n) F.i18n.apply(box);
  document.getElementById("mwSearch").addEventListener("click", function () { var b = document.querySelector(".fy-btn-search"); if (b) b.click(); });
})();
