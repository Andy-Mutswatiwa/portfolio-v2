import { useEffect, useState } from 'react';

export const pages = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/achievements', label: 'Achievements' },
  { path: '/collaborations', label: 'Collaborations' },
  { path: '/contact', label: 'Contact' },
];

const current = () => {
  const path = window.location.hash.replace(/^#/, '') || '/';
  return pages.some((p) => p.path === path) ? path : '/';
};

export const href = (path) => `#${path}`;

// Hash routing, so the site also works from GitHub Pages without server rewrites.
export function useRoute() {
  const [route, setRoute] = useState(current);
  useEffect(() => {
    const onChange = () => {
      setRoute(current());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}