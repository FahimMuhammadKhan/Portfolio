import { FormaVisual } from './FormaVisual.jsx';
import { GoodformVisual } from './GoodformVisual.jsx';
import { StudyVisual } from './StudyVisual.jsx';
import { WaypointVisual } from './WaypointVisual.jsx';
import './ProjectVisual.css';

const projectVisuals = new Map([
  ['forma', FormaVisual],
  ['goodform', GoodformVisual],
  ['waypoint', WaypointVisual],
]);

export function ProjectVisual({ id }) {
  const Visual = projectVisuals.get(id) ?? StudyVisual;

  return (
    <div className={`visual visual--${id} relative isolate aspect-[1.75] overflow-hidden [container-type:inline-size]`} aria-hidden="true">
      <div className="visual-content grid h-full place-items-center">
        <Visual id={id} />
      </div>
    </div>
  );
}
