import React from "react";
import { Reveal } from "@/components/ui/Reveal";

const statements = [
  {
    label: "Our mission",
    text: "To help Indian universities build meaningful international relationships and translate internationalisation goals into practical academic collaborations and programmes.",
  },
  {
    label: "Our vision",
    text: "A more globally connected academic ecosystem, where Indian universities sustain international engagement and create new opportunities for students and faculty.",
  },
];

export function MissionVision() {
  return (
    <section className="section-y relative overflow-hidden bg-[#10243A] text-white">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow mb-14 text-[#9CC3C0] md:mb-20">Guiding purpose</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-0">
          {statements.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 160}
              className={i === 1 ? "md:border-l md:border-white/10 md:pl-12 lg:pl-16" : "md:pr-12 lg:pr-16"}
            >
              <h2 className="text-meta text-[#9CC3C0]">{s.label}</h2>
              <p className="mt-7 font-heading text-[1.5rem] font-light leading-[1.4] tracking-[-0.01em] text-white text-pretty sm:text-[1.875rem]">
                {s.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
