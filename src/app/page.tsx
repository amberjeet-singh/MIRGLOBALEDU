import React from "react";
import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { Introduction } from "@/components/home/Introduction";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { OurApproach } from "@/components/home/OurApproach";
import { WhoWeWorkWith } from "@/components/home/WhoWeWorkWith";
import { HomeCTA } from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Mir Global | International University Partnerships & Institutional Advisory",
  description:
    "We help Indian universities convert internationalisation goals into active global partnerships, student exchange programmes and revenue-generating academic collaborations.",
};

// Narrative: what we are → who we are → what we do → how → for whom → next step.
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Introduction />
      <ServicesOverview />
      <OurApproach />
      <WhoWeWorkWith />
      <HomeCTA />
    </>
  );
}
