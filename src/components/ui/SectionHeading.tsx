import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  alignment = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = alignment === "center";

  return (
    <div
      className={cn(
        "space-y-3 mb-10 md:mb-14",
        isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl",
        className
      )}
    >
      {badge && (
        <div
          className={cn(
            "inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase",
            isDark
              ? "bg-[#173B59] text-[#6D9B98] border border-[#426987]/30"
              : "bg-[#E8EBEF] text-[#173B59] border border-[#E8EBEF]"
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              isDark ? "bg-[#6D9B98]" : "bg-[#173B59]"
            )}
          />
          <span>{badge}</span>
        </div>
      )}

      <h2
        className={cn(
          "font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight",
          isDark ? "text-white" : "text-[#10243A]"
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg leading-relaxed font-normal",
            isDark ? "text-[#E8EBEF]/80" : "text-[#426987]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

