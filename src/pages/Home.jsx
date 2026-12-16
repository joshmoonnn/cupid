import { Link } from 'react-router';
import { business } from '../data/business.js';
import { services } from '../data/services.js';
import CallToBook from '../components/CallToBook.jsx';
import Seo from '../components/Seo.jsx';

const reasons = [
  { title: 'Gentle handling', text: 'Calm, patient care so every pup feels safe and relaxed.' },
  { title: 'Experienced groomers', text: 'Breed-appropriate cuts and styles done with care.' },
  { title: 'Clean, cozy spa', text: 'A tidy, comfortable space with no rushing.' },
];

export default function Home() {
  const { street, city, state } = business.address;
  return (
    <>
      <Seo
        title={`${business.name} | Dog Grooming in ${city}, Orange County, ${state}`}
        description={business.description}
      />
      <section className="hero">
        <div className="container">
          <h1>
            <span className="eyebrow">Dog grooming in {city}, {state}</span>
            Welcome to {business.name}
          </h1>
          <p className="hero-sub">{business.tagline}</p>
          <div className="hero-actions">
            <a className="btn" href={business.phoneHref}>Call to Book</a>
            <Link className="btn btn-outline" to="/services">See Services & Prices</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Why {city} and OC pet parents choose us</h2>
          <div className="card-grid">
            {reasons.map((r) => (
              <div className="card" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
          <p className="intro center">
            Looking for a dog groomer near you? {business.name} is on {street} in {city}, right on
            the Orange County and LA County line. Pet parents from all over North OC visit us,
            including Fullerton, Brea, Buena Park, and Yorba Linda, along with neighbors from
            Whittier and La Mirada. From small breeds to big fluffy coats, we groom every dog by
            hand with plenty of patience.
          </p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2 className="section-title">Our dog grooming services</h2>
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
