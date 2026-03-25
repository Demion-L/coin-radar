
import "@/components/landing/styles/index.css";
import Ticker from "@/components/landing/Ticker";
import Navigation from "@/components/landing/Navigation";
import HeroSection from "@/components/landing/HeroSection";
import InsightCardsSection from "@/components/landing/InsightCardsSection";
import AIDemoSection from "@/components/landing/AIDemoSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import MouseSpotlight from "@/components/landing/MouseSpotlight";

export default function WhaleIntelligenceLanding() {

  return (
    <div className="min-h-screen bg-[#060608] text-white font-display overflow-x-hidden">
      
      {/* Mouse spotlight effect */}
      <MouseSpotlight />

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-ambient" />

      {/* Scan line */}
      <div className="fixed left-0 right-0 h-px pointer-events-none z-0 bg-scan-line animate-scan" />

      <Navigation />

      <div className="pt-[60px] relative z-10">
        <Ticker />
      </div>
      <HeroSection />
      <InsightCardsSection />

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="h-px bg-divider" />
      </div>

      <AIDemoSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}

