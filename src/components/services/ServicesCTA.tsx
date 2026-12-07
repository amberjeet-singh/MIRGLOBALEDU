import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contactHref } from "@/data/navigation";

export function ServicesCTA() {
  return (
    <section className="section-y bg-[#10243A] text-white">
      <div className="container-page grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow mb-7 text-[#9CC3C0]">Tailored to your institution</p>
          <h2 className="text-title max-w-[16em] text-white">
            Let&apos;s build your university&apos;s global network.
          </h2>
          <p className="text-lead mt-6 max-w-xl text-white/65">
            Every engagement is shaped around your accreditation standards, faculty capacity and
            governance procedures.
          </p>
        </Reveal>
        <Reveal delay={150} className="lg:col-span-4 lg:flex lg:justify-end lg:pb-2">
          <Button href={contactHref} size="lg" variant="light" icon={<ArrowRight className="h-4 w-4" />}>
            Discuss your requirements
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
