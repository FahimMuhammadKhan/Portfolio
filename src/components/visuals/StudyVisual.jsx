import { Asterisk, Circle, Command, Hexagon, Square, Triangle } from 'lucide-react';

export function StudyVisual({ id }) {
  if (id === 'signal') return <div className="signal"><i /><i /><i /><i /><i /><span /></div>;
  if (id === 'glyph') return <div className="glyphs">{[Asterisk, Circle, Command, Hexagon, Square, Triangle].map((Icon, index) => <Icon key={index} />)}</div>;
  if (id === 'afterimage') return <div className="afterimage"><i /><i /><i /></div>;
  return <div className="type-sample"><span>Aa</span><span>Aa</span></div>;
}
