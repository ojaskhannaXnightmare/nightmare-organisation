"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  splitBy?: "words" | "letters";
  animation?: "fadeUp" | "blur" | "glitch";
}

export default function TextReveal({
  text,
  className = "",
  delay = 0,
  splitBy = "words",
  animation = "fadeUp",
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(".reveal-item");
    
    const ctx = gsap.context(() => {
      gsap.set(items, {
        opacity: 0,
        y: animation === "fadeUp" ? 40 : 0,
        filter: animation === "blur" ? "blur(10px)" : "none",
        scale: animation === "glitch" ? 1.1 : 1,
      });

      gsap.to(items, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
        duration: 0.8,
        stagger: splitBy === "letters" ? 0.03 : 0.08,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, container);

    return () => ctx.revert();
  }, [delay, splitBy, animation]);

  const items = splitBy === "letters" ? text.split("") : text.split(" ");

  return (
    <div ref={containerRef} className={className}>
      {items.map((item, index) => (
        <span
          key={index}
          className="reveal-item inline-block"
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {item}
          {splitBy === "words" && index < items.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </div>
  );
}
