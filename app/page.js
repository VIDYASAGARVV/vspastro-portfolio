import Hero from "@/components/Hero";
import About from "@/components/About";
import Tools from "@/components/Tools";
import AstrologerSection from "@/components/AstrologerSection";
import Services from "@/components/Services";
import Plans from "@/components/Plans";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <Hero />
      <Tools />
      <About />
      <AstrologerSection />
      <Services />
      <Plans />
      <Reviews />
      <Footer />
    </main>
  );
}
