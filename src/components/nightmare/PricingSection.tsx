"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star, Zap, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

const smmPlans = [
  {
    name: "Starter",
    price: "₹999",
    period: "/month",
    description: "Perfect for small businesses starting their journey",
    features: [
      "5 Posts per week",
      "Basic engagement",
      "Monthly analytics",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "₹2,999",
    period: "/month",
    description: "For businesses ready to scale their presence",
    features: [
      "10 Posts per week",
      "Advanced engagement strategy",
      "Weekly analytics & reports",
      "Priority support",
      "Hashtag research",
      "Competitor analysis",
    ],
    popular: true,
  },
  {
    name: "Domination",
    price: "₹7,999",
    period: "/month",
    description: "Complete social media domination package",
    features: [
      "Unlimited posts",
      "Viral content strategy",
      "Daily analytics & insights",
      "Dedicated account manager",
      "Influencer collaboration",
      "Paid ad management",
      "Content calendar planning",
    ],
    popular: false,
  },
];

const webPlans = [
  {
    name: "Landing Page",
    price: "₹2,999",
    period: "one-time",
    description: "High-converting single page website",
    features: [
      "1 Page design",
      "Mobile responsive",
      "Contact form",
      "Basic SEO",
      "1 Revision",
    ],
    popular: false,
  },
  {
    name: "Business Website",
    price: "₹4,999",
    period: "starting",
    description: "Professional multi-page business website",
    features: [
      "Up to 5 pages",
      "Mobile responsive",
      "Contact forms",
      "Full SEO setup",
      "3 Revisions",
      "Analytics integration",
      "Speed optimization",
    ],
    popular: true,
  },
  {
    name: "Custom System",
    price: "₹15,000",
    period: "starting",
    description: "Custom web application tailored to your needs",
    features: [
      "Unlimited pages",
      "Custom functionality",
      "Database integration",
      "User authentication",
      "Admin dashboard",
      "API development",
      "Ongoing support",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState<"smm" | "web">("smm");
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards on mount/tab change
      const animateCards = () => {
        gsap.fromTo(
          ".pricing-card",
          { 
            opacity: 0, 
            y: 50, 
            scale: 0.95,
            filter: "blur(5px)"
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
          }
        );
      };

      // Initial animation
      ScrollTrigger.create({
        trigger: cardsContainerRef.current,
        start: "top 80%",
        onEnter: animateCards,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  // Animate cards when tab changes
  useEffect(() => {
    gsap.fromTo(
      ".pricing-card",
      { opacity: 0, y: 30, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }
    );
  }, [activeTab]);

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const plans = activeTab === "smm" ? smmPlans : webPlans;

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ff003c]/5 to-transparent opacity-50" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-[300px] h-[300px] bg-[#ff003c]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-[#6a00ff]/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <TextReveal
            text="Simple, Transparent Pricing"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            animation="fadeUp"
          />
          <TextReveal
            text="No hidden fees. No surprises. Just results."
            className="text-gray-400 text-lg max-w-2xl mx-auto mb-10"
            animation="blur"
            delay={0.2}
          />

          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 urgency-badge rounded-full px-5 py-2.5 mb-10 animate-pulse">
            <Zap className="w-4 h-4 text-white" />
            <span className="text-sm text-white font-semibold">Limited slots available – Act fast!</span>
          </div>

          {/* Tab Switcher */}
          <div className="flex justify-center gap-4 mb-16">
            <button
              onClick={() => setActiveTab("smm")}
              className={`relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 overflow-hidden group ${
                activeTab === "smm"
                  ? "text-white"
                  : "bg-[#1a1a25] text-gray-400 hover:text-white"
              }`}
            >
              {activeTab === "smm" && (
                <span className="absolute inset-0 bg-gradient-to-r from-[#ff003c] to-[#ff1a4d] rounded-xl" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                SMM Plans
              </span>
            </button>
            <button
              onClick={() => setActiveTab("web")}
              className={`relative px-8 py-4 rounded-xl font-semibold transition-all duration-300 overflow-hidden group ${
                activeTab === "web"
                  ? "text-white"
                  : "bg-[#1a1a25] text-gray-400 hover:text-white"
              }`}
            >
              {activeTab === "web" && (
                <span className="absolute inset-0 bg-gradient-to-r from-[#6a00ff] to-[#7a10ff] rounded-xl" />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Web Services
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div ref={cardsContainerRef} className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`pricing-card relative p-8 bg-[#12121a] border-[#1a1a25] transition-all duration-500 hover:-translate-y-3 overflow-hidden ${
                plan.popular ? "border-2 border-[#ff003c]" : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff003c] to-[#6a00ff]" />
              )}
              
              {/* Glow effect for popular */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-b from-[#ff003c]/5 to-transparent pointer-events-none" />
              )}

              {plan.popular && (
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff003c] to-[#ff1a4d] text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                  <Star className="w-3 h-3 fill-white" />
                  MOST POPULAR
                </div>
              )}

              {/* Plan Name */}
              <h3 className={`text-xl font-bold text-white mb-2 ${plan.popular ? "mt-10" : ""}`}>{plan.name}</h3>
              
              {/* Price */}
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-4xl font-bold ${plan.popular ? "text-[#ff003c]" : "text-white"}`}>
                  {plan.price}
                </span>
                <span className="text-gray-500 text-sm">{plan.period}</span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-8">{plan.description}</p>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#ff003c] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToContact}
                className={`w-full font-semibold py-7 text-base transition-all duration-300 ${
                  plan.popular
                    ? "bg-[#ff003c] hover:bg-[#ff1a4d] text-white glow-button"
                    : "bg-[#1a1a25] hover:bg-[#2a2a35] text-white border border-[#2a2a35] hover:border-[#3a3a45]"
                }`}
              >
                Start Now
              </Button>
            </Card>
          ))}
        </div>

        {/* Bottom Text */}
        <p className="text-center text-gray-500 mt-16">
          Need a custom plan?{" "}
          <span 
            className="text-[#ff003c] cursor-pointer hover:text-[#ff1a4d] transition-colors" 
            onClick={scrollToContact}
          >
            Contact us
          </span>{" "}
          for a tailored solution.
        </p>
      </div>
    </section>
  );
}
