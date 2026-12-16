// All business details live here, so you only change them in one place.
// Items marked TODO are placeholders. Replace them with the real info.

export const business = {
  name: 'Cupid Doggie Spa',
  tagline: 'Gentle, professional grooming for your best friend.',
  // Default description for Google results and link previews.
  description:
    'Gentle, professional dog grooming in La Habra, serving North Orange County (OC): full grooms, baths, nail trims and more. Call (657) 217-5109 to book.',
  phone: '(657) 217-5109',
  phoneHref: 'tel:6572175109',
  address: {
    street: '169 E Imperial Hwy',
    city: 'La Habra',
    state: 'CA',
    zip: '90631',
  },
  // Nearby cities for Google's business info. Listed in the Home page location paragraph too.
  region: 'North Orange County',
  areaServed: ['La Habra', 'Fullerton', 'Brea', 'Buena Park', 'Yorba Linda', 'La Habra Heights', 'Whittier', 'La Mirada'],
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=169+E+Imperial+Hwy+La+Habra+CA+90631',
  // Opening hours, one line per day. Use 24-hour times ('08:00', '17:00').
  // Leave out open/close to show the day as Closed.
  // These feed the Contact page, the footer and Google's business info.
  hours: [
    { day: 'Monday', open: '08:00', close: '17:00' },
    { day: 'Tuesday', open: '08:00', close: '17:00' },
    { day: 'Wednesday' },
    { day: 'Thursday', open: '08:00', close: '17:00' },
    { day: 'Friday', open: '08:00', close: '17:00' },
    { day: 'Saturday', open: '08:00', close: '17:00' },
    { day: 'Sunday' },
  ],
  social: [
    { name: 'Instagram', handle: '@cupid_doggi_spa', url: 'https://www.instagram.com/cupid_doggi_spa/' },
    { name: 'Yelp', handle: 'Read our reviews', url: 'https://www.yelp.com/biz/cupid-doggie-spa-la-habra-2' },
  ],
  announcement: 'Reservations by phone only. Please call us at (657) 217-5109.',
};

// '08:00' -> '8 AM', '17:00' -> '5 PM', '12:30' -> '12:30 PM'
export function formatTime(t) {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${suffix}`;
}

export const formatHours = (h) => (h.open ? `${formatTime(h.open)} to ${formatTime(h.close)}` : 'Closed');

// Groups days with the same hours, for example
// "Mon & Tue: 8 AM to 5 PM" and "Thu to Sat: 8 AM to 5 PM".
export function hoursSummary(hours = business.hours) {
  const groups = [];
  hours.forEach((h, i) => {
    const last = groups[groups.length - 1];
    if (h.open && last && last.end === i - 1 && last.open === h.open && last.close === h.close) {
      last.end = i;
      last.to = h.day;
    } else if (h.open) {
      groups.push({ start: i, end: i, from: h.day, to: h.day, open: h.open, close: h.close });
    }
  });
  const short = (d) => d.slice(0, 3);
  return groups.map((g) => ({
    days:
      g.from === g.to
        ? short(g.from)
        : `${short(g.from)} ${g.end - g.start === 1 ? '&' : 'to'} ${short(g.to)}`,
    time: formatHours(g),
  }));
}
