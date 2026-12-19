import FloatingSocial from "@/components/FloatingSocial/FloatingSocial";
import Hero from "@/components/Hero/Hero";
import Services from "@/components/Services/Services";
import About from "@/components/About/About";
import Testimonials from "@/components/Testimonials/Testimonials";
import Gallery from "@/components/Gallery/Gallery";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main>

      <FloatingSocial />

      <Hero />
      <Services />
      <About />
      <Testimonials />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  );
}