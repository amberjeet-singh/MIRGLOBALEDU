import React from "react";
import Image from "next/image";
import { Parallax } from "@/components/ui/Parallax";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactHref } from "@/data/navigation";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export function HomeHero() {
  return (
    <section className="relative isolate -mt-[var(--nav-height)] flex min-h-[100svh] items-end sm:h-[100svh] sm:max-h-[960px] sm:min-h-[640px] overflow-hidden bg-[#0B1B2C] text-white">
      {/* Campus photograph: slow settle-in, graded to sit with the navy palette */}
      <div className="absolute inset-0 -z-10">
        <Parallax mode="exit" range={12}>
          <Image
            src="/images/services-hero.jpg"
            alt="Historic university building across a green campus lawn"
            fill
            priority
            sizes="100vw"
            className="photo animate-settle object-cover object-[62%_40%] sm:object-[center_38%]"
          />
        </Parallax>
        {/* Layered overlays: legibility at the base, gentle vignette at the top for the nav */}
        <div className="absolute inset-0 bg-linear-to-t from-[#0B1B2C] via-[#0B1B2C]/55 to-[#0B1B2C]/10" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0B1B2C]/75 via-[#0B1B2C]/20 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#0B1B2C]/50 to-transparent" />
      </div>

      <div className="container-page w-full pb-12 pt-[calc(var(--nav-height)+3.5rem)] sm:pb-20 lg:pb-24">
        <div>
          <p className="eyebrow animate-rise mb-5 text-[#9CC3C0] before:hidden sm:mb-7 sm:before:block" style={delay(150)}>
            University internationalisation consultancy
          </p>
          <h1 className="text-display animate-rise max-w-[15em] text-white" style={delay(260)}>
            Building global connections <br className="hidden md:block" />
            for Indian universities.
          </h1>
          <div className="mt-7 grid grid-cols-1 items-end gap-8 sm:mt-9 sm:gap-9 lg:grid-cols-[minmax(0,30rem)_auto] lg:justify-between lg:gap-16">
            <p
              className="text-lead animate-rise text-white/75"
              style={delay(420)}
            >
              We help universities turn internationalisation goals into active partnerships,
              exchange programmes and revenue-generating academic collaborations.
            </p>
            <div className="animate-rise flex flex-col gap-3 sm:flex-row" style={delay(560)}>
              <Button href="/services" size="lg" variant="light" icon={<ArrowRight className="h-4 w-4" />}>
                Explore our services
              </Button>
              <Button href={contactHref} size="lg" variant="ghost-light">
                Start a conversation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
