
import "./globals.css";

import { LangProvider } from "@/components/LangProvider";
import Navbar from "@/components/Navbar";
import MobileBottomNav from "@/components/MobileBottomNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import GalaxyBackground from "@/components/GalaxyBackground";

export const metadata = {
  title: "VSP జ్యోతిష్యం | VSP Astrology – Free Horoscope, Janma Kundali",
  description:
    "Vedic astrology: free horoscope report (Telugu, English, Hindi), baby horoscope with Balarishta analysis, marriage matching and Vastu advice.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="te">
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
