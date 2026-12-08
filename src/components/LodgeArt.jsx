// Simple SVG of a stepped mud-brick lodge, palms and a salt lake.
export default function LodgeArt({ className = "" }) {
  return (
    <svg viewBox="0 0 600 380" className={className} role="img" aria-label="Illustration of the lodge beside the salt lake at sunset">
      <rect width="600" height="380" fill="#F3E3C3" />
      <circle cx="430" cy="150" r="58" fill="#E0A64A" />
      <rect y="250" width="600" height="130" fill="#17A2A0" />
      <path d="M0 290 Q75 275 150 290 T300 290 T450 290 T600 290 V380 H0Z" fill="#12302B" opacity=".18" />
      {/* lodge */}
      <path d="M70 250 V190 H110 V160 H160 V130 H230 V160 H270 V190 H310 V250Z" fill="#12302B" />
      <rect x="170" y="205" width="22" height="45" fill="#E0A64A" />
      <rect x="120" y="205" width="14" height="22" fill="#E0A64A" />
      <rect x="250" y="205" width="14" height="22" fill="#E0A64A" />
      {/* palms */}
      {[[340, 110], [385, 135], [520, 120]].map(([x, y]) => (
        <g key={x} stroke="#12302B" strokeWidth="5" strokeLinecap="round" fill="none">
          <path d={`M${x} 250 Q${x + 6} ${(250 + y) / 2} ${x} ${y}`} />
          <path d={`M${x} ${y} q-34 -4 -46 22 M${x} ${y} q34 -4 46 22 M${x} ${y} q-18 -26 -42 -22 M${x} ${y} q18 -26 42 -22`} />
        </g>
      ))}
    </svg>
  );
}
