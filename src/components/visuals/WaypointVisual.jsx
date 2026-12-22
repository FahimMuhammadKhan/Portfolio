import { Compass } from 'lucide-react';

export function WaypointVisual() {
  return (
    <div className="waypoint">
      <div className="map-grid" />
      <div className="route"><i /><i /><i /></div>
      <div className="map-label">NORTH DISTRICT</div>
      <div className="trip">
        <div><Compass /> <b>waypoint</b></div>
        <small>YOUR NEXT MOVE</small>
        <strong>Central<br />Station</strong>
        <span>↗ &nbsp; 12 min · Green Line</span>
      </div>
    </div>
  );
}
