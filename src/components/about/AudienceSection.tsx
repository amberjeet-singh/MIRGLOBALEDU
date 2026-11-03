import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Building2,
  Share2,
  Users,
  Globe,
  BookOpen,
} from "lucide-react";

export function AudienceSection() {
  const institutionalPartners = [
    {
      title: "Indian Universities",
      description:
        "Central, state, private, and deemed universities seeking structured internationalisation frameworks, partner matching, and reciprocal programmes.",
      icon: <Building2 className="w-5 h-5 text-[#173B59]" />,
    },
    {
      title: "International Relations Offices",
      description:
        "Dedicated institutional offices requiring strategic guidance, partner intelligence databases, and coordination bandwidth.",
      icon: <Share2 className="w-5 h-5 text-[#173B59]" />,
    },
    {
      title: "Academic Departments & Institutional Leadership",
      description:
        "Deans, department heads, and academic leadership aiming to establish faculty exchanges, joint research, and specialized curricula.",
      icon: <Users className="w-5 h-5 text-[#173B59]" />,
    },
    {
      title: "Overseas Universities & Academic Partners",
      description:
        "Global universities looking to expand their engagement in India through reliable, vetted university collaborations and mobility channels.",
      icon: <Globe className="w-5 h-5 text-[#173B59]" />,
    },
    {
      title: "Institutions Developing International Programmes",
      description:
        "Higher education institutes in the early or expansion phases of structuring credit transfers, dual-degree pathways, or summer academies.",
      icon: <BookOpen className="w-5 h-5 text-[#173B59]" />,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Institutional Reach"
          title="Building Connections Across Institutions."
          subtitle="Mir Global collaborates with diverse academic leadership across India and global higher education institutions."
          alignment="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {institutionalPartners.map((item, idx) => (
            <div
              key={item.title}
              className={`p-7 rounded-lg border border-[#E8EBEF] bg-[#F7F7F3] flex flex-col justify-between hover:bg-white hover:border-[#426987]/30 transition-all ${idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
            >
              <div>
                <div className="w-10 h-10 rounded-md bg-white border border-[#E8EBEF] flex items-center justify-center mb-5 shadow-2xs">
                  {item.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-[#10243A] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#426987] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E8EBEF] flex items-center gap-2 text-xs font-semibold text-[#173B59] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D9B98]" />
                <span>Academic Collaboration</span>
              </div>
            </div>
          ))}

          {/* Core Focus Notice */}
          <div className="p-7 rounded-lg border border-[#173B59] bg-[#10243A] text-white flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#6D9B98] block mb-2">
                Operational Integrity
              </span>
              <h3 className="font-heading text-lg font-bold text-white mb-2 leading-snug">
                Institutional Mandate Only
              </h3>
              <p className="text-xs text-[#E8EBEF]/80 leading-relaxed">
                Mir Global works exclusively at the institutional and B2B level. We do not engage in student recruitment, admissions processing, or individual visa counseling.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#173B59] text-[11px] text-[#6D9B98] uppercase tracking-wider font-semibold">
              B2B Strategic Advisory
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

