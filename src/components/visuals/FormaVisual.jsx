import { Asterisk } from 'lucide-react';

export function FormaVisual() {
  return (
    <div className="phones">
      <div className="phone phone--front">
        <div className="phone-top"><b>9:41</b><span>● ◒</span></div>
        <div className="phone-brand"><Asterisk /> forma<span>•••</span></div>
        <div className="balance"><small>Available balance</small><strong>$8,420<span>.00</span></strong><small>↗ &nbsp; 12.4% this month</small></div>
        <b className="mock-heading">Recent activity</b>
        {['Market Hall', 'Studio North', 'Metro Transit'].map((name, index) => (
          <div className="transaction" key={name}><span>{['M', 'S', 'T'][index]}</span><b>{name}</b><small>{['−$42.50', '+$1,200', '−$8.00'][index]}</small></div>
        ))}
      </div>
      <div className="phone phone--back">
        <div className="phone-top"><b>9:41</b><span>● ◒</span></div>
        <div className="phone-brand">Activity <span>•••</span></div>
        <small>Spending this month</small >
        <strong className="spending">$1,284.60</strong>
        <div className="chart">{[46, 65, 39, 79, 57, 88, 66].map((height) => <i key={height} style={{ '--h': height + '%' }} />)}</div>
        <b className="mock-heading">By category</b>
        <div className="transaction"><span>◈</span><b>Shopping</b><small>$460.00</small></div>
        <div className="transaction"><span>✦</span><b>Food</b><small>$210.00</small></div>
      </div>
    </div>
  );
}
