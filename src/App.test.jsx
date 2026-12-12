import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import App from './App.jsx';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('Cupid Doggie Spa site', () => {
  it.each([
    ['/', /welcome to cupid doggie spa/i],
    ['/services', /services & prices/i],
    ['/about', /about us/i],
    ['/gallery', /gallery/i],
    ['/contact', /contact us/i],
    ['/no-such-page', /page not found/i],
  ])('renders %s', (path, heading) => {
    renderAt(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('has a Call to Book phone link', () => {
    renderAt('/');
    expect(screen.getAllByRole('link', { name: /call to book/i })[0]).toHaveAttribute(
      'href',
      'tel:6572175109',
    );
  });
});
