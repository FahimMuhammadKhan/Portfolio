import { useLayoutEffect } from 'react';

export function useScrollReveals() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const elements = document.querySelectorAll('[data-reveal]');
    let observer;

    function stop() {
      observer?.disconnect();
      observer = undefined;
      for (const element of elements) delete element.dataset.revealState;
    }

    function update() {
      stop();
      if (!motion.matches) return;

      observer = new IntersectionObserver((entries, currentObserver) => {
        if (observer !== currentObserver) return;
        for (const { target, isIntersecting } of entries) {
          target.dataset.revealState = isIntersecting ? 'visible' : 'waiting';
        }
      });

      for (const element of elements) {
        element.dataset.revealState = 'waiting';
        observer.observe(element);
      }
    }

    update();
    motion.addEventListener('change', update);
    return () => {
      motion.removeEventListener('change', update);
      stop();
    };
  }, []);
}
