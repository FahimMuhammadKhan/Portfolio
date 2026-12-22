import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Mouse } from 'lucide-react';
import { profile } from '../../content.js';
import { HeroBackground } from './HeroBackground.jsx';
import { ParticleHeading } from './ParticleHeading.jsx';
import { ParticlePortrait } from './ParticlePortrait.jsx';
import './Hero.css';

const motionPreference = '(prefers-reduced-motion: no-preference)';

function useMotionPreference() {
  const [enabled, setEnabled] = useState(() => window.matchMedia(motionPreference).matches);

  useEffect(() => {
    const media = window.matchMedia(motionPreference);
    const update = () => setEnabled(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return enabled;
}

export function Hero() {
  const motionEnabled = useMotionPreference();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <HeroBackground motionEnabled={motionEnabled} />
      <div className="hero-inner shell">
        <div className="hero-copy" data-reveal="">
          <p className="hero-kicker" data-reveal-item="">Product design &amp; interaction</p>
          <ParticleHeading name={profile.name} motionEnabled={motionEnabled} />
          <p className="hero-statement" data-reveal-item="">{profile.intro.join(' ')}</p>
          <p className="hero-summary" data-reveal-item="">{profile.summary}</p>
          <p className="hero-profession">{profile.profession}</p>
          <div className="hero-actions" data-reveal-item="">
            <a href="#work" className="glass-action primary">
              Selected work <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a href="#about" className="glass-action">
              About me <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ParticlePortrait portrait={profile.portrait} motionEnabled={motionEnabled} />
      </div>
      <a href="#work" className="scroll-link">
        <Mouse size={19} aria-hidden="true" /> Scroll to explore
      </a>
    </section>
  );
}
