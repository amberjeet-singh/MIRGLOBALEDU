"use client";

import React from "react";
import { clamp01, prefersReducedMotion, useScrollFrame } from "@/lib/scroll";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children: React.ReactNode;
  /**
   * "exit": still at rest, drifts as its frame scrolls away (heroes at the top of a page).
   * "pass": drifts evenly while its frame crosses the viewport.
   */
  mode?: "exit" | "pass";
  /** Maximum drift, in % of the frame height. Halved on phones. */
  range?: number;
  className?: string;
}

/**
 * Moves an image layer gently inside its (overflow-hidden) frame.
 * The layer is oversized by `range` top and bottom so no edge is ever exposed.
 * Transform-only, so it never causes layout shift; disabled for reduced motion.
 */
export function Parallax({ children, mode = "pass", range = 8, className }: ParallaxProps) {
  const ref = useScrollFrame<HTMLDivElement>((el, _, vh) => {
    const frame = el.parentElement;
    if (!frame) return;
    if (prefersReducedMotion()) {
      el.style.transform = "";
      return;
    }
    const r = frame.getBoundingClientRect();
    const amount = window.innerWidth < 768 ? range * 0.5 : range;
    let shift: number;
    if (mode === "exit") {
      shift = clamp01(-r.top / r.height) * amount;
    } else {
      shift = (clamp01((vh - r.top) / (vh + r.height)) - 0.5) * 2 * amount;
    }
    // % of the frame, converted to px so the oversized layer does not skew the ratio
    el.style.transform = `translate3d(0, ${((shift / 100) * r.height).toFixed(2)}px, 0)`;
  });

  return (
    <div
      ref={ref}
      className={cn("absolute inset-x-0 will-change-transform", className)}
      style={{ top: `-${range}%`, bottom: `-${range}%` }}
    >
      {children}
    </div>
  );
}
