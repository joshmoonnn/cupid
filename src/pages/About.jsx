import PageHeader from '../components/PageHeader.jsx';
import CallToBook from '../components/CallToBook.jsx';
import { business } from '../data/business.js';

const yelp = business.social.find((s) => s.name === 'Yelp');

export default function About() {
  return (
    <>
      <PageHeader
        title="About Us"
        seoTitle="About Cupid Doggie Spa | Local Dog Groomer in La Habra, CA"
        description="Meet Cupid Doggie Spa, a local dog grooming spa in La Habra serving North Orange County, where every pup is groomed by hand with patience and care."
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
            If you are a first time visitor, we would love to meet
            you both and see if we are the right fit for both of us. We are proud to be a small, local groomer serving La Habra and North Orange
            County families.
          </p>
          {yelp && (
            <p>
              Already a client? We would be grateful if you{' '}
              <a className="text-link" href={yelp.url} target="_blank" rel="noopener noreferrer">
                shared your experience on Yelp<span className="sr-only"> (opens in a new tab)</span>
              </a>
              . Reviews help other pet parents find us.
            </p>
          )}
        </div>
      </section>
      <CallToBook title="Come meet us" />
    </>
  );
}
