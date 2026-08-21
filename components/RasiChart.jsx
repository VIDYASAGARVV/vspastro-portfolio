// దక్షిణ భారత శైలి రాశి చక్రం - 12 ఇళ్ళు (South Indian style Vedic Rasi chart, 12 houses)
// Used as the site's signature graphic: a fixed 4x4 grid with the center
// four cells merged into one, and 12 outer cells representing the houses.

const HOUSE_LABELS = ["12", "1", "2", "3", "11", "", "", "4", "10", "", "", "5", "9", "8", "7", "6"];

export default function RasiChart({ size = 320, highlight = null, className = "" }) {
  const cell = size / 4;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="వేదాంగ జ్యోతిష్య రాశి చక్రం"
    >
      <rect
        x="1"
        y="1"
        width={size - 2}
        height={size - 2}
        fill="none"
        stroke="#C9A24B"
        strokeWidth="1.5"
        opacity="0.9"
      />

      {/* Diagonals across the outer square, the traditional South Indian chart lines */}
      <line x1="0" y1="0" x2={size} y2={size} stroke="#C9A24B" strokeWidth="1" opacity="0.55" />
      <line x1={size} y1="0" x2="0" y2={size} stroke="#C9A24B" strokeWidth="1" opacity="0.55" />

      {/* Inner grid lines */}
      {[1, 2, 3].map((i) => (
        <line
          key={`v${i}`}
          x1={i * cell}
          y1={cell}
          x2={i * cell}
          y2={size - cell}
          stroke="#C9A24B"
          strokeWidth="1"
          opacity={i === 2 ? 0 : 0.5}
        />
      ))}
      {[1, 2, 3].map((i) => (
        <line
          key={`h${i}`}
          x1={cell}
          y1={i * cell}
          x2={size - cell}
          y2={i * cell}
          stroke="#C9A24B"
          strokeWidth="1"
          opacity={i === 2 ? 0 : 0.5}
        />
      ))}
      <rect x={cell} y={cell} width={cell * 2} height={cell * 2} fill="none" stroke="#C9A24B" strokeWidth="1" opacity="0.55" />

      {/* House numbers */}
      {HOUSE_LABELS.map((label, idx) => {
        if (!label) return null;
        const row = Math.floor(idx / 4);
        const col = idx % 4;
        const cx = col * cell + cell / 2;
        const cy = row * cell + cell / 2;
        const isHighlighted = highlight === label;
        return (
          <text
            key={idx}
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={size * 0.045}
            fontFamily="var(--font-jetbrains)"
            fill={isHighlighted ? "#B4453A" : "#E7CD8A"}
            opacity={isHighlighted ? 1 : 0.75}
            fontWeight={isHighlighted ? "700" : "400"}
          >
            {label}
          </text>
        );
      })}

      {/* Center emblem */}
      <text
        x={size / 2}
        y={size / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={size * 0.11}
        fill="#C9A24B"
        fontFamily="var(--font-tiro-telugu)"
        opacity="0.9"
      >
        ॐ
      </text>
    </svg>
  );
}
