import React from "react";
import { homeApproachSteps } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OurApproach() {
  return (
    <section className="py-20 md:py-28 bg-[#F7F7F3] border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Approach"
          title="A Clear Path Towards Global Collaboration."
          subtitle="A disciplined four-stage engagement framework that moves universities from initial institutional scoping to active international programmes."
          alignment="center"
        />

        {/* Process Visualization */}
        <div className="relative mt-12 md:mt-16">
          {/* Desktop Horizontal Connecting Line */}
          <div className="hidden lg:block absolute top-9 left-12 right-12 h-0.5 bg-[#E8EBEF] -z-0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {homeApproachSteps.map((step) => (
              <div
                key={step.step}
                className="relative flex flex-col bg-white lg:bg-transparent p-6 lg:p-0 rounded-lg lg:rounded-none border lg:border-none border-[#E8EBEF] shadow-xs lg:shadow-none"
              >
                {/* Step Marker */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#10243A] text-white flex items-center justify-center font-heading font-bold text-lg shadow-md border-4 border-[#F7F7F3] shrink-0">
                    <span className="text-[#6D9B98]">{step.step}</span>
                  </div>
                  <div className="lg:hidden flex-1 border-b border-[#E8EBEF]" />
                </div>

                {/* Step Content */}
                <div className="space-y-2">
                  <h3 className="font-heading text-lg font-bold tracking-tight text-[#10243A]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#173B59] font-medium leading-relaxed">
                    {step.description}
                  </p>
                  {step.details && (
                    <p className="text-xs text-[#426987] leading-relaxed pt-1">
                      {step.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Editorial Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-lg bg-white border border-[#E8EBEF] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-heading text-base font-bold text-[#10243A]">
              Customized to Your University&apos;s Governance Model
            </h4>
            <p className="text-sm text-[#426987]">
              Each stage is adapted to respect institutional approval cycles, academic senate timelines, and faculty priorities.
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center px-4 py-2 rounded-md bg-[#E8EBEF] text-[#173B59] text-xs font-semibold uppercase tracking-wider">
              Institutional Framework
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

