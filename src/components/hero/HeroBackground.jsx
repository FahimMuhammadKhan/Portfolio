import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

import circuit from '../../../public/media/circuit-loop.mp4';
import poster from '../../../public/media/circuit-poster.webp';

// The curves share two crossing points but fan out as they reach the edges.
const strands = Array.from({ length: 30 }, (_, i) =>
  `M-30 ${540 + i * 9} C350 ${990 - i * 4} 640 ${940 - i * 14} 956 ${700 + i * 3} S1300 ${240 + i * 13} 1610 ${525 - i * 10}`
);

function LightTrails() {
  return (
    <svg viewBox="0 0 1500 960" preserveAspectRatio="none" className="light-trails" fill="none">
      <defs>
        <linearGradient id="flow">
          <stop stopColor="currentColor" stopOpacity=".45" />
          <stop offset=".28" stopColor="currentColor" stopOpacity=".03" />
          <stop offset=".64" stopColor="currentColor" stopOpacity=".6" />
          <stop offset=".84" stopColor="currentColor" stopOpacity=".06" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".65" />
        </linearGradient>
      </defs>
      <g stroke="url(#flow)" strokeWidth=".85">
        {strands.map(d => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}

export function HeroBackground({ motionEnabled }) {
  const video = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!motionEnabled || paused) element.pause();
    else element.play().catch(() => { /* The background particles still animate without video playback. */ });
  }, [motionEnabled, paused]);

  return (
    <>
      <div className="hero-background" aria-hidden="true" data-paused={paused || undefined}>
        <video
          ref={video}
          className="hero-video"
          src={motionEnabled ? circuit : undefined}
          poster={poster}
          muted loop playsInline
          preload={motionEnabled ? 'auto' : 'none'}
        />
        <LightTrails />
        <div className="motes">
          {Array.from({ length: 36 }, (_, i) => (
            <i key={i} style={{
              left: (i * 37.7) % 100 + '%',
              top: (i * i * 14.31) % 100 + '%',
              animationDelay: -(i % 13) + 's',
            }} />
          ))}
        </div>
      </div>
      {motionEnabled && (
        <button
          className="hero-motion-toggle glass-icon"
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play background animation' : 'Pause background animation'}
        >
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
