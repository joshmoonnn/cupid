import { Link } from 'react-router';
import { business } from '../data/business.js';
import { services } from '../data/services.js';
import CallToBook from '../components/CallToBook.jsx';

const reasons = [
  { title: 'Gentle handling', text: 'Calm, patient care so every pup feels safe and relaxed.' },
  { title: 'Experienced groomers', text: 'Breed-appropriate cuts and styles done with care.' },
  { title: 'Clean, cozy spa', text: 'A tidy, comfortable space with no rushing.' },
];

export default function Home() {
  return (
    <>
      <title>{`${business.name} | Dog Grooming in ${business.address.city}, ${business.address.state}`}</title>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Dog grooming in {business.address.city}, {business.address.state}</p>
          <h1>Welcome to {business.name}</h1>
          <p className="hero-sub">{business.tagline}</p>
          <div className="hero-actions">
            <a className="btn" href={business.phoneHref}>Call to Book</a>
            <Link className="btn btn-outline" to="/services">See Services & Prices</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why pet parents choose us</h2>
          <div className="card-grid">
            {reasons.map((r) => (
              <div className="card" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2 className="section-title">Our services</h2>
          <div className="card-grid">
            {services.map((s) => (
              <div className="card" key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
          <p className="center">
            <Link to="/services" className="text-link">View full price list <span aria-hidden="true">→</span></Link>
          </p>
        </div>
      </section>

      <CallToBook />
    </>
  );
}
