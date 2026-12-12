import { business } from '../data/business.js';

// The "how to book" box. When online appointment requests are added,
// this is the place to add a "Request an appointment" link to /book.
export default function CallToBook({ title = 'Ready for a fresh look?' }) {
  return (
    <section className="cta-band">
      <div className="container">
        <h2>{title}</h2>
        <p>Appointments are by phone only. Give us a call and we will find a time that works.</p>
        <a className="btn btn-light" href={business.phoneHref}>
          Call {business.phone}
        </a>
      </div>
    </section>
  );
}
