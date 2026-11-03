import React from "react";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { HowWeWork } from "@/components/services/HowWeWork";
import { ServicesCTA } from "@/components/services/ServicesCTA";

export const metadata: Metadata = {
  title: "Services | University Internationalisation Practice Areas",
  description:
    "Comprehensive internationalisation solutions: University Partnerships, Student & Faculty Mobility, Internationalisation Advisory, and Delegation Management.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <div>
        {services.map((service, index) => (
          <ServiceDetail key={service.id} service={service} index={index} />
        ))}
      </div>
      <HowWeWork />
      <ServicesCTA />
    </>
  );
}

