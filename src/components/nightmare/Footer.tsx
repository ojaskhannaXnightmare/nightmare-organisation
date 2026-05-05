"use client";

import { Skull } from "lucide-react";

const footerLinks = {
  services: [
    { label: "SMM Growth", href: "#services" },
    { label: "Web Development", href: "#services" },
    { label: "Automation", href: "#services" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Results", href: "#results" },
    { label: "Contact", href: "#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#050508] border-t border-[#1a1a25] py-16 relative overflow-hidden">
      {/* Decorative blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[100px] bg-[#ff003c]/5 rounded-full blur-[80px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Skull className="w-8 h-8 text-[#ff003c]" />
              <span className="text-xl font-bold tracking-wider">
                <span className="text-white">NIGHTMARE</span>
                <span className="text-[#ff003c]"> ORG</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              We don&apos;t build websites. We build machines that bring you clients.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-500 hover:text-[#ff003c] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-500 hover:text-[#ff003c] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-500 hover:text-[#ff003c] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="glow-divider mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Nightmare Organisation. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs flex items-center gap-2">
            Made with <span className="text-[#ff003c]">💀</span> for ambitious businesses
          </p>
        </div>
      </div>
    </footer>
  );
}
