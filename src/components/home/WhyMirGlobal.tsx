import React from "react";
import { whyMirGlobalBlocks } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Search, FileSpreadsheet, Network, CheckCircle2 } from "lucide-react";

export function WhyMirGlobal() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Search":
        return <Search className="w-5 h-5 text-[#6D9B98]" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="w-5 h-5 text-[#6D9B98]" />;
      case "Network":
        return <Network className="w-5 h-5 text-[#6D9B98]" />;
      case "CheckCircle2":
        return <CheckCircle2 className="w-5 h-5 text-[#6D9B98]" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#6D9B98]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading and Context */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              badge="Why Mir Global"
              title="From International Ambition to Institutional Action."
              subtitle="Internationalisation requires more than aspirational declarations. We provide the structured methodology, partner intelligence, and execution support necessary to achieve sustainable institutional outcomes."
            />

            <div className="p-6 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF] space-y-3">
              <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[#173B59]">
                Our Institutional Perspective
              </h4>
              <p className="text-xs sm:text-sm text-[#426987] leading-relaxed">
                Rather than treating internationalisation as a series of isolated
                events, Mir Global integrates strategic partner mapping with
                concrete mobility frameworks, ensuring every engagement aligns
                with your university&apos;s broader academic and institutional mission.
              </p>
            </div>
          </div>

          {/* Right Column: 4 Feature Blocks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyMirGlobalBlocks.map((block) => (
              <div
                key={block.number}
                className="p-7 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF] transition-all duration-300 hover:border-[#426987]/30 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-md bg-[#10243A] flex items-center justify-center">
                    {getIcon(block.iconName)}
                  </div>
                  <span className="font-heading text-xs font-bold text-[#426987]/60 tracking-wider">
                    {block.number}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-[#10243A] mb-2 leading-snug">
                  {block.title}
                </h3>

                <p className="text-sm text-[#426987] leading-relaxed">
                  {block.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

