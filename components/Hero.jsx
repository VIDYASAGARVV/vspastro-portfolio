"use client";
import Link from "next/link";
import { MessageCircle, Sparkles } from "lucide-react";
import { useSite } from "./LangProvider";
import { buildWhatsAppUrl } from "@/lib/site-config";
import RasiChart from "./RasiChart";

export default function Hero() {
  const { s, f } = useSite(), h = s.hero;
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pt-24 pb-16 md:pt-28 overflow-hidden">
      <div className="relative max-w-6xl mx-auto w-full px-6 md:px-8 grid md:grid-cols-2 gap-14 items-center">
        <div className="animate-riseIn">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-5">{s.brandSub}</p>
          <h1 className={`${f.display} text-4xl sm:text-5xl md:text-6xl leading-[1.15] text-ivory`}>
            {h.h1a}<br />{h.h1b} <span className="text-gold">{h.h1c}</span>
          </h1>
          <p className={`mt-6 ${f.body} text-base md:text-lg text-muted max-w-md leading-relaxed`}>{h.p}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/horoscope" className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-night ${f.body} font-semibold hover:bg-goldSoft transition-colors shadow-gold`}>
              <Sparkles size={18} strokeWidth={2.2} />{h.free}
            </Link>
            <a href={buildWhatsAppUrl(s.waDefault)} target="_blank" rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-gold/50 text-ivory ${f.body} hover:border-gold hover:text-gold transition-colors`}>
              <MessageCircle size={18} strokeWidth={2.2} />{h.wa}
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 md:gap-8">
            {h.stats.map(([v, l], i) => (
              <div key={l} className="flex items-center gap-6 md:gap-8">
                {i > 0 && <div className="w-px h-10 bg-line -ml-6 md:-ml-8 mr-0" />}
                <div><p className="font-display text-2xl text-gold font-semibold">{v}</p><p className={`${f.body} text-xs text-muted mt-0.5`}>{l}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex justify-center md:justify-end animate-riseIn [animation-delay:150ms]">
          <div className="absolute inset-0 flex items-center justify-center"><div className="w-[85%] aspect-square rounded-full border border-gold/20 animate-driftSlow" /></div>
          <RasiChart size={340} className="relative max-w-full h-auto drop-shadow-[0_0_40px_rgba(201,162,75,0.15)]" />
        </div>
      </div>
    </section>
  );
}
