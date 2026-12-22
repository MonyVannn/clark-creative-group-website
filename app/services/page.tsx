import type { Metadata } from "next";
import { SHARE_IMAGE } from "../lib/site";
import Header from "../components/header/Header";
import Line from "../components/ui/Line";
import Footer from "../components/footer/Footer";
import ServicesHeroSection from "../components/servicespage/ServicesHeroSection";
import ServicesDetailsSection from "../components/servicespage/ServicesDetailsSection";
import HowWeWorkSection from "../components/servicespage/HowWeWorkSection";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Explore our service offerings across Story, Space, and System, from brand identity and content strategy to operational workflows, CRM, and automation.",
  openGraph: {
    type: "website",
    siteName: "Clark Creative Group",
    images: [SHARE_IMAGE],
    title: "Services | Clark Creative Group",
    description:
      "Our work runs across three disciplines: story, space, and system. You can engage us for one or bring us in where they overlap.",
    url: "/services",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="relative min-h-screen overflow-x-hidden">
        <div className="relative z-10 px-8 md:px-6 lg:px-16">
          <ServicesHeroSection />
        </div>
        <ServicesDetailsSection />
        <div className="relative z-10 px-8 md:px-6 lg:px-16">
          <HowWeWorkSection />
        </div>
      </div>
      <Footer />
    </main>
  );
}
