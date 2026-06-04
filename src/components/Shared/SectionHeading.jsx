/* ============================================
   SectionHeading — Shared animated heading
   ============================================ */

import styles from './SectionHeading.module.css';

/**
 * Renders a section heading with optional subtitle.
 * Highlighted words are wrapped in colored spans.
 */
const SectionHeading = ({ children, subtitle, align = 'left', className = '' }) => {
  return (
    <div
      className={[styles.heading, styles[`heading--${align}`], className].join(' ')}
    >
      <h2 className={styles.title}>{children}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
