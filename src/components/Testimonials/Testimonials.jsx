/* ============================================================
   Testimonials — "What our customer says About Us"
   Centered quote with scattered avatar photos
   ============================================================ */

import { TESTIMONIALS, TESTIMONIAL_AVATARS } from '../../constants';
import CircleImage from '../Shared/CircleImage';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Testimonials.module.css';

/* Large quotation mark */
const QuoteIcon = ({ position }) => (
  <span
    className={[styles.quoteIcon, styles[`quoteIcon--${position}`]].join(' ')}
    aria-hidden="true"
  >
    "
  </span>
);

const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation();
  const testimonial = TESTIMONIALS[0];

  return (
    <section
      id="contact"
      className={`${styles.testimonials} section`}
      aria-label="Customer testimonials"
      ref={ref}
    >
      <div className={`container ${styles.inner}`}>
        {/* ── Left avatars column ─────────────── */}
        <div
          className={[styles.avatarsLeft, isVisible ? styles.visible : ''].join(' ')}
          aria-hidden="true"
        >
          {TESTIMONIAL_AVATARS.slice(0, 3).map((src, i) => (
            <CircleImage
              key={i}
              src={src}
              alt=""
              size="sm"
              className={styles[`avatarLeft${i + 1}`]}
            />
          ))}
        </div>

        {/* ── Center: heading + testimonial ────── */}
        <div
          className={[styles.center, isVisible ? styles.visible : ''].join(' ')}
        >
          <h2 className={styles.heading}>
            What our customer
            <br />
            says{' '}
            <span className={styles.hlUnderline}>About Us</span>
          </h2>

          <blockquote className={styles.quote}>
            <QuoteIcon position="open" />
            <p className={styles.quoteText}>{testimonial.quote}</p>
            <QuoteIcon position="close" />
          </blockquote>
        </div>

        {/* ── Right avatars column ─────────────── */}
        <div
          className={[styles.avatarsRight, isVisible ? styles.visible : ''].join(' ')}
          aria-hidden="true"
        >
          {TESTIMONIAL_AVATARS.slice(1, 4).map((src, i) => (
            <CircleImage
              key={i}
              src={src}
              alt=""
              size="sm"
              className={styles[`avatarRight${i + 1}`]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
