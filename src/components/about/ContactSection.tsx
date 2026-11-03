"use client";

import React, { useState } from "react";
import { ContactFormData } from "@/types";
import { siteConfig } from "@/data/site";
import {
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Send,
  Building,
  Mail,
  User,
  Briefcase,
  HelpCircle,
  MessageSquare,
} from "lucide-react";

interface FormErrors {
  fullName?: string;
  email?: string;
  institution?: string;
  designation?: string;
  interestArea?: string;
  message?: string;
}

const initialFormData: ContactFormData = {
  fullName: "",
  email: "",
  institution: "",
  designation: "",
  interestArea: "",
  message: "",
};

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionTimestamp, setSubmissionTimestamp] = useState<string | null>(
    null
  );

  const interestOptions = [
    "International University Partnerships",
    "Student & Faculty Mobility",
    "Internationalisation Advisory",
    "Delegation & Programme Management",
    "General Enquiry",
  ];

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Professional email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.institution.trim()) {
      newErrors.institution = "University / Institution name is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation / Role is required";
    }

    if (!formData.interestArea) {
      newErrors.interestArea = "Please select an area of interest";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please provide at least 10 characters describing your enquiry";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear individual field error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate realistic client-side processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setSubmissionTimestamp(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    }, 600);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setIsSubmitted(false);
    setSubmissionTimestamp(null);
  };

  const hasVerifiedContact = Boolean(
    siteConfig.contact.email ||
      siteConfig.contact.phone ||
      siteConfig.contact.address
  );

  return (
    <section id="contact" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Topics */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase bg-[#E8EBEF] text-[#173B59] mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#173B59]" />
                <span>Institutional Consultation</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A] tracking-tight leading-tight">
                Let&apos;s Start a Global Conversation.
              </h2>

              <p className="mt-4 text-base sm:text-lg text-[#426987] leading-relaxed font-normal">
                Whether your university is exploring international partnerships,
                student mobility opportunities or a structured
                internationalisation strategy, we&apos;d be glad to understand your
                objectives.
              </p>
            </div>

            {/* List of enquiry topics */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#10243A]">
                Primary Consultation Topics
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF]">
                  <span className="w-2 h-2 rounded-full bg-[#173B59] mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#10243A]">
                      International Partnerships
                    </h4>
                    <p className="text-xs text-[#426987] mt-0.5">
                      Overseas partner identification, shortlists, and bilateral MoU development.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF]">
                  <span className="w-2 h-2 rounded-full bg-[#173B59] mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#10243A]">
                      Student &amp; Faculty Mobility
                    </h4>
                    <p className="text-xs text-[#426987] mt-0.5">
                      Semester exchanges, summer academies, and visiting scholar arrangements.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF]">
                  <span className="w-2 h-2 rounded-full bg-[#173B59] mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#10243A]">
                      Internationalisation Strategy
                    </h4>
                    <p className="text-xs text-[#426987] mt-0.5">
                      Country mapping, partner databases, and annual activity roadmaps.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF]">
                  <span className="w-2 h-2 rounded-full bg-[#173B59] mt-1.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#10243A]">
                      Delegations &amp; Academic Programmes
                    </h4>
                    <p className="text-xs text-[#426987] mt-0.5">
                      Executive campus visits, institutional workshops, and follow-up management.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Display verified contact details ONLY if configured */}
            {hasVerifiedContact && (
              <div className="p-5 rounded-lg bg-[#F7F7F3] border border-[#E8EBEF] text-xs text-[#426987] space-y-2">
                <span className="font-semibold text-[#10243A] block uppercase tracking-wider">
                  Verified Contact Information
                </span>
                {siteConfig.contact.email && (
                  <p>Email: {siteConfig.contact.email}</p>
                )}
                {siteConfig.contact.phone && (
                  <p>Phone: {siteConfig.contact.phone}</p>
                )}
                {siteConfig.contact.address && (
                  <p>Office: {siteConfig.contact.address}</p>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F7F3] rounded-xl border border-[#E8EBEF] p-6 sm:p-8 lg:p-10 shadow-sm">
              {isSubmitted ? (
                /* Honest Local Confirmation State */
                <div className="space-y-6 py-4">
                  <div className="w-14 h-14 rounded-full bg-[#6D9B98]/20 text-[#173B59] flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-[#173B59]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-bold text-[#10243A]">
                      Enquiry Validated Successfully
                    </h3>
                    <p className="text-xs text-[#426987]">
                      Submitted locally at {submissionTimestamp}
                    </p>
                  </div>

                  {/* Summary of what was entered */}
                  <div className="p-4 rounded-lg bg-white border border-[#E8EBEF] text-xs space-y-2">
                    <div className="font-semibold text-[#10243A] border-b border-[#E8EBEF] pb-2">
                      Enquiry Summary:
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[#426987]">
                      <div>
                        <span className="font-medium text-[#10243A]">Name:</span>{" "}
                        {formData.fullName}
                      </div>
                      <div>
                        <span className="font-medium text-[#10243A]">Role:</span>{" "}
                        {formData.designation}
                      </div>
                      <div className="col-span-2">
                        <span className="font-medium text-[#10243A]">Institution:</span>{" "}
                        {formData.institution}
                      </div>
                      <div className="col-span-2">
                        <span className="font-medium text-[#10243A]">Interest:</span>{" "}
                        {formData.interestArea}
                      </div>
                    </div>
                  </div>

                  {/* Honest notice requirement */}
                  <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold">
                        Frontend Demo Notice:
                      </strong>{" "}
                      This website is a frontend implementation. All required fields and email formats have been verified locally by the form validator. The form is not connected to a backend message delivery service, database, or external email gateway.
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold text-[#10243A] bg-white border border-[#E8EBEF] hover:bg-[#E8EBEF] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 text-[#426987]" />
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              ) : (
                /* Contact Form */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#E8EBEF] pb-4">
                    <h3 className="font-heading text-xl font-bold text-[#10243A]">
                      Institutional Enquiry Form
                    </h3>
                    <p className="text-xs text-[#426987] mt-1">
                      Complete the details below to initiate dialogue regarding your university&apos;s international goals.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-[#10243A] uppercase tracking-wider mb-1.5"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Prof. Arvind Sharma"
                          className={`w-full px-3.5 py-2.5 pl-9 rounded-md text-sm bg-white border ${
                            errors.fullName
                              ? "border-red-500 focus:ring-red-400"
                              : "border-[#E8EBEF] focus:border-[#173B59] focus:ring-[#173B59]"
                          } focus:outline-none focus:ring-1 transition-colors`}
                        />
                        <User className="w-4 h-4 text-[#426987] absolute left-3 top-3 pointer-events-none" />
                      </div>
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Professional Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-[#10243A] uppercase tracking-wider mb-1.5"
                      >
                        Professional Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@university.edu"
                          className={`w-full px-3.5 py-2.5 pl-9 rounded-md text-sm bg-white border ${
                            errors.email
                              ? "border-red-500 focus:ring-red-400"
                              : "border-[#E8EBEF] focus:border-[#173B59] focus:ring-[#173B59]"
                          } focus:outline-none focus:ring-1 transition-colors`}
                        />
                        <Mail className="w-4 h-4 text-[#426987] absolute left-3 top-3 pointer-events-none" />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* University / Institution */}
                    <div>
                      <label
                        htmlFor="institution"
                        className="block text-xs font-semibold text-[#10243A] uppercase tracking-wider mb-1.5"
                      >
                        University / Institution <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="institution"
                          name="institution"
                          value={formData.institution}
                          onChange={handleChange}
                          placeholder="University name"
                          className={`w-full px-3.5 py-2.5 pl-9 rounded-md text-sm bg-white border ${
                            errors.institution
                              ? "border-red-500 focus:ring-red-400"
                              : "border-[#E8EBEF] focus:border-[#173B59] focus:ring-[#173B59]"
                          } focus:outline-none focus:ring-1 transition-colors`}
                        />
                        <Building className="w-4 h-4 text-[#426987] absolute left-3 top-3 pointer-events-none" />
                      </div>
                      {errors.institution && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.institution}
                        </p>
                      )}
                    </div>

                    {/* Designation / Role */}
                    <div>
                      <label
                        htmlFor="designation"
                        className="block text-xs font-semibold text-[#10243A] uppercase tracking-wider mb-1.5"
                      >
                        Designation / Role <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="designation"
                          name="designation"
                          value={formData.designation}
                          onChange={handleChange}
                          placeholder="e.g. Dean, International Relations"
                          className={`w-full px-3.5 py-2.5 pl-9 rounded-md text-sm bg-white border ${
                            errors.designation
                              ? "border-red-500 focus:ring-red-400"
                              : "border-[#E8EBEF] focus:border-[#173B59] focus:ring-[#173B59]"
                          } focus:outline-none focus:ring-1 transition-colors`}
                        />
                        <Briefcase className="w-4 h-4 text-[#426987] absolute left-3 top-3 pointer-events-none" />
                      </div>
                      {errors.designation && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.designation}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Area of Interest */}
                  <div>
                    <label
                      htmlFor="interestArea"
                      className="block text-xs font-semibold text-[#10243A] uppercase tracking-wider mb-1.5"
                    >
                      Area of Interest <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="interestArea"
                        name="interestArea"
                        value={formData.interestArea}
                        onChange={handleChange}
                        className={`w-full px-3.5 py-2.5 pl-9 rounded-md text-sm bg-white border ${
                          errors.interestArea
                            ? "border-red-500 focus:ring-red-400"
                            : "border-[#E8EBEF] focus:border-[#173B59] focus:ring-[#173B59]"
                        } focus:outline-none focus:ring-1 transition-colors text-[#10243A]`}
                      >
                        <option value="">Select an area of interest...</option>
                        {interestOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <HelpCircle className="w-4 h-4 text-[#426987] absolute left-3 top-3 pointer-events-none" />
                    </div>
                    {errors.interestArea && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.interestArea}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-[#10243A] uppercase tracking-wider mb-1.5"
                    >
                      Message / Institutional Objectives <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please describe your university's current international goals, priority countries, or specific programmes of interest..."
                        className={`w-full px-3.5 py-2.5 pl-9 rounded-md text-sm bg-white border ${
                          errors.message
                            ? "border-red-500 focus:ring-red-400"
                            : "border-[#E8EBEF] focus:border-[#173B59] focus:ring-[#173B59]"
                        } focus:outline-none focus:ring-1 transition-colors`}
                      />
                      <MessageSquare className="w-4 h-4 text-[#426987] absolute left-3 top-3 pointer-events-none" />
                    </div>
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Form Submission Notice & Action */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md text-sm font-semibold text-white bg-[#10243A] hover:bg-[#173B59] transition-all duration-200 shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#173B59] disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Validating Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Institutional Enquiry</span>
                          <Send className="w-4 h-4 text-[#6D9B98]" />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-[#426987] mt-2">
                      Professional institutional inquiries only. B2B university advisory.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

