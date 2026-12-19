"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSite } from "./LangProvider";
import LangSwitcher from "./LangSwitcher";
import { brandName, buildWhatsAppUrl } from "@/lib/site-config";

export default function Navbar() {
  const { s, f, lang } = useSite();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["/#home", s.nav.home], ["/#about", s.nav.about], ["/#services", s.nav.services],
    ["/horoscope", s.nav.horoscope], ["/matching", s.nav.match], ["/rashi-phalalu", s.nav.rashi], ["/#footer", s.nav.contact],
  ];
  const Brand = (
    <Link href="/#home" className="flex items-center gap-3 group">
      <span className={`w-9 h-9 rounded-full border border-gold/70 flex items-center justify-center text-gold ${f.display} text-lg group-hover:bg-gold group-hover:text-night transition-colors`}>V</span>
      <span className="flex flex-col leading-tight">
        <span className={`${f.display} text-base md:text-lg text-ivory tracking-wide`}>{brandName(lang)}</span>
        <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-muted">VSP Astrology</span>
      </span>
    </Link>
  );
  return (
    <header className={`no-print fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "bg-night/90 backdrop-blur border-b border-line shadow-gold" : "bg-night/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-0"}`}>
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-8 py-3 md:py-4">
        {Brand}
        <ul className={`hidden md:flex items-center gap-5 lg:gap-7 ${f.body} text-sm text-ivory/80`}>
          {links.map(([h, l]) => (<li key={h}><Link href={h} className="hover:text-gold transition-colors">{l}</Link></li>))}
        </ul>
        <div className="flex items-center gap-3">
          <LangSwitcher />
          <a href={buildWhatsAppUrl(s.waDefault)} target="_blank" rel="noopener noreferrer"
            className={`hidden md:inline-block ${f.body} text-sm px-5 py-2.5 rounded-full bg-gold text-night font-semibold hover:bg-goldSoft transition-colors shadow-gold`}>{s.nav.contact}</a>
        </div>
      </nav>
    </header>
  );
}
