import { useLayoutEffect, useRef } from 'react';
import { buildTrail } from './buildTrail.js';
import { penRenderer } from './pen.js';
import './InkTrail.css';

export function InkTrail() {
  const line = useRef(null);
  const pen = useRef(null);

  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const drawPen = penRenderer(pen.current);
    let previous, frame, trail;
    let elapsed = 0;
    let signed = scrollY > 0 || reduced.matches;

    function draw(now) {
      frame = 0;
      // Allow a slow first paint without jumping straight to the last letter.
      if (!signed && previous) elapsed += Math.max(0, Math.min(90, now - previous));
      previous = now;
      const intro = elapsed / 2400;
      if (intro >= 1 || scrollY > 0 || reduced.matches) signed = true;
      const position = reduced.matches ? Infinity : signed ? scrollY : intro - 1;
      const tip = trail.seek(position, scrollY);
      const canvas = pen.current;
      canvas.hidden = !tip || reduced.matches;
      if (!canvas.hidden) {
        const { x, y, dx, dy } = tip;
        // The hand stays on one side of the nib, even on tight reverse strokes.
        const direction = Math.atan2(dy, dx);
        const pitch = .45 + .16 * Math.cos(direction);
        const grip = .98 - .24 * Math.sin(direction) + .11 * Math.cos(direction);
        // Keep the shaft in the margin while the pen moves alongside a card.
        const room = Math.min(1, Math.max(0, ((x - trail.stripWidth) / innerWidth - .04) * 15));
        const tilt = grip * room + 1.5 * (1 - room);
        const reach = canvas.offsetWidth * Math.cos(pitch);
        const edge = Math.acos(Math.max(0, Math.min(1, (innerWidth - x - 6) / reach)));
        drawPen(pitch, .34 * Math.sin(direction));
        canvas.style.transform = `translate3d(${x}px,${y}px,0) rotate(${-Math.max(tilt, edge)}rad)`;
      }
      if (!signed) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function layout() {
      cancelAnimationFrame(frame);
      trail = buildTrail(line.current);
      draw(performance.now());
    }

    const observer = new ResizeObserver(layout);
    document.querySelectorAll('#root, .ink-word, .ink-section, .skill-string').forEach(node => observer.observe(node));
    layout();
    window.addEventListener('resize', layout);
    window.addEventListener('scroll', schedule, { passive: true });
    reduced.addEventListener('change', layout);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', layout);
      window.removeEventListener('scroll', schedule);
      reduced.removeEventListener('change', layout);
    };
  }, []);

  return (
    <div className="ink-overlay" aria-hidden="true">
      <svg ref={line} className="ink-lines" fill="none" stroke="currentColor" strokeLinecap="round" />
      <canvas ref={pen} className="pen" />
    </div>
  );
}
