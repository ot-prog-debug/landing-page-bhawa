import { BrandStory } from "@/components/BrandStory";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { ProductSection } from "@/components/ProductSection";
import { SizeGuide } from "@/components/SizeGuide";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <ProductSection />
        <SizeGuide />
        <BrandStory />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
