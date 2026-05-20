import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: 80 }}>
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
