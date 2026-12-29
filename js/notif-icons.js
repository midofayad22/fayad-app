/* One icon and colour per notification category, shared by the inbox page, the bell panel and the pop-up. */
const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICONS = {
  reminder: P('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M5 3.5 2.5 6M19 3.5 21.5 6"/>'),
  incomplete: P('<path d="M4 19V5a2 2 0 012-2h12v16H6a2 2 0 00-2 2zM4 19a2 2 0 002 2h12M9 8h6M9 12h4"/>'),
  points: P('<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5C9.5 8.4 10.6 8 12 8s2.5.6 2.5 1.7c0 2.3-5 1.3-5 3.6C9.5 14.4 10.6 15 12 15s2.5-.4 2.5-1.5"/>'),
  achievement: P('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>'),
  completion: P('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>'),
  milestone: P('<path d="M5 21V4M5 4h13l-2.5 4L18 12H5"/>'),
  announcement: P('<path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>'),
};
