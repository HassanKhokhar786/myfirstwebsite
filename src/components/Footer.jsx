import { useState } from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubscribe = (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !trimmed.includes('@')) {
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    setStatusMessage('Thanks for subscribing to ShopEase updates!');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand">
              <span className="brand-mark">SE</span>
              <span>ShopEase</span>
            </Link>
            <p style={{ fontSize: '0.9rem', maxWidth: '340px' }}>
              A modern, responsive React E-Commerce storefront powered by Fake Store API,
              React Router, and Context API.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <div className="footer-links">
              <Link to="/">Browse Products</Link>
              <Link to="/cart">Shopping Cart</Link>
              <Link to="/about">About &amp; Contact</Link>
              <a
                href="https://fakestoreapi.com/"
                target="_blank"
                rel="noreferrer"
              >
                Fake Store API Docs
              </a>
            </div>
          </div>

          <div>
            <h4>Stay Updated</h4>
            <p style={{ fontSize: '0.88rem', color: '#94a3b8' }}>
              Get notified about new arrivals and seasonal deals.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (statusMessage) setStatusMessage('');
                }}
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Subscribe
              </button>
            </form>
            {statusMessage && <p className="newsletter-msg">{statusMessage}</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ShopEase. Built for Assignment No. 3.</span>
          <span>React · Vite · React Router · Context API</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
