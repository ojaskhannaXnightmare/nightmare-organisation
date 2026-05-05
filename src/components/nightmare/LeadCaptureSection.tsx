"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Gift, Loader2, CheckCircle2 } from "lucide-react";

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
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#ff003c]/10 via-transparent to-[#6a00ff]/10" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="glow-card p-8 md:p-12 bg-[#12121a] border-[#1a1a25] relative overflow-hidden">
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

          <div className="relative z-10 text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff003c] to-[#6a00ff] mb-6">
              <Gift className="w-8 h-8 text-white" />
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-white">Get </span>
              <span className="text-[#ff003c] glow-text">Free Instagram Audit</span>
            </h2>

            {/* Description */}
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Discover what&apos;s holding your Instagram back. Get actionable insights worth ₹2,999 — completely FREE.
            </p>

            {/* Form */}
            {status === "success" ? (
              <div className="flex flex-col items-center gap-4 py-8">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
                <div className="text-xl font-semibold text-white">You&apos;re on the list!</div>
                <p className="text-gray-400">We&apos;ll send your free audit within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-12"
                  />
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-12"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full mt-4 bg-[#ff003c] hover:bg-[#ff1a4d] text-white font-semibold h-12 glow-button"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Get My Free Audit"
                  )}
                </Button>
                <p className="text-xs text-gray-500 mt-4">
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
