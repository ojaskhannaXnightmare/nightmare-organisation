"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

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
        { 
          opacity: 0, 
          y: 60,
          scale: 0.95,
          filter: "blur(10px)"
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".testimonials-grid",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Stars animation
      gsap.fromTo(
        ".star-icon",
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".testimonials-grid",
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
      id="testimonials"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />
      
      {/* Decorative blur */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#ff003c]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-[#6a00ff]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <TextReveal
            text="What Our Clients Say"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            animation="fadeUp"
          />
          <TextReveal
            text="Don't take our word for it. Here's what real business owners have experienced."
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            animation="blur"
            delay={0.2}
          />
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="testimonial-card glow-card p-8 bg-[#12121a] border-[#1a1a25] relative overflow-hidden group"
            >
              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${testimonial.color}10, transparent 70%)`,
                }}
              />

              {/* Quote Icon */}
              <Quote
                className="absolute top-6 right-6 w-10 h-10 opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ color: testimonial.color }}
              />

              {/* Growth Badge */}
              <div
                className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 transition-transform duration-300 group-hover:scale-105"
                style={{ 
                  background: `${testimonial.color}15`,
                  color: testimonial.color,
                  border: `1px solid ${testimonial.color}30`,
                }}
              >
                {testimonial.growth}
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="star-icon w-5 h-5 fill-[#ff003c] text-[#ff003c]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 leading-relaxed mb-8 text-lg relative z-10">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 relative z-10">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg transition-transform duration-300 group-hover:scale-110"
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
        <div className="flex flex-wrap justify-center gap-12 mt-20">
          <div className="text-center group">
            <div className="text-4xl font-bold text-[#ff003c] transition-transform duration-300 group-hover:scale-110">50+</div>
            <div className="text-sm text-gray-500 mt-1">Happy Clients</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl font-bold text-[#6a00ff] transition-transform duration-300 group-hover:scale-110">4.9</div>
            <div className="text-sm text-gray-500 mt-1">Average Rating</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl font-bold text-[#ff003c] transition-transform duration-300 group-hover:scale-110">90%</div>
            <div className="text-sm text-gray-500 mt-1">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
