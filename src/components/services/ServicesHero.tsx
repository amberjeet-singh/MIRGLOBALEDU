import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F7F3] border-b border-[#E8EBEF] pt-12 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase bg-[#E8EBEF] text-[#173B59]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#173B59]" />
              <span>Our Practice Areas</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-[#10243A] tracking-tight leading-[1.14]">
              Comprehensive Internationalisation Solutions for Universities.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-[#426987] leading-relaxed max-w-2xl font-normal">
              From identifying international university partners to coordinating
              mobility programmes and institutional delegations, Mir Global
              helps universities turn internationalisation priorities into
              structured action.
            </p>

            <div className="pt-2">
              <Button
                href="/about#contact"
                size="lg"
                variant="primary"
                icon={<ArrowUpRight className="w-4 h-4 text-[#6D9B98]" />}
              >
                Discuss Your Requirements
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-[#E8EBEF] aspect-4/3 sm:aspect-16/10 lg:aspect-4/3">
              <Image
                src="/images/services-hero.jpg"
                alt="Institutional collaboration and academic conference"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#10243A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-medium">
                Structured B2B advisory for institutional international engagement
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

