// ============================================================
// useMediaQuery — Responsive breakpoint detection hook
// ============================================================

import { useSyncExternalStore, useCallback } from 'react';

/**
 * @param {string} query - CSS media query string
 * @returns {boolean} - whether the query matches
 */
export const useMediaQuery = (query) => {
  const subscribe = useCallback(
    (callback) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener('change', callback);
      return () => mediaQuery.removeEventListener('change', callback);
    },
    [query]
  );

  const getSnapshot = () => {
    return window.matchMedia(query).matches;
  };

  const getServerSnapshot = () => {
    return false;
  };

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};

export default useMediaQuery;
