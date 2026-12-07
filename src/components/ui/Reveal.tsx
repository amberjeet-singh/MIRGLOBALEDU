"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealVariant = "up" | "fade" | "image" | "stagger";

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  /** Delay in milliseconds before the transition starts. */
  delay?: number;
  as?: "div" | "section" | "ul" | "ol" | "li" | "article" | "figure";
  className?: string;
  id?: string;
}

// One observer shared by every Reveal on the page keeps scrolling cheap.
type Callback = () => void;
let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, Callback>();

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          callbacks.get(entry.target)?.();
          observer?.unobserve(entry.target);
          callbacks.delete(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );
  return observer;
}

/**
 * Scroll-triggered reveal. Styling lives in globals.css (`[data-reveal]`),
 * and content is only hidden when JavaScript is running, so nothing is ever
 * stuck invisible. Reduced-motion users see content immediately.
 */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  as: Tag = "div",
  className,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // Very old browsers: reveal on the next frame.
      const raf = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = getObserver();
    callbacks.set(el, () => setShown(true));
    io.observe(el);
    return () => {
      io.unobserve(el);
      callbacks.delete(el);
    };
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      id={id}
      className={className}
      data-reveal={variant}
      data-shown={shown ? "" : undefined}
      style={
        delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined
      }
    >
      {variant === "image" ? (
        // The clip lives on an inner mask: IntersectionObserver ignores fully
        // clipped targets, so the observed element itself must stay unclipped.
        <div className="reveal-mask absolute inset-0">{children}</div>
      ) : (
        children
      )}
    </Tag>
  );
}
