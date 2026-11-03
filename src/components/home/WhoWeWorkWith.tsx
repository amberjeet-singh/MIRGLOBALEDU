import React from "react";
import { audiences } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Building2,
  Share2,
  GraduationCap,
  Award,
  Globe2,
} from "lucide-react";

export function WhoWeWorkWith() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Building2":
        return <Building2 className="w-5 h-5 text-[#173B59]" />;
      case "Share2":
        return <Share2 className="w-5 h-5 text-[#173B59]" />;
      case "GraduationCap":
        return <GraduationCap className="w-5 h-5 text-[#173B59]" />;
      case "Award":
        return <Award className="w-5 h-5 text-[#173B59]" />;
      case "Globe2":
        return <Globe2 className="w-5 h-5 text-[#173B59]" />;
      default:
        return <Building2 className="w-5 h-5 text-[#173B59]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Who We Work With"
          title="Supporting the Academic Ecosystem."
          subtitle="Mir Global collaborates with diverse stakeholders across the higher education landscape to facilitate structured global integration."
          alignment="center"
        />

        {/* Refined editorial card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((aud) => (
            <div
              key={aud.title}
              className="p-7 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF] flex flex-col justify-between transition-colors hover:border-[#426987]/30 hover:bg-white"
            >
              <div>
                <div className="w-10 h-10 rounded-md bg-white border border-[#E8EBEF] flex items-center justify-center mb-5 shadow-2xs">
                  {getIcon(aud.iconName)}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#10243A] mb-2">
                  {aud.title}
                </h3>
                <p className="text-sm text-[#426987] leading-relaxed">
                  {aud.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E8EBEF]/70 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#173B59]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D9B98]" />
                <span>Institutional Stakeholder</span>
              </div>
            </div>
          ))}

          {/* Context Card */}
          <div className="p-7 rounded-lg bg-[#10243A] text-white border border-[#173B59] flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#6D9B98] block mb-3">
                Collaborative Ethos
              </span>
              <h3 className="font-heading text-xl font-bold text-white mb-3">
                Tailored Engagement Across Every Academic Level
              </h3>
              <p className="text-xs sm:text-sm text-[#E8EBEF]/80 leading-relaxed">
                Whether supporting central leadership on strategic agreements or
                assisting a department with seasonal summer schools, our work is
                grounded in academic rigor and practical delivery.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#173B59] flex items-center gap-2 text-xs text-[#6D9B98] font-medium">
              <span>B2B Institutional Focus Only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

