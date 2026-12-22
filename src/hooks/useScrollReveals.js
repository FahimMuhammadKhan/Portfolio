import { useLayoutEffect } from 'react';

export function useScrollReveals() {
  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const mobile = window.matchMedia('(max-width: 760px), (max-width: 960px) and (max-height: 500px)');
    let elements = [];
    let observer;

    function stop() {
      observer?.disconnect();
      observer = undefined;
      for (const element of elements) delete element.dataset.revealState;
    }

    function update() {
      stop();
      const grouped = mobile.matches;
      document.documentElement.toggleAttribute('data-grouped-reveals', grouped);
      if (!motion.matches || !('IntersectionObserver' in window)) return;

      elements = document.querySelectorAll(grouped ? '.hero-inner, .ink-section, .skill-string' : '[data-reveal]');
      observer = new IntersectionObserver((entries, currentObserver) => {
        if (observer !== currentObserver) return;
        for (const { target, isIntersecting } of entries) {
          // Mobile content starts readable and stays visible on the return trip.
          if (grouped) {
            if (isIntersecting) {
              target.dataset.revealState = 'group';
              currentObserver.unobserve(target);
            }
            continue;
          }
          target.dataset.revealState = isIntersecting ? 'visible' : 'waiting';
        }
      });

      for (const element of elements) {
        if (!grouped) element.dataset.revealState = 'waiting';
        observer.observe(element);
      }
    }

    update();
    motion.addEventListener('change', update);
    mobile.addEventListener('change', update);
    return () => {
      motion.removeEventListener('change', update);
      mobile.removeEventListener('change', update);
      document.documentElement.removeAttribute('data-grouped-reveals');
      stop();
    };
  }, []);
}
