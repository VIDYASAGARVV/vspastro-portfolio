const SERVICES = [
  {
    house: "1",
    title: "జాతక చక్రం విశ్లేషణ",
    desc: "పుట్టిన తేదీ, సమయం, స్థలం ఆధారంగా సంపూర్ణ జాతక చక్ర పరిశీలన మరియు జీవిత మార్గదర్శకత్వం.",
  },
  {
    house: "7",
    title: "వివాహ పొంతన",
    desc: "గుణ మిలన్, దోష పరిష్కారం సహా వధూవరుల జాతకాల పూర్తి పొంతన విశ్లేషణ.",
  },
  {
    house: "10",
    title: "కెరీర్ & వృత్తి జ్యోతిష్యం",
    desc: "సరైన వృత్తి మార్గం, ఉద్యోగ మార్పులకు అనువైన సమయం గురించి స్పష్టమైన సలహా.",
  },
  {
    house: "2",
    title: "ధన జ్యోతిష్యం",
    desc: "ఆర్థిక స్థిరత్వం, పెట్టుబడులు, రుణ విముక్తికి గ్రహ దశల ఆధారంగా పరిష్కారాలు.",
  },
  {
    house: "4",
    title: "వాస్తు సలహా",
    desc: "గృహ, వ్యాపార స్థలాల వాస్తు దోష నివారణకు ఆచరణ సాధ్యమైన సూచనలు.",
  },
  {
    house: "12",
    title: "ఆధ్యాత్మిక పరిష్కారాలు",
    desc: "పూజలు, పరిహారాలు, ధ్యాన మార్గదర్శకత్వం ద్వారా మానసిక ప్రశాంతత.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-night py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">
            మా సేవలు
          </p>
          <h2 className="font-teluguDisplay text-3xl md:text-4xl text-ivory leading-snug">
            జీవితంలోని <span className="text-gold">12 ఇళ్ళు</span>, ప్రతి దానికీ మార్గదర్శకత్వం
          </h2>
          <p className="mt-4 font-teluguBody text-muted leading-relaxed">
            ప్రతి సేవ జాతక చక్రంలోని సంబంధిత ఇంటి (భావం) ఆధారంగా రూపొందించబడింది.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group relative rounded-2xl border border-line bg-elevated/60 p-7 hover:border-gold/60 transition-colors"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-lg border border-gold/40 bg-night group-hover:bg-gold group-hover:border-gold transition-colors">
                <span className="font-mono text-sm text-gold group-hover:text-night transition-colors">
                  {s.house}వ
                </span>
              </div>
              <h3 className="mt-5 font-teluguBody text-lg font-semibold text-ivory">
                {s.title}
              </h3>
              <p className="mt-2 font-teluguBody text-sm text-muted leading-relaxed">
                {s.desc}
              </p>
              <p className="mt-4 font-mono text-[10px] tracking-widest uppercase text-gold/60">
                భావం {s.house}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
