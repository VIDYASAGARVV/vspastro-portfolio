"use client";
import { useSite } from "./LangProvider";

export default function Services() {
  const { s, f } = useSite(), v = s.services;
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">{v.label}</p>
          <h2 className={`${f.display} text-3xl md:text-4xl text-ivory leading-snug`}>{v.h2a} <span className="text-gold">{v.h2b}</span>{v.h2c}</h2>
          <p className={`mt-4 ${f.body} text-muted leading-relaxed`}>{v.p}</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {v.items.map((it) => (
            <div key={it.title} className="group relative rounded-2xl border border-line bg-elevated/60 p-7 hover:border-gold/60 transition-colors">
              <div className="flex items-center justify-center min-w-12 h-12 px-2 rounded-lg border border-gold/40 bg-night group-hover:bg-gold group-hover:border-gold transition-colors w-fit">
                <span className="font-mono text-sm text-gold group-hover:text-night transition-colors">{v.badge.replace("{n}", it.n)}</span>
              </div>
              <h3 className={`mt-5 ${f.body} text-lg font-semibold text-ivory`}>{it.title}</h3>
              <p className={`mt-2 ${f.body} text-sm text-muted leading-relaxed`}>{it.desc}</p>
              <p className="mt-4 font-mono text-[10px] tracking-widest uppercase text-gold/60">{v.house.replace("{n}", it.n)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
