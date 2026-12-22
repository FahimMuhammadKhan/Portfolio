import { useEffect, useRef } from 'react';
import './PortfolioCursor.css';

export function PortfolioCursor() {
  const cursor = useRef(null);
  const cursorLabel = useRef(null);

  useEffect(() => {
    const indicator = cursor.current;
    const label = cursorLabel.current;
    const enabled = window.matchMedia('(min-width: 960px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let pointer = null;

    function hide() {
      pointer = null;
      indicator.dataset.mode = 'hidden';
    }

    function update(target) {
      const control = target?.closest('a[href], button:enabled, summary');
      const message = control?.dataset.cursor;
      const useNative = target?.closest('input, textarea, select, [contenteditable="true"]');
      const mode = useNative ? 'hidden' : message ? 'label' : control ? 'link' : 'dot';
      if (indicator.dataset.mode !== mode) indicator.dataset.mode = mode;
      if (message && label.textContent !== message) label.textContent = message;
    }

    function move({ clientX, clientY, pointerType, target }) {
      if (!enabled.matches || pointerType !== 'mouse') {
        hide();
        return;
      }
      pointer = { x: clientX, y: clientY };
      indicator.style.translate = `${clientX}px ${clientY}px`;
      update(target instanceof Element ? target : null);
    }

    function refresh() {
      if (pointer) update(document.elementFromPoint(pointer.x, pointer.y));
    }

    function leave(event) {
      if (!event.relatedTarget) hide();
    }

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerout', leave);
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', refresh, { passive: true });
    enabled.addEventListener('change', hide);

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerout', leave);
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', refresh);
      enabled.removeEventListener('change', hide);
    };
  }, []);

  return (
    <div className="portfolio-cursor" data-mode="hidden" ref={cursor} aria-hidden="true">
      <span className="cursor-disc"><span className="cursor-label" ref={cursorLabel} /></span>
    </div>
  );
}
