import React from "react";
import Image from "next/image";
import { Parallax } from "@/components/ui/Parallax";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { services } from "@/data/services";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/** Page header: headline, wide campus photograph and a jump index to the four services. */
export function ServicesHero() {
  return (
    <section className="border-b border-[var(--hairline)] bg-[#F7F7F3] pt-14 sm:pt-20 lg:pt-24">
      <div className="container-page">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="eyebrow animate-rise mb-7 text-[#426987]" style={delay(80)}>
              Our services
            </p>
            <h1 className="text-display-inner animate-rise wrap-break-word text-[#10243A]" style={delay(180)}>
              Internationalisation support,
              from strategy to delivery.
            </h1>
          </div>
          <p
            className="text-lead animate-rise text-[#426987] lg:col-span-4 lg:pb-2"
            style={delay(320)}
          >
            From finding the right partners to running delegations, we help universities turn
            international priorities into structured action.
          </p>
        </div>
      </div>

      <div className="container-page mt-12 lg:mt-16">
        <div className="animate-unveil relative aspect-[16/10] overflow-hidden bg-[#E8EBEF] sm:aspect-[21/8]" style={delay(300)}>
          <Parallax mode="pass" range={7}>
            <Image
              src="/images/hero-campus.jpg"
              alt="Graduates celebrating on an international university campus"
              fill
              priority
              sizes="(max-width: 1344px) 100vw, 1344px"
              className="photo animate-settle object-cover object-[center_62%]"
            />
          </Parallax>
          <div className="absolute inset-0 bg-[#0B1B2C]/10" />
        </div>

        <nav
          aria-label="Service areas"
          className="animate-rise grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={delay(520)}
        >
          {services.map((s) => (
            <Link
              key={s.id}
              href={`#${s.id}`}
              className="group relative flex items-start justify-between gap-4 border-b border-[var(--hairline)] py-6 sm:pr-8 lg:border-b-0"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#10243A] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <span>
                <span className="block font-heading text-sm text-[#6D9B98]">{s.number}</span>
                <span className="mt-1.5 block text-[15px] font-medium text-[#10243A]">{s.shortTitle}</span>
              </span>
              <ArrowDown
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-[#426987] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1 group-hover:text-[#10243A]"
              />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
