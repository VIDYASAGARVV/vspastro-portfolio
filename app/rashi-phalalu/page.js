import RashiApp from "@/components/rashi/RashiApp";
import Footer from "@/components/Footer";

export const metadata = { title: "Weekly & Monthly Rashi Phalalu | VSP Astrology" };

export default function RashiPage() {
  return (
    <main className="min-h-screen bg-transparent">
      <RashiApp />
      <Footer />
    </main>
  );
}
