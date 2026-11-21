import { useEffect } from 'react';

/** Smooth scroll to a section by id and record it in the URL hash. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.pushState(null, '', `#${id}`);
  }
}

/** On first load (and on hashchange), scroll to defaultSection or the URL hash. */
export function useScrollToDefaultSection(defaultSection?: string) {
  useEffect(() => {
    const scrollToTarget = (targetId: string) => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const target = defaultSection || window.location.hash.replace('#', '');
    if (target) {
      scrollToTarget(target);
      const t1 = setTimeout(() => scrollToTarget(target), 300);
      const t2 = setTimeout(() => scrollToTarget(target), 800);

      const handleHashChange = () => {
        const newTarget = window.location.hash.replace('#', '');
        if (newTarget) scrollToTarget(newTarget);
      };
      window.addEventListener('hashchange', handleHashChange);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        window.removeEventListener('hashchange', handleHashChange);
      };
    }
  }, [defaultSection]);
}
