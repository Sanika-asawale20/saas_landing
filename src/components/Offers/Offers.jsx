/* ============================================================
   Offers — "What we can offer you!"
   Decorative heading + table-style offer rows with arrows
   ============================================================ */

import { OFFERS } from '../../constants';
import { Curl } from '../Shared/Decorations';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Offers.module.css';

/* Single offer row */
const OfferRow = ({ tag, title, href, index }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <a
      href={href}
      ref={ref}
      className={[styles.row, isVisible ? styles.rowVisible : ''].join(' ')}
      style={{ transitionDelay: `${index * 0.1}s` }}
      aria-label={`Learn more about ${title}`}
    >
      <div className={styles.rowTag}>{tag}</div>
      <div className={styles.rowTitle}>{title}</div>
      <div className={styles.rowArrow} aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </a>
  );
};

const Offers = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="offers"
      className={`${styles.offers} section`}
      aria-label="What we offer"
    >
      <div className="container">
        {/* ── Section Heading ───────────────────── */}
        <div
          className={[styles.headingWrap, isVisible ? styles.headingVisible : ''].join(' ')}
          ref={ref}
        >
          <h2 className={styles.heading}>
            What we <span className={styles.hlGreen}>can</span>
          </h2>
          <h2 className={styles.heading}>offer you!</h2>
          <Curl className={styles.curl} />
        </div>

        {/* ── Divider ───────────────────────────── */}
        <hr className={styles.divider} />

        {/* ── Offer Rows ────────────────────────── */}
        <div className={styles.rows} role="list">
          {OFFERS.map((offer, i) => (
            <div role="listitem" key={offer.id}>
              <OfferRow {...offer} index={i} />
              {i < OFFERS.length - 1 && <hr className={styles.rowDivider} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offers;
