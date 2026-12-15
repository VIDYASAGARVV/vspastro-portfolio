import { Fraunces, Inter, Noto_Sans_Telugu, Tiro_Telugu, Noto_Sans_Devanagari, Tiro_Devanagari_Hindi, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import Navbar from "@/components/Navbar";
import MobileBottomNav from "@/components/MobileBottomNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import GalaxyBackground from "@/components/GalaxyBackground";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const notoTelugu = Noto_Sans_Telugu({ subsets: ["telugu", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-noto-telugu", display: "swap" });
const tiroTelugu = Tiro_Telugu({ subsets: ["telugu"], weight: ["400"], variable: "--font-tiro-telugu", display: "swap" });
const notoDeva = Noto_Sans_Devanagari({ subsets: ["devanagari", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-noto-deva", display: "swap" });
const tiroHindi = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: ["400"], variable: "--font-tiro-hindi", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-jetbrains", display: "swap" });

export const metadata = {
  title: "VSP జ్యోతిష్యం | VSP Astrology – Free Horoscope, Janma Kundali",
  description: "Vedic astrology: free horoscope report (Telugu, English, Hindi), baby horoscope with Balarishta analysis, marriage matching and Vastu advice.",
};
export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  const vars = [fraunces, inter, notoTelugu, tiroTelugu, notoDeva, tiroHindi, jetbrains].map((f) => f.variable).join(" ");
  return (
    <html lang="te" className={vars}>
      <body className="font-teluguBody antialiased overflow-x-hidden relative">
        <LangProvider>
          <GalaxyBackground />
          <Navbar />
          {children}
          <WhatsAppFloat />
          <MobileBottomNav />
        </LangProvider>
      </body>
    </html>
  );
}
