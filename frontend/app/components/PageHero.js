import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Reusable Himalayan Navy & Gold editorial hero banner for NIAC sub-pages.
 * Lightweight (zero backdrop-blur, zero external texture requests) and sized
 * to clear the sticky NiacHeader cleanly on mobile and desktop.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  align = "left",
  children,
}) {
  const isCentered = align === "center";

  return (
    <section className="relative overflow-hidden bg-[#081433] pt-32 sm:pt-36 pb-12 sm:pb-16 border-b border-[#C9A961]/25">
      {/* Subtle architectural gradient wash (pure CSS, zero blur filters) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 88% 0%, rgba(201,169,97,0.14), transparent 65%), linear-gradient(180deg, rgba(11,29,72,0.5) 0%, rgba(8,20,51,1) 100%)",
        }}
      />
      <div className="pointer-events-none absolute top-0 right-0 h-[3px] w-1/3 bg-[#C9A961]" />

      <div
        className={`relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8 ${
          isCentered ? "text-center" : ""
        }`}
      >
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-1.5 mb-4 text-[11px] font-semibold tracking-[0.14em] uppercase ${
              isCentered ? "justify-center" : ""
            }`}
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="text-white/75 hover:text-[#F2D58B] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#F2D58B] truncate max-w-[260px] sm:max-w-[420px]">
                      {crumb.label}
                    </span>
                  )}
                </span>
              );
            })}
          </nav>
        )}

        {eyebrow && (
          <div
            className={`inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C9A961] mb-3 ${
              isCentered ? "justify-center" : ""
            }`}
          >
            <span className="h-px w-6 bg-[#C9A961]" />
            <span>{eyebrow}</span>
            {isCentered && <span className="h-px w-6 bg-[#C9A961]" />}
          </div>
        )}

        <h1
          className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.14] tracking-tight ${
            isCentered ? "max-w-3xl mx-auto" : "max-w-3xl"
          }`}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className={`text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed mt-4 ${
              isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
            }`}
          >
            {subtitle}
          </p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
