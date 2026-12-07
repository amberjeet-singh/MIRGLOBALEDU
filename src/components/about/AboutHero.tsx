import React from "react";
import Image from "next/image";
import { Parallax } from "@/components/ui/Parallax";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export function AboutHero() {
  return (
    <section className="bg-[#F7F7F3] pt-14 sm:pt-20 lg:pt-24">
      <div className="container-page">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="eyebrow animate-rise mb-7 text-[#426987]" style={delay(80)}>
              About Mir Global
            </p>
            <h1 className="text-display-inner animate-rise text-[#10243A]" style={delay(180)}>
              Connecting Indian universities
              with global opportunities.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-lead animate-rise text-[#426987]" style={delay(320)}>
              We help universities turn internationalisation goals into practical relationships,
              academic programmes and collaborative opportunities.
            </p>
            <div className="animate-rise mt-8" style={delay(440)}>
              <Button href="#contact" variant="outline" icon={<ArrowDown className="h-4 w-4" />}>
                Connect with us
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page mt-12 lg:mt-16">
        <div
          className="animate-unveil relative aspect-[16/10] overflow-hidden bg-[#E8EBEF] sm:aspect-[21/8]"
          style={delay(300)}
        >
          <Parallax mode="pass" range={7}>
            <Image
              src="/images/about-hero.jpg"
              alt="Modern red-brick university building and campus plaza"
              fill
              priority
              sizes="(max-width: 1344px) 100vw, 1344px"
              className="photo animate-settle object-cover object-[center_48%]"
            />
          </Parallax>
          <div className="absolute inset-0 bg-[#0B1B2C]/10" />
        </div>
      </div>
    </section>
  );
}
