import { useEffect, useState } from 'react';

export function useActiveSection(ids: string[]): [string, (id: string) => void] {
  const [active, setActive] = useState(ids[0] || '');
  const key = ids.join('|');

  useEffect(() => {
    const handleScroll = () => {
      // Top of page
      if (window.scrollY < 100) {
        if (ids.includes('home')) {
          setActive('home');
          return;
        }
      }

      // Bottom of page
      const isBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      if (isBottom) {
        const lastId = ids[ids.length - 1];
        if (lastId) {
          setActive(lastId);
          return;
        }
      }

      // Check sections from bottom to top
      const scrollThreshold = window.scrollY + 160;
      for (let i = ids.length - 1; i >= 0; i--) {
        const id = ids[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (scrollThreshold >= top) {
            setActive(id);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [key]);

  return [active, setActive];
}
