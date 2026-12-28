import PageHeader from '../components/PageHeader.jsx';
import CallToBook from '../components/CallToBook.jsx';
import { photos } from '../data/gallery.js';
import { business } from '../data/business.js';

const instagram = business.social.find((s) => s.name === 'Instagram');

export default function Gallery() {
  return (
    <>
      <PageHeader
        title="Gallery"
        seoTitle="Dog Grooming Photos | Cupid Doggie Spa, La Habra"
        description="Before and after photos of happy, freshly groomed dogs from Cupid Doggie Spa in La Habra, CA."
      >
        Some of our happy, freshly groomed clients.
      </PageHeader>
      <section className="section">
        <div className="container">
          {photos.length === 0 ? (
            <div className="gallery-empty">
              <img src="/paw.svg" alt="" width="48" height="48" />
              <p>Photos coming soon!</p>
              {instagram && (
                <p>
                  In the meantime, see our latest grooms on{' '}
                  <a className="text-link" href={instagram.url} target="_blank" rel="noopener noreferrer">
                    Instagram<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  .
                </p>
              )}
            </div>
          ) : (
            <div className="gallery-grid">
              {photos.map((p) => (
                <figure key={p.src}>
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
      <CallToBook />
    </>
  );
}
