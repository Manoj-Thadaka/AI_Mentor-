import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="card">
      <h1>Page not found</h1>
      <p>This page does not exist or its feature is switched off.</p>
      <Link to="/">Back to roles</Link>
    </section>
  );
}
