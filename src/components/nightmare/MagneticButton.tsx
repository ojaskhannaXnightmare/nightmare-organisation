"use client";

import { useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import gsap from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "lg" | "sm";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  variant = "default",
  size = "default",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    animationRef.current?.kill();
    
    animationRef.current = gsap.to(button, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: "power2.out",
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    const button = buttonRef.current;
    if (!button) return;

    animationRef.current?.kill();
    animationRef.current = gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)",
    });
  }, []);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    button.addEventListener("mousemove", handleMouseMove);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mousemove", handleMouseMove);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  const getVariantStyles = () => {
    switch (variant) {
      case "outline":
        return "border-[#6a00ff] text-[#6a00ff] hover:bg-[#6a00ff]/10";
      case "ghost":
        return "bg-transparent hover:bg-white/5";
      default:
        return "bg-[#ff003c] hover:bg-[#ff1a4d] text-white glow-button";
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "lg":
        return "text-lg px-8 py-6";
      case "sm":
        return "text-sm px-4 py-2";
      default:
        return "px-6 py-3";
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      className={`
        relative font-semibold rounded-lg transition-all duration-300
        ${getVariantStyles()} ${getSizeStyles()} ${className}
        will-change-transform
      `}
    >
      <span className="relative z-10">{children}</span>
      {/* Glow effect */}
      <span className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-[#ff003c]/20 to-[#6a00ff]/20 blur-xl" />
    </button>
  );
}
