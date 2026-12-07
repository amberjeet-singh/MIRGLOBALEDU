"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { navItems, contactHref } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/Logo";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Mark the document as hydrated so the reveal fallback in layout.tsx stands down.
  useEffect(() => {
    document.documentElement.setAttribute("data-hydrated", "");
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen((open) => {
        // Return keyboard focus to the toggle when the menu is dismissed
        if (open) toggleRef.current?.focus();
        return false;
      });
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const close = () => setMenuOpen(false);

  // On the home page the bar sits transparently over the hero photograph until scrolled.
  const overHero = pathname === "/" && !isScrolled && !menuOpen;
  const dark = overHero || menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--nav-height)] transition-[background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          menuOpen
            ? "border-b border-transparent bg-[#0B1B2C]"
            : overHero
              ? "border-b border-white/10 bg-transparent"
              : isScrolled
                ? "border-b border-[#10243A]/8 bg-[#F7F7F3]/90 shadow-[0_1px_0_rgba(16,36,58,0.04),0_12px_32px_-20px_rgba(16,36,58,0.25)] backdrop-blur-xl"
                : "border-b border-[#10243A]/8 bg-[#F7F7F3]"
        )}
      >
        <div className="container-page flex h-full items-center justify-between">
          <Logo theme={dark ? "dark" : "light"} onClick={close} />

          <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative px-4 py-2 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-300",
                    dark
                      ? active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : active
                        ? "text-[#10243A]"
                        : "text-[#426987] hover:text-[#10243A]"
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-4 bottom-0.5 h-px origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      dark ? "bg-white" : "bg-[#10243A]",
                      active
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href={contactHref}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13.5px] font-medium transition-colors duration-300",
                dark
                  ? "border-white/30 text-white hover:border-white hover:bg-white hover:text-[#10243A]"
                  : "border-[#10243A] bg-[#10243A] text-white hover:border-[#173B59] hover:bg-[#173B59]"
              )}
            >
              Start a conversation
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className={cn(
              "-mr-2 flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
              dark ? "text-white hover:bg-white/10" : "text-[#10243A] hover:bg-[#10243A]/5"
            )}
            ref={toggleRef}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {/* Two-line icon that morphs into a cross */}
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={cn(
                  "absolute left-0 h-px w-6 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  menuOpen ? "top-1.5 rotate-45" : "top-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  menuOpen ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile menu (outside the header: backdrop-filter would trap position: fixed) */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={cn(
          "fixed inset-x-0 bottom-0 top-[var(--nav-height)] z-40 flex flex-col overflow-y-auto overscroll-contain bg-[#0B1B2C] text-white transition-[opacity,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <nav aria-label="Mobile" className="container-page flex flex-1 flex-col pt-6">
          {navItems.map((item, i) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                style={{ transitionDelay: menuOpen ? `${120 + i * 70}ms` : "0ms" }}
                className={cn(
                  "flex items-baseline justify-between border-b border-white/10 py-5 font-heading text-[2rem] font-normal tracking-tight transition-[opacity,transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  active ? "text-white" : "text-white/60 hover:text-white"
                )}
              >
                {item.label}
                <span className="text-meta text-[#9CC3C0]">0{i + 1}</span>
              </Link>
            );
          })}
          <div
            style={{ transitionDelay: menuOpen ? "360ms" : "0ms" }}
            className={cn(
              "mt-auto pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-8 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            <Link
              href={contactHref}
              onClick={close}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-[15px] font-medium text-[#10243A] transition-colors hover:bg-[#F7F7F3]"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-6 text-center text-xs text-white/40">
              International university partnerships &amp; institutional advisory
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
