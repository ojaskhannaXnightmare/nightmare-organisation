"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Globe, Cog, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: TrendingUp,
    title: "SMM Growth",
    headline: "Turn Views Into Customers",
    description: "Grow followers, increase engagement, and turn views into customers. We don't just post—we create viral content that converts.",
    features: ["Instagram Growth", "Content Strategy", "Engagement Boost", "Analytics"],
    color: "#ff003c",
  },
  {
    icon: Globe,
    title: "Web Development",
    headline: "Websites That Actually Convert",
    description: "High-converting websites that actually bring leads. Not just pretty pages—but powerful sales machines working 24/7.",
    features: ["Landing Pages", "Business Sites", "E-commerce", "Custom Apps"],
    color: "#6a00ff",
  },
  {
    icon: Cog,
    title: "Automation",
    headline: "Work Less, Earn More",
    description: "Systems that work for you 24/7 so you don't chase clients. Automate your workflows and scale without burnout.",
    features: ["Lead Generation", "Email Automation", "CRM Setup", "Chatbots"],
    color: "#ff003c",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">What We </span>
            <span className="text-[#ff003c] glow-text">Build</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We don&apos;t just offer services. We build systems that generate revenue for your business.
          </p>
        </div>

        {/* Services Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="service-card glow-card p-8 bg-[#12121a] border-[#1a1a25] group cursor-pointer"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)`,
                  border: `1px solid ${service.color}40`,
                }}
              >
                <service.icon className="w-7 h-7" style={{ color: service.color }} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              
              {/* Headline */}
              <p className="text-lg font-semibold mb-4" style={{ color: service.color }}>
                {service.headline}
              </p>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((feature, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-[#1a1a25] text-gray-400 border border-[#2a2a35]"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Learn More */}
              <div className="flex items-center text-gray-500 group-hover:text-white transition-colors">
                <span className="text-sm font-medium">Learn More</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
