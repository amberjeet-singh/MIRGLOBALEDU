import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contactHref } from "@/data/navigation";

export function HomeCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B1B2C] text-white">
      <Image
        src="/images/hero-campus.jpg"
        alt=""
        fill
        sizes="100vw"
        className="photo -z-10 object-cover object-[center_42%]"
      />
      <div className="absolute inset-0 -z-10 bg-[#0B1B2C]/80" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#0B1B2C]/40 via-transparent to-[#0B1B2C]" />

      <div className="container-page py-24 text-center md:py-36">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow mb-7 text-[#9CC3C0]">Partnership enquiries</p>
          <h2 className="text-title mx-auto max-w-[16em] text-white">
            Ready to take your university global?
          </h2>
          <p className="text-lead mx-auto mt-6 max-w-lg text-white/70">
            Let&apos;s explore the international partnerships and academic opportunities your
            institution could build.
          </p>
          <div className="mt-11 flex justify-center">
            <Button href={contactHref} size="lg" variant="light" icon={<ArrowRight className="h-4 w-4" />}>
              Start a conversation
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
