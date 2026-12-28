import { useState } from 'react';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

function About() {
  const [contact, setContact] = useState(INITIAL_CONTACT);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setContact((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !contact.name.trim() ||
      !contact.email.trim().includes('@') ||
      !contact.message.trim()
    ) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }

    setSubmitted(true);
    setContact(INITIAL_CONTACT);
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>About ShopEase</h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              Project overview, technologies used, and customer support form.
            </p>
          </div>
        </div>

        <div className="about-grid">
          <div className="panel-card">
            <h2>Project Overview</h2>
            <p style={{ color: '#475569', marginBottom: '1rem' }}>
              <strong>ShopEase</strong> is a responsive E-Commerce web application built
              with React and JavaScript for <strong>Assignment No. 3</strong>. It fetches
              real-time product catalogs from the public{' '}
              <a
                href="https://fakestoreapi.com/"
                target="_blank"
                rel="noreferrer"
                style={{ color: '#2563eb', fontWeight: 600 }}
              >
                Fake Store API
              </a>{' '}
              and offers smooth client-side navigation and persistent cart management.
            </p>

            <h3 style={{ fontSize: '1.05rem', marginTop: '1rem' }}>
              Concepts Implemented
            </h3>
            <ul className="feature-list">
              <li>
                <strong>Modern JavaScript:</strong> Arrow functions, arrays, objects,{' '}
                <code>map()</code>, <code>filter()</code>, <code>find()</code>,
                destructuring, and spread operator.
              </li>
              <li>
                <strong>React Core:</strong> Functional components, JSX, reusable props,{' '}
                <code>useState</code>, list rendering with keys, and conditional rendering.
              </li>
              <li>
                <strong>API Integration:</strong> Live REST fetching with{' '}
                <code>useEffect</code>, <code>AbortController</code> cleanup, loading
                spinners, and retryable error handling.
              </li>
              <li>
                <strong>Navigation &amp; Shared State:</strong> Multi-page routing via
                React Router and global cart state powered by Context API with{' '}
                <code>localStorage</code> persistence.
              </li>
              <li>
                <strong>Responsive Design:</strong> Custom CSS Grid/Flexbox layouts built
                to adapt smoothly across mobile, tablet, and desktop screens.
              </li>
            </ul>
          </div>

          <div className="panel-card">
            <h2>Contact Support</h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Have a question about an order or product? Send us a message using this
              controlled React form.
            </p>

            {submitted && (
              <div className="free-shipping-note">
                Message received! Our demo support team will get back to you soon.
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
              noValidate
            >
              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="input"
                  placeholder="Ali Raza"
                  value={contact.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="input"
                  placeholder="you@example.com"
                  value={contact.email}
                  onChange={handleChange}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="input"
                  placeholder="Order inquiry"
                  value={contact.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  className="textarea"
                  placeholder="How can we help you?"
                  value={contact.message}
                  onChange={handleChange}
                />
              </div>

              {error && <span className="form-error">{error}</span>}

              <button type="submit" className="btn btn-primary btn-block">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
