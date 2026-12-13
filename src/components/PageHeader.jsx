import { business } from '../data/business.js';

export default function PageHeader({ title, children }) {
  return (
    <section className="page-header">
      {/* React moves this <title> into <head>, so each page gets its own browser tab title. */}
      <title>{`${title} | ${business.name}`}</title>
      <div className="container">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </section>
  );
}
