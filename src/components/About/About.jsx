/* ============================================================
   About — "Tomorrow should be better than today" section
   Two-column: left text + right circular image with decorations
   ============================================================ */

import CircleImage from '../Shared/CircleImage';
import { Triangle, Curl } from '../Shared/Decorations';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './About.module.css';

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      className={`${styles.about} section`}
      ref={ref}
      aria-label="About section"
    >
      <div className={`container ${styles.inner}`}>
        {/* ── Left: Text Content ─────────────────── */}
        <div className={[styles.textCol, isVisible ? styles.visible : ''].join(' ')}>
          <h2 className={styles.heading}>
            <span className={styles.hlUnderline}>Tomorrow</span> should
            <br />be better than today
          </h2>

          <p className={styles.body}>
            We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse
            to play things safe.
          </p>

          <a href="#services" className={styles.readMore} aria-label="Read more about our mission">
            Read more <span className={styles.arrow} aria-hidden="true">→</span>
          </a>
        </div>

        {/* ── Right: Circular Image + Decorations ── */}
        <div className={[styles.imageCol, isVisible ? styles.visible : ''].join(' ')}>
          {/* Pink glow blob behind the image */}
          <div className={styles.blob} aria-hidden="true" />

          <CircleImage
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=600&fit=crop&crop=faces"
            alt="Team members collaborating in a modern office environment"
            size="xl"
            className={styles.mainImage}
          />

          {/* Red triangle top-right */}
          <Triangle className={styles.triangleTop} />
          {/* Red triangle bottom-left */}
          <Triangle className={styles.triangleBottom} />

          <Curl className={styles.curlLine} />
        </div>
      </div>
    </section>
  );
};

export default About;
