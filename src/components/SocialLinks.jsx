import { business } from '../data/business.js';
import SocialIcon from './SocialIcon.jsx';

// Instagram and Yelp links with icons. Used in the footer and on the Contact page.
export default function SocialLinks({ className = 'social-links', showHandle = false }) {
  return (
    <ul className={className}>
      {business.social.map((s) => (
        <li key={s.name}>
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            <SocialIcon name={s.name} />
            <span>
              {showHandle ? (
                <>
                  <span className="social-name">{s.name}</span>
                  <span className="social-handle">{s.handle}</span>
                </>
              ) : (
                s.name
              )}
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
