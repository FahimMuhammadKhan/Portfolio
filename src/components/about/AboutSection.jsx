import { InkText } from '../ink/InkText.jsx';
import { Plus } from 'lucide-react';
import { credentials, profile } from '../../content.js';

export function AboutSection() {
  return (
    <section
      className="about shell glass ink-section feature-layout"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="self-start">
        <h2 className="section-title" id="about-title"><InkText>About</InkText></h2>
      </div>
      <div className="about-body">
        <div className="about-bio" data-reveal="">
          {profile.bio.map((paragraph, index) => (
            <p
              key={paragraph}
              data-reveal-item=""
              className={index === 0
                ? 'max-w-[26ch] text-[clamp(23px,3.1vw,47px)] leading-[1.28] tracking-[-.043em]'
                : 'mt-5 max-w-[38ch] text-[clamp(17px,1.8vw,25px)] leading-[1.5] tracking-[-.025em] text-muted'}
            >
              {paragraph}
            </p>
          ))}
        </div>
        <div className="credentials mt-[39px] max-w-[480px]" data-reveal="">
          {credentials.map(({ title, entries }) => (
            <details key={title} data-reveal-item="">
              <summary>{title} <Plus size={16} aria-hidden="true" /></summary>
              {entries.length ? (
                <ul className="mt-0 pl-[18px]">
                  {entries.map(({ label, href }) => <li key={label}>{href ? <a href={href}>{label}</a> : label}</li>)}
                </ul>
              ) : <p className="pb-3 text-[14px] text-muted">Details coming soon.</p>}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
