"use client";

// శరీరం (body) వెనుక కదిలే గెలాక్సీ బ్యాక్‌గ్రౌండ్ — నక్షత్రాలు మెరుస్తూ, గ్రహాలు
// నెమ్మదిగా తేలుతూ కదులుతూ ఉంటాయి. స్క్రోల్ చేసినా ఇది స్థిరంగా (fixed) ఉంటుంది.
// prefers-reduced-motion సెట్ చేసిన వాళ్లకి యానిమేషన్లు ఆగిపోతాయి (globals.css లో handle అవుతుంది).

function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const STAR_COUNT = 110;
const STARS = Array.from({ length: STAR_COUNT }, (_, i) => {
  const top = seededRandom(i * 12.9898) * 100;
  const left = seededRandom(i * 78.233) * 100;
  const size = 1 + seededRandom(i * 45.164) * 1.8;
  const delay = seededRandom(i * 33.14) * 4;
  const duration = 2.2 + seededRandom(i * 17.71) * 3;
  const bright = seededRandom(i * 5.23) > 0.82;
  return { top, left, size, delay, duration, bright };
});

const PLANETS = [
  {
    id: "saturn",
    size: 86,
    top: "14%",
    left: "72%",
    ring: true,
    gradient: "radial-gradient(circle at 32% 30%, #F2DFA8 0%, #C9A24B 45%, #7A5F26 100%)",
    glow: "rgba(201,162,75,0.35)",
    driftName: "galaxyDriftA",
    driftDuration: "120s",
    spinDuration: "40s",
  },
  {
    id: "mars",
    size: 40,
    top: "62%",
    left: "12%",
    ring: false,
    gradient: "radial-gradient(circle at 35% 30%, #E58A73 0%, #B4453A 50%, #6B2620 100%)",
    glow: "rgba(180,69,58,0.4)",
    driftName: "galaxyDriftB",
    driftDuration: "85s",
    spinDuration: "26s",
  },
  {
    id: "ice",
    size: 56,
    top: "22%",
    left: "16%",
    ring: false,
    gradient: "radial-gradient(circle at 30% 28%, #C9D8F2 0%, #7C8FCB 50%, #3E4A82 100%)",
    glow: "rgba(124,143,203,0.35)",
    driftName: "galaxyDriftC",
    driftDuration: "150s",
    spinDuration: "55s",
  },
  {
    id: "moon",
    size: 20,
    top: "78%",
    left: "80%",
    ring: false,
    gradient: "radial-gradient(circle at 35% 30%, #F4EFE1 0%, #C9C3AE 55%, #7A745F 100%)",
    glow: "rgba(244,239,225,0.3)",
    driftName: "galaxyDriftD",
    driftDuration: "65s",
    spinDuration: "18s",
  },
  
];

export default function GalaxyBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 20% 10%, #1B1A40 0%, #0B0A1E 45%, #07060F 100%)",
      }}
    >
      {/* Soft nebula glow blobs */}
      <div
        className="absolute rounded-full blur-3xl animate-driftSlow"
        style={{
          width: 560,
          height: 560,
          top: "-12%",
          right: "-10%",
          background: "radial-gradient(circle, rgba(201,162,75,0.16), transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 480,
          height: 480,
          bottom: "-14%",
          left: "-8%",
          background: "radial-gradient(circle, rgba(124,143,203,0.14), transparent 70%)",
        }}
      />
      <div
        className="absolute rounded-full blur-3xl"
        style={{
          width: 360,
          height: 360,
          top: "45%",
          left: "40%",
          background: "radial-gradient(circle, rgba(180,69,58,0.10), transparent 70%)",
        }}
      />

      {/* Twinkling star field */}
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full animate-twinkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            backgroundColor: s.bright ? "#F4EFE1" : "#C9C3E0",
            boxShadow: s.bright ? "0 0 6px 1px rgba(244,239,225,0.6)" : "none",
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}

      {/* Drifting planets */}
      {PLANETS.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            top: p.top,
            left: p.left,
            animation: `${p.driftName} ${p.driftDuration} ease-in-out infinite`,
          }}
        >
          <div
            className="relative rounded-full"
            style={{
              width: p.size,
              height: p.size,
              background: p.gradient,
              boxShadow: `0 0 ${p.size * 0.7}px ${p.size * 0.18}px ${p.glow}`,
              animation: `galaxySpin ${p.spinDuration} linear infinite`,
            }}
          >
            {p.ring && (
              <div
                className="absolute rounded-full border pointer-events-none"
                style={{
                  width: p.size * 1.9,
                  height: p.size * 0.55,
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%) rotate(-18deg)",
                  borderColor: "rgba(231,205,138,0.55)",
                  borderWidth: 2,
                }}
              />
            )}
          </div>
        </div>
      ))}

      <style>{`
        @keyframes galaxySpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes galaxyDriftA {
          0%   { transform: translate(0, 0); }
          50%  { transform: translate(-6vw, 5vh); }
          100% { transform: translate(0, 0); }
        }
        @keyframes galaxyDriftB {
          0%   { transform: translate(0, 0); }
          50%  { transform: translate(5vw, -6vh); }
          100% { transform: translate(0, 0); }
        }
        @keyframes galaxyDriftC {
          0%   { transform: translate(0, 0); }
          50%  { transform: translate(4vw, 7vh); }
          100% { transform: translate(0, 0); }
        }
        @keyframes galaxyDriftD {
          0%   { transform: translate(0, 0); }
          50%  { transform: translate(-4vw, -4vh); }
          100% { transform: translate(0, 0); }
        }
      `}</style>
    </div>
  );
}
