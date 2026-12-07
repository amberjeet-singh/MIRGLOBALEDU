import React from "react";
import { approachSteps } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ApproachStory } from "@/components/home/ApproachStory";

export function OurApproach() {
  return (
    <section className="section-y relative overflow-clip bg-[#10243A] text-white">
      {/* Faint meridian lines: a quiet, static nod to global networks */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[640px] w-[640px] text-white/[0.04]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.6" />
        <ellipse cx="100" cy="100" rx="50" ry="98" stroke="currentColor" strokeWidth="0.6" />
        <ellipse cx="100" cy="100" rx="98" ry="40" stroke="currentColor" strokeWidth="0.6" />
        <line x1="2" y1="100" x2="198" y2="100" stroke="currentColor" strokeWidth="0.6" />
        <line x1="100" y1="2" x2="100" y2="198" stroke="currentColor" strokeWidth="0.6" />
      </svg>

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Our approach"
          title="A clear path to global collaboration."
          subtitle="Four stages that take a university from first conversation to active international programmes."
          theme="dark"
        />

        <ApproachStory steps={approachSteps} />

        <Reveal delay={200}>
          <p className="mt-12 max-w-xl pt-2 text-sm leading-relaxed text-white/50 md:mt-20">
            Each stage adapts to your institution&apos;s approval cycles, academic calendar and
            faculty priorities.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
