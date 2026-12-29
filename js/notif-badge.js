/* Signed-in only: asks the server to generate due notifications, then shows the unread count on the menu button. */
import { refresh, unreadCount } from "/js/notifications.js";
import { setCount } from "/js/notif-bell.js";
const F = (window.FAYAD = window.FAYAD || {});
let busy = false;
export async function update(withRefresh) {
  if (busy) return; busy = true;
  try {
    if (withRefresh) await refresh();
    const n = await unreadCount(); if (n == null) return;
    F.unread = n;
    document.querySelectorAll(".fy-btn-menu").forEach((b) => { if (n > 0) b.dataset.unread = n > 9 ? "9+" : String(n); else delete b.dataset.unread; });
    setCount(n);
    window.dispatchEvent(new CustomEvent("fayad:unread", { detail: { count: n } }));
  } finally { busy = false; if (window.FY_READY) window.FY_READY.done("notifications"); }
}
export function start() {
  update(true);
  // look for new ones while the page stays open; every fifth look also asks the server to generate what is due
  let beat = 0; setInterval(() => update(++beat % 5 === 0), 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) update(false); });
  window.addEventListener("fayad:notifchange", () => update(false));
}
