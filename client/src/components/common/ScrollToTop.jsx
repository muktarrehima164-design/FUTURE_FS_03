import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to top on route changes for a natural page-navigation feel.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default ScrollToTop;
