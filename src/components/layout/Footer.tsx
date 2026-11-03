import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { footerLinks } from "@/data/navigation";

export function Footer() {
  const hasVerifiedContact = Boolean(
    siteConfig.contact.email ||
    siteConfig.contact.phone ||
    siteConfig.contact.address
  );

  return (
    <footer className="bg-[#10243A] text-white border-t border-[#173B59]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Brand & Overview */}
          <div className="md:col-span-6 lg:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 focus:outline-none focus:ring-1 focus:ring-[#6D9B98] rounded"
            >
              <div className="w-8 h-8 rounded bg-[#173B59] flex items-center justify-center text-white border border-[#426987]/30">
                <svg
                  width="18"
                  height="18"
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
                    strokeOpacity="0.8"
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
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                MIR GLOBAL
              </span>
            </Link>

            <p className="text-[#E8EBEF]/80 text-sm leading-relaxed max-w-md">
              {siteConfig.description}
            </p>

            <div className="inline-block px-3 py-1.5 rounded bg-[#173B59]/60 border border-[#426987]/30 text-xs text-[#E8EBEF]/70">
              Internationalisation & Academic Partnerships Consultancy
            </div>

            {/* Display verified contact details ONLY if provided in configuration */}
            {hasVerifiedContact && (
              <div className="pt-2 text-xs text-[#E8EBEF]/70 space-y-1">
                {siteConfig.contact.email && (
                  <p>Enquiries: {siteConfig.contact.email}</p>
                )}
                {siteConfig.contact.phone && (
                  <p>Telephone: {siteConfig.contact.phone}</p>
                )}
                {siteConfig.contact.address && (
                  <p>Office: {siteConfig.contact.address}</p>
                )}
              </div>
            )}
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 lg:col-span-3 lg:col-start-7">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6D9B98] mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#E8EBEF]/80 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#426987] group-hover:bg-[#6D9B98] transition-colors" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Areas */}
          <div className="md:col-span-3 lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6D9B98] mb-4">
              Focus Areas
            </h3>
            <ul className="space-y-2.5 text-xs text-[#E8EBEF]/75">
              <li className="flex items-start gap-2">
                <span className="text-[#6D9B98] font-bold">·</span>
                <span>International University Partnerships</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#6D9B98] font-bold">·</span>
                <span>Student & Faculty Mobility</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#6D9B98] font-bold">·</span>
                <span>Internationalisation Advisory</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#6D9B98] font-bold">·</span>
                <span>International Delegation & Programme Management</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#173B59]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8EBEF]/60">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.name}. All rights
            reserved.
          </p>
          <p className="text-right">
            Dedicated B2B Advisory for Indian Universities & Global Partners
          </p>
        </div>
      </div>
    </footer>
  );
}

