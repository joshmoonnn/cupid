import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App.jsx';
import { formatTime, hoursSummary } from './data/business.js';
import { structuredData } from '../seo-plugin.js';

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
