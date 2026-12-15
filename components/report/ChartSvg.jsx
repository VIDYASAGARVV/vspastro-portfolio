// South-Indian (fixed signs) and North-Indian (fixed houses) chart renderers.
const SOUTH = { 11: [0, 0], 0: [0, 1], 1: [0, 2], 2: [0, 3], 3: [1, 3], 4: [2, 3], 5: [3, 3], 6: [3, 2], 7: [3, 1], 8: [3, 0], 9: [2, 0], 10: [1, 0] };
const S = 300;
const NORTH = [
  { p: [[150, 0], [225, 75], [150, 150], [75, 75]], c: [150, 62] },
  { p: [[0, 0], [150, 0], [75, 75]], c: [75, 24] },
  { p: [[0, 0], [75, 75], [0, 150]], c: [24, 75] },
  { p: [[75, 75], [0, 150], [75, 225], [150, 150]], c: [75, 140] },
  { p: [[0, 150], [0, 300], [75, 225]], c: [24, 225] },
  { p: [[0, 300], [150, 300], [75, 225]], c: [75, 276] },
  { p: [[75, 225], [150, 300], [225, 225], [150, 150]], c: [150, 218] },
  { p: [[150, 300], [300, 300], [225, 225]], c: [225, 276] },
  { p: [[300, 300], [300, 150], [225, 225]], c: [276, 225] },
  { p: [[225, 225], [300, 150], [225, 75], [150, 150]], c: [225, 140] },
  { p: [[300, 150], [300, 0], [225, 75]], c: [276, 75] },
  { p: [[300, 0], [150, 0], [225, 75]], c: [225, 24] },
];
const chunk = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n)); return o; };
const INK = "#3a2f0e", LINE = "#8a6f2a";

function Labels({ x, y, items, asc, fs = 12 }) {
  const lines = (asc ? [[asc]] : []).concat(chunk(items.filter((i) => i !== asc), 3));
  const h = fs * 1.25, y0 = y - ((lines.length - 1) * h) / 2;
  return lines.map((ln, i) => (
    <text key={i} x={x} y={y0 + i * h} textAnchor="middle" dominantBaseline="central" fontSize={fs} fill={asc && i === 0 ? "#B4453A" : INK} fontWeight={asc && i === 0 ? 700 : 500}>{ln.join("  ")}</text>
  ));
}

export default function ChartSvg({ style, cells, asc }) {
  const ascLabel = cells[asc][0];
  const labelsOf = (sign) => cells[sign];
  if (style === "north") {
    return (
      <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[300px] h-auto mx-auto" role="img">
        <rect x="1" y="1" width={S - 2} height={S - 2} fill="#fffdf6" stroke={LINE} strokeWidth="1.5" />
        <line x1="0" y1="0" x2={S} y2={S} stroke={LINE} /><line x1={S} y1="0" x2="0" y2={S} stroke={LINE} />
        <polygon points="150,0 300,150 150,300 0,150" fill="none" stroke={LINE} />
        {NORTH.map((h, i) => {
          const sign = (asc + i) % 12, all = labelsOf(sign), items = all.filter((x) => x !== ascLabel);
          return (
            <g key={i}>
              {i === 0 && <polygon points={h.p.map((q) => q.join(",")).join(" ")} fill="#f6ecc8" opacity="0.7" />}
              <text x={h.c[0]} y={h.c[1] - 15} textAnchor="middle" fontSize="9" fill="#9a8a5a">{sign + 1}</text>
              <Labels x={h.c[0]} y={h.c[1] + 2} items={items} fs={11} />
            </g>
          );
        })}
      </svg>
    );
  }
  const cs = S / 4;
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[300px] h-auto mx-auto" role="img">
      <rect x="1" y="1" width={S - 2} height={S - 2} fill="#fffdf6" stroke={LINE} strokeWidth="1.5" />
      {Object.entries(SOUTH).map(([sign, [r, c]]) => {
        const sg = +sign, all = labelsOf(sg), isAsc = sg === asc, items = all.filter((x) => x !== ascLabel);
        return (
          <g key={sign}>
            <rect x={c * cs} y={r * cs} width={cs} height={cs} fill={isAsc ? "#f6ecc8" : "none"} stroke={LINE} />
            {isAsc && <line x1={c * cs} y1={r * cs} x2={c * cs + 16} y2={r * cs + 16} stroke="#B4453A" strokeWidth="1.5" />}
            <text x={c * cs + cs - 4} y={r * cs + 10} textAnchor="end" fontSize="8" fill="#9a8a5a">{sg + 1}</text>
            <Labels x={c * cs + cs / 2} y={r * cs + cs / 2 + 4} items={items} asc={isAsc ? ascLabel : null} fs={11} />
          </g>
        );
      })}
      <text x={S / 2} y={S / 2} textAnchor="middle" dominantBaseline="central" fontSize="28" fill="#C9A24B" opacity="0.55">ॐ</text>
    </svg>
  );
}
