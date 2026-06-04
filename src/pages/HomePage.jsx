/* ============================================================
   HomePage — Assembles all page sections in order
   ============================================================ */

import { lazy, Suspense } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';

// Lazy-load below-fold sections for performance
const About        = lazy(() => import('../components/About/About'));
const Services     = lazy(() => import('../components/Services/Services'));
const Offers       = lazy(() => import('../components/Offers/Offers'));
const Testimonials = lazy(() => import('../components/Testimonials/Testimonials'));
const Newsletter   = lazy(() => import('../components/Newsletter/Newsletter'));
const Footer       = lazy(() => import('../components/Footer/Footer'));

/* Minimal section skeleton while lazy chunk loads */
const SectionSkeleton = () => (
  <div style={{ minHeight: '300px', background: 'transparent' }} aria-hidden="true" />
);

const HomePage = () => {
  return (
    <>
      {/* ── Sticky Navigation ───────────────── */}
      <Navbar />

      {/* ── Main Content ───────────────────── */}
      <main id="main-content">
        {/* Hero — always eager-loaded (above fold) */}
        <Hero />

        {/* Lazy sections with Suspense boundaries */}
        <Suspense fallback={<SectionSkeleton />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Services />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Offers />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Testimonials />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <Newsletter />
        </Suspense>
      </main>

      {/* ── Footer ─────────────────────────── */}
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
};

export default HomePage;
