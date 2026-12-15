"use client";
import { BookOpen, Sparkles, ShieldCheck } from "lucide-react";
import { useSite } from "./LangProvider";
import RasiChart from "./RasiChart";

const ICONS = [BookOpen, Sparkles, ShieldCheck];
export default function About() {
  const { s, f } = useSite(), a = s.about;
  return (
    <section id="about" className="relative bg-elevated/55 backdrop-blur-sm py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8 grid md:grid-cols-[0.85fr_1fr] gap-16 items-center">
        <div className="relative order-2 md:order-1 flex justify-center"><RasiChart size={280} highlight="1" className="opacity-90 max-w-full h-auto" /></div>
        <div className="order-1 md:order-2">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">{a.label}</p>
          <h2 className={`${f.display} text-3xl md:text-4xl text-ivory leading-snug`}>{a.h2a} <span className="text-gold">{a.h2b}</span></h2>
          <p className={`mt-6 ${f.body} text-muted leading-relaxed`}>{a.p}</p>
          <div className="mt-10 space-y-6">
            {a.points.map((p, i) => { const Icon = ICONS[i]; return (
              <div key={p.title} className="flex gap-4">
                <div className="shrink-0 w-11 h-11 rounded-full bg-night border border-gold/40 flex items-center justify-center"><Icon size={18} className="text-gold" strokeWidth={1.8} /></div>
                <div><h3 className={`${f.body} font-semibold text-ivory`}>{p.title}</h3><p className={`${f.body} text-sm text-muted mt-1 leading-relaxed`}>{p.desc}</p></div>
              </div>); })}
          </div>
        </div>
      </div>
    </section>
  );
}
