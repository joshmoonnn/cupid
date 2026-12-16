import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Set at build time from Netlify's site URL (see vite.config.js). Empty in tests.
const siteUrl = typeof __SITE_URL__ === 'undefined' ? '' : __SITE_URL__;

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key, keyAttr = 'name') => [
  `meta[${keyAttr}="${key}"]`,
  () => {
    const m = document.createElement('meta');
    m.setAttribute(keyAttr, key);
    return m;
  },
  'content',
];

// Page title, search result description, canonical link and social sharing tags.
// index.html holds the Home page values, so crawlers that skip JavaScript still see them.
export default function Seo({ title, description, noindex = false }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const url = siteUrl ? `${siteUrl}${pathname === '/' ? '/' : pathname}` : null;
    setTag(...meta('description'), description);
    setTag(...meta('og:title', 'property'), title);
    setTag(...meta('og:description', 'property'), description);
    setTag(...meta('robots'), noindex ? 'noindex' : 'index, follow');
    if (url) {
      setTag(...meta('og:url', 'property'), url);
      setTag(
        'link[rel="canonical"]',
        () => {
          const l = document.createElement('link');
          l.rel = 'canonical';
          return l;
        },
        'href',
        url,
      );
    }
  }, [title, description, noindex, pathname]);

  // React moves this <title> into <head>.
  return <title>{title}</title>;
}
