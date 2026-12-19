import MatchApp from "@/components/match/MatchApp";
import Footer from "@/components/Footer";

export const metadata = { title: "Marriage Matching (Vivaha Ponthana) | VSP Astrology" };

export default function MatchingPage() {
  return (
    <main className="min-h-screen bg-transparent">
      <MatchApp />
      <Footer />
    </main>
  );
}
