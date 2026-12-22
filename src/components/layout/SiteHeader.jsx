import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../../content.js';
import { ThemeToggle } from './ThemeToggle.jsx';
import './SiteHeader.css';

const tabs = [
  ['top', 'Home'],
  ['work', 'Work'],
  ['playground', 'Playground'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export function SiteHeader() {
  const [current, setCurrent] = useState('top');
  const [hover, setHover] = useState(null);
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const nav = useRef(null);
  const menuButton = useRef(null);
  const highlight = hover ?? current;

  useEffect(() => {
    const sections = tabs.map(([id]) => document.getElementById(id));
    function update() {
      header.current.toggleAttribute('data-scrolled', scrollY > 8);
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const active = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .36);
      setCurrent(bottom ? 'contact' : active?.id ?? 'top');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useLayoutEffect(() => {
    const element = nav.current;
    const tab = element.querySelector(`[href="#${highlight}"]`);
    function position() {
      element.style.setProperty('--left', tab.offsetLeft + 'px');
      element.style.setProperty('--width', tab.offsetWidth + 'px');
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(element);
    return () => observer.disconnect();
  }, [highlight]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current.focus();
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header className="header glass" ref={header} data-open={open || undefined}>
      <a href="#top" className="wordmark" aria-label={profile.name + ' home'} onClick={() => setOpen(false)}>
        {profile.name.split(' ')[0]}<span>.</span>
        <svg aria-hidden="true" viewBox="0 0 100 14" fill="none">
          <path d="M3 12Q30 1 95 2Q51 6 40 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" pathLength="1" />
        </svg>
      </a>
      <nav id="navigation" aria-label="Main navigation" ref={nav} onPointerLeave={() => setHover(null)} onBlur={() => setHover(null)}>
        {tabs.map(([id, title], index) => (
          <a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined}
            style={{ '--order': index }}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setHover(id); }}
            onFocus={event => { if (event.target.matches(':focus-visible')) setHover(id); }}
            onClick={() => { setOpen(false); setHover(null); }}
          >
            <span className="tab-roll"><span data-text={title}>{title}</span></span>
            {id === 'contact' && <ArrowUpRight size={15} aria-hidden="true" />}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <button className="menu-button glass-icon" ref={menuButton} type="button" aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
