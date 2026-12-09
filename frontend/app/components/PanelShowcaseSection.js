"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Globe2, Scale, Users } from "lucide-react";
import { useTeams } from "../hooks/useAttorneys";

const ROSTER_TABS = [
  {
    id: "leadership",
    label: "Leadership & Patrons",
    shortLabel: "Leadership",
    icon: Users,
    viewAllHref: "/team",
    viewAllLabel: "View Full Leadership & Team",
    match: (t) => {
      const cat = (t.category || "").toLowerCase();
      return (
        cat.includes("patron") ||
        cat.includes("executive") ||
        cat.includes("founder") ||
        cat.includes("our team")
      );
    },
  },
  {
    id: "international",
    label: "International Panelists",
    shortLabel: "International",
    icon: Globe2,
    viewAllHref: "/international-panelist",
    viewAllLabel: "View International Panel",
    match: (t) => {
      const p = (t.panelist || "").toLowerCase();
      const c = (t.category || "").toLowerCase();
      return p.includes("international") || c.includes("international");
    },
  },
  {
    id: "national",
    label: "National & Mediation",
    shortLabel: "National & Mediators",
    icon: Scale,
    viewAllHref: "/national-panelist",
    viewAllLabel: "View National & Mediation Rosters",
    match: (t) => {
      const p = (t.panelist || "").toLowerCase();
      const c = (t.category || "").toLowerCase();
      return (
        p.includes("national") ||
        p.includes("mediation") ||
        c.includes("national") ||
        c.includes("mediation")
      );
    },
  },
];

function getInitials(name) {
  if (!name) return "N";
  const parts = name
    .replace(/^(Hon\.|Dr\.|Adv\.|Sr\.|Prof\.|Mr\.|Ms\.|Mrs\.|Justice)\s+/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return name.charAt(0).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function PortraitCard({ member, index }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(member.photo_url) && !imgFailed;
  const firstSpec = (member.specializations || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)[0];

  const roleText =
    member.job_title ||
    (member.category || "").split(",")[0]?.trim() ||
    "Accredited Panelist";

  return (
    <Link
      href={`/team/${member.slug}`}
      className="group flex flex-col rounded-xl overflow-hidden bg-[#0C1B40] border border-white/12 hover:border-[#C9A961]/75 transition-all duration-300 hover:-translate-y-1 shadow-lg"
      style={{ transitionDelay: `${index * 55}ms` }}
    >
      {/* Clean Unobstructed Portrait Frame (natural 5:4 headshot ratio) */}
      <div className="relative aspect-[5/4] bg-[#0A1736] overflow-hidden">
        {showPhoto ? (
          <img
            src={member.photo_url}
            alt={member.full_name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#112659] to-[#081433] p-6">
            <div className="w-16 h-16 rounded-full border border-[#C9A961]/50 bg-[#081433] flex items-center justify-center mb-2.5">
              <span className="font-serif text-xl font-bold text-[#F2D58B] tracking-wider">
                {getInitials(member.full_name)}
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C9A961]/75">
              NIAC Panelist
            </span>
          </div>
        )}

        {/* Subtle Specialization Pill */}
        {firstSpec && (
          <span className="absolute top-3 left-3 max-w-[85%] truncate text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#081433]/90 text-[#F2D58B] border border-[#C9A961]/40 px-2.5 py-1 rounded-full">
            {firstSpec}
          </span>
        )}
      </div>

      {/* Dedicated Identity Footer (zero text overlapping the portrait) */}
      <div className="p-5 flex-1 flex flex-col justify-between border-t border-white/10">
        <div>
          <div className="h-[2px] w-7 bg-[#C9A961] mb-3 group-hover:w-12 transition-all duration-300" />
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F2D58B] line-clamp-1 mb-1">
            {roleText}
          </p>
          <h3 className="font-serif text-lg sm:text-[19px] font-bold text-white leading-snug line-clamp-2 mb-4">
            {member.full_name}
          </h3>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-300 group-hover:text-[#F2D58B] transition-colors pt-3 border-t border-white/10">
          <span>View Profile</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function PanelShowcaseSection() {
  const { teams, loading } = useTeams();
  const [activeTabId, setActiveTabId] = useState("leadership");

  const activeTab = ROSTER_TABS.find((t) => t.id === activeTabId) || ROSTER_TABS[0];

  const displayedMembers = useMemo(() => {
    if (!teams || teams.length === 0) return [];
    const matched = teams.filter(activeTab.match);
    const pool = matched.length > 0 ? matched : teams;

    const isLeadership = (m) => {
      const cat = (m.category || "").toLowerCase();
      return (
        cat.includes("patron") ||
        cat.includes("executive") ||
        cat.includes("founder")
      );
    };

    const scored = [...pool].sort((a, b) => {
      // On International / National tabs, prefer dedicated panelists over repeating Executive Directors
      if (activeTabId !== "leadership") {
        const aNonLead = isLeadership(a) ? 1 : 0;
        const bNonLead = isLeadership(b) ? 1 : 0;
        const aPhoto = a.photo_url ? 0 : 1;
        const bPhoto = b.photo_url ? 0 : 1;
        if (aPhoto !== bPhoto) return aPhoto - bPhoto;
        if (aNonLead !== bNonLead) return aNonLead - bNonLead;
        return 0;
      }

      const aPhoto = a.photo_url ? 1 : 0;
      const bPhoto = b.photo_url ? 1 : 0;
      if (aPhoto !== bPhoto) return bPhoto - aPhoto;

      const rank = (m) => {
        const cat = (m.category || "").toLowerCase();
        if (cat.includes("patron")) return 0;
        if (cat.includes("executive")) return 1;
        if (cat.includes("founder")) return 2;
        return 3;
      };
      return rank(a) - rank(b);
    });

    return scored.slice(0, 4);
  }, [teams, activeTab, activeTabId]);

  return (
    <section className="section-auto relative py-20 sm:py-24 bg-[#081433] text-white overflow-hidden">
      {/* Subtle architectural gold glow (CSS only, zero blur filter) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 85% 15%, rgba(201,169,97,0.14), transparent 65%), radial-gradient(ellipse 50% 45% at 10% 90%, rgba(30,58,138,0.28), transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top Editorial Header + Single-Row Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12 reveal">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A961] mb-3">
              <span className="h-px w-6 bg-[#C9A961]" />
              Authority &amp; Credentials
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-white font-bold leading-[1.15] mb-3">
              Distinguished Panel of Neutrals
            </h2>
            <p className="text-slate-300/85 text-sm sm:text-base leading-relaxed">
              Former Chief Justices, Senior Advocates, international
              arbitrators, engineers, and accredited mediators presiding over
              domestic and cross-border mandates.
            </p>
          </div>

          {/* Crisp Single-Row 3-Tab Switcher */}
          <div
            role="tablist"
            aria-label="NIAC Panel Categories"
            className="flex items-center gap-1.5 bg-white/[0.05] p-1.5 rounded-xl border border-white/12 overflow-x-auto max-w-full scrollbar-hide shrink-0 w-fit"
          >
            {ROSTER_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2.5 rounded-lg text-[11.5px] sm:text-xs font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-[#C9A961] text-[#081433] font-bold shadow-sm"
                      : "text-slate-200 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Editorial Profile Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[370px] rounded-xl bg-white/[0.06] border border-white/10"
              />
            ))}
          </div>
        ) : displayedMembers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedMembers.map((member, idx) => (
              <PortraitCard
                key={`${activeTabId}-${member.id || member.slug}`}
                member={member}
                index={idx}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/12 bg-white/[0.04] p-10 text-center">
            <p className="text-slate-300 text-sm">
              Explore NIAC&apos;s complete directory of arbitrators and mediators.
            </p>
          </div>
        )}

        {/* Roster Quick Links Footer */}
        <div className="mt-10 pt-8 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
            <Link
              href="/team"
              className="hover:text-[#F2D58B] transition-colors font-medium"
            >
              Leadership &amp; Team &rarr;
            </Link>
            <Link
              href="/national-panelist"
              className="hover:text-[#F2D58B] transition-colors font-medium"
            >
              National Panelists &rarr;
            </Link>
            <Link
              href="/international-panelist"
              className="hover:text-[#F2D58B] transition-colors font-medium"
            >
              International Panelists &rarr;
            </Link>
            <Link
              href="/mediation-panelist"
              className="hover:text-[#F2D58B] transition-colors font-medium"
            >
              Mediation Panelists &rarr;
            </Link>
          </div>

          <Link
            href={activeTab.viewAllHref}
            className="inline-flex items-center gap-2 bg-[#C9A961] hover:bg-[#F2D58B] text-[#081433] px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.14em] transition-colors shrink-0"
          >
            {activeTab.viewAllLabel}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
