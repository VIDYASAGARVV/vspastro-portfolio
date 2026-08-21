import { BookOpen, Sparkles, ShieldCheck } from "lucide-react";
import RasiChart from "./RasiChart";

const POINTS = [
  {
    icon: BookOpen,
    title: "వేదాంగ శాస్త్ర పరిజ్ఞానం",
    desc: "పరాశర హోర, జాతక పారిజాతం వంటి ప్రామాణిక గ్రంథాల ఆధారంగా విశ్లేషణ.",
  },
  {
    icon: Sparkles,
    title: "ఖచ్చితమైన అంచనాలు",
    desc: "గ్రహ స్థితులు, దశలు, గోచారం కలిపి పరిశీలించి స్పష్టమైన సలహా.",
  },
  {
    icon: ShieldCheck,
    title: "నమ్మకమైన మార్గదర్శకత్వం",
    desc: "భయపెట్టే జోస్యం కాదు — ఆచరణ సాధ్యమైన, హితమైన పరిష్కారాలు.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative bg-elevated/55 backdrop-blur-sm py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8 grid md:grid-cols-[0.85fr_1fr] gap-16 items-center">
        <div className="relative order-2 md:order-1 flex justify-center">
          <RasiChart size={280} highlight="1" className="opacity-90" />
        </div>

        <div className="order-1 md:order-2">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">
            మా గురించి
          </p>
          <h2 className="font-teluguDisplay text-3xl md:text-4xl text-ivory leading-snug">
            గ్రహాల భాష తెలిసిన <span className="text-gold">గురువు</span>
          </h2>
          <p className="mt-6 font-teluguBody text-muted leading-relaxed">
            VSP జ్యోతిష్యం 2019 నుండి వేలాది కుటుంబాలకు జాతక విశ్లేషణ, వివాహ
            పొంతన, వాస్తు సలహాలు అందిస్తూ వస్తోంది. సాంప్రదాయ వేదాంగ జ్యోతిష్య
            సూత్రాలను ఆధునిక జీవన శైలికి తగినట్టుగా వివరించడం మా ప్రత్యేకత.
            ప్రతి జాతకాన్ని వ్యక్తిగత శ్రద్ధతో, ఓపికగా విశ్లేషించి, అర్థమయ్యే
            భాషలో సలహా ఇవ్వడమే మా లక్ష్యం.
          </p>

          <div className="mt-10 space-y-6">
            {POINTS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4">
                <div className="shrink-0 w-11 h-11 rounded-full bg-night border border-gold/40 flex items-center justify-center">
                  <Icon size={18} className="text-gold" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-teluguBody font-semibold text-ivory">{title}</h3>
                  <p className="font-teluguBody text-sm text-muted mt-1 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}