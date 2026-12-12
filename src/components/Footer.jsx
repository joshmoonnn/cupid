import { Link } from 'react-router';
import { business } from '../data/business.js';
import { navLinks } from '../data/navigation.js';

export default function Footer() {
  const { street, city, state, zip } = business.address;
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{business.name}</p>
          <p>{business.tagline}</p>
        </div>
        <div>
          <p className="footer-heading">Visit</p>
          <p>
            {street}
            <br />
            {city}, {state} {zip}
          </p>
          <p>
            <a href={business.phoneHref}>{business.phone}</a>
          </p>
        </div>
        <div>
          <p className="footer-heading">Pages</p>
          <ul className="footer-links">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </p>
    </footer>
  );
}
