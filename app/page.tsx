import type { Metadata } from "next";
import { SHARE_IMAGE, WHAT_WE_ARE } from "./lib/site";
import Header from "./components/header/Header";
import WelcomeHero from "./components/homepage/WelcomeHero";
import IntroLeadIn from "./components/homepage/IntroLeadIn";
import TargetAudienceSection from "./components/homepage/TargetAudienceSection";
import CoreOverview from "./components/homepage/CoreOverview";
import WholePictureSection from "./components/homepage/WholePictureSection";
import TiersSection from "./components/homepage/TiersSection";
import SelectedWork from "./components/homepage/SelectedWork";
import V2Motion from "./components/v2/V2Motion";
import Footer from "./components/footer/Footer";
import Line from "./components/ui/Line";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Clark Creative Group | Design Studio and Advisory" },
  description: WHAT_WE_ARE,
  openGraph: {
    type: "website",
    siteName: "Clark Creative Group",
    images: [SHARE_IMAGE],
    title: "Clark Creative Group | Design Studio and Advisory",
    description: WHAT_WE_ARE,
    url: "/",
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent">
      {/* Header */}
      <Header />
      <div className="relative min-h-screen overflow-x-clip">
        {/* Grid area - white visible outside via parent padding */}

        <div className="relative z-10  lg:px-16">
          <WelcomeHero />
          <IntroLeadIn />
          <CoreOverview />
          <WholePictureSection />
          <TiersSection />
          <SelectedWork />
        </div>
        <TargetAudienceSection />
      </div>
      <Footer />
      <V2Motion />
    </main>
  );
}
