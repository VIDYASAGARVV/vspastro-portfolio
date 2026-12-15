import HoroscopeApp from "@/components/report/HoroscopeApp";
import Footer from "@/components/Footer";

export const metadata = { title: "Free Horoscope Report | VSP Astrology" };

export default function HoroscopePage() {
  return (
    <main className="min-h-screen bg-transparent">
      <HoroscopeApp />
      <Footer />
    </main>
  );
}
