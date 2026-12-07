"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * One shared, passive scroll engine for every scroll-linked effect on a page.
 * - IntersectionObserver decides which elements are near the viewport.
 * - A single scroll/resize listener batches work into one requestAnimationFrame.
 * - Only visible subscribers run, and they write styles directly (no React
 *   state per frame), so scrolling stays cheap.
 */
type Callback<T extends Element = Element> = (el: T, rect: DOMRect, viewportHeight: number) => void;

const subscribers = new Map<Element, Callback>();
const visible = new Set<Element>();
let observer: IntersectionObserver | null = null;
let frame = 0;

function flush() {
  frame = 0;
  const vh = window.innerHeight;
  visible.forEach((el) => subscribers.get(el)?.(el, el.getBoundingClientRect(), vh));
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(flush);
}

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visible.add(entry.target);
        } else if (visible.delete(entry.target)) {
          // One last update on the way out, so nothing is left in a stale state.
          subscribers.get(entry.target)?.(entry.target, entry.boundingClientRect, window.innerHeight);
        }
      });
      schedule();
    },
    { rootMargin: "25% 0px 25% 0px" }
  );
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  return observer;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Run `callback` with the element's rect on every frame it is near the viewport. */
export function useScrollFrame<T extends HTMLElement>(callback: Callback<T>) {
  const ref = useRef<T>(null);
  const cb = useRef(callback);
  useIsoLayoutEffect(() => {
    cb.current = callback;
  });

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const run: Callback = (_, rect, vh) => cb.current(el, rect, vh);
    subscribers.set(el, run);
    // Paint the correct state before the first frame: no visible jump on load.
    run(el, el.getBoundingClientRect(), window.innerHeight);
    const io = getObserver();
    io.observe(el);
    return () => {
      io.unobserve(el);
      subscribers.delete(el);
      visible.delete(el);
    };
  }, []);

  return ref;
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
