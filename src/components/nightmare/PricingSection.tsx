"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star, Zap } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pricing-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".pricing-grid",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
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
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ff003c]/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Simple, </span>
            <span className="text-[#ff003c] glow-text">Transparent</span>
            <span className="text-white"> Pricing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            No hidden fees. No surprises. Just results.
          </p>

          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-2 urgency-badge rounded-full px-4 py-2 mb-8">
            <Zap className="w-4 h-4 text-white" />
            <span className="text-sm text-white font-semibold">Limited slots available – Act fast!</span>
          </div>

          {/* Tab Switcher */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => setActiveTab("smm")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "smm"
                  ? "bg-[#ff003c] text-white"
                  : "bg-[#1a1a25] text-gray-400 hover:text-white"
              }`}
            >
              SMM Plans
            </button>
            <button
              onClick={() => setActiveTab("web")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "web"
                  ? "bg-[#6a00ff] text-white"
                  : "bg-[#1a1a25] text-gray-400 hover:text-white"
              }`}
            >
              Web Services
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="pricing-grid grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`pricing-card relative p-8 bg-[#12121a] border-[#1a1a25] transition-all duration-300 hover:-translate-y-2 ${
                plan.popular ? "most-popular border-[#ff003c]" : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ff003c] to-[#ff1a4d] text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  MOST POPULAR
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              
              {/* Price */}
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-4xl font-bold ${plan.popular ? "text-[#ff003c]" : "text-white"}`}>
                  {plan.price}
                </span>
                <span className="text-gray-500 text-sm">{plan.period}</span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-[#ff003c] flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToContact}
                className={`w-full font-semibold py-6 ${
                  plan.popular
                    ? "bg-[#ff003c] hover:bg-[#ff1a4d] text-white glow-button"
                    : "bg-[#1a1a25] hover:bg-[#2a2a35] text-white border border-[#2a2a35]"
                }`}
              >
                Start Now
              </Button>
            </Card>
          ))}
        </div>

        {/* Bottom Text */}
        <p className="text-center text-gray-500 mt-12">
          Need a custom plan? <span className="text-[#ff003c] cursor-pointer" onClick={scrollToContact}>Contact us</span> for a tailored solution.
        </p>
      </div>
    </section>
  );
}
