/* ============================================================
   Newsletter — "Subscribe to our newsletter"
   Mint green background, centered, subscribe button
   ============================================================ */

import { useState } from 'react';
import Button from '../Shared/Button';
import { PurpleBlob, Curl } from '../Shared/Decorations';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Newsletter.module.css';

const Newsletter = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      id="contact"
      className={styles.newsletter}
      ref={ref}
      aria-label="Newsletter subscription"
    >
      <div className={`container ${styles.inner}`}>
        <div
          className={[styles.content, isVisible ? styles.visible : ''].join(' ')}
        >
          <PurpleBlob className={styles.purpleBlob} opacity="0.9" />

          {/* Curly coral line decoration */}
          <Curl className={styles.curlDecor} />

          <h2 className={styles.heading}>
            Subscribe to
            <br />
            our newsletter
          </h2>

          <p className={styles.subtext}>
            To make your stay special and even more memorable.
          </p>

          {submitted ? (
            <p className={styles.successMsg} role="status" aria-live="polite">
              🎉 Thank you for subscribing!
            </p>
          ) : (
            <form
              className={styles.form}
              onSubmit={handleSubmit}
              aria-label="Newsletter signup form"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                className={styles.input}
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-required="true"
                autoComplete="email"
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                className={styles.submitBtn}
              >
                Subscribe Now
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
