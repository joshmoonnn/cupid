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
          <h2 className="footer-heading">Visit</h2>
          <p>
            {street}
            <br />
            {city}, {state} {zip}
          </p>
          <p>
            <a href={business.phoneHref}>
              <span className="sr-only">Call </span>
              {business.phone}
            </a>
          </p>
        </div>
        <nav aria-labelledby="footer-pages-heading">
          <h2 className="footer-heading" id="footer-pages-heading">Pages</h2>
          <ul className="footer-links">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </p>
    </footer>
  );
}
