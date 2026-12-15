"use client";
import Link from "next/link";
import { Phone, Mail, MapPin, Youtube, Instagram, Facebook } from "lucide-react";
import { useSite } from "./LangProvider";
import { siteConfig, brandName } from "@/lib/site-config";

const Social = ({ href, Icon }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-colors"><Icon size={15} /></a>
);

export default function Footer() {
  const { s, f, lang } = useSite(), ft = s.footer;
  return (
    <footer id="footer" className="no-print relative bg-night/70 backdrop-blur-sm border-t border-line pt-16 pb-28 md:pb-10">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-3">
              <span className={`w-9 h-9 rounded-full border border-gold/70 flex items-center justify-center text-gold ${f.display} text-lg`}>V</span>
              <span className={`${f.display} text-lg text-ivory`}>{brandName(lang)}</span>
            </div>
            <p className={`mt-4 ${f.body} text-sm text-muted leading-relaxed max-w-sm`}>{ft.desc}</p>
            <div className="mt-5 flex items-center gap-3">
              <Social href={siteConfig.socials.youtube} Icon={Youtube} /><Social href={siteConfig.socials.instagram} Icon={Instagram} /><Social href={siteConfig.socials.facebook} Icon={Facebook} />
            </div>
          </div>
          <div>
            <h4 className={`${f.body} text-sm font-semibold text-ivory mb-4`}>{ft.quick}</h4>
            <ul className={`space-y-2.5 ${f.body} text-sm text-muted`}>
              {[["/#home", s.nav.home], ["/#about", s.nav.about], ["/#services", s.nav.services], ["/horoscope", s.nav.horoscope], ["/#reviews", s.nav.reviews]].map(([h, l]) => (
                <li key={h}><Link href={h} className="hover:text-gold transition-colors">{l}</Link></li>))}
            </ul>
          </div>
          <div>
            <h4 className={`${f.body} text-sm font-semibold text-ivory mb-4`}>{ft.contact}</h4>
            <ul className={`space-y-3 ${f.body} text-sm text-muted`}>
              <li className="flex items-center gap-2.5"><Phone size={15} className="text-gold shrink-0" /><a href={siteConfig.phoneHref} className="hover:text-gold">{siteConfig.phoneDisplay}</a></li>
              <li className="flex items-center gap-2.5"><Mail size={15} className="text-gold shrink-0" /><a href={`mailto:${siteConfig.email}`} className="hover:text-gold">{siteConfig.email}</a></li>
              <li className="flex items-start gap-2.5"><MapPin size={15} className="text-gold shrink-0 mt-0.5" /><span>{ft.address}</span></li>
            </ul>
          </div>
        </div>
        <div className="hairline mt-12" />
        <p className="mt-6 font-mono text-[11px] text-muted text-center">© {new Date().getFullYear()} {siteConfig.brandEnglish}. {ft.rights}</p>
      </div>
    </footer>
  );
}
