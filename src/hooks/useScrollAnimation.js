// ============================================================
// useScrollAnimation — Intersection Observer hook
// Triggers fade-in animations when elements enter the viewport
// ============================================================

import { useEffect, useRef, useState } from 'react';

/**
 * @param {Object} options - IntersectionObserver options
 * @returns {{ ref, isVisible }} - ref to attach and visibility state
 */
export const useScrollAnimation = (options = {}) => {
  const { 
    threshold = 0.12, 
    rootMargin = '0px 0px -40px 0px', 
    root = null 
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Unobserve after first trigger for performance
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin, root }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, root]);

  return { ref, isVisible };
};

export default useScrollAnimation;
