import React from "react";
import { values } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShieldCheck, Handshake, Eye, TrendingUp } from "lucide-react";

export function OurValues() {
  const getIcon = (title: string) => {
    switch (title) {
      case "Trust":
        return <ShieldCheck className="w-5 h-5 text-[#6D9B98]" />;
      case "Collaboration":
        return <Handshake className="w-5 h-5 text-[#6D9B98]" />;
      case "Transparency":
        return <Eye className="w-5 h-5 text-[#6D9B98]" />;
      case "Long-Term Perspective":
        return <TrendingUp className="w-5 h-5 text-[#6D9B98]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#6D9B98]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#F7F7F3] border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Guiding Values"
          title="The Principles Behind Every Collaboration."
          subtitle="Our engagement standards are anchored in institutional integrity, transparent dialogue, and enduring academic value."
          alignment="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {values.map((val, idx) => (
            <div
              key={val.title}
              className="p-7 rounded-xl bg-white border border-[#E8EBEF] shadow-2xs hover:shadow-md hover:border-[#426987]/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-md bg-[#10243A] flex items-center justify-center">
                    {getIcon(val.title)}
                  </div>
                  <span className="font-heading text-xs font-bold text-[#426987]/60">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-[#10243A] mb-2 leading-snug">
                  {val.title}
                </h3>

                <p className="text-sm text-[#426987] leading-relaxed">
                  {val.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E8EBEF] flex items-center gap-1.5 text-xs text-[#173B59] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D9B98]" />
                <span>Foundational Standard</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

