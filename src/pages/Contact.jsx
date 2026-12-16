import PageHeader from '../components/PageHeader.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import { business, formatHours } from '../data/business.js';

export default function Contact() {
  const { street, city, state, zip } = business.address;
  return (
    <>
      <PageHeader
        title="Contact Us"
        seoTitle="Contact & Hours | Cupid Doggie Spa, La Habra Dog Grooming"
        description="Book dog grooming in La Habra, Orange County: call (657) 217-5109. Cupid Doggie Spa, 169 E Imperial Hwy. Open Mon, Tue and Thu to Sat, 8 AM to 5 PM."
      >
        We would love to hear from you.
      </PageHeader>
      <section className="section">
        <div className="container contact-grid">
          <div className="card">
            <h2>Call to book</h2>
            <p>Reservations are by phone only.</p>
            <a className="contact-big" href={business.phoneHref}>{business.phone}</a>
          </div>
          <div className="card">
            <h2>Visit us</h2>
            <p>
              {street}
              <br />
              {city}, {state} {zip}
            </p>
            <a className="text-link" href={business.mapUrl} target="_blank" rel="noreferrer">
              Get directions<span className="sr-only"> (opens in a new tab)</span>{' '}
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="card">
            <h2>Hours</h2>
            <ul className="hours">
              {business.hours.map((h) => (
                <li key={h.day} className={h.open ? undefined : 'closed'}>
                  <span>{h.day}</span>
                  <span>{formatHours(h)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2>Follow us</h2>
            <p>See our latest grooms and read what other pet parents say.</p>
            <SocialLinks className="social-cards" showHandle />
          </div>
        </div>
      </section>
    </>
  );
}
