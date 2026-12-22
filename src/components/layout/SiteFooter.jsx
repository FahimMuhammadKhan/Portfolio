import { InkText } from '../ink/InkText.jsx';
import { WaxSeal } from '../ink/WaxSeal.jsx';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '../../content.js';

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="contact [&_a]:inline-flex [&_a]:items-center [&_a]:gap-[7px] [&_a:hover]:underline [&_a:hover]:underline-offset-4"
    >
      <div className="shell glass ink-section">
        <div className="contact-main" data-reveal="">
          <h2 className="section-title"><InkText>Let’s talk.</InkText></h2>
          {profile.email ? (
            <a href={`mailto:${profile.email}`} data-cursor="Say hello" data-reveal-item="">
              {profile.email} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : <p className="text-muted" data-reveal-item="">Contact details coming soon.</p>}
          {profile.links.length > 0 && (
            <ul className="flex list-none gap-4 p-0" data-reveal-item="">
              {profile.links.map(({ label, url }) => (
                <li key={label}><a href={url}>{label} <ArrowUpRight size={14} aria-hidden="true" /></a></li>
              ))}
            </ul>
          )}
        </div>
        <WaxSeal />
        <div className="contact-bottom flex items-center justify-between gap-2.5 border-t border-rule py-4 text-[12px] text-muted" data-reveal="">
          <span data-reveal-item="">© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top" data-reveal-item="">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
