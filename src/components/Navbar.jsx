import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { navLinks } from '../data/navigation.js';
import { business } from '../data/business.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu after moving to another page.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label={`${business.name} home`}>
          <img src="/paw.svg" alt="" width="28" height="28" />
          {business.name}
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a className="btn btn-small" href={business.phoneHref}>
            Call to Book
          </a>
        </nav>
      </div>
    </header>
  );
}
