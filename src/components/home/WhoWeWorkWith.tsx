import React from "react";
import { audiences } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Typographic index of the institutions Mir Global works with. */
export function WhoWeWorkWith() {
  return (
    <section className="section-y bg-white">
      <div className="container-page grid grid-cols-1 gap-x-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Who we work with"
            title="Partners across the academic ecosystem."
            className="lg:sticky lg:top-[calc(var(--nav-height)+3rem)]"
          />
        </div>

        <Reveal as="ul" variant="stagger" className="lg:col-span-8 lg:pt-2">
          {audiences.map((a, i) => (
            <li
              key={a.title}
              style={{ "--i": i } as React.CSSProperties}
              className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-t border-[var(--hairline)] py-7 last:border-b sm:grid-cols-[3rem_minmax(0,16rem)_1fr] sm:gap-x-8"
            >
              <span className="font-heading text-sm text-[#6D9B98]">0{i + 1}</span>
              <h3 className="text-subtitle text-[#10243A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                {a.title}
              </h3>
              <p className="col-start-2 mt-2 text-[15px] leading-relaxed text-[#426987] sm:col-start-3 sm:mt-0">
                {a.description}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
