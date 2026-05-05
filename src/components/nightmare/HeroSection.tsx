"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import gsap from "gsap";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.5 },
          "-=0.2"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/919876543210?text=Hi! I'm interested in your services.", "_blank");
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6a00ff] rounded-full opacity-10 blur-3xl particle" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#ff003c] rounded-full opacity-10 blur-3xl particle" style={{ animationDelay: "2s" }} />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 trust-badge rounded-full px-4 py-2 mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#ff003c]" />
          <span className="text-sm text-gray-300">Trusted by growing brands</span>
        </div>

        {/* Main Title */}
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 glitch"
        >
          <span className="text-white">We don&apos;t build websites.</span>
          <br />
          <span className="text-[#ff003c] glow-text">We build machines</span>
          <br />
          <span className="text-white">that bring you </span>
          <span className="text-[#6a00ff] glow-text-purple">clients.</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto"
        >
          <span className="text-white">SMM Growth</span>
          <span className="text-[#ff003c] mx-2">•</span>
          <span className="text-white">Full Stack Development</span>
          <span className="text-[#ff003c] mx-2">•</span>
          <span className="text-white">Automation</span>
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-[#ff003c] hover:bg-[#ff1a4d] text-white font-bold text-lg px-8 py-6 glow-button group"
          >
            <span>Get Clients Now</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button
            onClick={openWhatsApp}
            size="lg"
            variant="outline"
            className="border-[#6a00ff] text-[#6a00ff] hover:bg-[#6a00ff]/10 font-bold text-lg px-8 py-6 group"
          >
            <MessageCircle className="mr-2 w-5 h-5" />
            <span>Chat on WhatsApp</span>
          </Button>
        </div>

        {/* Stats Preview */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#ff003c] glow-text">300%</div>
            <div className="text-sm text-gray-500 mt-1">Avg. Growth</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#6a00ff] glow-text-purple">5x</div>
            <div className="text-sm text-gray-500 mt-1">Engagement</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#ff003c] glow-text">2x</div>
            <div className="text-sm text-gray-500 mt-1">Conversions</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-[#ff003c] rounded-full" />
        </div>
      </div>
    </section>
  );
}
