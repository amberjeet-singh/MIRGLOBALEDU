import React from "react";
import Link from "next/link";
import { ServiceItem } from "@/types";
import {
  Globe,
  Users,
  Compass,
  Briefcase,
  ArrowRight,
  Check,
} from "lucide-react";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const getIcon = (name: string) => {
    switch (name) {
      case "Globe":
        return <Globe className="w-5 h-5 text-[#173B59]" />;
      case "Users":
        return <Users className="w-5 h-5 text-[#173B59]" />;
      case "Compass":
        return <Compass className="w-5 h-5 text-[#173B59]" />;
      case "Briefcase":
        return <Briefcase className="w-5 h-5 text-[#173B59]" />;
      default:
        return <Globe className="w-5 h-5 text-[#173B59]" />;
    }
  };

  return (
    <div className="group bg-white rounded-lg border border-[#E8EBEF] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-[#426987]/30 hover:-translate-y-1">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-lg bg-[#E8EBEF]/70 flex items-center justify-center transition-colors group-hover:bg-[#173B59]/10">
            {getIcon(service.iconName)}
          </div>
          <span className="font-heading text-xs font-bold tracking-widest text-[#426987]/60 uppercase">
            0{index + 1}
          </span>
        </div>

        <h3 className="font-heading text-xl font-bold text-[#10243A] group-hover:text-[#173B59] transition-colors mb-3 leading-snug">
          {service.title}
        </h3>

        <p className="text-sm text-[#426987] leading-relaxed mb-6">
          {service.shortDescription}
        </p>

        <div className="border-t border-[#E8EBEF] pt-5 mb-6">
          <p className="text-xs font-semibold text-[#10243A] uppercase tracking-wider mb-3">
            Key Focus Areas
          </p>
          <ul className="space-y-2">
            {service.activities.slice(0, 3).map((act, i) => (
              <li
                key={i}
                className="text-xs text-[#426987] flex items-start gap-2"
              >
                <Check className="w-3.5 h-3.5 text-[#6D9B98] shrink-0 mt-0.5" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-2">
        <Link
          href={`/services#${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#173B59] group-hover:text-[#10243A] transition-colors"
        >
          <span>Explore Service Details</span>
          <ArrowRight className="w-4 h-4 text-[#6D9B98] transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

