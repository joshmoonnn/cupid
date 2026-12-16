import PageHeader from '../components/PageHeader.jsx';
import CallToBook from '../components/CallToBook.jsx';
import { business } from '../data/business.js';

export default function About() {
  return (
    <>
      <PageHeader
        title="About Us"
        seoTitle="About Cupid Doggie Spa | Local Dog Groomer in La Habra, CA"
        description="Meet Cupid Doggie Spa, a local dog grooming spa in La Habra, CA where every pup is groomed by hand with patience and care."
      >
        Your neighborhood dog grooming spa in {business.address.city}.
      </PageHeader>
      <section className="section">
        <div className="container narrow prose">
          {/* TODO: replace with the real story of the business */}
          <p>
            {business.name} is a local dog grooming spa in {business.address.city}. We are passionate
            about keeping your pup clean, happy, and healthy.
          </p>
          <p>
            Every dog is groomed with patience and care. We take time to get to know your pet, so
            each visit feels calm and comfortable, from the first bath to the final brush.
          </p>
          <p>
            Whether your dog needs a full makeover or a quick freshen up, we would love to meet
            you both.
          </p>
        </div>
      </section>
      <CallToBook title="Come meet us" />
    </>
  );
}
