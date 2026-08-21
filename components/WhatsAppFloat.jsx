"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

export default function WhatsAppFloat() {
  const handleClick = () => {
    // URL trigger: opens WhatsApp chat (app on mobile, WhatsApp Web on desktop)
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
  };

  return (
    <button
      onClick={handleClick}
      aria-label="WhatsApp లో సంప్రదించండి"
      className="fixed right-5 bottom-24 md:bottom-7 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] hover:scale-105 active:scale-95 transition-transform"
    >
      <MessageCircle size={26} fill="white" className="text-[#25D366]" strokeWidth={0} />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
    </button>
  );
}
