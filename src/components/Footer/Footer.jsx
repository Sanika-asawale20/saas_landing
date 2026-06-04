/* ============================================================
   Footer — 4-column links (Company, Terms, Follow Us, Contact)
   Mint green background continuing from Newsletter
   ============================================================ */

import { FOOTER_LINKS, CONTACT_INFO } from '../../constants';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={styles.footer}
      aria-label="Site footer"
    >
      <div className={`container ${styles.inner}`}>
        {/* ── Top: Link Columns ─────────────────── */}
        <div className={styles.columns}>

          {/* Dynamic link columns: Company, Terms & Policies, Follow Us */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className={styles.col}>
              <h3 className={styles.colTitle}>{title}</h3>
              <ul className={styles.linkList} role="list">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className={styles.footerLink}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact</h3>
            <address className={styles.address}>
              <p>{CONTACT_INFO.address}</p>
              <a href={`tel:${CONTACT_INFO.phone}`} className={styles.footerLink}>
                {CONTACT_INFO.phone}
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className={styles.footerLink}>
                {CONTACT_INFO.email}
              </a>
            </address>
          </div>
        </div>

        {/* ── Divider ───────────────────────────── */}
        <hr className={styles.divider} />

        {/* ── Bottom: Copyright ─────────────────── */}
        <p className={styles.copyright}>
          ©{currentYear} Elementum. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
