import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F7F3] border-b border-[#E8EBEF] pt-12 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32">
      {/* Subtle background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#10243A 1px, transparent 1px), radial-gradient(#10243A 1px, #F7F7F3 1px)",
          backgroundSize: "40px 40px",
          backgroundPosition: "0 0, 20px 20px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7 space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8EBEF] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#6D9B98]" />
              <span className="text-xs font-semibold tracking-wider uppercase text-[#173B59]">
                University Internationalisation Consultancy
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-[#10243A] tracking-tight leading-[1.12]">
              Building Global Connections for Indian Universities.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#426987] leading-relaxed max-w-2xl font-normal">
              We help Indian universities identify international partners, develop
              academic collaborations, create student and faculty mobility
              opportunities, and turn internationalisation strategies into
              meaningful institutional engagement.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Button
                href="/services"
                size="lg"
                variant="primary"
                icon={<ArrowRight className="w-4 h-4 text-[#6D9B98]" />}
              >
                Explore Our Services
              </Button>
              <Button
                href="/about#contact"
                size="lg"
                variant="outline"
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                Contact Us
              </Button>
            </div>

            {/* Strategic Highlights */}
            <div className="pt-8 border-t border-[#E8EBEF] grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <span className="block font-heading text-xs uppercase tracking-wider text-[#426987]">
                  Strategic Focus
                </span>
                <span className="text-sm font-semibold text-[#10243A] mt-1 block">
                  Institutional Partnerships
                </span>
              </div>
              <div>
                <span className="block font-heading text-xs uppercase tracking-wider text-[#426987]">
                  Academic Scope
                </span>
                <span className="text-sm font-semibold text-[#10243A] mt-1 block">
                  Student & Faculty Mobility
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block font-heading text-xs uppercase tracking-wider text-[#426987]">
                  Advisory Method
                </span>
                <span className="text-sm font-semibold text-[#10243A] mt-1 block">
                  Structured Execution
                </span>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative accent frames */}
              <div className="absolute -inset-2 bg-linear-to-tr from-[#173B59]/10 to-[#6D9B98]/20 rounded-2xl -rotate-1 transform -z-10" />

              <div className="relative rounded-xl overflow-hidden shadow-xl border border-[#E8EBEF] aspect-4/5 sm:aspect-5/6 lg:aspect-4/5">
                <Image
                  src="/images/hero-campus.jpg"
                  alt="Distinguished international university campus architecture representing global academic collaboration"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />

                {/* Subtle gradient vignette at bottom */}
                <div className="absolute inset-0 bg-linear-to-t from-[#10243A]/80 via-[#10243A]/20 to-transparent" />

                {/* Overlay Caption */}
                <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                  <div className="inline-block px-2.5 py-1 rounded bg-[#10243A]/80 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-wider text-[#6D9B98] mb-2 border border-[#426987]/30">
                    B2B Institutional Advisory
                  </div>
                  <p className="text-sm text-white/95 font-medium leading-snug">
                    Facilitating bilateral collaboration frameworks and sustained global engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

