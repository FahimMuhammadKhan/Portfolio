import { useLayoutEffect, useRef } from 'react';
import { buildTrail } from './buildTrail.js';
import { penRenderer } from './pen.js';
import './InkTrail.css';

export function InkTrail() {
  const line = useRef(null);
  const pen = useRef(null);

  useLayoutEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const canvas = pen.current;
    const drawPen = penRenderer(canvas);
    const header = document.querySelector('.header');
    let previous, frame, trail, penWidth, headerHeight;
    let elapsed = 0;
    let signed = scrollY > 0 || reduced.matches;

    function draw(now) {
      frame = 0;
      // Allow a slow first paint without jumping straight to the last letter.
      if (!signed && previous) elapsed += Math.max(0, Math.min(90, now - previous));
      previous = now;
      const intro = elapsed / 2400;
      const scroll = Math.max(0, window.scrollY);
      if (intro >= 1 || scroll > 0 || reduced.matches) signed = true;
      const position = reduced.matches ? Infinity : signed ? scroll : intro - 1;
      const tip = trail.seek(position, scroll);
      canvas.hidden = !tip;
      if (tip) {
        const { x, y, dx, dy } = tip;
        const pitch = .4 + .1 * dx;
        const grip = .94 - .15 * dy + .05 * dx;
        const room = Math.min(1, Math.max(0, (x / trail.width - .04) * 15));
        const tilt = grip * room + 1.45 * (1 - room);

        // Pivot around the nib. Fit the cap beneath the header and inside the
        // right edge, shortening the projection only in a tight corner.
        const padding = penWidth * .055;
        const right = Math.max(0, trail.width - x - padding);
        const above = Math.max(0, y - scroll - headerHeight - padding);
        const reach = penWidth * Math.cos(pitch);
        const length = Math.min(reach, Math.hypot(above, right)) || 1;
        const minTilt = Math.acos(Math.min(1, right / length));
        const maxTilt = Math.asin(Math.min(1, above / length));
        const angle = Math.max(minTilt, Math.min(tilt, maxTilt));
        drawPen(pitch, .24 * dy);
        canvas.style.transform = `translate3d(${x}px,${y}px,0) rotate(${-angle}rad) scale(${length / reach})`;
      }
      if (!signed) schedule();
    }

    function schedule() {
      if (trail && !frame) frame = requestAnimationFrame(draw);
    }
    function layout() {
      cancelAnimationFrame(frame);
      penWidth = parseFloat(getComputedStyle(canvas).width);
      headerHeight = header.offsetHeight;
      trail = buildTrail(line.current);
      draw(performance.now());
    }

    const observer = new ResizeObserver(layout);
    // Re-measure only for real layout changes. Mobile browser chrome emits a
    // stream of resize events during a swipe even when the page is unchanged.
    document.querySelectorAll('#root, .header, .hero, .ink-word, .ink-section, .skill-string').forEach(node => observer.observe(node));
    window.addEventListener('resize', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    reduced.addEventListener('change', layout);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', schedule);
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
