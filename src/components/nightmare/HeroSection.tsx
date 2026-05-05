"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Sparkles, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParallaxLayer from "./ParallaxLayer";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Title animation with scale and glitch
      tl.fromTo(
        ".hero-title-line",
        { opacity: 0, y: 80, scale: 0.9, filter: "blur(10px)" },
        { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.15 }
      );

      // Subtitle with staggered word reveal
      tl.fromTo(
        ".hero-subtitle-word",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
        "-=0.6"
      );

      // CTA buttons
      tl.fromTo(
        ".hero-cta",
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1 },
        "-=0.3"
      );

      // Badge
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5 },
        "-=0.3"
      );

      // Stats with counter effect
      tl.fromTo(
        ".hero-stat",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
        "-=0.2"
      );

      // Scroll indicator
      gsap.fromTo(
        ".scroll-indicator",
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 2 }
      );

      // Parallax effect on scroll
      gsap.to(".hero-content", {
        y: -100,
        opacity: 0.5,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Background orbs parallax
      gsap.to(".bg-orb-1", {
        y: -200,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to(".bg-orb-2", {
        y: -150,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle Background - rendered by parent */}
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs with parallax */}
        <ParallaxLayer speed={-0.3}>
          <div className="bg-orb-1 absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#6a00ff] rounded-full opacity-[0.07] blur-[100px]" />
        </ParallaxLayer>
        <ParallaxLayer speed={-0.2}>
          <div className="bg-orb-2 absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#ff003c] rounded-full opacity-[0.07] blur-[100px]" />
        </ParallaxLayer>
        <ParallaxLayer speed={-0.4}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#ff003c]/5 to-[#6a00ff]/5 rounded-full blur-[80px]" />
        </ParallaxLayer>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Large Background Text */}
        <ParallaxLayer speed={-0.5}>
          <div className="parallax-bg-text top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 glitch-flicker">
            NIGHTMARE
          </div>
        </ParallaxLayer>
      </div>

      {/* Content */}
      <div className="hero-content relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 trust-badge rounded-full px-5 py-2.5 mb-10"
        >
          <Sparkles className="w-4 h-4 text-[#ff003c]" />
          <span className="text-sm text-gray-300 font-medium">Trusted by growing brands</span>
        </div>

        {/* Main Title */}
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] mb-8"
        >
          <span className="hero-title-line block text-white">We don&apos;t build websites.</span>
          <span className="hero-title-line block mt-2">
            <span className="text-[#ff003c] glow-text glitch-flicker">We build machines</span>
          </span>
          <span className="hero-title-line block mt-2 text-white">
            that bring you{" "}
            <span className="text-[#6a00ff] glow-text-purple">clients.</span>
          </span>
        </h1>

        {/* Subtitle with word animation */}
        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto flex flex-wrap justify-center gap-x-3 gap-y-1"
        >
          {["SMM Growth", "Full Stack Development", "Automation"].map((word, index) => (
            <span key={index} className="hero-subtitle-word">
              {index > 0 && <span className="text-[#ff003c] mx-1">•</span>}
              <span className="text-white font-medium">{word}</span>
            </span>
          ))}
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="hero-cta bg-[#ff003c] hover:bg-[#ff1a4d] text-white font-bold text-lg px-10 py-7 glow-button group"
          >
            <span>Get Clients Now</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button
            onClick={openWhatsApp}
            size="lg"
            variant="outline"
            className="hero-cta border-2 border-[#6a00ff] text-[#6a00ff] hover:bg-[#6a00ff]/10 font-bold text-lg px-10 py-7 group"
          >
            <MessageCircle className="mr-2 w-5 h-5" />
            <span>Chat on WhatsApp</span>
          </Button>
        </div>

        {/* Stats Preview */}
        <div ref={statsRef} className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="hero-stat text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#ff003c] glow-text">+300%</div>
            <div className="text-sm text-gray-500 mt-2">Avg. Growth</div>
          </div>
          <div className="hero-stat text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#6a00ff] glow-text-purple">5x</div>
            <div className="text-sm text-gray-500 mt-2">Engagement</div>
          </div>
          <div className="hero-stat text-center">
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#ff003c] glow-text">2x</div>
            <div className="text-sm text-gray-500 mt-2">Conversions</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll</span>
        <ChevronDown className="w-5 h-5 text-[#ff003c] animate-bounce" />
      </div>
    </section>
  );
}
