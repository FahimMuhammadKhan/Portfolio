import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import './ThemeToggle.css';

const root = document.documentElement;

export function ThemeToggle() {
  const [light, setLight] = useState(root.dataset.theme === 'light');
  const label = light ? 'Switch to dark theme' : 'Switch to light theme';

  function toggle(event) {
    const theme = light ? 'dark' : 'light';
    function apply() {
      root.dataset.theme = theme;
      document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--paper').trim();
      setLight(!light);
      try {
        localStorage.setItem('portfolio-theme', theme);
      } catch { /* The toggle also works without storage. */ }
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--wave-origin', `${x}px ${y}px`);
    root.style.setProperty('--wave-end', `${Math.ceil(radius) + 100}px`);

    if (document.startViewTransition) {
      document.startViewTransition(apply);
    } else {
      // Cover the change with a passing wave on older browsers.
      const wash = document.createElement('div');
      wash.className = 'theme-wash';
      document.body.append(wash);
      wash.addEventListener('animationend', () => {
        apply();
        wash.classList.add('receding');
        wash.addEventListener('animationend', () => wash.remove(), { once: true });
      }, { once: true });
    }
  }

  return (
    <button className="theme-toggle glass-icon" type="button" onClick={toggle} aria-label={label} title={label}>
      <Sun className="day-icon" size={22} aria-hidden="true" />
      <Moon className="night-icon" size={21} aria-hidden="true" />
    </button>
  );
}
