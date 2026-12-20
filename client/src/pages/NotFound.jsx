import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="section-padding">
      <div className="container text-center">
        <p className="text-uppercase fw-semibold mb-2" style={{ color: 'var(--color-amber)', letterSpacing: '1px' }}>
          404
        </p>
        <h1 className="section-title mb-3">Page not found</h1>
        <p className="text-muted-custom mb-4">The page you’re looking for doesn’t exist or has been moved.</p>
        <Link to="/" className="btn btn-brand">Go to Home</Link>
      </div>
    </section>
  );
}

export default NotFound;
