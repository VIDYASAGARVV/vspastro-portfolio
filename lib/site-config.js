// అన్ని కాంటాక్ట్ వివరాలు, లింకులు, ధరలు ఇక్కడ మార్చుకోవచ్చు (edit everything here in one place)
export const siteConfig = {
  brandTelugu: "వి.ఎస్.పి జ్యోతిష్యం",
  brandEnglish: "VSP Astrology",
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

  bio: { photo: "", years: 8 }, // photo: put your photo in /public (e.g. "/guruji.jpg"); empty = monogram. Texts are in lib/i18n/site.js (bio)

  // ---- UPI payment for the Marriage Matching report ----
  payment: {
    upiId: "shnkrsgr112@ybl", // <-- CHANGE to your real UPI ID
    payeeName: "VSP Astrology",
    matchPrice: 20, // rupees
    unlockCode: "VSPMATCH", // optional code you can give after verifying a payment screenshot
  },

  // ---- Horoscope report settings ----
  report: {
    // true  = anyone can generate every plan instantly (demo / free marketing mode)
    // false = Premium & Premium+ need the unlockCode (you share it after payment)
    // NOTE: this is a client-side check (not a real paywall). For a real paywall add a payment gateway + server.
    openAccess: true,
    unlockCode: "VSP2026",
    prices: {
      premium: { price: 500, mrp: 1100 },
      plus: { price: 999, mrp: 2199 },
    },
  },
};

export const brandName = (lang) =>
  lang === "te" ? siteConfig.brandTelugu : lang === "hi" ? siteConfig.brandHindi : siteConfig.brandEnglish;

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message || "Hello")}`;
}
