import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    title: "Institutional alignment",
    description:
      "Connecting university leadership with overseas institutions that share complementary academic priorities.",
  },
  {
    title: "Beyond symbolic MoUs",
    description:
      "Agreements with tangible exchanges, curriculum mapping and joint initiatives.",
  },
  {
    title: "Operational execution",
    description: "Delegation logistics, meeting agendas and consistent follow-up.",
  },
];

/** "Who we are": what Mir Global is, the problem it solves and how it differs. */
export function Introduction() {
  return (
    <section className="section-y bg-white">
      <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-x-16">
        <Reveal className="lg:col-span-6 xl:col-span-5">
          <p className="eyebrow mb-6 text-[#426987]">Who we are</p>
          <h2 className="text-title text-[#10243A]">Making internationalisation actionable.</h2>
          <p className="text-lead mt-6 max-w-md text-[#426987]">
            Global ambition needs the right relationships, structured programmes and
            consistent execution. Mir Global supports Indian universities through every
            stage, from first introduction to running programme.
          </p>
          <p className="mt-9 max-w-md border-l border-[#6D9B98] pl-5 text-sm leading-relaxed text-[#10243A]/80">
            We work at institutional level only. We do not handle student recruitment,
            admissions or visa counselling.
          </p>
          <Link
            href="/about"
            className="group mt-8 inline-flex min-h-11 items-center gap-2.5 text-[13.5px] font-medium text-[#10243A]"
          >
            <span className="link-underline">More about Mir Global</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#6D9B98] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal
          as="ol"
          variant="stagger"
          className="self-end lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7"
        >
          {pillars.map((p, i) => (
            <li
              key={p.title}
              style={{ "--i": i } as React.CSSProperties}
              className="group relative grid grid-cols-[3.25rem_1fr] gap-x-4 border-t border-[var(--hairline)] py-8 last:border-b"
            >
              {/* Hairline accent that draws across on hover */}
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-[#10243A] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <span className="pt-1 font-heading text-sm text-[#6D9B98]">0{i + 1}</span>
              <div>
                <h3 className="text-subtitle text-[#10243A]">{p.title}</h3>
                <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#426987]">
                  {p.description}
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
