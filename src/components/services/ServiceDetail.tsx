import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ServiceItem } from "@/types";
import { Check, ArrowUpRight } from "lucide-react";

interface ServiceDetailProps {
  service: ServiceItem;
  index: number;
}

export function ServiceDetail({ service, index }: ServiceDetailProps) {
  const isEven = index % 2 === 1;

  return (
    <section
      id={service.id}
      className={`py-20 md:py-28 border-b border-[#E8EBEF] scroll-mt-20 ${isEven ? "bg-[#F7F7F3]" : "bg-white"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Content Column */}
          <div
            className={`lg:col-span-7 space-y-6 ${isEven ? "lg:order-2" : "lg:order-1"
              }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-heading text-xs font-bold tracking-widest text-[#6D9B98] uppercase px-2.5 py-1 rounded bg-[#10243A] text-white">
                Area 0{index + 1}
              </span>
              <span className="text-xs uppercase tracking-wider text-[#426987] font-semibold">
                Specialized Practice
              </span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10243A] tracking-tight leading-tight">
              {service.title}
            </h2>

            <p className="text-base sm:text-lg text-[#426987] leading-relaxed">
              {service.fullDescription}
            </p>

            {/* Core Activities Checklist */}
            <div className="pt-2">
              <h3 className="text-xs uppercase font-bold tracking-wider text-[#10243A] mb-4">
                Core Activities &amp; Scope
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.activities.map((act, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-md bg-white/70 border border-[#E8EBEF]"
                  >
                    <Check className="w-4 h-4 text-[#6D9B98] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#10243A] font-medium leading-snug">
                      {act}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsection: What This Can Include */}
            <div className="pt-6">
              <div className="mb-4">
                <h3 className="font-heading text-lg font-bold text-[#10243A]">
                  What This Can Include
                </h3>
                <p className="text-xs text-[#426987] mt-0.5">
                  Structured deliverables and operational assistance provided by Mir Global.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.whatThisIncludes.map((item, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-lg bg-white border border-[#E8EBEF] shadow-2xs hover:border-[#426987]/30 transition-colors"
                  >
                    <h4 className="font-heading text-sm font-bold text-[#173B59] mb-1.5 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#426987] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link
                href="/about#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173B59] hover:text-[#10243A] group"
              >
                <span>Consult on this area</span>
                <ArrowUpRight className="w-4 h-4 text-[#6D9B98] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Visual Column */}
          <div
            className={`lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"
              }`}
          >
            <div className="sticky top-28 space-y-4">
              <div className="relative rounded-xl overflow-hidden shadow-lg border border-[#E8EBEF] aspect-4/3 sm:aspect-16/10 lg:aspect-4/3">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#10243A]/10" />
              </div>

              <div className="p-5 rounded-lg bg-white border border-[#E8EBEF] text-xs text-[#426987] space-y-1.5 shadow-2xs">
                <div className="font-semibold text-[#10243A] uppercase tracking-wider text-[11px]">
                  Institutional Note
                </div>
                <p className="leading-relaxed">
                  Agreements and initiatives are tailored to your university&apos;s
                  statutory accreditation standards, faculty capacities, and
                  governance procedures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

