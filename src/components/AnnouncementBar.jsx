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

// Top banner. When there are announcements (src/data/announcements.js), they scroll
// across together with the everyday "Reservations by phone" line. Hovering pauses it,
// and the ✕ hides the announcements, leaving just the phone line.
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

  if (!showSeasonal) {
    return (
      <aside className="announcement" aria-label="Announcement">
        {business.announcement}
      </aside>
    );
  }

  const messages = [...active.map((a) => a.message), business.announcement];
  // Each half of the track repeats the messages so it is wider than big screens.
  const items = (half) =>
    [0, 1, 2].flatMap((copy) =>
      messages.map((m) => {
        const hidden = half > 0 || copy > 0;
        return (
          <li key={`${half}-${copy}-${m}`} aria-hidden={hidden || undefined}>
            {m}
          </li>
        );
      }),
    );

  return (
    <aside className="announcement announcement-seasonal" aria-label="Announcement">
      <div className="ticker">
        {/* The list is drawn twice so the scroll loops without a gap. Screen readers get it once. */}
        <ul className="ticker-track">
          {items(0)}
          {items(1)}
        </ul>
      </div>
      <button type="button" className="announcement-close" onClick={dismiss}>
        <span aria-hidden="true">✕</span>
        <span className="sr-only">Close announcement</span>
      </button>
    </aside>
  );
}
