import React from "react";
import Image from "next/image";

export function OurStory() {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden shadow-lg border border-[#E8EBEF] aspect-4/3 sm:aspect-5/4 lg:aspect-4/5">
              <Image
                src="/images/about-story.jpg"
                alt="Modern university library and architectural learning atrium"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#10243A]/10" />
            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase bg-[#E8EBEF] text-[#173B59]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#173B59]" />
              <span>Our Story</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10243A] tracking-tight leading-tight">
              Bridging the Gap Between Global Ambition and Action.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#426987] leading-relaxed">
              <p>
                Universities increasingly recognise the importance of
                international engagement. However, turning internationalisation
                objectives into meaningful institutional activities requires
                more than identifying potential partners. It requires structured
                planning, institutional communication, programme development and
                consistent coordination.
              </p>

              <p className="font-medium text-[#10243A]">
                Mir Global exists to support this process.
              </p>

              <p>
                By bringing together partnership development, international
                mobility, advisory support and programme coordination, Mir Global
                aims to help Indian universities make internationalisation more
                structured, accessible and actionable.
              </p>
            </div>

            {/* Editorial highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E8EBEF]">
              <div className="p-4 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF]">
                <h4 className="font-heading text-sm font-bold text-[#10243A] mb-1">
                  Institutional Focus
                </h4>
                <p className="text-xs text-[#426987] leading-relaxed">
                  Working exclusively with university leaders, international offices, and academic departments.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF]">
                <h4 className="font-heading text-sm font-bold text-[#10243A] mb-1">
                  Practical Delivery
                </h4>
                <p className="text-xs text-[#426987] leading-relaxed">
                  Focusing on operational frameworks that transition intentions into functional collaborations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

