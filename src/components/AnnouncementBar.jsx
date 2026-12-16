import { useState } from 'react';
import { business } from '../data/business.js';
import { activeAnnouncements } from '../data/announcements.js';

const STORAGE_KEY = 'cupid-dismissed-announcement';

function readDismissed() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Shows this week's announcements (from src/data/announcements.js) with a close button.
// Otherwise, or once closed, shows the everyday "Reservations by phone" line.
export default function AnnouncementBar() {
  const active = activeAnnouncements();
  const key = active.map((a) => a.message).join('|');
  const [dismissed, setDismissed] = useState(readDismissed);
  const showSeasonal = active.length > 0 && dismissed !== key;

  const dismiss = () => {
    setDismissed(key);
    try {
      localStorage.setItem(STORAGE_KEY, key);
    } catch {
      // Private browsing: the banner just closes for this visit.
    }
  };

  return (
    <aside className={showSeasonal ? 'announcement announcement-seasonal' : 'announcement'} aria-label="Announcement">
      {showSeasonal ? (
        <>
          <ul>
            {active.map((a) => (
              <li key={a.message}>{a.message}</li>
            ))}
          </ul>
          <button type="button" className="announcement-close" onClick={dismiss}>
            <span aria-hidden="true">✕</span>
            <span className="sr-only">Close announcement</span>
          </button>
        </>
      ) : (
        business.announcement
      )}
    </aside>
  );
}
