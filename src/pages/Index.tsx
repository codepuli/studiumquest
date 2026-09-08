import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoSection from "@/components/VideoSection";
import ProductShowcase from "@/components/ProductShowcase";
import TierSelector from "@/components/TierSelector";
import Worksheets from "@/components/Worksheets";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <VideoSection />
      <ProductShowcase />
      <TierSelector />
      <Worksheets />
      <Testimonials />
      <Founder />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Index;
