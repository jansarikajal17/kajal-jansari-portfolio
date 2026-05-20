import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import CaseStudyPreview from "@/components/CaseStudyPreview";
import FunFacts from "@/components/FunFacts";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Expertise />
      <CaseStudyPreview />
      <FunFacts />
      <Contact />
      <Footer />
    </main>
  );
}
