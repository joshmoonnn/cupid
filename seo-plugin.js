// Build-time SEO files, generated from src/data so business info lives in one place:
// - JSON-LD structured data in index.html (name, address, phone, hours, Instagram/Yelp)
//   so Google can show the business, its hours and its links in search and Maps.
// - sitemap.xml and robots.txt listing every page.
import { business } from './src/data/business.js';
import { navLinks } from './src/data/navigation.js';
import { services, addOns } from './src/data/services.js';

export function structuredData(siteUrl) {
  const { street, city, state, zip } = business.address;
  const openDays = business.hours.filter((h) => h.open);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': siteUrl ? `${siteUrl}/#business` : undefined,
    name: business.name,
    description: business.description,
    url: siteUrl ? `${siteUrl}/` : undefined,
    telephone: `+1-${business.phoneHref.replace('tel:', '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: street,
      addressLocality: city,
      addressRegion: state,
      postalCode: zip,
      addressCountry: 'US',
    },
    hasMap: business.mapUrl,
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Orange County, CA' },
      ...business.areaServed.map((name) => ({ '@type': 'City', name: `${name}, CA` })),
    ],
    knowsAbout: ['Dog grooming', 'Pet grooming', 'Dog bathing', 'Nail trimming', 'De-shedding'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dog grooming services',
      itemListElement: [...services, ...addOns].map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, serviceType: 'Dog grooming' },
      })),
    },
    openingHoursSpecification: openDays.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.open,
      closes: h.close,
    })),
    sameAs: business.social.map((s) => s.url),
  };
}

export default function seoPlugin(siteUrl) {
  return {
    name: 'cupid-seo',
    transformIndexHtml() {
      const json = JSON.stringify(structuredData(siteUrl), null, 2).replace(/</g, '\\u003c');
      const tags = [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: json,
          injectTo: 'head',
        },
      ];
      if (siteUrl) {
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: `${siteUrl}/` }, injectTo: 'head' },
          { tag: 'meta', attrs: { property: 'og:url', content: `${siteUrl}/` }, injectTo: 'head' },
        );
      }
      return tags;
    },
    generateBundle() {
      const lines = ['User-agent: *', 'Allow: /'];
      if (siteUrl) {
        const today = new Date().toISOString().slice(0, 10);
        const urls = navLinks
          .map(
            (l) =>
              `  <url><loc>${siteUrl}${l.to}</loc><lastmod>${today}</lastmod></url>`,
          )
          .join('\n');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
        lines.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${lines.join('\n')}\n` });
    },
  };
}
