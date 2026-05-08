import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      // Default route changes should reset scroll position.
      window.scrollTo(0, 0);
      return;
    }

    const targetId = hash.replace('#', '');
    let attempts = 0;
    const maxAttempts = 12;
    const navOffset = 84;

    const smoothScrollToHash = () => {
      const target = document.getElementById(targetId);

      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        return;
      }

      attempts += 1;
      if (attempts < maxAttempts) {
        window.setTimeout(smoothScrollToHash, 50);
      }
    };

    smoothScrollToHash();
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
