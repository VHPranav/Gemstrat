'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Disables the browser's native scroll-position restoration and forces the
 * page to start at the very top on every hard reload or navigation.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // Tell the browser not to restore the scroll position automatically
    if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    // Immediately jump to top (handles a hard reload)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Every page change starts at the top too. By now the last page's smooth
  // scrolling has been shut down, so a glide still running can't carry over.
  // A link to a section of a page (#…) keeps its own place
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
