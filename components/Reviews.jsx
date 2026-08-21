import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "రమేష్ కుమార్",
    place: "హైదరాబాద్",
    rating: 5,
    text: "నా వివాహ పొంతన గురించి చాలా స్పష్టంగా వివరించారు. దోష పరిష్కారం కూడా సూచించారు. చాలా సంతృప్తిగా అనిపించింది.",
  },
  {
    name: "లక్ష్మి ప్రసన్న",
    place: "విజయవాడ",
    rating: 5,
    text: "కెరీర్ మార్పు గురించి సందిగ్ధంలో ఉన్నప్పుడు సరైన సమయం, దిశ చెప్పారు. ఇప్పుడు కొత్త ఉద్యోగంలో బాగా స్థిరపడ్డాను.",
  },
  {
    name: "సురేష్ రెడ్డి",
    place: "వరంగల్",
    rating: 5,
    text: "వాస్తు సలహా తీసుకున్న తర్వాత ఇంట్లో వాతావరణం చాలా మారింది. వివరణ చాలా ఓపికగా, అర్థమయ్యేలా ఇచ్చారు.",
  },
  {
    name: "అనూరాధ",
    place: "గుంటూరు",
    rating: 4,
    text: "జాతక చక్రం విశ్లేషణ చాలా వివరంగా జరిగింది. WhatsApp లో వెంటనే స్పందించడం నచ్చింది.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative bg-elevated py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">
            క్లయింట్ అభిప్రాయాలు
          </p>
          <h2 className="font-teluguDisplay text-3xl md:text-4xl text-ivory leading-snug">
            వందలాది మంది <span className="text-gold">నమ్మకం</span>
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="relative rounded-2xl border border-line bg-night/60 p-7"
            >
              <Quote className="text-gold/30" size={28} strokeWidth={1.5} />
              <p className="mt-3 font-teluguBody text-ivory/90 leading-relaxed">
                {r.text}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="font-teluguBody font-semibold text-ivory text-sm">
                    {r.name}
                  </p>
                  <p className="font-mono text-[11px] text-muted mt-0.5">{r.place}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < r.rating ? "fill-gold text-gold" : "text-line"}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
