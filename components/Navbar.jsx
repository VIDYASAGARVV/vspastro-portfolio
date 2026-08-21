"use client";

import { useEffect, useState } from "react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";

const LINKS = [
  { href: "#home", label: "హోమ్" },
  { href: "#about", label: "మా గురించి" },
  { href: "#services", label: "సేవలు" },
  { href: "#reviews", label: "అభిప్రాయాలు" },
  { href: "#footer", label: "సంప్రదించండి" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`hidden md:block fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-night/90 backdrop-blur border-b border-line shadow-gold" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-8 py-4">
        <a href="#home" className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-full border border-gold/70 flex items-center justify-center text-gold font-teluguDisplay text-lg group-hover:bg-gold group-hover:text-night transition-colors p-2">
            VSP
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-teluguDisplay text-lg text-ivory tracking-wide">
              {siteConfig.brandTelugu}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              {siteConfig.brandEnglish}
            </span>
          </span>
        </a>

        <ul className="flex items-center gap-8 font-teluguBody text-sm text-ivory/80">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-gold transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="font-teluguBody text-sm px-5 py-2.5 rounded-full bg-gold text-night font-semibold hover:bg-goldSoft transition-colors shadow-gold"
        >
          సంప్రదించండి
        </a>
      </nav>
    </header>
  );
}
