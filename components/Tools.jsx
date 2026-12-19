"use client";
import Link from "next/link";
import { Sparkles, HeartHandshake, CalendarDays, ArrowRight } from "lucide-react";
import { useSite } from "./LangProvider";
import { siteConfig } from "@/lib/site-config";

const ICONS = [Sparkles, HeartHandshake, CalendarDays];
export default function Tools() {
  const { s, f } = useSite(), tl = s.tools;
  return (
    <section id="tools" className="relative py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4 text-center">{tl.label}</p>
        <h2 className={`${f.display} text-3xl md:text-4xl text-ivory text-center`}>{tl.h2a} <span className="text-gold">{tl.h2b}</span></h2>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {tl.items.map((it, i) => { const Icon = ICONS[i]; return (
            <Link key={it.href} href={it.href} className="group rounded-2xl border border-line bg-elevated/60 p-7 hover:border-gold/60 transition-colors flex flex-col">
              <div className="w-12 h-12 rounded-full border border-gold/40 bg-night flex items-center justify-center group-hover:bg-gold transition-colors"><Icon size={20} className="text-gold group-hover:text-night" /></div>
              <h3 className={`mt-5 ${f.body} text-lg font-semibold text-ivory`}>{it.title}</h3>
              <p className={`mt-2 ${f.body} text-sm text-muted leading-relaxed flex-1`}>{it.desc.replace("{n}", siteConfig.payment.matchPrice)}</p>
              <span className={`mt-5 inline-flex items-center gap-2 ${f.body} text-sm text-gold`}>{it.cta}<ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" /></span>
            </Link>); })}
        </div>
      </div>
    </section>
  );
}
