"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import { useSite } from "./LangProvider";
import { getPack } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export default function Plans() {
  const { s, f, lang } = useSite(), ui = getPack(lang).ui, P = siteConfig.report.prices;
  const off = (p) => Math.floor((1 - p.price / p.mrp) * 100);
  const tiers = [
    { id: "basic", tone: "border-orange-300/50 bg-orange-100/5", btn: "bg-orange-500 text-white hover:bg-orange-400", feats: [0], pages: 10 },
    { id: "premium", tone: "border-emerald-300/50 bg-emerald-100/5", btn: "bg-emerald-500 text-white hover:bg-emerald-400", feats: [0, 1, 2, 3, 4, 5], pages: 30, price: P.premium },
    { id: "plus", tone: "border-sky-300/60 bg-sky-100/5", btn: "bg-sky-500 text-white hover:bg-sky-400", feats: [0, 1, 2, 3, 4, 5, 6], pages: 50, price: P.plus },
  ];
  return (
    <section id="plans" className="relative py-24 md:py-32 bg-elevated/55 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">{s.plansLabel}</p>
          <h2 className={`${f.display} text-3xl md:text-4xl text-ivory leading-snug`}>{ui.planHead}</h2>
          <p className={`mt-4 ${f.body} text-muted`}>{ui.planSub}</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div key={t.id} className={`rounded-2xl border ${t.tone} p-7 flex flex-col`}>
              <div className="text-center min-h-[96px] flex flex-col justify-center">
                {t.price ? (<>
                  <p className="text-muted line-through text-sm">Rs. {t.price.mrp}</p>
                  <p className="text-red-400 text-xs font-semibold">({ui.off.replace("{n}", off(t.price))})</p>
                  <p className="font-display text-4xl text-ivory mt-1">Rs. {t.price.price}</p>
                </>) : (<p className={`${f.display} text-3xl text-ivory`}>{ui.plans.basic.price}</p>)}
              </div>
              <h3 className={`mt-4 text-center ${f.body} font-semibold text-gold`}>{ui.plans[t.id].name} · {t.pages}+ {ui.pages}</h3>
              <Link href={`/horoscope?plan=${t.id}`} className={`mt-5 block text-center rounded-xl py-3 font-semibold ${f.body} transition-colors ${t.btn}`}>{ui.plans[t.id].cta}</Link>
              <ul className="mt-6 space-y-3 flex-1">
                {t.feats.map((i) => (
                  <li key={i} className={`flex gap-3 ${f.body} text-sm text-ivory/90`}><Check size={16} className="text-gold shrink-0 mt-0.5" />{ui.features[i]}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
