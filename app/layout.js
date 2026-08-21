import { Fraunces, Inter, Noto_Sans_Telugu, Tiro_Telugu, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import MobileBottomNav from "@/components/MobileBottomNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import GalaxyBackground from "@/components/GalaxyBackground";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-telugu",
  display: "swap",
});

const tiroTelugu = Tiro_Telugu({
  subsets: ["telugu"],
  weight: ["400"],
  variable: "--font-tiro-telugu",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "VSP జ్యోతిష్యం | VSP Astrology",
  description:
    "వేదాంగ జ్యోతిష్యం, జాతక చక్రం, వివాహ పొంతన, వాస్తు సలహాలు — నమ్మకమైన మార్గదర్శకత్వం VSP జ్యోతిష్యం నుండి.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="te" className={`${fraunces.variable} ${inter.variable} ${notoTelugu.variable} ${tiroTelugu.variable} ${jetbrains.variable}`}>
      <body className="font-teluguBody antialiased overflow-x-hidden relative">
        <GalaxyBackground />
        {children}
        <WhatsAppFloat />
        <MobileBottomNav />
      </body>
    </html>
  );
}