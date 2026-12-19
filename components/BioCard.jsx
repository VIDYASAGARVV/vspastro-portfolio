"use client";
import { MessageCircle, Phone } from "lucide-react";
import { useSite } from "./LangProvider";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";

export default function BioCard({ className = "" }) {
  const { s, f } = useSite(), b = s.bio;
  return (
    <div className={`rounded-3xl border border-gold/40 bg-elevated/80 backdrop-blur p-6 shadow-gold ${className}`}>
      <div className="flex items-center gap-4">
        {siteConfig.bio.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={siteConfig.bio.photo} alt={b.name} className="w-20 h-20 rounded-full object-cover border-2 border-gold" />
        ) : (
          <div className={`w-20 h-20 rounded-full border-2 border-gold bg-night flex items-center justify-center text-3xl text-gold ${f.display}`}>V</div>
        )}
        <div>
          <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-gold">{b.label}</p>
          <h3 className={`${f.display} text-xl text-ivory mt-1`}>{b.name}</h3>
          <p className={`${f.body} text-xs text-muted mt-0.5`}>{b.role}</p>
        </div>
      </div>
      <p className={`${f.body} text-sm text-ivory/85 leading-relaxed mt-5`}>{b.text}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {b.tags.map((t) => (<span key={t} className={`${f.body} text-xs px-3 py-1 rounded-full border border-line text-gold`}>{t}</span>))}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {b.stats.map(([v, l]) => (<div key={l} className="rounded-xl bg-night/60 border border-line p-3 text-center"><p className="font-display text-xl text-gold">{v}</p><p className={`${f.body} text-[11px] text-muted`}>{l}</p></div>))}
      </div>
      <div className="mt-5 flex flex-col gap-3">
        <a href={buildWhatsAppUrl(b.waMsg)} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white py-3 font-semibold ${f.body} hover:opacity-90`}><MessageCircle size={18} fill="white" strokeWidth={0} />{b.wa}</a>
        <a href={siteConfig.phoneHref} className={`flex items-center justify-center gap-2 rounded-full border border-gold/50 text-ivory py-3 ${f.body} hover:border-gold hover:text-gold`}><Phone size={16} />{b.call} · {siteConfig.phoneDisplay}</a>
      </div>
    </div>
  );
}
