import React from "react";
import { Compass, Target } from "lucide-react";

export function MissionVision() {
  return (
    <section className="py-20 md:py-28 bg-[#F7F7F3] border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase bg-[#E8EBEF] text-[#173B59] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#173B59]" />
            <span>Guiding Purpose</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10243A] tracking-tight">
            Mission &amp; Vision
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Mission Block - Deep Navy */}
          <div className="rounded-xl bg-[#10243A] text-white p-8 sm:p-10 lg:p-12 border border-[#173B59] shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#173B59] flex items-center justify-center text-[#6D9B98] mb-6">
                <Target className="w-6 h-6" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-[#6D9B98] block mb-2">
                Our Mission
              </span>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-6 leading-snug">
                Practical Translation of Global Goals
              </h3>

              <blockquote className="text-base sm:text-lg text-[#E8EBEF]/90 leading-relaxed font-normal border-l-2 border-[#6D9B98] pl-4">
                &ldquo;To help Indian universities build meaningful international relationships and translate internationalisation goals into practical academic collaborations and programmes.&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 pt-6 border-t border-[#173B59] flex items-center justify-between text-xs text-[#E8EBEF]/60">
              <span>Core Institutional Purpose</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#6D9B98]" />
            </div>
          </div>

          {/* Vision Block - Crisp Off-white with border */}
          <div className="rounded-xl bg-white text-[#10243A] p-8 sm:p-10 lg:p-12 border border-[#E8EBEF] shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#E8EBEF] flex items-center justify-center text-[#173B59] mb-6">
                <Compass className="w-6 h-6" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-[#173B59] block mb-2">
                Our Vision
              </span>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#10243A] mb-6 leading-snug">
                A Globally Connected Academic Ecosystem
              </h3>

              <blockquote className="text-base sm:text-lg text-[#426987] leading-relaxed font-normal border-l-2 border-[#173B59] pl-4">
                &ldquo;To contribute to a more globally connected academic ecosystem where Indian universities can develop sustained international engagement and new opportunities for students and faculty.&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E8EBEF] flex items-center justify-between text-xs text-[#426987]">
              <span>Future Academic Landscape</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#173B59]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

