import { Figma, PenTool, Layers, CodeXml, Smartphone } from 'lucide-react';
import { projects } from '../../content.js';
import { CaseStudy } from './CaseStudy.jsx';

export function WorkSection() {
  return (
    <>
      <section className="work shell" id="work" aria-label="Selected work">
        {projects.map((project) => <CaseStudy key={project.id} project={project} />)}
      </section>
      <div className="skill-string shell" aria-hidden="true">
        {[Figma, PenTool, Layers, CodeXml, Smartphone].map((Icon, i) => (
          <span key={i} style={{ '--index': i }}><Icon /></span>
        ))}
      </div>
    </>
  );
}
