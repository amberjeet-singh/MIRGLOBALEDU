import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "light" | "ghost-light";
  size?: "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const base =
  "group inline-flex items-center justify-center gap-3 rounded-full border font-medium tracking-[0.01em] transition-[background-color,color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  md: "h-11 px-6 text-[13.5px]",
  lg: "h-[52px] px-7 text-[14.5px]",
};

const variants = {
  primary: "border-[#10243A] bg-[#10243A] text-white hover:border-[#173B59] hover:bg-[#173B59]",
  outline: "border-[#10243A]/25 text-[#10243A] hover:border-[#10243A] hover:bg-[#10243A] hover:text-white",
  light: "border-white bg-white text-[#10243A] hover:border-[#F7F7F3] hover:bg-[#F7F7F3]",
  "ghost-light": "border-white/35 text-white hover:border-white hover:bg-white/10",
};

/** Pill button with a fixed height so every CTA aligns; the icon nudges forward on hover. */
export function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span
          aria-hidden="true"
          className="-mr-1 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
        >
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
