import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceItem } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { contactHref } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Parallax } from "@/components/ui/Parallax";

interface ServiceDetailProps {
  service: ServiceItem;
  index: number;
}

export function ServiceDetail({ service, index }: ServiceDetailProps) {
  const flipped = index % 2 === 1;

  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className={cn("section-y", flipped ? "bg-white" : "bg-[#F7F7F3]")}
    >
      <div className="container-page grid grid-cols-1 gap-2 lg:grid-cols-12 lg:gap-y-12 lg:gap-x-16 xl:gap-x-24">
        {/* Image */}
        {/* Phones/tablets: the image pins briefly under the service rail while the
            content card slides up over it. Desktop: it stays pinned beside the content. */}
        <div
          className={cn(
            "sticky top-[calc(var(--nav-height)+3rem)] z-0 lg:static lg:col-span-5",
            flipped && "lg:order-2"
          )}
        >
          <div className="lg:sticky lg:top-[calc(var(--nav-height)+3rem+2.5rem)]">
            <Reveal
              variant="image"
              className="relative aspect-[3/2] max-h-[42svh] w-full overflow-hidden bg-[#E8EBEF] lg:aspect-square lg:max-h-[calc(100svh-var(--nav-height)-8.5rem)]"
            >
              <Parallax range={6}>
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  style={{ objectPosition: service.imagePosition }}
                  className="photo object-cover"
                />
              </Parallax>
              <div className="absolute inset-0 bg-linear-to-t from-[#0B1B2C]/55 via-[#0B1B2C]/5 to-transparent" />
              <span className="absolute bottom-5 left-6 font-heading text-5xl font-light leading-none text-white/90 sm:text-6xl">
                {service.number}
              </span>
            </Reveal>
          </div>
        </div>

        {/* Content */}
        <div
          className={cn(
            "relative z-10 -mx-5 px-5 pt-10 shadow-[0_-28px_40px_-34px_rgba(11,27,44,0.45)] sm:-mx-8 sm:px-8 lg:col-span-7 lg:mx-0 lg:bg-transparent lg:px-0 lg:pt-0 lg:shadow-none",
            flipped ? "bg-white lg:order-1" : "bg-[#F7F7F3] lg:order-1"
          )}
        >
          <Reveal>
            <p className="eyebrow mb-6 text-[#426987]">Service {service.number}</p>
            <h2 id={`${service.id}-title`} className="text-title max-w-[18em] text-[#10243A]">
              {service.title}
            </h2>
            <p className="text-lead mt-5 max-w-xl text-[#426987]">{service.summary}</p>
          </Reveal>

          <h3 className="sr-only">What this includes</h3>
          <Reveal as="ul" variant="stagger" className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {service.whatThisIncludes.map((item, i) => (
              <li
                key={item.title}
                style={{ "--i": i } as React.CSSProperties}
                className="group relative border-t border-[var(--hairline)] py-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-[#10243A] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                <p className="text-subtitle text-[1.1875rem] text-[#10243A]">{item.title}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#426987]">{item.description}</p>
              </li>
            ))}
          </Reveal>

          <Reveal className="mt-8 border-t border-[var(--hairline)] pt-8">
            <h3 className="text-meta text-[#10243A]/70">Activities</h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
              {service.activities.map((act) => (
                <li key={act} className="flex items-baseline gap-3 text-[14.5px] text-[#173B59]">
                  <span aria-hidden="true" className="h-px w-3 shrink-0 translate-y-[-3px] bg-[#6D9B98]" />
                  {act}
                </li>
              ))}
            </ul>

            <Link
              href={contactHref}
              className="group mt-9 inline-flex min-h-11 items-center gap-2.5 text-[13.5px] font-medium text-[#10243A]"
            >
              <span className="link-underline">Discuss this service</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#6D9B98] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
