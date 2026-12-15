import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Plans from "@/components/Plans";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <Hero />
      <About />
      <Services />
      <Plans />
      <Reviews />
      <Footer />
    </main>
  );
}
