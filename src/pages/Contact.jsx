import PageHeader from '../components/PageHeader.jsx';
import { business } from '../data/business.js';

export default function Contact() {
  const { street, city, state, zip } = business.address;
  return (
    <>
      <PageHeader title="Contact Us">We would love to hear from you.</PageHeader>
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
                <li key={h.days}>
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
