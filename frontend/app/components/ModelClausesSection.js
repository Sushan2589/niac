"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  FileText,
  Calculator,
  Scale,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import HelloWokilCard from "./HelloWokilCard";

const CLAUSE_TABS = [
  {
    id: "arbitration",
    label: "Arbitration",
    badge: "NIAC Arbitration Rules, 2077",
    summary:
      "Standard institutional arbitration clause for domestic and international commercial contracts administered by NIAC.",
    supportsTribunal: true,
    supportsSeat: true,
    rulesUrl: "/pdfs/NIAC-Arbitration-Rules-2077-English-PDF.pdf",
    rulesLabel: "NIAC Arbitration Rules (EN)",
  },
  {
    id: "mediation",
    label: "KCMC Mediation",
    badge: "KCMC Mediation Rules, 2077",
    summary:
      "Confidential, party-driven commercial mediation administered through NIAC's Kathmandu Center for Mediation & Conciliation.",
    supportsTribunal: false,
    supportsSeat: false,
    rulesUrl: "/pdfs/KCMC-Mediation-Rules-2077-Nepali-PDF.pdf",
    rulesLabel: "KCMC Mediation Rules",
  },
  {
    id: "med-arb",
    label: "Med-Arb",
    badge: "Multi-Tier Escalation",
    summary:
      "Structured two-tier clause inviting amicable mediation first, with seamless escalation to binding NIAC arbitration if unresolved.",
    supportsTribunal: true,
    supportsSeat: true,
    rulesUrl: "/pdfs/NIAC-Arbitration-Rules-2077-English-PDF.pdf",
    rulesLabel: "NIAC Arbitration Rules (EN)",
  },
  {
    id: "apcam",
    label: "APCAM Cross-Border",
    badge: "Asia-Pacific Unified Rules",
    summary:
      "Harmonized cross-border arbitration clause under the Asia Pacific Centre for Arbitration & Mediation (APCAM) hosted by NIAC.",
    supportsTribunal: true,
    supportsSeat: true,
    rulesUrl: "/apcam",
    rulesLabel: "Explore APCAM Framework",
    isInternalRule: true,
  },
];

function buildClauseText(tabId, { tribunal, language, seat }) {
  const tribunalPhrase =
    tribunal === "sole" ? "a sole arbitrator" : "three (3) arbitrators";

  if (tabId === "mediation") {
    return `Any dispute, controversy, or claim arising out of or relating to this contract, or the breach, termination, or invalidity thereof, shall first be submitted to mediation administered by the Nepal International ADR Center (NIAC) through its Kathmandu Center for Mediation & Conciliation (KCMC) in accordance with the KCMC Mediation Rules, 2077 in force at the time of commencement.\n\nThe place of mediation shall be Kathmandu, Nepal, and the language of the mediation shall be ${language}.`;
  }

  if (tabId === "med-arb") {
    return `If any dispute, controversy, or claim arises out of or relates to this contract, including its formation, breach, termination, or validity, the parties shall first seek to resolve it through mediation administered by the Nepal International ADR Center (NIAC) in accordance with the KCMC Mediation Rules, 2077.\n\nIf the dispute is not settled within thirty (30) days of the commencement of mediation, or such further period as the parties may agree in writing, it shall be referred to and finally resolved by arbitration administered by NIAC in accordance with the NIAC Arbitration Rules, 2077 in force at the time of commencement.\n\nThe number of arbitrators shall be ${tribunalPhrase}. The seat of arbitration shall be ${seat}. The language of the arbitral proceedings shall be ${language}.`;
  }

  if (tabId === "apcam") {
    return `Any dispute, controversy, or claim arising out of or relating to this contract, including its existence, validity, interpretation, performance, breach, or termination, shall be referred to and finally resolved by arbitration administered by the Nepal International ADR Center (NIAC) under the unified APCAM Arbitration Rules in force when the Notice of Arbitration is submitted.\n\nThe number of arbitrators shall be ${tribunalPhrase}. The seat of arbitration shall be ${seat}. The language of the arbitration shall be ${language}.`;
  }

  // Standard NIAC Arbitration
  return `Any dispute, controversy, or claim arising out of or relating to this contract, including its formation, interpretation, breach, termination, or validity, shall be finally settled by arbitration administered by the Nepal International ADR Center (NIAC) in accordance with the NIAC Arbitration Rules, 2077 in force at the time of commencement of the arbitration.\n\nThe appointing authority shall be the Nepal International ADR Center (NIAC). The number of arbitrators shall be ${tribunalPhrase}. The place (seat) of arbitration shall be ${seat}. The language to be used in the arbitral proceedings shall be ${language}.`;
}

export default function ModelClausesSection() {
  const [activeTab, setActiveTab] = useState("arbitration");
  const [tribunal, setTribunal] = useState("three");
  const [language, setLanguage] = useState("English");
  const [seat, setSeat] = useState("Kathmandu, Nepal");
  const [copied, setCopied] = useState(false);

  const currentTab =
    CLAUSE_TABS.find((t) => t.id === activeTab) || CLAUSE_TABS[0];

  const clauseText = buildClauseText(activeTab, { tribunal, language, seat });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(clauseText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = clauseText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="model-clauses"
      className="section-auto py-20 sm:py-24 bg-white border-b border-slate-200/70"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Intro */}
          <div className="lg:col-span-5 reveal">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-3">
              <span className="h-px w-6 bg-[#C9A961]" />
              For Counsel &amp; Contract Drafters
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B1D48] font-bold leading-tight mb-4">
              Model Dispute Resolution Clauses
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Drafting domestic or cross-border commercial contracts? Customize
              and copy recommended NIAC institutional clauses tailored to your
              tribunal size, seat, and language.
            </p>

            {/* Quick Practitioner Links */}
            <div className="space-y-3 mb-6">
              {currentTab.isInternalRule ? (
                <Link
                  href={currentTab.rulesUrl}
                  className="group flex items-center justify-between p-4 rounded-xl bg-[#F6F7FA] border border-slate-200/85 hover:border-[#C9A961] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#0B1D48] text-[#F2D58B] flex items-center justify-center shrink-0">
                      <Scale className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0B1D48] group-hover:text-[#9F8320] transition-colors">
                        {currentTab.rulesLabel}
                      </div>
                      <div className="text-xs text-slate-500">
                        Unified Asia-Pacific dispute rules
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B1D48] group-hover:translate-x-0.5 transition-all" />
                </Link>
              ) : (
                <a
                  href={currentTab.rulesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 rounded-xl bg-[#F6F7FA] border border-slate-200/85 hover:border-[#C9A961] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#0B1D48] text-[#F2D58B] flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0B1D48] group-hover:text-[#9F8320] transition-colors">
                        {currentTab.rulesLabel}
                      </div>
                      <div className="text-xs text-slate-500">
                        Download official rules PDF
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B1D48] transition-colors" />
                </a>
              )}

              <Link
                href="/fee-calculator"
                className="group flex items-center justify-between p-4 rounded-xl bg-[#F6F7FA] border border-slate-200/85 hover:border-[#C9A961] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#C9A961]/20 border border-[#C9A961]/40 text-[#9F8320] flex items-center justify-center shrink-0">
                    <Calculator className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0B1D48] group-hover:text-[#9F8320] transition-colors">
                      NIAC Fee Calculator
                    </div>
                    <div className="text-xs text-slate-500">
                      Estimate administrative &amp; arbitrator fees
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0B1D48] group-hover:translate-x-0.5 transition-all" />
              </Link>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Note: Model wording is provided as institutional drafting
              guidance. Counsel should align governing law, seat, and emergency
              provisions with applicable national legislation.
            </p>
          </div>

          {/* Right Interactive Clause Builder */}
          <div className="lg:col-span-7 reveal">
            <div className="rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden">
              {/* Top Navy Header + Tabs */}
              <div className="bg-[#081433] px-4 sm:px-6 pt-5 pb-4 border-b border-[#C9A961]/30">
                <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
                  {CLAUSE_TABS.map((tab) => {
                    const isActive = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.id);
                          setCopied(false);
                        }}
                        className={`px-3.5 py-2 rounded-md text-xs font-semibold tracking-wide whitespace-nowrap transition-colors border ${
                          isActive
                            ? "bg-[#C9A961] text-[#081433] border-[#C9A961] font-bold"
                            : "bg-white/5 text-slate-200 border-white/10 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Controls Bar */}
              <div className="px-4 sm:px-6 py-4 bg-[#F6F7FA] border-b border-slate-200/80 flex flex-wrap items-center gap-3 sm:gap-5">
                {currentTab.supportsTribunal && (
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Tribunal:
                    </span>
                    <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5">
                      {[
                        { value: "sole", label: "Sole" },
                        { value: "three", label: "Three" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setTribunal(opt.value)}
                          className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                            tribunal === opt.value
                              ? "bg-[#0B1D48] text-white"
                              : "text-slate-600 hover:text-[#0B1D48]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Language:
                  </span>
                  <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5">
                    {["English", "Nepali"].map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setLanguage(lang)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                          language === lang
                            ? "bg-[#0B1D48] text-white"
                            : "text-slate-600 hover:text-[#0B1D48]"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                {currentTab.supportsSeat && (
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Seat:
                    </span>
                    <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5">
                      {[
                        { value: "Kathmandu, Nepal", label: "Kathmandu" },
                        { value: "[City, Country]", label: "Custom" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSeat(opt.value)}
                          className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                            seat === opt.value
                              ? "bg-[#0B1D48] text-white"
                              : "text-slate-600 hover:text-[#0B1D48]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Clause Preview Body */}
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9F8320]">
                    {currentTab.badge}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-bold uppercase tracking-[0.12em] transition-all ${
                      copied
                        ? "bg-emerald-600 text-white"
                        : "bg-[#0B1D48] hover:bg-[#132C6B] text-white"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied Clause
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Clause
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-500 mb-4">
                  {currentTab.summary}
                </p>

                <div className="bg-[#FAFBFD] border border-slate-200/90 border-l-[3px] border-l-[#C9A961] rounded-r-lg p-5 sm:p-6">
                  {clauseText.split("\n\n").map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`font-serif text-[15px] sm:text-base text-[#0B1D48] leading-relaxed ${
                        idx > 0 ? "mt-3.5" : ""
                      }`}
                    >
                      &ldquo;{paragraph}&rdquo;
                    </p>
                  ))}
                </div>
              </div>

              {/* Contextual Legal Research Companion (Hello Wokil) */}
              <HelloWokilCard variant="strip" medium="model_clauses" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
