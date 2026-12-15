// South-Indian style Vedic Rasi chart used as the site's signature graphic.
const HOUSE_LABELS = ["12", "1", "2", "3", "11", "", "", "4", "10", "", "", "5", "9", "8", "7", "6"];

export default function RasiChart({ size = 320, highlight = null, className = "" }) {
  const cell = size / 4;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className={className} role="img" aria-label="Vedic Rasi chart">
      <rect x="1" y="1" width={size - 2} height={size - 2} fill="none" stroke="#C9A24B" strokeWidth="1.5" opacity="0.9" />
      <line x1="0" y1="0" x2={size} y2={size} stroke="#C9A24B" strokeWidth="1" opacity="0.55" />
      <line x1={size} y1="0" x2="0" y2={size} stroke="#C9A24B" strokeWidth="1" opacity="0.55" />
      {[1, 2, 3].map((i) => (<line key={`v${i}`} x1={i * cell} y1={cell} x2={i * cell} y2={size - cell} stroke="#C9A24B" strokeWidth="1" opacity={i === 2 ? 0 : 0.5} />))}
      {[1, 2, 3].map((i) => (<line key={`h${i}`} x1={cell} y1={i * cell} x2={size - cell} y2={i * cell} stroke="#C9A24B" strokeWidth="1" opacity={i === 2 ? 0 : 0.5} />))}
      <rect x={cell} y={cell} width={cell * 2} height={cell * 2} fill="none" stroke="#C9A24B" strokeWidth="1" opacity="0.55" />
      {HOUSE_LABELS.map((label, idx) => {
        if (!label) return null;
        const row = Math.floor(idx / 4), col = idx % 4, on = highlight === label;
        return (
          <text key={idx} x={col * cell + cell / 2} y={row * cell + cell / 2} textAnchor="middle" dominantBaseline="central" fontSize={size * 0.045}
            fontFamily="var(--font-jetbrains)" fill={on ? "#B4453A" : "#E7CD8A"} opacity={on ? 1 : 0.75} fontWeight={on ? "700" : "400"}>{label}</text>
        );
      })}
      <text x={size / 2} y={size / 2} textAnchor="middle" dominantBaseline="central" fontSize={size * 0.11} fill="#C9A24B" opacity="0.9">ॐ</text>
    </svg>
  );
}
