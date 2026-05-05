"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Loader2, Send, CheckCircle2, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import TextReveal from "./TextReveal";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />
      
      {/* Decorative blur */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#ff003c]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#6a00ff]/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <TextReveal
            text="Let's Grow Your Business"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
            animation="fadeUp"
          />
          <TextReveal
            text="Ready to take your business to the next level? Let's talk about how we can help."
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            animation="blur"
            delay={0.2}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="glow-card p-8 md:p-10 bg-[#12121a] border-[#1a1a25] relative overflow-hidden">
            {/* Decorative gradient */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff003c]/10 rounded-full blur-[60px]" />
            
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full py-16">
                <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                <p className="text-gray-400 text-center">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <label className="text-sm font-medium text-gray-300 block mb-3">Your Name</label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-14 text-lg focus:border-[#ff003c] focus:ring-[#ff003c]/20"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-300 block mb-3">Email Address</label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-14 text-lg focus:border-[#ff003c] focus:ring-[#ff003c]/20"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-300 block mb-3">Your Message</label>
                  <Textarea
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 resize-none text-lg focus:border-[#ff003c] focus:ring-[#ff003c]/20"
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
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-5 group">
              <div className="w-14 h-14 rounded-xl bg-[#ff003c]/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Phone className="w-6 h-6 text-[#ff003c]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Phone</h4>
                <p className="text-gray-400">+91 98765 43210</p>
              </div>
            </div>

            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-5 group">
              <div className="w-14 h-14 rounded-xl bg-[#6a00ff]/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Mail className="w-6 h-6 text-[#6a00ff]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Email</h4>
                <p className="text-gray-400">hello@nightmareorg.com</p>
              </div>
            </div>

            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-5 group">
              <div className="w-14 h-14 rounded-xl bg-[#ff003c]/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                <MapPin className="w-6 h-6 text-[#ff003c]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Location</h4>
                <p className="text-gray-400">Remote – Serving clients worldwide</p>
              </div>
            </div>

            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-5 group">
              <div className="w-14 h-14 rounded-xl bg-[#6a00ff]/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Clock className="w-6 h-6 text-[#6a00ff]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Response Time</h4>
                <p className="text-gray-400">Within 24 hours guaranteed</p>
              </div>
            </div>

            {/* Quick CTA */}
            <div className="pt-4">
              <Button
                onClick={() => window.open("https://wa.me/919876543210?text=Hi! I'm interested in your services.", "_blank")}
                className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold h-16 text-lg group"
              >
                <MessageCircle className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
