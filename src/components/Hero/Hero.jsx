/* ============================================
   Hero — Full landing hero with highlighted text
   and scattered circular team member photos
   ============================================ */

import CircleImage from '../Shared/CircleImage';
import { PurpleBlob, Curl } from '../Shared/Decorations';
import { TEAM_MEMBERS } from '../../constants';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Hero.module.css';

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      id="home"
      className={[styles.hero, isVisible ? styles.visible : ''].join(' ')}
      ref={ref}
      aria-label="Hero section"
    >
      <div className={`container ${styles.inner}`}>
        {/* ── Main Headline ─────────────────────────── */}
        <div className={styles.headlineWrap}>
          <h1 className={styles.headline}>
            <span className={styles.line}>The <span className={styles.hlUnderline}>thinkers</span> and</span>
            <span className={styles.line}>doers were <span className={styles.hlPink}>changing</span></span>
            <span className={styles.line}>the <span className={styles.hlGreen}>status</span> Quo with</span>
          </h1>
          <PurpleBlob className={styles.purpleShape} />
        </div>

        {/* ── Subtext ───────────────────────────────── */}
        <p className={styles.subtext}>
          We are a team of strategists, designers communicators, researchers.
          Together, we believe that progress only happens when you refuse to
          play things safe.
        </p>

        {/* ── Team Photos Grid ──────────────────────── */}
        <div className={styles.photosGrid} aria-label="Our team members">
          {TEAM_MEMBERS.map((member, i) => (
            <CircleImage
              key={member.id}
              src={member.image}
              alt={`${member.name}, ${member.role}`}
              size="md"
              className={styles[`photo${i + 1}`]}
            />
          ))}
        </div>

        {/* Decorative squiggle */}
        <Curl className={styles.squiggleCoral} />
      </div>
    </section>
  );
};

export default Hero;
