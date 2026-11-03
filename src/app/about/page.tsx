import React from "react";
import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { OurStory } from "@/components/about/OurStory";
import { MissionVision } from "@/components/about/MissionVision";
import { AudienceSection } from "@/components/about/AudienceSection";
import { OurValues } from "@/components/about/OurValues";
import { ContactSection } from "@/components/about/ContactSection";

export const metadata: Metadata = {
  title: "About Us & Contact | Institutional Partnerships Advisory",
  description:
    "Learn about Mir Global's mission, values, and institutional approach to building sustainable international partnerships for Indian universities.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <AudienceSection />
      <OurValues />
      <ContactSection />
    </>
  );
}

