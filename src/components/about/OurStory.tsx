import React from "react";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  {
    title: "Institutional focus",
    description: "We work with university leaders, international offices and academic departments.",
  },
  {
    title: "Practical delivery",
    description: "We build the frameworks that turn intentions into working collaborations.",
  },
];

/** Working philosophy: why Mir Global exists and how it works. */
export function OurStory() {
  return (
    <section className="section-y bg-[#F7F7F3]">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-6 text-[#426987]">Our story</p>
          <h2 className="text-title max-w-[12em] text-[#10243A]">
            From global ambition to institutional action.
          </h2>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-14">
          <Reveal delay={100}>
            <p className="text-lead max-w-2xl text-[#426987]">
              Universities increasingly value international engagement. But turning goals into
              real activity takes structured planning, institutional communication, programme
              development and consistent coordination.
            </p>
            <blockquote className="mt-10 max-w-2xl border-l border-[#6D9B98] pl-6 font-heading text-[1.375rem] font-light leading-[1.45] text-[#10243A] sm:text-[1.625rem]">
              Mir Global brings partnerships, mobility, advisory and programme coordination
              together, making internationalisation structured, accessible and actionable.
            </blockquote>
          </Reveal>

          <Reveal as="ul" variant="stagger" className="mt-14 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
            {principles.map((p, i) => (
              <li
                key={p.title}
                style={{ "--i": i } as React.CSSProperties}
                className="border-t border-[var(--hairline)] py-7"
              >
                <h3 className="text-subtitle text-[#10243A]">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#426987]">{p.description}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
