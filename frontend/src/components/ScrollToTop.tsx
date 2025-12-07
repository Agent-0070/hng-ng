import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Scrolls to the top of the page whenever the route changes
const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, search]);

  return null;
};

export default ScrollToTop;
