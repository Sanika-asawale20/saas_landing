/* ============================================
   CircleImage — Reusable circular avatar image
   ============================================ */

import styles from './CircleImage.module.css';

/**
 * @param {string} src - image source URL
 * @param {string} alt - alt text for accessibility
 * @param {'sm'|'md'|'lg'|'xl'} size - preset sizes
 * @param {string} className - extra class names
 */
const CircleImage = ({ src, alt, size = 'md', className = '', style = {} }) => {
  return (
    <div
      className={[styles.circle, styles[`circle--${size}`], className].join(' ')}
      style={style}
    >
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
};

export default CircleImage;
