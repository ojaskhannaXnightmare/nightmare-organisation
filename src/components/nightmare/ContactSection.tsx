"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Loader2, Send, CheckCircle2, Phone, Mail, MapPin, Clock } from "lucide-react";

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
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Let&apos;s </span>
            <span className="text-[#ff003c] glow-text">Grow</span>
            <span className="text-white"> Your Business</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ready to take your business to the next level? Let&apos;s talk about how we can help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="glow-card p-8 bg-[#12121a] border-[#1a1a25]">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full py-12">
                <CheckCircle2 className="w-20 h-20 text-green-500 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400 text-center">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-300 block mb-2">Your Name</label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-12"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-300 block mb-2">Email Address</label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 h-12"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-300 block mb-2">Your Message</label>
                  <Textarea
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="bg-[#0a0a0f] border-[#2a2a35] text-white placeholder:text-gray-500 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-[#ff003c] hover:bg-[#ff1a4d] text-white font-semibold h-12 glow-button"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#ff003c]/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#ff003c]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Phone</h4>
                <p className="text-gray-400">+91 98765 43210</p>
              </div>
            </div>

            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#6a00ff]/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#6a00ff]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Email</h4>
                <p className="text-gray-400">hello@nightmareorg.com</p>
              </div>
            </div>

            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#ff003c]/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#ff003c]" />
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Location</h4>
                <p className="text-gray-400">Remote – Serving clients worldwide</p>
              </div>
            </div>

            <div className="glow-card p-6 bg-[#12121a] border-[#1a1a25] rounded-xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#6a00ff]/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#6a00ff]" />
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
                className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold h-14 text-lg"
              >
                💬 Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
