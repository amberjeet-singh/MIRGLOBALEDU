import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function WhoWeAre() {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#E8EBEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Visual Composition */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden border border-[#E8EBEF] shadow-md aspect-4/3 sm:aspect-16/10">
                <Image
                  src="/images/who-we-are.jpg"
                  alt="Academic leaders in a structured international university collaboration session"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[#10243A]/10" />
              </div>

              {/* Floating Editorial Quote / Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-8 bg-[#10243A] text-white p-6 rounded-lg shadow-xl max-w-sm border border-[#173B59]">
                <div className="flex items-center gap-2 text-[#6D9B98] text-xs font-semibold uppercase tracking-wider mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6D9B98]" />
                  <span>Strategic Positioning</span>
                </div>
                <p className="text-xs sm:text-sm text-[#E8EBEF] leading-relaxed">
                  &ldquo;Converting internationalisation goals into active global partnerships, student exchange programmes and academic collaborations.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-semibold tracking-wider uppercase bg-[#E8EBEF] text-[#173B59]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#173B59]" />
              <span>Who We Are</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#10243A] tracking-tight leading-tight">
              Making Internationalisation Actionable.
            </h2>

            <p className="text-base sm:text-lg text-[#426987] leading-relaxed font-normal">
              Internationalisation is more than an institutional goal. It
              requires the right global relationships, structured programmes and
              consistent execution. Mir Global supports Indian universities
              throughout this journey, helping turn international aspirations
              into practical partnerships and academic opportunities.
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#6D9B98] shrink-0 mt-0.5" />
                <p className="text-sm text-[#10243A]">
                  <strong className="font-semibold text-[#173B59]">
                    Institutional Alignment:
                  </strong>{" "}
                  Connecting university leadership with overseas institutions
                  that share complementary research and curriculum priorities.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#6D9B98] shrink-0 mt-0.5" />
                <p className="text-sm text-[#10243A]">
                  <strong className="font-semibold text-[#173B59]">
                    Beyond Symbolic MoUs:
                  </strong>{" "}
                  Structuring agreements that define tangible exchange numbers,
                  curriculum mappings, and joint initiatives.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#6D9B98] shrink-0 mt-0.5" />
                <p className="text-sm text-[#10243A]">
                  <strong className="font-semibold text-[#173B59]">
                    Operational Execution:
                  </strong>{" "}
                  Assisting institutional offices with delegation logistics,
                  meeting agendas, and ongoing collaborative follow-up.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#173B59] transition-colors group"
              >
                <span>Read more about our story and mission</span>
                <ArrowRight className="w-4 h-4 text-[#6D9B98] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

