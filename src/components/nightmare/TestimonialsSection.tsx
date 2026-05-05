"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Fitness Coach",
    content: "Started seeing growth in just 7 days. My Instagram went from 2K to 15K followers in 2 months. These guys know what they're doing!",
    rating: 5,
    growth: "+650%",
    color: "#ff003c",
  },
  {
    name: "Priya Patel",
    role: "Fashion Brand Owner",
    content: "The website they built generates 5x more leads than my old one. Investment paid off in the first month itself. Highly recommend!",
    rating: 5,
    growth: "5x Leads",
    color: "#6a00ff",
  },
  {
    name: "Vikram Singh",
    role: "Restaurant Owner",
    content: "Their automation system saves me 10+ hours every week. Now I focus on my business while the system brings customers automatically.",
    rating: 5,
    growth: "10+ hrs/week",
    color: "#ff003c",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".testimonials-grid",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">What Our </span>
            <span className="text-[#ff003c] glow-text">Clients</span>
            <span className="text-white"> Say</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Don&apos;t take our word for it. Here&apos;s what real business owners have experienced.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="testimonial-card glow-card p-8 bg-[#12121a] border-[#1a1a25] relative"
            >
              {/* Quote Icon */}
              <Quote
                className="absolute top-6 right-6 w-10 h-10 opacity-10"
                style={{ color: testimonial.color }}
              />

              {/* Growth Badge */}
              <div
                className="inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4"
                style={{ 
                  background: `${testimonial.color}20`,
                  color: testimonial.color,
                  border: `1px solid ${testimonial.color}40`,
                }}
              >
                {testimonial.growth}
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#ff003c] text-[#ff003c]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 leading-relaxed mb-6">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ background: `linear-gradient(135deg, ${testimonial.color}, ${testimonial.color}80)` }}
                >
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#ff003c]">50+</div>
            <div className="text-sm text-gray-500">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#6a00ff]">4.9</div>
            <div className="text-sm text-gray-500">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#ff003c]">90%</div>
            <div className="text-sm text-gray-500">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
