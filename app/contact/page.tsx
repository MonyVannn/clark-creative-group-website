import type { Metadata } from "next";
import { SHARE_IMAGE } from "../lib/site";
import Header from "../components/header/Header";
import Line from "../components/ui/Line";
import Footer from "../components/footer/Footer";
import ContactHeroSection from "../components/contactpage/ContactHeroSection";
import ContactFormsSection from "../components/contactpage/ContactFormsSection";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description:
    "Start with a thirty-minute conversation. Share your vision and discover where Story, Space, or System creates the most momentum for your business.",
  openGraph: {
    type: "website",
    siteName: "Clark Creative Group",
    images: [SHARE_IMAGE],
    title: "Contact Clark Creative Group",
    description:
      "Let's start with a conversation. Thirty minutes about your vision, your business, and where to create momentum.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="relative min-h-screen overflow-x-hidden">
        <div className="relative z-10 px-6 md:px-12 lg:px-16">
          <ContactHeroSection />
          <ContactFormsSection />
        </div>
      </div>
      <Footer />
    </main>
  );
}
