import { Link } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';

export default function NotFound() {
  return (
    <PageHeader title="Page not found" noindex>
      Sorry, we could not find that page. <Link to="/" className="text-link">Go back home</Link>
    </PageHeader>
  );
}
