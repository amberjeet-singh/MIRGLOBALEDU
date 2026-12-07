import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  theme?: "light" | "dark";
  showTagline?: boolean;
  onClick?: () => void;
}

/** Mir Global wordmark with the globe emblem, shared by the navbar and footer. */
export function Logo({ theme = "light", showTagline = true, onClick }: LogoProps) {
  const isDark = theme === "dark";
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Mir Global home"
      className="group inline-flex min-h-11 items-center gap-3 rounded-sm"
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-500",
          isDark
            ? "border-white/25 bg-white/5 group-hover:border-white/50"
            : "border-[#10243A] bg-[#10243A] group-hover:bg-[#173B59]"
        )}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#9CC3C0" strokeWidth="1.25" />
          <ellipse
            cx="12"
            cy="12"
            rx="4.5"
            ry="9"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeOpacity="0.9"
          />
          <line x1="3" y1="12" x2="21" y2="12" stroke="#9CC3C0" strokeWidth="1.25" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "font-heading text-[1.1875rem] font-medium leading-none tracking-[-0.005em] transition-colors duration-500",
            isDark ? "text-white" : "text-[#10243A]"
          )}
        >
          Mir Global
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1.5 text-[9.5px] font-semibold uppercase leading-none tracking-[0.22em] transition-colors duration-500",
              isDark ? "text-white/55" : "text-[#426987]"
            )}
          >
            Institutional Advisory
          </span>
        )}
      </span>
    </Link>
  );
}
