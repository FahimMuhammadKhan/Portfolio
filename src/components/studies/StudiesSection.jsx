import { InkText } from '../ink/InkText.jsx';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { experiments } from '../../content.js';
import { ProjectVisual } from '../visuals/ProjectVisual.jsx';

export function StudiesSection() {
  const [selected, setSelected] = useState(0);
  const experiment = experiments[selected];

  return (
    <section id="playground" className="lab shell feature-layout glass ink-section" aria-labelledby="lab-title">
      <div className="lab-menu" data-reveal="">
        <h2 className="section-title" id="lab-title"><InkText>Playground</InkText></h2>
        <ul className="m-0 list-none p-0">
          {experiments.map(({ id, name }, index) => (
            <li key={id} data-reveal-item="">
              <button
                className="study-button group"
                type="button"
                aria-pressed={selected === index}
                aria-controls="study-preview"
                onClick={() => setSelected(index)}
              >
                {name}
                <ArrowUpRight
                  className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-pressed:opacity-100"
                  size={16}
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="lab-preview" id="study-preview" data-reveal="">
        <div key={experiment.id} className="study-content animate-[reveal-rise_.47s_var(--ease)_backwards]">
          <div className="study-visual" data-reveal-item="">
            <ProjectVisual id={experiment.id} />
          </div>
          <div className="study-description grid gap-1 pt-3 leading-[1.5]" aria-live="polite" data-reveal-item="">
            <p className="eyebrow text-accent">{experiment.label}</p>
            <p>{experiment.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
