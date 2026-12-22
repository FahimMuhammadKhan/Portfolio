import { ContactStrips } from './components/layout/ContactStrips.jsx';
import { InkTrail } from './components/ink/InkTrail.jsx';
import { AboutSection } from './components/about/AboutSection.jsx';
import { Hero } from './components/hero/Hero.jsx';
import { PortfolioCursor } from './components/layout/PortfolioCursor.jsx';
import { SiteFooter } from './components/layout/SiteFooter.jsx';
import { SiteHeader } from './components/layout/SiteHeader.jsx';
import { StudiesSection } from './components/studies/StudiesSection.jsx';
import { WorkSection } from './components/work/WorkSection.jsx';
import { useScrollReveals } from './hooks/useScrollReveals.js';

export function App() {
  useScrollReveals();
  return (
    <>
      <a className="skip-link fixed top-2 left-2 z-[11] translate-y-[-160%] bg-paper p-3 focus:translate-y-0" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <ContactStrips />
      <main id="main" tabIndex={-1}>
        <Hero />
        <WorkSection />
        <StudiesSection />
        <AboutSection />
      </main>
      <SiteFooter />
      <InkTrail />
      <PortfolioCursor />
    </>
  );
}
