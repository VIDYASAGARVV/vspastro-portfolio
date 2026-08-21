import { Phone, MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/lib/site-config";
import RasiChart from "./RasiChart";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 md:pt-28 overflow-hidden bg-night"
    >
      {/* Ambient star field */}
      <div className="absolute inset-0 star-field opacity-40" />
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-vermilion/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto w-full px-6 md:px-8 grid md:grid-cols-2 gap-14 items-center">
        <div className="animate-riseIn">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-5">
            {siteConfig.tagline}
          </p>
          <h1 className="font-teluguDisplay text-4xl sm:text-5xl md:text-6xl leading-[1.15] text-ivory">
            మీ జాతకంలో
            <br />
            దాగిన <span className="text-gold">సమాధానాలు</span>
          </h1>
          <p className="mt-6 font-teluguBody text-base md:text-lg text-muted max-w-md leading-relaxed">
            6+ సంవత్సరాల అనుభవంతో, వేదాంగ జ్యోతిష్య శాస్త్ర ప్రకారం ఖచ్చితమైన
            జాతక విశ్లేషణ, వివాహ పొంతన, వాస్తు సలహాలు — మీ జీవితంలోని ప్రతి
            ప్రశ్నకు నమ్మకమైన మార్గదర్శకత్వం.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gold text-night font-teluguBody font-semibold hover:bg-goldSoft transition-colors shadow-gold"
            >
              <MessageCircle size={18} strokeWidth={2.2} />
              WhatsApp లో సంప్రదించండి
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-gold/50 text-ivory font-teluguBody hover:border-gold hover:text-gold transition-colors"
            >
              <Phone size={18} strokeWidth={2.2} />
              కాల్ చేయండి
            </a>
          </div>

          <div className="mt-10 flex items-center gap-8">
            <Stat value="6+" label="సంవత్సరాల అనుభవం" />
            <div className="w-px h-10 bg-line" />
            <Stat value="500+" label="సంతృప్త క్లయింట్లు" />
            <div className="w-px h-10 bg-line" />
            <Stat value="12" label="రాశి విశ్లేషణలు" />
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end animate-riseIn [animation-delay:150ms]">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[85%] aspect-square rounded-full border border-gold/20 animate-driftSlow" />
          </div>
          <RasiChart size={340} className="relative drop-shadow-[0_0_40px_rgba(201,162,75,0.15)]" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display text-2xl text-gold font-semibold">{value}</p>
      <p className="font-teluguBody text-xs text-muted mt-0.5">{label}</p>
    </div>
  );
}
