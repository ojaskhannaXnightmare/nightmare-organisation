"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Globe, Cog, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";
import AnimatedSection from "./AnimatedSection";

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
      // Cards stagger animation
      gsap.fromTo(
        ".service-card",
        { 
          opacity: 0, 
          y: 80, 
          scale: 0.9,
          filter: "blur(10px)"
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Icon animation
      gsap.fromTo(
        ".service-icon",
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: cardsRef.current,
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
      id="services"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />
      
      {/* Decorative blur gradients */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#ff003c]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#6a00ff]/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <TextReveal
            text="What We Build"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            animation="fadeUp"
          />
          <TextReveal
            text="We don't just offer services. We build systems that generate revenue for your business."
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            animation="blur"
            delay={0.3}
          />
        </div>

        {/* Services Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="service-card glow-card p-8 bg-[#12121a] border-[#1a1a25] group cursor-pointer relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${service.color}10, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div
                className="service-icon w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 relative z-10"
                style={{ 
                  background: `linear-gradient(135deg, ${service.color}20, ${service.color}05)`,
                  border: `1px solid ${service.color}30`,
                  boxShadow: `0 0 30px ${service.color}20`,
                }}
              >
                <service.icon className="w-8 h-8 transition-transform duration-500 group-hover:scale-110" style={{ color: service.color }} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10">{service.title}</h3>
              
              {/* Headline */}
              <p className="text-lg font-semibold mb-5 relative z-10" style={{ color: service.color }}>
                {service.headline}
              </p>

              {/* Description */}
              <p className="text-gray-400 mb-8 leading-relaxed relative z-10">
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                {service.features.map((feature, i) => (
                  <span
                    key={i}
                    className="text-xs px-4 py-1.5 rounded-full bg-[#1a1a25] text-gray-400 border border-[#2a2a35] transition-colors duration-300 group-hover:border-[#3a3a45]"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Learn More */}
              <div className="flex items-center text-gray-500 group-hover:text-white transition-all duration-300 relative z-10">
                <span className="text-sm font-medium">Learn More</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
