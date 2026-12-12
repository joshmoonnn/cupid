import PageHeader from '../components/PageHeader.jsx';
import CallToBook from '../components/CallToBook.jsx';
import { photos } from '../data/gallery.js';

export default function Gallery() {
  return (
    <>
      <PageHeader title="Gallery">Some of our happy, freshly groomed clients.</PageHeader>
      <section className="section">
        <div className="container">
          {photos.length === 0 ? (
            <div className="gallery-empty">
              <img src="/paw.svg" alt="" width="48" height="48" />
              <p>Photos coming soon!</p>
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
