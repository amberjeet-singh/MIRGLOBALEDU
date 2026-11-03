import React from "react";
import { servicesHowWeWorkSteps } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowWeWork() {
  return (
    <section className="py-20 md:py-28 bg-[#10243A] text-white relative overflow-hidden">
      {/* Decorative subtle background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#173B59]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6D9B98]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Delivery Model"
          title="Turning Plans Into Progress."
          subtitle="A structured, stage-by-stage methodology engineered to maintain momentum from strategy design to operational execution."
          alignment="center"
          theme="dark"
        />

        {/* Structured timeline / process cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {servicesHowWeWorkSteps.map((step) => (
            <div
              key={step.step}
              className="p-7 rounded-xl bg-[#173B59]/60 border border-[#426987]/30 flex flex-col justify-between hover:bg-[#173B59] hover:border-[#6D9B98]/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-heading text-2xl font-extrabold text-[#6D9B98]">
                    {step.step}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-[#E8EBEF]/60 font-medium">
                    Stage
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-3 tracking-tight">
                  {step.title}
                </h3>

                <p className="text-sm text-[#E8EBEF]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#426987]/30 flex items-center justify-between text-xs text-[#6D9B98]">
                <span>Stage Milestone</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D9B98]" />
              </div>
            </div>
          ))}
        </div>

        {/* Operational Commitment Callout */}
        <div className="mt-12 text-center text-xs text-[#E8EBEF]/60 max-w-2xl mx-auto">
          Every phase includes dedicated coordination support to manage institutional schedules, faculty availability, and cross-timezone communication.
        </div>
      </div>
    </section>
  );
}

