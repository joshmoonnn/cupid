import Seo from './Seo.jsx';
import { business } from '../data/business.js';

// seoTitle: the browser tab / Google result title (defaults to "Title | Cupid Doggie Spa").
// description: the snippet Google shows under the title (about 150 characters).
export default function PageHeader({ title, seoTitle, description, noindex, children }) {
  return (
    <section className="page-header">
      <Seo
        title={seoTitle ?? `${title} | ${business.name}`}
        description={description ?? business.description}
        noindex={noindex}
      />
      <div className="container">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </section>
  );
}
