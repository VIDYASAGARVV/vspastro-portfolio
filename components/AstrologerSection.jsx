"use client";
import BioCard from "./BioCard";
import { useSite } from "./LangProvider";

export default function AstrologerSection() {
  const { s, f } = useSite();
  return (
    <section id="astrologer" className="relative py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6 md:px-8 grid md:grid-cols-[1fr_380px] gap-10 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-4">{s.bio.label}</p>
          <h2 className={`${f.display} text-3xl md:text-4xl text-ivory leading-snug`}>{s.bio.name}</h2>
          <p className={`mt-2 ${f.body} text-gold`}>{s.bio.role}</p>
          <p className={`mt-6 ${f.body} text-muted leading-relaxed text-base`}>{s.bio.text}</p>
        </div>
        <BioCard />
      </div>
    </section>
  );
}
