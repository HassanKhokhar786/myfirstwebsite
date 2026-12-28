import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="state-box">
          <div className="state-icon info">404</div>
          <h2>Page Not Found</h2>
          <p>The page you are looking for does not exist or may have been moved.</p>
          <Link to="/" className="btn btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
