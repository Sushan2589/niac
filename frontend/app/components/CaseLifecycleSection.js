"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Users,
  Scale,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

const LIFECYCLE_STEPS = [
  {
    number: "01",
    shortTitle: "Notice & Filing",
    title: "Request for Arbitration or Mediation",
    timeline: "Days 1 – 14",
    icon: FileText,
    summary:
      "Proceedings commence when the Claimant files a Request with the NIAC Secretariat in Kathmandu (in person or electronically), accompanied by the governing contract clause and initial filing fee.",
    highlights: [
      "Electronic and physical filing accepted by the NIAC Secretariat",
      "Transparent institutional fee calculation available upfront",
      "Model clauses recognized for domestic and cross-border contracts",
    ],
    ctaLabel: "Use Model Clauses",
    ctaHref: "#model-clauses",
    secondaryLabel: "Estimate Fees",
    secondaryHref: "/fee-calculator",
  },
  {
    number: "02",
    shortTitle: "Tribunal Constitution",
    title: "Appointment of Accredited Neutrals",
    timeline: "Days 15 – 30",
    icon: Users,
    summary:
      "Parties nominate a Sole Arbitrator, Three-Member Tribunal, or Accredited KCMC Mediator from NIAC's national, international, and APCAM-aligned rosters—or authorize NIAC to appoint independently.",
    highlights: [
      "Strict independence and conflict-of-interest disclosure checks",
      "Access to jurists, senior advocates, engineers & sector specialists",
      "Cross-border neutral appointments across 8 APCAM jurisdictions",
    ],
    ctaLabel: "Explore Panel of Neutrals",
    ctaHref: "/international-panelist",
    secondaryLabel: "National Panelists",
    secondaryHref: "/national-panelist",
  },
  {
    number: "03",
    shortTitle: "Case Management & Hearings",
    title: "Efficient Procedural Schedule & Hearings",
    timeline: "Tailored Schedule",
    icon: Scale,
    summary:
      "The Tribunal establishes a clear procedural timetable in consultation with counsel. Hearings may be conducted physically in Kathmandu, fully online, or in hybrid format for international parties.",
    highlights: [
      "Expedited procedures available for time-sensitive commercial disputes",
      "Dedicated case management support from the NIAC Secretariat",
      "Virtual and hybrid hearing capability for overseas counsel & witnesses",
    ],
    ctaLabel: "Read NIAC Rules (PDF)",
    ctaHref: "/pdfs/NIAC-Arbitration-Rules-2077-English-PDF.pdf",
    isExternal: true,
    secondaryLabel: "Schedule Consultation",
    secondaryHref: "/appointments",
  },
  {
    number: "04",
    shortTitle: "Final Award & Enforcement",
    title: "Reasoned Award Recognized Worldwide",
    timeline: "Final & Binding",
    icon: ShieldCheck,
    summary:
      "Upon closing submissions, the Tribunal renders a reasoned, binding arbitral award (or enforceable mediated settlement agreement) backed by Nepal's Arbitration Act and the 1958 New York Convention.",
    highlights: [
      "Enforceable across 170+ New York Convention signatory states",
      "Confidential proceedings protecting commercial reputation",
      "Court-recognized settlement finality under Nepal's Mediation Act",
    ],
    ctaLabel: "Contact Secretariat",
    ctaHref: "/contact",
    secondaryLabel: "Explore Services",
    secondaryHref: "/services",
  },
];

export default function CaseLifecycleSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = LIFECYCLE_STEPS[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <section className="section-auto py-20 sm:py-24 bg-white border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14 reveal">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-3">
              <span className="h-px w-6 bg-[#C9A961]" />
              Procedural Architecture
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-[#0B1D48] font-bold leading-[1.15]">
              How a NIAC Proceeding Works
            </h2>
          </div>
          <p className="text-slate-500 text-sm sm:text-base max-w-md leading-relaxed">
            A structured, predictable four-stage process built for counsel,
            corporates, and cross-border parties seeking certainty from filing
            to enforcement.
          </p>
        </div>

        {/* Interactive Stepper Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 reveal">
          {LIFECYCLE_STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group text-left p-4 sm:p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#081433] border-[#C9A961] text-white shadow-[0_14px_32px_rgba(8,20,51,0.16)]"
                    : "bg-[#FAFBFD] border-slate-200/90 text-[#0B1D48] hover:border-[#C9A961]/70 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-serif text-xl sm:text-2xl font-bold leading-none ${
                      isActive ? "text-[#F2D58B]" : "text-[#C9A961]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-[#C9A961]/20 text-[#F2D58B]"
                        : "bg-[#0B1D48]/[0.05] text-[#0B1D48] group-hover:bg-[#0B1D48] group-hover:text-[#F2D58B]"
                    }`}
                  >
                    <StepIcon className="w-4 h-4" />
                  </span>
                </div>
                <p
                  className={`font-serif text-sm sm:text-base font-bold leading-snug mb-1 ${
                    isActive ? "text-white" : "text-[#0B1D48]"
                  }`}
                >
                  {step.shortTitle}
                </p>
                <p
                  className={`text-[11px] font-medium uppercase tracking-[0.12em] ${
                    isActive ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {step.timeline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Editorial Spread */}
        <div className="reveal rounded-2xl border border-slate-200/90 bg-[#F6F7FA] overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Narrative Block */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] bg-[#081433] text-[#F2D58B] px-3 py-1 rounded-full">
                    Stage {current.number} of 04
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-[#C9A961]" />
                    {current.timeline}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1D48] leading-snug mb-4">
                  {current.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
                  {current.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                {current.isExternal ? (
                  <a
                    href={current.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#081433] hover:bg-[#0B1D48] text-white px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                  >
                    {current.ctaLabel}
                    <ArrowRight className="w-3.5 h-3.5 text-[#F2D58B]" />
                  </a>
                ) : (
                  <Link
                    href={current.ctaHref}
                    className="inline-flex items-center gap-2 bg-[#081433] hover:bg-[#0B1D48] text-white px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                  >
                    {current.ctaLabel}
                    <ArrowRight className="w-3.5 h-3.5 text-[#F2D58B]" />
                  </Link>
                )}

                <Link
                  href={current.secondaryHref}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-slate-300 hover:border-[#0B1D48] text-xs font-bold uppercase tracking-[0.14em] text-[#0B1D48] transition-colors"
                >
                  {current.secondaryLabel}
                </Link>
              </div>
            </div>

            {/* Right Key Safeguards Panel */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-[#081433] text-white flex flex-col justify-between relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 70% at 100% 0%, rgba(201,169,97,0.16), transparent 65%)",
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A961]/15 border border-[#C9A961]/40 flex items-center justify-center text-[#F2D58B]">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A961]">
                      Institutional Safeguards
                    </p>
                    <p className="font-serif text-base font-semibold text-white">
                      Key Procedural Guarantees
                    </p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C9A961] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step progress bar */}
              <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  Progress
                </span>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#C9A961] to-[#F2D58B] transition-all duration-500"
                    style={{ width: `${((activeIndex + 1) / LIFECYCLE_STEPS.length) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-[#F2D58B]">
                  {activeIndex + 1}/4
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
