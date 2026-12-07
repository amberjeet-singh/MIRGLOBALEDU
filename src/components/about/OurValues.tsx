import React from "react";
import { values } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function OurValues() {
  return (
    <section className="section-y bg-white">
      <div className="container-page">
        <SectionHeading eyebrow="Our values" title="The principles behind every collaboration." />

        <Reveal
          as="ul"
          variant="stagger"
          className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {values.map((v, i) => (
            <li
              key={v.title}
              style={{ "--i": i } as React.CSSProperties}
              className="group relative border-t border-[var(--hairline)] py-9"
            >
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-[#10243A] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <span className="font-heading text-sm text-[#6D9B98]">0{i + 1}</span>
              <h3 className="text-subtitle mt-10 text-[#10243A] lg:mt-14">{v.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#426987]">{v.description}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
