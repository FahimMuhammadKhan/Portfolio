export function WaxSeal() {
  return (
    <div className="wax" aria-hidden="true">
      <svg viewBox="-100 -100 200 200">
        <defs>
          <linearGradient id="wax" x2=".7" y2="1">
            <stop stopColor="#9ce5bf" />
            <stop offset=".22" stopColor="#30a686" />
            <stop offset=".55" stopColor="#15846b" />
            <stop offset=".9" stopColor="#095d51" />
            <stop offset="1" stopColor="#0e372f" />
          </linearGradient>
          <radialGradient id="imprint" cy=".65" r=".68">
            <stop stopColor="#40bc94" />
            <stop offset=".74" stopColor="#16826c" />
            <stop offset=".95" stopColor="#084f46" />
            <stop offset="1" stopColor="#0c7461" />
          </radialGradient>
        </defs>
        <path fill="url(#wax)" stroke="#106252" strokeWidth="2"
          d="M-2 -87C17 -87 29 -92 44 -79S66 -67 74 -46S94 -27 88 -7S97 20 80 39S66 68 49 72S21 96 0 90S-26 92 -43 81S-57 65 -70 57S-93 31 -86 13S-101 -14 -86 -35S-70 -47 -60 -68S-22 -86 -2 -87Z" />
        <path d="M-81 -30Q-63 -44 -56 -65M-42 -75Q-21 -83 -12 -82M-80 20Q-78 39 -70 43M53 -65L63 -56"
          stroke="#bbffe1" strokeWidth="3" opacity=".54" fill="none" strokeLinecap="round" />
        <circle r="75" fill="url(#imprint)" stroke="#79d2a5" strokeWidth="2" />
        <g className="emboss">
          <circle r="64" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle r="58" fill="none" stroke="currentColor" strokeWidth="2.8" strokeDasharray="1 6" strokeLinecap="round" />
          <path d="M0 -48L2 -40L9 -38L2 -36L0 -28L-2 -36L-9 -38L-2 -40Z" fill="currentColor" />
          <text textAnchor="middle" y="17" fontFamily="Allison" fontSize="63" fill="currentColor">F</text>
          <path d="M-19 34Q0 27 21 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
      <div className="stamp" />
    </div>
  );
}
