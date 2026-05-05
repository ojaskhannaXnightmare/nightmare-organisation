import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nightmare Organisation | Digital Growth Agency",
  description: "We don't build websites. We build machines that bring you clients. SMM Growth, Full Stack Development & Automation services for ambitious businesses.",
  keywords: ["digital agency", "SMM", "web development", "automation", "Instagram growth", "lead generation", "social media marketing"],
  authors: [{ name: "Nightmare Organisation" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Nightmare Organisation | Digital Growth Agency",
    description: "We build machines that bring you clients. SMM Growth • Full Stack Development • Automation",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nightmare Organisation | Digital Growth Agency",
    description: "We build machines that bring you clients. SMM Growth • Full Stack Development • Automation",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
