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

  it('gives each page its own title', () => {
    renderAt('/contact');
    expect(document.title).toBe('Contact Us | Cupid Doggie Spa');
  });

  it('keeps all content inside landmarks', () => {
    renderAt('/');
    expect(screen.getByRole('complementary', { name: /announcement/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /pages/i })).toBeInTheDocument();
  });
});
