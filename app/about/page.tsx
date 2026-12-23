import type { Metadata } from "next";
import { SHARE_IMAGE } from "../lib/site";
import Header from "../components/header/Header";
import Line from "../components/ui/Line";
import Footer from "../components/footer/Footer";
import AboutHeroSection from "../components/aboutpage/AboutHeroSection";
import TeamSection from "../components/aboutpage/TeamSection";
import VisionSection from "../components/aboutpage/VisionSection";
import BeyondSection from "../components/aboutpage/BeyondSection";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Meet the team behind Clark Creative Group. Founded by Roger and Hattie Clark, we partner design, narrative, and strategy to help founders build visionary lives and businesses.",
  openGraph: {
    type: "website",
    siteName: "Clark Creative Group",
    images: [SHARE_IMAGE],
    title: "About Clark Creative Group",
    description:
      "Founded by Roger and Hattie Clark, a creative advisory built on clarity, environment, and momentum for founders.",
    url: "/about",
  },
};

export default function About() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="relative min-h-screen overflow-x-hidden">
        <div className="relative z-10 px-6 md:px-12 lg:px-16">
          <AboutHeroSection />
          <TeamSection />
          <VisionSection />
          <BeyondSection />
        </div>
      </div>
      <Footer />
    </main>
  );
}
