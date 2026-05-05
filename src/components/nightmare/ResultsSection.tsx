"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, Users, Target, Zap } from "lucide-react";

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
    <div ref={ref} className="text-5xl sm:text-6xl font-bold" style={{ color }}>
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
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".stats-grid",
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
      id="results"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#ff003c] rounded-full opacity-5 blur-3xl" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-[#6a00ff] rounded-full opacity-5 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Real </span>
            <span className="text-[#ff003c] glow-text">Results</span>
            <span className="text-white">, Real Fast</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We don&apos;t make promises. We deliver measurable results that grow your business.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card glow-card p-8 text-center bg-[#12121a] border-[#1a1a25] rounded-xl"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ 
                  background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`,
                  border: `1px solid ${stat.color}30`,
                }}
              >
                <stat.icon className="w-7 h-7" style={{ color: stat.color }} />
              </div>

              {/* Animated Counter */}
              <AnimatedCounter value={stat.value} suffix={stat.suffix} color={stat.color} />

              {/* Label */}
              <div className="text-lg font-semibold text-white mt-2">{stat.label}</div>
              
              {/* Description */}
              <div className="text-sm text-gray-500 mt-1">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Trust Message */}
        <div className="text-center mt-16">
          <p className="text-gray-400">
            Trusted by <span className="text-white font-semibold">50+ businesses</span> across India
          </p>
        </div>
      </div>
    </section>
  );
}
