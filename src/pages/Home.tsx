import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NicheFocus from "@/components/NicheFocus";
import Solutions from "@/components/Solutions";
import WhyChooseUs from "@/components/WhyChooseUs";
import Taxes from "@/components/Taxes";
import Impuestos from "@/components/Impuestos";
import Testimonials from "@/components/Testimonials";
import Plans from "@/components/Plans";
import Diagnostic from "@/components/Diagnostic";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <NicheFocus />
      <Solutions />
      <WhyChooseUs />
      <Diagnostic />
      <Impuestos />
      <Taxes />
      <Testimonials />
      <Plans />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
