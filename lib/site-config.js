// అన్ని కాంటాక్ట్ వివరాలు, లింకులు ఇక్కడ మార్చుకోవచ్చు (edit everything here in one place)

export const siteConfig = {
  brandTelugu: "వి.ఎస్.పి జ్యోతిష్యం",
  brandEnglish: "VSP Astrology",
  tagline: "వేదాంగ జ్యోతిష్యం • పంచాంగం • వాస్తు",

  // WhatsApp number in international format WITHOUT + or spaces, e.g. 919876543210
  whatsappNumber: "918341914191",
  whatsappDefaultMessage:
    "నమస్కారం VSP జ్యోతిష్యం, నాకు జాతక చక్రం గురించి వివరాలు కావాలి.",

  phoneDisplay: "+91 83419 14191",
  phoneHref: "tel:+918341914191",

  email: "contact@vspastrology.in",

  address: "హైదరాబాద్, తెలంగాణ, భారతదేశం",

  socials: {
    youtube: "https://youtube.com/@vspastrology",
    instagram: "https://instagram.com/vspastrology",
    facebook: "https://facebook.com/vspastrology",
  },
};

export function buildWhatsAppUrl(customMessage) {
  const message = encodeURIComponent(
    customMessage || siteConfig.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}
