"use client";

import React, { useState } from "react";
import { CircleCheck, CircleAlert, RotateCcw, Send } from "lucide-react";
import { ContactFormData } from "@/types";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const initialFormData: ContactFormData = {
  fullName: "",
  email: "",
  institution: "",
  designation: "",
  interestArea: "",
  message: "",
};

const interestOptions = [
  "International University Partnerships",
  "Student & Faculty Mobility",
  "Internationalisation Advisory",
  "Delegation & Programme Management",
  "General Enquiry",
];

const inputBase =
  "w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-base text-[#10243A] placeholder:text-[#426987]/50 sm:text-[15px] transition-colors focus:outline-none focus:ring-0 focus-visible:outline-none focus:shadow-[inset_0_-1px_0_#10243A]";

function validate(data: ContactFormData): FormErrors {
  const e: FormErrors = {};
  const name = data.fullName.trim();
  if (!name) e.fullName = "Full name is required";
  else if (name.length < 2) e.fullName = "Please enter your full name";

  const email = data.email.trim();
  if (!email) e.email = "Professional email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email address";

  if (!data.institution.trim()) e.institution = "University / institution name is required";
  if (!data.designation.trim()) e.designation = "Designation / role is required";
  if (!data.interestArea) e.interestArea = "Please select an area of interest";

  const msg = data.message.trim();
  if (!msg) e.message = "Message is required";
  else if (msg.length < 10) e.message = "Please write at least 10 characters";
  return e;
}

interface FieldProps {
  id: keyof ContactFormData;
  label: string;
  error?: string;
  className?: string;
  children: (props: {
    id: string;
    name: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
    className: string;
  }) => React.ReactNode;
}

function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-meta block text-[#10243A]/75">
        {label} <span className="text-[#B4413C]" aria-hidden="true">*</span>
      </label>
      {children({
        id,
        name: id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
        className: cn(
          inputBase,
          error ? "border-[#B4413C]" : "border-[#10243A]/15 hover:border-[#10243A]/35 focus:border-[#10243A]"
        ),
      })}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#B4413C]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(formData);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }
    setIsSubmitting(true);
    // No backend is connected yet: validate locally, then show an honest confirmation.
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitted(false);
  };

  const { email, phone, address } = siteConfig.contact;
  const hasVerifiedContact = Boolean(email || phone || address);

  return (
    <section id="contact" className="section-y bg-[#F7F7F3]">
      <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-6 text-[#426987]">Contact</p>
          <h2 className="text-title text-[#10243A]">
            Let&apos;s start a conversation.
          </h2>
          <p className="text-lead mt-6 max-w-md text-[#426987]">
            Exploring partnerships, mobility or an internationalisation strategy? Tell us about
            your objectives.
          </p>

          <h3 className="text-meta mt-12 text-[#10243A]/70">
            We can help with
          </h3>
          <ul className="mt-5 border-t border-[var(--hairline)]">
            {services.map((s) => (
              <li
                key={s.id}
                className="flex items-baseline gap-5 border-b border-[var(--hairline)] py-4 text-[15px] text-[#10243A]"
              >
                <span className="font-heading text-sm text-[#6D9B98]">{s.number}</span>
                {s.shortTitle}
              </li>
            ))}
          </ul>

          {hasVerifiedContact && (
            <div className="mt-8 space-y-1 text-sm text-[#426987]">
              {email && <p>Email: {email}</p>}
              {phone && <p>Phone: {phone}</p>}
              {address && <p>Office: {address}</p>}
            </div>
          )}
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="border border-[var(--hairline)] bg-white px-5 py-7 shadow-[0_40px_80px_-50px_rgba(16,36,58,0.35)] sm:p-10 lg:p-12">
            {isSubmitted ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <CircleCheck className="h-10 w-10 text-[#6D9B98]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="font-heading text-[1.625rem] font-normal tracking-[-0.01em] text-[#10243A]">
                    Thank you, {formData.fullName.split(" ")[0] || "there"}.
                  </h3>
                  <p className="mt-2 text-sm text-[#426987]">
                    Your enquiry about <strong className="font-semibold text-[#10243A]">{formData.interestArea}</strong>{" "}
                    for {formData.institution} has been validated.
                  </p>
                </div>

                <div className="flex items-start gap-3 border-l-2 border-amber-500 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <p>
                    <strong className="font-semibold">Demo notice:</strong> this form is not yet
                    connected to email or a backend, so your enquiry has not been sent.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#10243A]/25 px-6 text-[13.5px] font-medium text-[#10243A] transition-colors duration-300 hover:border-[#10243A] hover:bg-[#10243A] hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div>
                  <h3 className="font-heading text-[1.625rem] font-normal tracking-[-0.01em] text-[#10243A]">Institutional enquiry</h3>
                  <p className="mt-1 text-sm text-[#426987]">All fields are required.</p>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <Field id="fullName" label="Full name" error={errors.fullName}>
                    {(p) => (
                      <input {...p} type="text" autoComplete="name" value={formData.fullName} onChange={handleChange} placeholder="e.g. Prof. Arvind Sharma" />
                    )}
                  </Field>
                  <Field id="email" label="Professional email" error={errors.email}>
                    {(p) => (
                      <input {...p} type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="name@university.edu" />
                    )}
                  </Field>
                  <Field id="institution" label="University / institution" error={errors.institution}>
                    {(p) => (
                      <input {...p} type="text" autoComplete="organization" value={formData.institution} onChange={handleChange} placeholder="University name" />
                    )}
                  </Field>
                  <Field id="designation" label="Designation / role" error={errors.designation}>
                    {(p) => (
                      <input {...p} type="text" autoComplete="organization-title" value={formData.designation} onChange={handleChange} placeholder="e.g. Dean, International Relations" />
                    )}
                  </Field>
                </div>

                <Field id="interestArea" label="Area of interest" error={errors.interestArea}>
                  {(p) => (
                    <select {...p} value={formData.interestArea} onChange={handleChange} className={cn(p.className, "cursor-pointer", !formData.interestArea && "text-[#426987]/60")}>
                      <option value="">Select an area…</option>
                      {interestOptions.map((opt) => (
                        <option key={opt} value={opt} className="text-[#10243A]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}
                </Field>

                <Field id="message" label="Message" error={errors.message}>
                  {(p) => (
                    <textarea
                      {...p}
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your international goals, priority countries or programmes of interest"
                      className={cn(p.className, "resize-y")}
                    />
                  )}
                </Field>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#426987]">Institutional enquiries only.</p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex h-[52px] items-center justify-center gap-3 rounded-full bg-[#10243A] px-7 text-[14.5px] font-medium text-white transition-colors duration-300 hover:bg-[#173B59] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
                        Validating…
                      </>
                    ) : (
                      <>
                        Send enquiry
                        <Send className="h-4 w-4 text-[#6D9B98] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
