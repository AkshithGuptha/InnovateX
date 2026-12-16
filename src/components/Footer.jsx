import { useState } from 'react';
import { CheckIcon, InstagramIcon, LinkedInIcon, XIcon } from './Icons';
import './Footer.css';

const Footer = ({ onNotify }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
    onNotify('Subscribed to the InnovateX quarterly digest.');
  };

  return (
    <footer className="footer" id="contact">
      <div className="container footer-container">
        <div className="footer-brand">
          <h2>
            Innovate<span>X</span>
          </h2>
          <p>
            Exploring tomorrow&apos;s innovations today through peer-reviewed student and
            faculty STEM journalism.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#issues">Magazine Issues</a></li>
            <li><a href="#articles">Latest Articles</a></li>
            <li><a href="#team">Editorial Team</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>
            <a href="mailto:contact@innovatex.edu">contact@innovatex.edu</a>
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              <XIcon />
            </a>
          </div>
        </div>

        <div className="footer-newsletter">
          <h3>Subscribe</h3>
          <p>Get new quarterly issues and briefings delivered straight to your inbox.</p>
          {subscribed ? (
            <div className="newsletter-success" role="status">
              <CheckIcon />
              <span>You&apos;re subscribed! Watch your inbox for our next issue.</span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
              <div className="newsletter-input-row">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@university.edu"
                  aria-label="Email address"
                  required
                />
                <button type="submit" className="btn btn-primary">
                  Join
                </button>
              </div>
              {error && <span className="newsletter-error">{error}</span>}
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} InnovateX Magazine. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
