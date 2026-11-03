import React from "react";
import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyMirGlobal } from "@/components/home/WhyMirGlobal";
import { OurApproach } from "@/components/home/OurApproach";
import { WhoWeWorkWith } from "@/components/home/WhoWeWorkWith";
import { HomeCTA } from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Mir Global | International University Partnerships & Institutional Advisory",
  description:
    "We help Indian universities convert internationalisation goals into active global partnerships, student exchange programmes and revenue-generating academic collaborations.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhoWeAre />
      <ServicesOverview />
      <WhyMirGlobal />
      <OurApproach />
      <WhoWeWorkWith />
      <HomeCTA />
    </>
  );
}
