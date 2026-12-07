"use client";

import React, { useRef, useState } from "react";
import { clamp01, useScrollFrame } from "@/lib/scroll";
import { cn } from "@/lib/utils";

interface ProgressItem {
  id: string;
  number: string;
  shortTitle: string;
}

/**
 * Sticky service rail for /services. Sits in a zero-height sticky slot at the
 * top of the services group, so it pins under the navbar only while a service
 * is on screen and releases before the closing CTA. It never takes layout space.
 */
export function ServicesProgress({ items, children }: { items: ProgressItem[]; children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const state = useRef({ active: 0, shown: false });
  const fillRef = useRef<HTMLSpanElement>(null);

  const rootRef = useScrollFrame<HTMLDivElement>((_, rect, vh) => {
    const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-height")) || 64;
    const line = nav + (vh - nav) * 0.35;

    const nextShown = rect.top <= nav + 1 && rect.bottom > nav + 120;
    let next = 0;
    items.forEach((item, i) => {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top <= line) next = i;
    });

    if (fillRef.current) {
      const p = clamp01((line - rect.top) / rect.height);
      fillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    }
    if (next !== state.current.active) {
      state.current.active = next;
      setActive(next);
    }
    if (nextShown !== state.current.shown) {
      state.current.shown = nextShown;
      setShown(nextShown);
    }
  });

  return (
    <div ref={rootRef} className="relative">
      <div className="sticky top-[var(--nav-height)] z-30 h-0">
        <nav
          aria-label="Services on this page"
          inert={!shown}
          className={cn(
            "absolute inset-x-0 top-0 border-b border-[var(--hairline)] bg-[#F7F7F3]/92 backdrop-blur-md transition-[opacity,transform,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            shown ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          )}
        >
          <div className="container-page relative flex h-12 items-center">
            {/* Phones and small tablets: compact live label */}
            <p className="flex w-full items-baseline gap-3 md:hidden">
              <span className="text-meta shrink-0 text-[#6D9B98]">
                {items[active].number} / 0{items.length}
              </span>
              <span className="relative grid min-w-0 flex-1 font-heading text-[15px] text-[#10243A]">
                {items.map((item, i) => (
                  <span
                    key={item.id}
                    aria-hidden={i !== active}
                    className={cn(
                      "col-start-1 row-start-1 truncate transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      i === active ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"
                    )}
                  >
                    {item.shortTitle}
                  </span>
                ))}
              </span>
            </p>

            {/* Tablet and desktop: every service, active one highlighted */}
            <ul className="hidden h-full w-full md:grid md:grid-cols-4">
              {items.map((item, i) => (
                <li key={item.id} className="h-full">
                  <a
                    href={`#${item.id}`}
                    aria-current={i === active ? "true" : undefined}
                    className={cn(
                      "flex h-full items-center gap-2.5 text-[13px] transition-colors duration-300",
                      i === active ? "text-[#10243A]" : "text-[#426987]/70 hover:text-[#10243A]"
                    )}
                  >
                    <span className={cn("font-heading", i === active ? "text-[#6D9B98]" : "")}>{item.number}</span>
                    <span className="truncate font-medium">{item.shortTitle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Reading progress through all four services */}
          <span
            ref={fillRef}
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-[#10243A]"
          />
        </nav>
      </div>
      {children}
    </div>
  );
}
