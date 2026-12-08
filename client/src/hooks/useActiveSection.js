import { useEffect, useState } from 'react';

/** Tracks which section id is currently in the middle of the viewport. */
export default function useActiveSection(ids) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    // Sections are lazy-loaded; re-scan briefly until all are mounted.
    const observed = new Set();
    const scan = () => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observed.has(id)) { observer.observe(el); observed.add(id); }
      });
    };
    scan();
    const interval = setInterval(() => { scan(); if (observed.size === ids.length) clearInterval(interval); }, 500);
    return () => { observer.disconnect(); clearInterval(interval); };
  }, [ids]);

  return active;
}
