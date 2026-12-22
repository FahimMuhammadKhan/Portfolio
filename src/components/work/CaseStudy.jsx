import { InkText } from '../ink/InkText.jsx';
import { Plus } from 'lucide-react';
import { ProjectVisual } from '../visuals/ProjectVisual.jsx';

export function CaseStudy({ project }) {
  const { id, label, name, summary, scope, sections } = project;
  const titleId = `${id}-title`;

  return (
    <article
      className="case-study glass feature-layout ink-section"
      id={id}
      aria-labelledby={titleId}
    >
      <div className="case-copy" data-reveal="">
        <p className="eyebrow text-accent" data-reveal-item="">{label}</p>
        <h2 id={titleId} className="section-title">
          <InkText>{name}</InkText>
        </h2>
        <p className="case-summary max-w-[25ch] text-[clamp(17px,1.7vw,24px)] leading-[1.4] tracking-[-.02em]" data-reveal-item="">{summary}</p>
        <p className="case-scope mt-[13px] text-[13px] leading-[1.5] text-muted" data-reveal-item="">Concept · {scope}</p>
        <details className="mt-[18px] max-w-[34ch]" data-reveal-item="">
          <summary>Project details <Plus size={16} aria-hidden="true" /></summary>
          <div className="case-sections grid gap-[13px] pb-[5px] text-[14px] leading-[1.5]">
            {sections.map(({ title, text }) => (
              <section key={title}>
                <h3 className="mb-0.5 text-[1em] font-[620]">{title}</h3>
                <p className="text-muted">{text}</p>
              </section>
            ))}
          </div>
        </details>
      </div>
      <div className="project-pop">
        <div className="case-cover [&_.visual]:aspect-[1.52] compact:[&_.visual]:aspect-[1.4]">
          <ProjectVisual id={id} />
        </div>
      </div>
    </article>
  );
}
