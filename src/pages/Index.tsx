import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import TokenInfo from "@/components/TokenInfo";
import HowItWorks from "@/components/HowItWorks";
import Marketplace from "@/components/Marketplace";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <TokenInfo />
      <HowItWorks />
      <Marketplace />
      <Footer />
    </div>
  );
};

export default Index;
