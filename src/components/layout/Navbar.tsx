"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href.startsWith("/about")) {
      return pathname === "/about";
    }
    if (href.startsWith("/services")) {
      return pathname === "/services";
    }
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-[#FFFFFF]/95 backdrop-blur-md shadow-sm border-b border-[#E8EBEF] py-3.5"
          : "bg-[#FFFFFF]/85 backdrop-blur-sm border-b border-[#E8EBEF]/60 py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Identity */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173B59] rounded py-1"
            aria-label="Mir Global - Return to homepage"
          >
            {/* Elegant abstract institutional emblem */}
            <div className="w-9 h-9 rounded-md bg-[#10243A] flex items-center justify-center text-white shadow-sm transition-transform duration-300 group-hover:bg-[#173B59]">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#6D9B98]"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="4.5"
                  ry="9"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeOpacity="0.85"
                />
                <line
                  x1="3"
                  y1="12"
                  x2="21"
                  y2="12"
                  stroke="#6D9B98"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold tracking-tight text-[#10243A] group-hover:text-[#173B59] transition-colors leading-none">
                MIR GLOBAL
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#426987] font-medium mt-0.5">
                Institutional Advisory
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors relative ${active
                      ? "text-[#10243A] font-semibold"
                      : "text-[#426987] hover:text-[#10243A] hover:bg-[#E8EBEF]/40"
                    }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#173B59] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/about#contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md text-sm font-semibold text-white bg-[#10243A] hover:bg-[#173B59] transition-all duration-200 shadow-sm hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#173B59]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 text-[#6D9B98]" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#10243A] hover:bg-[#E8EBEF] focus:outline-none focus:ring-2 focus:ring-[#173B59]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[65px] bg-[#10243A]/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-[#FFFFFF] border-b border-[#E8EBEF] px-6 pt-5 pb-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${active
                        ? "bg-[#E8EBEF] text-[#10243A] font-semibold"
                        : "text-[#426987] hover:bg-[#F7F7F3] hover:text-[#10243A]"
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-4 mt-2 border-t border-[#E8EBEF]">
                <Link
                  href="/about#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-md text-base font-semibold text-white bg-[#10243A] hover:bg-[#173B59] transition-colors shadow-sm"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4 text-[#6D9B98]" />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

