// అన్ని కాంటాక్ట్ వివరాలు, లింకులు, ధరలు ఇక్కడ మార్చుకోవచ్చు (edit everything here in one place)
export const siteConfig = {
  brandTelugu: "మిహిరా జ్యోతిష్యం",
  brandEnglish: "Mihira Astrology",
  brandHindi: "वी.एस.पी ज्योतिष",

  // WhatsApp number in international format WITHOUT + or spaces, e.g. 919876543210
  whatsappNumber: "918341914191",
  phoneDisplay: "+91 83419 14191",
  phoneHref: "tel:+918341914191",
  email: "contact@vspastrology.in",
  socials: {
    youtube: "https://youtube.com/@vspastrology",
    instagram: "https://instagram.com/vspastrology",
    facebook: "https://facebook.com/vspastrology",
  },

  // ---- Horoscope report settings ----
  report: {
    // true  = anyone can generate every plan instantly (demo / free marketing mode)
    // false = Premium & Premium+ need the unlockCode (you share it after payment)
    // NOTE: this is a client-side check (not a real paywall). For a real paywall add a payment gateway + server.
    openAccess: true,
    unlockCode: "VPMI2026",
    prices: {
      premium: { price: 500, mrp: 1500 },
      plus: { price: 1000, mrp: 2500 },
    },
  },
};

export const brandName = (lang) =>
  lang === "te" ? siteConfig.brandTelugu : lang === "hi" ? siteConfig.brandHindi : siteConfig.brandEnglish;

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message || "Hello")}`;
}
