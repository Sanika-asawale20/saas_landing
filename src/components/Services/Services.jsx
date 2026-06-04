/* ============================================================
   Services — "See how we can help you progress"
   Image left, text right, triangles & curl decorations
   ============================================================ */

import CircleImage from '../Shared/CircleImage';
import { Triangle } from '../Shared/Decorations';
import useScrollAnimation from '../../hooks/useScrollAnimation';
import styles from './Services.module.css';

const Services = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="services"
      className={`${styles.services} section`}
      ref={ref}
      aria-label="Services section"
    >
      <div className={`container ${styles.inner}`}>
        {/* ── Left: Image with triangle decor ─── */}
        <div className={[styles.imageCol, isVisible ? styles.visible : ''].join(' ')}>
          <div className={styles.imageWrapper}>
            <CircleImage
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop&crop=faces"
              alt="Team members collaborating together on a project"
              size="xl"
              className={styles.mainImage}
            />
            {/* Triangles behind/around image */}
            <Triangle className={styles.triangleLeft} />
            <Triangle className={styles.triangleRight} />
          </div>
        </div>

        {/* ── Right: Text Content ─────────────── */}
        <div className={[styles.textCol, isVisible ? styles.visible : ''].join(' ')}>
          <h2 className={styles.heading}>
            See how we can
            <br />
            help you <span className={styles.hlUnderline}>progress</span>
          </h2>

          <p className={styles.body}>
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>

          <a href="#offers" className={styles.readMore} aria-label="Read more about our services">
            Read more <span className={styles.arrow} aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
