"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, Users, Target, Zap } from "lucide-react";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: TrendingUp,
    value: 300,
    suffix: "%",
    label: "Average Growth",
    description: "Follower increase in 3 months",
    color: "#ff003c",
  },
  {
    icon: Users,
    value: 5,
    suffix: "x",
    label: "Engagement Rate",
    description: "More interactions on content",
    color: "#6a00ff",
  },
  {
    icon: Target,
    value: 2,
    suffix: "x",
    label: "Conversions",
    description: "More leads to customers",
    color: "#ff003c",
  },
  {
    icon: Zap,
    value: 90,
    suffix: "%",
    label: "Client Retention",
    description: "Clients stay with us",
    color: "#6a00ff",
  },
];

function AnimatedCounter({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);
          
          const animate = () => {
            start += increment;
            if (start < value) {
              setCount(Math.floor(start));
              requestAnimationFrame(animate);
            } else {
              setCount(value);
            }
          };
          animate();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-5xl sm:text-6xl md:text-7xl font-bold transition-all duration-300" style={{ color }}>
      +{count}{suffix}
    </div>
  );
}

export default function ResultsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stat-card",
        { 
          opacity: 0, 
          scale: 0.8,
          y: 50,
          filter: "blur(10px)"
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Icon bounce animation
      gsap.fromTo(
        ".stat-icon",
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".stats-grid",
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
      id="results"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#ff003c]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#6a00ff]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <TextReveal
            text="Real Results, Real Fast"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            animation="fadeUp"
          />
          <TextReveal
            text="We don't make promises. We deliver measurable results that grow your business."
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            animation="blur"
            delay={0.2}
          />
        </div>

        {/* Stats Grid */}
        <div className="stats-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card glow-card p-8 text-center bg-[#12121a] border-[#1a1a25] rounded-2xl relative overflow-hidden group"
            >
              {/* Hover gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${stat.color}10, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div
                className="stat-icon w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform duration-500 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}05)`,
                  border: `1px solid ${stat.color}30`,
                  boxShadow: `0 0 30px ${stat.color}15`,
                }}
              >
                <stat.icon className="w-8 h-8" style={{ color: stat.color }} />
              </div>

              {/* Animated Counter */}
              <AnimatedCounter value={stat.value} suffix={stat.suffix} color={stat.color} />

              {/* Label */}
              <div className="text-lg font-semibold text-white mt-3">{stat.label}</div>
              
              {/* Description */}
              <div className="text-sm text-gray-500 mt-1">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Trust Message */}
        <div className="text-center mt-20">
          <p className="text-gray-400">
            Trusted by <span className="text-white font-semibold">50+ businesses</span> across India
          </p>
        </div>
      </div>
    </section>
  );
}
