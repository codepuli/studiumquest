import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import TierSelector from "@/components/TierSelector";
import RegistrationForm from "@/components/RegistrationForm";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <TierSelector />
      <RegistrationForm />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Index;
