import PageHeader from '../components/PageHeader.jsx';
import CallToBook from '../components/CallToBook.jsx';
import { services, addOns, sizes } from '../data/services.js';

const price = (p) => (p == null ? 'Call' : `$${p}`);

export default function Services() {
  return (
    <>
      <PageHeader
        title="Dog Grooming Services & Prices"
        seoTitle="Dog Grooming Services & Prices in La Habra | Cupid Doggie Spa"
        description="Dog grooming prices at Cupid Doggie Spa in La Habra, Orange County: full grooms, bath and brush, puppy grooms, nail trims, teeth brushing and de-shedding."
      >
        Prices are starting prices by dog size. Final price depends on coat condition and temperament.
      </PageHeader>

      <section className="section">
        <div className="container narrow">
          <div className="table-wrap">
            <table className="price-table">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  {sizes.map((s) => (
                    <th scope="col" key={s}>{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {services.map((svc) => (
                  <tr key={svc.name}>
                    <th scope="row">
                      <span className="svc-name">{svc.name}</span>
                      <span className="svc-desc">{svc.description}</span>
                    </th>
                    {svc.prices.map((p, i) => (
                      <td key={sizes[i]} data-label={sizes[i]}>{price(p)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="section-title">Add-ons</h2>
          <ul className="addon-list">
            {addOns.map((a) => (
              <li key={a.name}>
                <span>{a.name}</span>
                <span>{price(a.price)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToBook />
    </>
  );
}
