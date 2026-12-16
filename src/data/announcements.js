// Seasonal announcements for the banner at the top of every page.
//
// Each one shows automatically from its start date to its end date (both included),
// then disappears on its own. Dates are 'YYYY-MM-DD'. Visitors can close the banner
// with the ✕ button; a new or changed message shows again.
//
// To add one, copy a block, change the text and dates, and save. Old ones can stay
// in the list (they just stop showing) or be deleted.
// When no announcement is showing, the banner shows the "Reservations by phone" line
// from business.js instead.

export const announcements = [
  {
    message: 'Closed Dec 24 and 25. Happy holidays from Cupid Doggie Spa!',
    start: '2026-12-16',
    end: '2026-12-25',
  },
  {
    message: 'Holiday appointments fill fast. Call (657) 217-5109 to book early!',
    start: '2026-12-16',
    end: '2026-12-23',
  },
];

// Returns the announcements that should show on the given day.
export function activeAnnouncements(list = announcements, now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return list.filter((a) => a.start <= today && today <= a.end);
}
