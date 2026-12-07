"use client";

import React, { useRef, useState } from "react";
import type { ProcessStep } from "@/types";
import { clamp01, useScrollFrame } from "@/lib/scroll";
import { cn } from "@/lib/utils";

/**
 * Sticky process story for "Our Approach".
 * A compact stage indicator pins under the navbar while the four stages scroll
 * past beneath it. The stage crossing the reading line becomes active and the
 * connecting line fills continuously with scroll. Pinning releases naturally
 * at the end of the list (plain position: sticky, no scroll hijacking).
 */
export function ApproachStory({ steps }: { steps: ProcessStep[] }) {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);

  const rootRef = useScrollFrame<HTMLDivElement>((root, _, vh) => {
    const items = stepRefs.current;
    const bar = barRef.current;
    if (!bar || items.some((el) => !el)) return;

    // Reading line: a little above the middle of the area left under the sticky bar.
    const barBottom = bar.getBoundingClientRect().bottom;
    const line = barBottom + (vh - barBottom) * 0.4;

    const centers = items.map((el) => {
      const r = el!.getBoundingClientRect();
      return r.top + r.height / 2;
    });
    // A stage becomes active when its centre reaches the reading line, and the
    // line fills piecewise between centres, so the fill arrives at each node
    // exactly as its stage activates (stages can differ in height).
    const lastIdx = centers.length - 1;
    let next = 0;
    centers.forEach((c, i) => {
      if (c <= line) next = i;
    });
    const segment = next < lastIdx ? clamp01((line - centers[next]) / (centers[next + 1] - centers[next])) : 0;
    const progress = line < centers[0] ? 0 : Math.min(1, (next + segment) / lastIdx);
    root.style.setProperty("--progress", progress.toFixed(4));
    // React state only when the stage actually changes, never per frame.
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }
  });

  const last = steps.length - 1;

  return (
    <div ref={rootRef} className="approach-story relative" style={{ "--progress": 0 } as React.CSSProperties}>
      {/* Sticky stage indicator (decorative mirror of the list below) */}
      <div
        ref={barRef}
        aria-hidden="true"
        className="sticky top-[var(--nav-height)] z-20 bg-[#10243A] shadow-[0_0_0_100vmax_#10243A] [clip-path:inset(0_-100vmax)]"
      >
        <div className="relative border-b border-white/10 pb-4 pt-5 lg:pb-7 lg:pt-8">
          <div className="relative">
            {/* Track + continuous progress fill between the first and last node */}
            <span className="approach-track absolute top-[var(--node-half)] h-px bg-white/12" />
            <span className="approach-track approach-fill absolute top-[var(--node-half)] h-px bg-linear-to-r from-[#9CC3C0] to-[#6D9B98]" />

            <ol className="approach-nodes relative flex justify-between lg:grid lg:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.step} className="flex flex-col items-center lg:items-start">
                  <span
                    data-state={i < active ? "done" : i === active ? "active" : "next"}
                    className="approach-node flex size-[calc(var(--node-half)*2)] items-center justify-center rounded-full border font-heading text-[12px] lg:text-[15px]"
                  >
                    {step.step}
                  </span>
                  <span
                    className={cn(
                      "mt-3 hidden font-heading text-[1.0625rem] transition-colors duration-500 lg:block",
                      i === active ? "text-white" : i < active ? "text-white/70" : "text-white/35"
                    )}
                  >
                    {step.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Phones: one live label instead of four cramped titles */}
          <p className="mt-3 flex items-baseline justify-between text-[12px] lg:hidden">
            <span className="text-meta text-[#9CC3C0]">
              Stage {steps[active].step} of 0{steps.length}
            </span>
            <span className="relative grid flex-1 justify-items-end font-heading text-[15px] text-white">
              {steps.map((step, i) => (
                <span
                  key={step.step}
                  className={cn(
                    "col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    i === active ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
                  )}
                >
                  {step.title}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>

      {/* The stages themselves: real, readable content in normal flow */}
      <ol className="relative">
        {steps.map((step, i) => (
          <li
            key={step.step}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            data-active={i === active ? "" : undefined}
            aria-current={i === active ? "step" : undefined}
            className={cn(
              "approach-step grid grid-cols-1 content-center gap-y-3 py-12 lg:min-h-[44vh] lg:grid-cols-12 lg:gap-x-10 lg:py-16",
              i !== last && "border-b border-white/[0.07]"
            )}
          >
            <span className="approach-num font-heading text-[2.75rem] font-light leading-none tracking-[-0.03em] text-[#9CC3C0] lg:col-span-4 lg:text-[7.5rem]">
              {step.step}
            </span>
            <div className="lg:col-span-7 lg:col-start-6 lg:self-center">
              <h3 className="text-title text-white">{step.title}</h3>
              <p className="text-lead mt-4 max-w-lg text-white/65">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
