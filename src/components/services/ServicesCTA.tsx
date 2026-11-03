import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ServicesCTA() {
  return (
    <section className="bg-white py-20 md:py-28 border-b border-[#E8EBEF]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase bg-[#E8EBEF] text-[#173B59]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#173B59]" />
          <span>Institutional Collaboration</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#10243A] max-w-3xl mx-auto leading-tight">
          Let&apos;s Build Your University&apos;s Global Network.
        </h2>

        <p className="text-base sm:text-lg text-[#426987] max-w-2xl mx-auto leading-relaxed">
          Explore how Mir Global can support your institution&apos;s international
          partnerships and academic collaboration objectives.
        </p>

        <div className="pt-4">
          <Link
            href="/about#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-md text-base font-semibold text-white bg-[#10243A] hover:bg-[#173B59] transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#173B59]"
          >
            <span>Discuss Your Requirements</span>
            <ArrowUpRight className="w-5 h-5 text-[#6D9B98]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

