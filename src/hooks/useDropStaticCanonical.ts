import { useEffect } from 'react';

// Captured at module load, before React renders its own canonical link.
const staticCanonical =
  typeof document !== 'undefined' ? document.head.querySelector('link[rel="canonical"]') : null;

/** Removes the HTML shell's canonical link once a page renders its own, avoiding duplicates. */
export function useDropStaticCanonical() {
  useEffect(() => {
    staticCanonical?.remove();
  }, []);
}
