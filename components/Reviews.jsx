"use client";
import { Star, Quote } from "lucide-react";
import { useSite } from "./LangProvider";

export default function Reviews() {
  const { s, f } = useSite(), r = s.reviews;
  return (
    <section id="reviews" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">{r.label}</p>
          <h2 className={`${f.display} text-3xl md:text-4xl text-ivory leading-snug`}>{r.h2a} <span className="text-gold">{r.h2b}</span></h2>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {r.items.map((it) => (
            <div key={it.name} className="relative rounded-2xl border border-line bg-night/60 p-7">
              <Quote className="text-gold/30" size={28} strokeWidth={1.5} />
              <p className={`mt-3 ${f.body} text-ivory/90 leading-relaxed`}>{it.text}</p>
              <div className="mt-5 flex items-center justify-between">
                <div><p className={`${f.body} font-semibold text-ivory text-sm`}>{it.name}</p><p className="font-mono text-[11px] text-muted mt-0.5">{it.place}</p></div>
                <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => (<Star key={i} size={14} className={i < it.rating ? "fill-gold text-gold" : "text-line"} />))}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
