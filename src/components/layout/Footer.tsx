import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { footerLinks } from "@/data/navigation";
import { services } from "@/data/services";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  const { email, phone, address } = siteConfig.contact;
  const hasVerifiedContact = Boolean(email || phone || address);

  return (
    <footer className="bg-[#0B1B2C] text-white">
      <div className="container-page pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 lg:col-span-6">
            <Logo theme="dark" />
            <p className="mt-7 max-w-sm font-heading text-xl font-light leading-snug text-white/80">
              Helping Indian universities turn internationalisation goals into active global
              partnerships and academic collaborations.
            </p>
            {hasVerifiedContact && (
              <div className="mt-6 space-y-1 text-sm text-white/60">
                {email && <p>Email: {email}</p>}
                {phone && <p>Phone: {phone}</p>}
                {address && <p>Office: {address}</p>}
              </div>
            )}
          </div>

          <div className="md:col-span-3 lg:col-span-2">
            <h3 className="text-meta mb-6 text-[#9CC3C0]">Explore</h3>
            <ul className="-my-2.5 md:my-0 md:space-y-3.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-11 items-center text-sm text-white/65 transition-colors duration-300 hover:text-white md:inline-flex md:min-h-0"
                  >
                    <span className="link-underline">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-meta mb-6 text-[#9CC3C0]">Services</h3>
            <ul className="-my-2.5 md:my-0 md:space-y-3.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="flex min-h-11 items-center text-sm text-white/65 transition-colors duration-300 hover:text-white md:inline-flex md:min-h-0"
                  >
                    <span className="link-underline">{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>Institutional advisory for universities. No student admissions or visa services.</p>
        </div>
      </div>
    </footer>
  );
}
