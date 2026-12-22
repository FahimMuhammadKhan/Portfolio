import { Layers } from 'lucide-react';

const board = [
  ['To do', 'Refresh onboarding', 'Review navigation', 'Audit empty states'],
  ['In progress', 'Mobile explorations', 'Component guidelines', 'Homepage copy'],
  ['Done', 'Set up workspace', 'Create project brief', 'Review the prototype'],
];

export function GoodformVisual() {
  return (
    <div className="workspace">
      <div className="workspace-top"><span>● ● ●</span><b>Goodform</b></div>
      <div className="workspace-body">
        <aside><Layers /> Studio<br /><br />▥ Overview<br /><br />◫ Projects<br /><br />◯ People</aside>
        <div className="workspace-main">
          <small>Workspace / Studio</small>
          <h3>Project board</h3>
          <div className="board">
            {board.map(([title, ...cards]) => (
              <div className="board-column" key={title}>
                <b>{title}</b>
                {cards.map((card, index) => <div key={card}><span>{['Design', 'Product', 'Research'][index]}</span>{card}</div>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
