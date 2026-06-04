/* ============================================================
   Decorations — Reusable SVG decorative elements
   ============================================================ */


/**
 * Red Triangle — Used in About and Services
 */
export const Triangle = ({ className, color = '#f05a5a' }) => (
  <svg
    className={className}
    viewBox="0 0 60 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <polygon points="30,2 58,50 2,50" fill={color} />
  </svg>
);

/**
 * Red Squiggle/Curl — Used in Hero, About, and Offers
 */
export const Curl = ({ className, color = '#f05a5a' }) => (
  <svg
    className={className}
    viewBox="0 0 200 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M10 80 C 60 10, 100 90, 150 40 S 180 80 190 50"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

/**
 * Purple Teardrop/Blob — Used in Hero and Newsletter
 */
export const PurpleBlob = ({ className, opacity = "0.85" }) => (
  <svg
    className={className}
    viewBox="0 0 60 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <ellipse cx="30" cy="40" rx="28" ry="38" fill="#7c5cbf" opacity={opacity} />
  </svg>
);
