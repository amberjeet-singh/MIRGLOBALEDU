import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesOverview() {
  return (
    <section className="section-y bg-[#F7F7F3]">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end md:gap-10">
          <SectionHeading
            eyebrow="What we do"
            title="Four areas of support, one clear goal."
            subtitle="Everything a university needs to build and sustain international engagement."
          />
          <Reveal className="mb-10 shrink-0 md:mb-14">
            <Link
              href="/services"
              className="group inline-flex min-h-11 items-center gap-2.5 text-[13.5px] font-medium text-[#10243A]"
            >
              <span className="link-underline">View all services</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#6D9B98] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-20">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={(i % 2) * 140}>
              <Link href={`/services#${service.id}`} className="group block rounded-sm">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EBEF]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    style={{ objectPosition: service.imagePosition }}
                    className="photo object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-[#0B1B2C]/10 transition-colors duration-700 group-hover:bg-[#0B1B2C]/0" />
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 border-b sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] border-[var(--hairline)] pb-8 pt-7">
                  <span aria-hidden="true" className="hidden pt-1.5 font-heading text-sm text-[#6D9B98] sm:block">{service.number}</span>
                  <div>
                    <span className="mb-2 block font-heading text-sm text-[#6D9B98] sm:hidden">{service.number}</span>
                    <h3 className="font-heading text-[1.375rem] font-normal leading-[1.2] tracking-[-0.01em] text-[#10243A] text-balance hyphens-auto min-[400px]:text-[1.5rem] md:text-[1.3125rem] lg:text-[1.625rem]">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#426987]">
                      {service.summary}
                    </p>
                    <p className="mt-5 text-[13px] leading-relaxed text-[#10243A]/70">
                      {service.highlights.join("  ·  ")}
                    </p>
                  </div>
                  <span className="mt-1 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hairline)] text-[#10243A] transition-colors duration-500 group-hover:border-[#10243A] group-hover:bg-[#10243A] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-px group-hover:translate-x-px" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
