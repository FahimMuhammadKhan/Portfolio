import { paint } from './particleCanvas.js';

// Both effects are local to a mouse hover. Delay the pixel readback until the
// first move so signing the name doesn't have to wait for a particle simulation.
export function observeParticles(target, canvas, sample) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const padding = parseFloat(getComputedStyle(target).getPropertyValue('--particle-overflow')) || 0;
  let frame, lastFrame, layers, width, height, pointer;

  function prepare() {
    width = target.clientWidth;
    height = target.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    layers = sample(width, height);
    canvas.width = Math.ceil((width + 2 * padding) * ratio);
    canvas.height = Math.ceil((height + 2 * padding) * ratio);
    context.setTransform(ratio, 0, 0, ratio, padding * ratio, padding * ratio);
  }

  function draw(now) {
    frame = 0;
    if (!layers && pointer) prepare();
    if (!layers?.length) return;
    let hover;
    if (pointer) {
      const bounds = target.getBoundingClientRect();
      const x = pointer.x - bounds.left;
      const y = pointer.y - bounds.top;
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        hover = { x, y };
        target.style.setProperty('--particle-x', x + 'px');
        target.style.setProperty('--particle-y', y + 'px');
        target.dataset.particles = '';
      }
    }
    if (!hover) delete target.dataset.particles;
    const step = lastFrame ? Math.min(2, (now - lastFrame) / (1000 / 60)) : 1;
    const moving = paint(context, layers, width, height, padding, hover, step);
    lastFrame = moving ? now : undefined;
    if (moving) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function move(event) {
    if (event.pointerType !== 'mouse') return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  }
  function leave() {
    if (!pointer) return;
    pointer = null;
    schedule();
  }
  function refresh() {
    if (pointer) schedule();
  }

  const observer = new ResizeObserver(() => {
    layers = undefined;
    delete target.dataset.particles;
    refresh();
  });
  observer.observe(target);
  target.addEventListener('pointermove', move, { passive: true });
  target.addEventListener('pointerleave', leave);
  target.addEventListener('pointercancel', leave);
  window.addEventListener('blur', leave);
  window.addEventListener('scroll', refresh, { passive: true });
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    target.removeEventListener('pointermove', move);
    target.removeEventListener('pointerleave', leave);
    target.removeEventListener('pointercancel', leave);
    window.removeEventListener('blur', leave);
    window.removeEventListener('scroll', refresh);
    delete target.dataset.particles;
  };
}
