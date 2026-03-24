
import { BackgroundGrid } from "@/components/landing/BackgroundGrid";
import { Hero } from "@/components/landing/Hero";
import { LiveFeed } from "@/components/landing/LiveFeed";
import { DemoCard } from "@/components/landing/DemoCard";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { Spotlight } from "../components/landing/SpotLight";


export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Spotlight />
      <BackgroundGrid />
      <Hero />
      <LiveFeed />
      <DemoCard />
      <CTA />
      <Footer />
    </div>
  );
}
