"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  animation?: "fadeUp" | "scaleIn" | "slideIn" | "blurIn";
  stagger?: number;
  overlap?: number; // Negative overlap for seamless transitions
}

export default function AnimatedSection({
  children,
  className = "",
  id,
  animation = "fadeUp",
  stagger = 0.1,
  overlap = 0,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const animConfig: Record<string, object> = {
        fadeUp: { y: 60, opacity: 0 },
        scaleIn: { scale: 0.9, opacity: 0 },
        slideIn: { x: -100, opacity: 0 },
        blurIn: { filter: "blur(20px)", opacity: 0 },
      };

      const elements = element.querySelectorAll(".animate-item");
      
      gsap.set(elements, animConfig[animation]);

      gsap.to(elements, {
        y: 0,
        x: 0,
        scale: 1,
        filter: "blur(0px)",
        opacity: 1,
        duration: 1,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: `top ${80 + overlap}%`,
          toggleActions: "play none none reverse",
        },
      });
    }, element);

    return () => ctx.revert();
  }, [animation, stagger, overlap]);

  return (
    <section ref={ref} id={id} className={`animated-section ${className}`}>
      {children}
    </section>
  );
}
