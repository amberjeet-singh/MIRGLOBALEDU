import React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

/** Editorial section heading: eyebrow rule, serif title, short supporting line. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  alignment = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = alignment === "center";

  return (
    <Reveal
      className={cn("mb-12 max-w-2xl md:mb-16", isCenter && "mx-auto text-center", className)}
    >
      {eyebrow && (
        <p className={cn("eyebrow mb-6", isDark ? "text-[#9CC3C0]" : "text-[#426987]")}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn("text-title", isDark ? "text-white" : "text-[#10243A]")}>{title}</h2>
      {subtitle && (
        <p
          className={cn(
            "text-lead mt-5 max-w-xl",
            isCenter && "mx-auto",
            isDark ? "text-white/65" : "text-[#426987]"
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
