"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Gift, Loader2, CheckCircle2, Sparkles } from "lucide-react";
import TextReveal from "./TextReveal";

export default function LeadCaptureSection() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "" });
    }, 1500);
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#ff003c]/5 via-transparent to-[#6a00ff]/5" />
      
      {/* Decorative blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#ff003c]/10 to-[#6a00ff]/10 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="glow-card p-8 md:p-16 bg-[#12121a] border-[#1a1a25] relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff003c]/10 rounded-full blur-[60px]" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#6a00ff]/10 rounded-full blur-[60px]" />

          <div className="relative z-10 text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#ff003c] to-[#6a00ff] mb-8 shadow-lg shadow-[#ff003c]/20">
              <Gift className="w-10 h-10 text-white" />
            </div>

            {/* Title */}
            <TextReveal
              text="Get Free Instagram Audit"
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
              animation="fadeUp"
            />

            {/* Description */}
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Discover what&apos;s holding your Instagram back. Get actionable insights worth{" "}
              <span className="text-[#ff003c] font-semibold">₹2,999</span> — completely{" "}
              <span className="text-[#6a00ff] font-semibold">FREE</span>.
            </p>

            {/* Form */}
            {status === "success" ? (
              <div className="flex flex-col items-center gap-6 py-12">
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-white">You&apos;re on the list!</div>
                <p className="text-gray-400">We&apos;ll send your free audit within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-14 text-lg focus:border-[#ff003c] focus:ring-[#ff003c]/20"
                  />
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-14 text-lg focus:border-[#ff003c] focus:ring-[#ff003c]/20"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-[#ff003c] hover:bg-[#ff1a4d] text-white font-semibold h-14 text-lg glow-button group"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                      Get My Free Audit
                    </>
                  )}
                </Button>
                <p className="text-xs text-gray-500 mt-6">
                  No spam. Unsubscribe anytime. We respect your privacy.
                </p>
              </form>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}
