"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Search, Rocket, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
      gsap.fromTo(
        ".step-card",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 80%",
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
          scrollTrigger: {
            trigger: ".steps-container",
            start: "top 70%",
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
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">How It </span>
            <span className="text-[#6a00ff] glow-text-purple">Works</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Three simple steps to transform your business and start getting consistent clients.
          </p>
        </div>

        {/* Steps */}
        <div className="steps-container relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#ff003c] via-[#6a00ff] to-[#ff003c] connecting-line origin-left" style={{ transform: "translateY(-50%" }} />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="step-card relative">
                {/* Step Number */}
                <div
                  className="step-number text-6xl sm:text-7xl font-bold mb-4"
                  style={{ 
                    background: `linear-gradient(135deg, ${step.color}, ${step.color}80)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {step.number}
                </div>

                {/* Card */}
                <Card className="glow-card p-8 bg-[#12121a] border-[#1a1a25]">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                    style={{ 
                      background: `linear-gradient(135deg, ${step.color}20, ${step.color}10)`,
                      border: `1px solid ${step.color}40`,
                    }}
                  >
                    <step.icon className="w-7 h-7" style={{ color: step.color }} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
