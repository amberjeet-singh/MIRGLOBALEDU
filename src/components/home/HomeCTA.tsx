import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function HomeCTA() {
  return (
    <section className="bg-[#10243A] text-white py-20 md:py-28 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#173B59]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#173B59] text-[#6D9B98] text-xs font-semibold tracking-wider uppercase border border-[#426987]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6D9B98]" />
          <span>Institutional Partnership Enquiries</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Ready to Take Your University Global?
        </h2>

        <p className="text-base sm:text-lg text-[#E8EBEF]/80 max-w-2xl mx-auto leading-relaxed">
          Let&apos;s explore how your institution can build meaningful international
          partnerships and create new academic opportunities.
        </p>

        <div className="pt-2">
          <Link
            href="/about#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-md text-base font-semibold text-[#10243A] bg-white hover:bg-[#F7F7F3] transition-all duration-200 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6D9B98]"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-5 h-5 text-[#173B59]" />
          </Link>
        </div>

        <div className="pt-8 border-t border-[#173B59] flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#E8EBEF]/70">
          <span>Targeted Institutional Partner Mapping</span>
          <span className="hidden sm:inline text-[#6D9B98]">·</span>
          <span>Semester & Short-Term Mobility</span>
          <span className="hidden sm:inline text-[#6D9B98]">·</span>
          <span>MoU & Framework Development</span>
        </div>
      </div>
    </section>
  );
}

