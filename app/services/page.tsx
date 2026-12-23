import type { Metadata } from "next";
import { SHARE_IMAGE } from "../lib/site";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import ServicesTop from "../components/servicespage/ServicesTop";
import DisciplineCards from "../components/servicespage/DisciplineCards";
import ServicesClose from "../components/servicespage/ServicesClose";
import SelectedWork from "../components/homepage/SelectedWork";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description:
    "Our work runs across three disciplines: space, story, and system. You can engage us for one or bring us in where they overlap.",
  openGraph: {
    type: "website",
    siteName: "Clark Creative Group",
    images: [SHARE_IMAGE],
    title: "Services | Clark Creative Group",
    description:
      "Our work runs across three disciplines: space, story, and system. You can engage us for one or bring us in where they overlap.",
    url: "/services",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />
      {/* Dec 22: a statement and a button, the three cards, the work, then how we work. Each section keeps its own gutter. */}
      <div className="relative overflow-x-clip">
        <div className="relative z-10">
          <ServicesTop />
          <DisciplineCards />
          <SelectedWork />
          <ServicesClose />
        </div>
      </div>
      <Footer />
    </main>
  );
}
