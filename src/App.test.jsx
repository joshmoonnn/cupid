import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App.jsx';
import { formatTime, hoursSummary } from './data/business.js';
import { structuredData } from '../seo-plugin.js';
import { activeAnnouncements } from './data/announcements.js';
import { fireEvent } from '@testing-library/react';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('Cupid Doggie Spa site', () => {
  it.each([
    ['/', /welcome to cupid doggie spa/i],
    ['/services', /services & prices/i],
    ['/about', /about us/i],
    ['/gallery', /gallery/i],
    ['/contact', /contact us/i],
    ['/no-such-page', /page not found/i],
  ])('renders %s', (path, heading) => {
    renderAt(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('has a Call to Book phone link', () => {
    renderAt('/');
    expect(screen.getAllByRole('link', { name: /call to book/i })[0]).toHaveAttribute(
      'href',
      'tel:6572175109',
    );
  });

  it('gives each page its own title', () => {
    renderAt('/contact');
    expect(document.title).toBe('Contact & Hours | Cupid Doggie Spa, La Habra Dog Grooming');
    expect(document.querySelector('meta[name="description"]').content).toMatch(/La Habra/);
  });

  it('keeps all content inside landmarks', () => {
    renderAt('/');
    expect(screen.getByRole('complementary', { name: /announcement/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /pages/i })).toBeInTheDocument();
  });

  it('shows the opening hours on the Contact page', () => {
    renderAt('/contact');
    const hours = within(screen.getByRole('main')).getByRole('heading', { name: 'Hours' })
      .nextElementSibling;
    expect(hours).toHaveTextContent('Monday8 AM to 5 PM');
    expect(hours).toHaveTextContent('WednesdayClosed');
    expect(hours).toHaveTextContent('Saturday8 AM to 5 PM');
    expect(hours).toHaveTextContent('SundayClosed');
  });

  it('links to Instagram and Yelp', () => {
    renderAt('/contact');
    const ig = screen.getAllByRole('link', { name: /instagram/i });
    const yelp = screen.getAllByRole('link', { name: /yelp/i });
    expect(ig[0]).toHaveAttribute('href', 'https://www.instagram.com/cupid_doggi_spa/');
    expect(yelp[0]).toHaveAttribute('href', 'https://www.yelp.com/biz/cupid-doggie-spa-la-habra-2');
    expect(ig.length).toBeGreaterThanOrEqual(2); // footer and Contact page
  });

  it('marks the 404 page as noindex', () => {
    renderAt('/no-such-page');
    expect(document.querySelector('meta[name="robots"]').content).toBe('noindex');
  });
});

describe('announcements', () => {
  const list = [
    { message: 'Closed Dec 24 and 25', start: '2026-12-16', end: '2026-12-25' },
    { message: 'Book early', start: '2026-12-16', end: '2026-12-23' },
  ];
  const day = (d) => new Date(Date.UTC(2026, 11, d, 20)); // noon in La Habra

  it('shows announcements only between their start and end dates', () => {
    expect(activeAnnouncements(list, day(15))).toEqual([]);
    // 8:30 PM Dec 15 in La Habra is already Dec 16 in UTC: still Dec 15 for the shop.
    expect(activeAnnouncements(list, new Date('2026-12-16T04:30:00Z'))).toEqual([]);
    expect(activeAnnouncements(list, day(16))).toHaveLength(2);
    expect(activeAnnouncements(list, day(24)).map((a) => a.message)).toEqual(['Closed Dec 24 and 25']);
    expect(activeAnnouncements(list, day(25))).toHaveLength(1);
    expect(activeAnnouncements(list, day(26))).toEqual([]);
  });

  it('can be closed, then shows the phone reminder', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(day(20));
    localStorage.clear();
    renderAt('/');
    const bar = screen.getByRole('complementary', { name: /announcement/i });
    expect(bar).toHaveTextContent(/closed dec 24 and 25/i);
    expect(bar).toHaveTextContent(/reservations by phone only/i);
    fireEvent.click(screen.getByRole('button', { name: /close announcement/i }));
    expect(bar).toHaveTextContent(/reservations by phone only/i);
    vi.useRealTimers();
  });
});

describe('hours helpers', () => {
  it('formats times', () => {
    expect(formatTime('08:00')).toBe('8 AM');
    expect(formatTime('17:00')).toBe('5 PM');
    expect(formatTime('12:30')).toBe('12:30 PM');
  });

  it('groups days with the same hours', () => {
    expect(hoursSummary()).toEqual([
      { days: 'Mon & Tue', time: '8 AM to 5 PM' },
      { days: 'Thu to Sat', time: '8 AM to 5 PM' },
    ]);
  });

  it('builds LocalBusiness structured data', () => {
    const data = structuredData('https://example.com');
    expect(data['@type']).toBe('LocalBusiness');
    expect(data.telephone).toBe('+1-657-217-5109');
    expect(data.openingHoursSpecification.map((h) => h.dayOfWeek.split('/').pop())).toEqual([
      'Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday',
    ]);
    expect(data.sameAs).toHaveLength(2);
    expect(data.areaServed[0].name).toBe('Orange County, CA');
  });
});
