import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "white" | "dark";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  const sizeStyles = {
    sm: "px-3.5 py-2 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5 shadow-sm hover:shadow",
  };

  const variantStyles = {
    primary:
      "bg-[#10243A] text-white hover:bg-[#173B59] focus-visible:ring-[#173B59]",
    secondary:
      "bg-[#E8EBEF] text-[#10243A] hover:bg-[#d8dde3] focus-visible:ring-[#426987]",
    outline:
      "border border-[#173B59] text-[#10243A] hover:bg-[#173B59] hover:text-white focus-visible:ring-[#173B59]",
    white:
      "bg-white text-[#10243A] hover:bg-[#F7F7F3] shadow-sm focus-visible:ring-white",
    dark: "bg-[#173B59] text-white hover:bg-[#10243A] border border-[#426987]/30 focus-visible:ring-[#6D9B98]",
  };

  const combinedClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        <span>{children}</span>
        {icon && <span className="shrink-0">{icon}</span>}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      <span>{children}</span>
      {icon && <span className="shrink-0">{icon}</span>}
    </button>
  );
}

