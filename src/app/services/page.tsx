import React from "react";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { ServicesCTA } from "@/components/services/ServicesCTA";
import { ServicesProgress } from "@/components/services/ServicesProgress";

export const metadata: Metadata = {
  title: "Services | University Internationalisation Practice Areas",
  description:
    "University partnerships, student and faculty mobility, internationalisation advisory, and delegation and programme management for Indian universities.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesProgress
        items={services.map(({ id, number, shortTitle }) => ({ id, number, shortTitle }))}
      >
        {services.map((service, index) => (
          <ServiceDetail key={service.id} service={service} index={index} />
        ))}
      </ServicesProgress>
      <ServicesCTA />
    </>
  );
}
