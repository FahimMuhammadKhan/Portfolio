import { useEffect, useRef } from 'react';
import { InkText } from '../ink/InkText.jsx';
import { getParticles } from './particleCanvas.js';
import { observeParticles } from './observeParticles.js';

export function ParticleHeading({ name, motionEnabled }) {
  const titleRef = useRef(null);
  const canvasRef = useRef(null);
  const [firstName, ...otherNames] = name.split(' ');

  useEffect(() => {
    if (!motionEnabled) return;

    const title = titleRef.current;
    let active = true;
    let stop;
    const theme = new MutationObserver(start);
    function start() {
      stop?.();
      stop = observeParticles(title, canvasRef.current, (width, height) => getParticles(title, width, height));
    }
    document.fonts.ready.then(() => {
      if (!active) return;
      start();
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    });

    return () => {
      active = false;
      theme.disconnect();
      stop?.();
    };
  }, [motionEnabled, name]);

  return (
    <h1 id="hero-title" className="hero-title" ref={titleRef}>
      <span className="hero-lettering block">
        <InkText className="hero-name-line">{firstName}</InkText>
        {otherNames.length > 0 && <>{' '}<InkText className="hero-name-line">{otherNames.join(' ')}</InkText></>}
      </span>
      <canvas className="hero-particles" ref={canvasRef} aria-hidden="true" />
    </h1>
  );
}
