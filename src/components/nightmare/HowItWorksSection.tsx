"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Search, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    icon: Search,
    title: "We Analyze Your Business",
    description: "We dive deep into your business, understand your audience, competitors, and create a strategy tailored to your goals.",
    color: "#ff003c",
  },
  {
    number: "02",
    icon: Rocket,
    title: "We Build & Optimize",
    description: "Our team crafts high-converting content, websites, or automation systems designed to bring you consistent leads.",
    color: "#6a00ff",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "You Get Consistent Clients",
    description: "Sit back and watch as your business grows with a steady stream of qualified leads and customers.",
    color: "#ff003c",
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Step cards animation
      gsap.fromTo(
        ".step-card",
        { 
          opacity: 0, 
          x: -80,
          filter: "blur(10px)"
        },
        {
          opacity: 1,
          x: 0,
          filter: "blur(0px)",
          duration: 1,
          stagger: 0.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Step numbers animation
      gsap.fromTo(
        ".step-number",
        { 
          opacity: 0, 
          scale: 0.5,
          y: -30
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate the connecting line
      gsap.fromTo(
        ".connecting-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Icons animation
      gsap.fromTo(
        ".step-icon",
        { 
          scale: 0, 
          rotation: -180 
        },
        {
          scale: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      
      {/* Decorative blur */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-[#6a00ff]/5 rounded-full blur-[100px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-[#ff003c]/5 rounded-full blur-[100px] -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <TextReveal
            text="How It Works"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            animation="fadeUp"
          />
          <TextReveal
            text="Three simple steps to transform your business and start getting consistent clients."
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            animation="blur"
            delay={0.2}
          />
        </div>

        {/* Steps */}
        <div className="steps-container relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 connecting-line origin-left" style={{ transform: "translateY(-50%)" }}>
            <div className="h-full bg-gradient-to-r from-[#ff003c] via-[#6a00ff] to-[#ff003c]" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-16">
            {steps.map((step, index) => (
              <div key={index} className="step-card relative group">
                {/* Step Number */}
                <div
                  className="step-number text-7xl sm:text-8xl font-black mb-6 transition-transform duration-500 group-hover:scale-110"
                  style={{ 
                    background: `linear-gradient(135deg, ${step.color}, ${step.color}60)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textShadow: `0 0 40px ${step.color}30`,
                  }}
                >
                  {step.number}
                </div>

                {/* Card */}
                <Card className="glow-card p-8 bg-[#12121a] border-[#1a1a25] relative overflow-hidden">
                  {/* Hover gradient */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${step.color}10, transparent 70%)`,
                    }}
                  />

                  {/* Icon */}
                  <div
                    className="step-icon w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 transition-transform duration-500 group-hover:scale-110"
                    style={{ 
                      background: `linear-gradient(135deg, ${step.color}20, ${step.color}05)`,
                      border: `1px solid ${step.color}30`,
                      boxShadow: `0 0 30px ${step.color}15`,
                    }}
                  >
                    <step.icon className="w-8 h-8" style={{ color: step.color }} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4 relative z-10">{step.title}</h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed relative z-10">{step.description}</p>

                  {/* Arrow indicator */}
                  {index < 2 && (
                    <div className="hidden lg:flex absolute -right-8 top-1/2 -translate-y-1/2 text-gray-600 group-hover:text-[#ff003c] transition-colors">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
