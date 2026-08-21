import { Phone, Mail, MapPin, Youtube, Instagram, Facebook } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer id="footer" className="relative bg-night/70 backdrop-blur-sm border-t border-line pt-16 pb-28 md:pb-10">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full border border-gold/70 flex items-center justify-center text-gold font-teluguDisplay text-lg">
                VSP
              </span>
              <span className="font-teluguDisplay text-lg text-ivory">
                {siteConfig.brandTelugu}
              </span>
            </div>
            <p className="mt-4 font-teluguBody text-sm text-muted leading-relaxed max-w-sm">
              వేదాంగ జ్యోతిష్య శాస్త్ర ప్రకారం జాతక విశ్లేషణ, వివాహ పొంతన,
              వాస్తు సలహాలు — నమ్మకమైన మార్గదర్శకత్వం కోసం మమ్మల్ని సంప్రదించండి.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <SocialIcon href={siteConfig.socials.youtube} Icon={Youtube} />
              <SocialIcon href={siteConfig.socials.instagram} Icon={Instagram} />
              <SocialIcon href={siteConfig.socials.facebook} Icon={Facebook} />
            </div>
          </div>

          <div>
            <h4 className="font-teluguBody text-sm font-semibold text-ivory mb-4">
              త్వరిత లింకులు
            </h4>
            <ul className="space-y-2.5 font-teluguBody text-sm text-muted">
              <li><a href="#home" className="hover:text-gold transition-colors">హోమ్</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">మా గురించి</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">సేవలు</a></li>
              <li><a href="#reviews" className="hover:text-gold transition-colors">అభిప్రాయాలు</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-teluguBody text-sm font-semibold text-ivory mb-4">
              సంప్రదించండి
            </h4>
            <ul className="space-y-3 font-teluguBody text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-gold shrink-0" />
                <a href={siteConfig.phoneHref} className="hover:text-gold transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-gold shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-gold shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-12" />

        <p className="mt-6 font-mono text-[11px] text-muted text-center">
          © {new Date().getFullYear()} {siteConfig.brandEnglish}. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.
        </p>
      </div>
    </footer>
  );
}

function SocialIcon({ href, Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-colors"
    >
      <Icon size={15} />
    </a>
  );
}