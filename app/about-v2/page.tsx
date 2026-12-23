import type { Metadata } from "next";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import V2Motion from "../components/v2/V2Motion";
import AboutV2 from "../components/aboutv2/AboutV2";

/**
 * About, second take (Dec 22, 2026). A mockup beside /about for Roger to compare; it is not linked
 * from the menu, is left out of the sitemap, and asks search engines not to list it.
 *
 * Built from scratch with CCG Automation's About as the example. What we took from it:
 *  1. People first. The first screen pairs the headline with both founders, held by one cube outline.
 *  2. The supporting sentences are set large, in sentence case, as one statement.
 *  3. The two bios sit side by side as plain columns under one rule. No numbered bars.
 *  4. What we believe is four numbered rows, each title in one colour at full contrast.
 *     Beyond the studio is a full-width band.
 * The words are Roger's About copy of Dec 21, 2026, unchanged.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About (second take)",
  robots: { index: false, follow: false },
};

export default function AboutSecondTake() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutV2 />
      <Footer />
      <V2Motion />
    </main>
  );
}
