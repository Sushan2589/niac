import { ArrowUpRight, BookOpen, Scale, Search } from "lucide-react";

const BASE_URL = "https://hellowokil.com/";

function buildUrl(medium, topic) {
  const params = new URLSearchParams({
    utm_source: "niac",
    utm_medium: medium,
    utm_campaign: "hellowokil_partner",
  });
  if (topic) params.set("utm_content", topic);
  return `${BASE_URL}?${params.toString()}`;
}

const RESEARCH_CHIPS = [
  { label: "Arbitration Act 2055", slug: "arbitration-act-2055" },
  { label: "Supreme Court NKP Najir", slug: "nkp-najir" },
  { label: "Niti AI Drafting", slug: "niti-ai-drafting" },
];

/**
 * Contextual practitioner card for Hello Wokil (hellowokil.com) — Zoteva's
 * Nepal Legal AI research & drafting workspace. Matches NIAC's Himalayan Navy
 * & Antique Gold aesthetic so it feels like a native legal utility.
 */
export default function HelloWokilCard({
  variant = "sidebar",
  medium = "sidebar",
}) {
  if (variant === "strip") {
    return (
      <div className="bg-[#081433] px-5 sm:px-7 py-5 border-t border-[#C9A961]/30 text-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 100% 0%, rgba(201,169,97,0.16), transparent 70%)",
          }}
        />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F2D58B]">
                <Scale className="w-3.5 h-3.5 text-[#C9A961]" />
                Legal Research Companion &middot; Hello Wokil
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-slate-400">
                Technology by Zoteva
              </span>
            </div>
            <p className="font-serif text-base sm:text-[17px] font-semibold text-white leading-snug">
              Verify Nepal Arbitration Act 2055 provisions, Supreme Court NKP
              Najir &amp; draft pleadings in Nepali, English, or Romanized.
            </p>
            <div className="flex flex-wrap items-center gap-1.5 mt-3">
              {RESEARCH_CHIPS.map((chip) => (
                <a
                  key={chip.slug}
                  href={buildUrl(medium, chip.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] hover:bg-[#C9A961]/20 border border-white/15 hover:border-[#C9A961]/60 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-slate-200 hover:text-[#F2D58B] transition-colors"
                >
                  <Search className="w-2.5 h-2.5 text-[#C9A961]" />
                  {chip.label}
                </a>
              ))}
            </div>
          </div>

          <a
            href={buildUrl(medium, "cta-primary")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-sheen inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-b from-[#D4AF37] to-[#B08A2E] hover:from-[#E0BD49] hover:to-[#C0993A] text-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] shadow-md transition-all shrink-0"
          >
            Research on Hello Wokil
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#081433] border-t-[3px] border-t-[#C9A961] p-6 sm:p-7 text-white relative overflow-hidden shadow-sm">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 100% 0%, rgba(201,169,97,0.16), transparent 65%)",
        }}
      />
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F2D58B]">
            <BookOpen className="w-3.5 h-3.5 text-[#C9A961]" />
            Legal Research Companion
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Hello Wokil
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-white leading-snug mb-2">
          Nepal Law &amp; NKP Precedent Desk
        </h3>

        <p className="text-xs sm:text-[13px] text-slate-300/90 leading-relaxed mb-4">
          Verify Nepal Acts, Rules, and Supreme Court NKP precedents, or draft
          court-ready pleadings in Nepali, English, or Romanized with Niti AI.
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {RESEARCH_CHIPS.map((chip) => (
            <a
              key={chip.slug}
              href={buildUrl(medium, chip.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] hover:bg-[#C9A961]/20 border border-white/15 hover:border-[#C9A961]/60 px-2.5 py-1 text-[10px] font-semibold text-slate-200 hover:text-[#F2D58B] transition-colors"
            >
              <Search className="w-2.5 h-2.5 text-[#C9A961]" />
              {chip.label}
            </a>
          ))}
        </div>

        <a
          href={buildUrl(medium, "cta-primary")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold-sheen w-full inline-flex items-center justify-center gap-2 bg-[#C9A961] hover:bg-[#F2D58B] text-[#081433] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors"
        >
          Open Hello Wokil
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
