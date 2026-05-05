"use client";

import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import PricingSection from "./PricingSection";
import ResultsSection from "./ResultsSection";
import HowItWorksSection from "./HowItWorksSection";
import TestimonialsSection from "./TestimonialsSection";
import LeadCaptureSection from "./LeadCaptureSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import LenisProvider from "./LenisProvider";
import CustomCursor from "./CustomCursor";
import ScrollProgress from "./ScrollProgress";
import ParticleField from "./ParticleField";

export default function NightmareWebsite() {
  return (
    <LenisProvider>
      <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
        {/* Custom Cursor - Desktop only */}
        <div className="hidden md:block">
          <CustomCursor />
        </div>
        
        {/* Scroll Progress */}
        <ScrollProgress />
        
        {/* Particle Background */}
        <ParticleField />
        
        {/* Cinematic Grain Overlay */}
        <div className="grain-overlay" />
        
        {/* Main Content */}
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <PricingSection />
          <ResultsSection />
          <HowItWorksSection />
          <TestimonialsSection />
          <LeadCaptureSection />
          <ContactSection />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </LenisProvider>
  );
}
