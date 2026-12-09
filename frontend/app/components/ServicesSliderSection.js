"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useServices } from "../hooks/usePracticeAreas";

const SERVICE_ORDER = {
  arbitration: 1,
  arbitrations: 1,
  mediation: 2,
  adjudication: 3,
  "med-arb/ arb-med": 4,
  "med-arb / arb-med": 4,
  "adjudication & med-arb": 4,
};

function getServiceFallbackExcerpt(title = "") {
  const t = title.toLowerCase();
  if (t.includes("arbitration")) {
    return "Administered domestic and cross-border commercial arbitration under NIAC Rules 2077, with awards enforceable worldwide under the 1958 New York Convention.";
  }
  if (t.includes("mediation")) {
    return "Confidential, party-led commercial and civil mediation facilitated by accredited KCMC neutrals to preserve business relationships.";
  }
  if (t.includes("adjudication")) {
    return "Fast-track, binding interim dispute determination tailored for construction, hydropower, infrastructure, and EPC contracts.";
  }
  if (t.includes("med-arb") || t.includes("arb-med")) {
    return "Flexible hybrid dispute resolution combining amicable mediation with the finality of a binding arbitral award when settlement requires closure.";
  }
  if (t.includes("training")) {
    return "Accredited arbitration and mediation workshops, seminars, and certification programs for counsel, engineers, and corporate leaders.";
  }
  return "Institutional alternative dispute resolution administered by the Nepal International ADR Center Secretariat in Kathmandu.";
}

export default function ServicesSliderSection() {
  const { Services: apiServices, loading } = useServices();
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileTrackRef = useRef(null);

  const services = useMemo(() => {
    const mapped = (apiServices || []).map((s) => ({
      title: s.name,
      slug: s.slug,
      excerpt: s.excerpt?.trim() || getServiceFallbackExcerpt(s.name),
      image: s.featured_image_url || "/images/lawbg.jpg",
    }));

    return mapped.sort((a, b) => {
      const ra = SERVICE_ORDER[a.title.toLowerCase().trim()] ?? 99;
      const rb = SERVICE_ORDER[b.title.toLowerCase().trim()] ?? 99;
      return ra - rb;
    });
  }, [apiServices]);

  const count = services.length;
  const safeActive = count > 0 ? Math.min(activeIndex, count - 1) : 0;

  const stepSlide = (delta) => {
    if (count === 0) return;
    const next = (safeActive + delta + count) % count;
    setActiveIndex(next);

    // Also scroll mobile horizontal track smoothly when visible
    const track = mobileTrackRef.current;
    if (track && track.children[next]) {
      track.children[next].scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Compact Editorial Header + Slider Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10 reveal">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-2.5">
              <span className="h-px w-6 bg-[#C9A961]" />
              Dispute Resolution Practice
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-[#0B1D48] font-bold leading-[1.14]">
              Our Institutional Services
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#0B1D48] hover:text-[#9F8320] transition-colors"
            >
              All Services <ArrowRight className="w-4 h-4" />
            </Link>

            {count > 1 && (
              <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
                <span className="text-xs font-semibold tabular-nums text-slate-500 mr-1">
                  {String(safeActive + 1).padStart(2, "0")}{" "}
                  <span className="text-slate-300">/</span>{" "}
                  {String(count).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  aria-label="Previous service"
                  className="w-9 h-9 rounded-full border border-slate-300 hover:border-[#0B1D48] hover:bg-[#081433] hover:text-[#F2D58B] text-[#0B1D48] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  aria-label="Next service"
                  className="w-9 h-9 rounded-full border border-slate-300 hover:border-[#0B1D48] hover:bg-[#081433] hover:text-[#F2D58B] text-[#0B1D48] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex gap-4 h-[380px] sm:h-[420px]">
            <div className="flex-[2.2] rounded-2xl bg-slate-100 border border-slate-200" />
            <div className="hidden lg:block flex-1 rounded-2xl bg-slate-100 border border-slate-200" />
            <div className="hidden lg:block flex-1 rounded-2xl bg-slate-100 border border-slate-200" />
            <div className="hidden lg:block flex-1 rounded-2xl bg-slate-100 border border-slate-200" />
          </div>
        ) : count > 0 ? (
          <>
            {/* DESKTOP: Single-Row Dribbble Hover-Expanding Slider */}
            <div className="hidden lg:flex gap-4 h-[430px] xl:h-[450px] reveal">
              {services.map((service, i) => {
                const isActive = i === safeActive;
                const num = String(i + 1).padStart(2, "0");

                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onMouseEnter={() => setActiveIndex(i)}
                    onFocus={() => setActiveIndex(i)}
                    className={`group relative rounded-2xl overflow-hidden bg-[#081433] border transition-[flex-grow,border-color,box-shadow] duration-500 ease-out min-w-0 ${
                      isActive
                        ? "flex-[2.45] border-[#C9A961]/80 shadow-[0_24px_54px_rgba(8,20,51,0.22)]"
                        : "flex-[1] border-slate-200/80 shadow-sm hover:border-[#C9A961]/60"
                    }`}
                  >
                    {/* Background Photo */}
                    <img
                      src={service.image}
                      alt={service.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/images/lawbg.jpg";
                      }}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                        isActive ? "scale-105" : "scale-100"
                      }`}
                    />

                    {/* Dynamic Contrast Gradient */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{
                        background: isActive
                          ? "linear-gradient(180deg, rgba(8,20,51,0.22) 0%, rgba(8,20,51,0.52) 45%, rgba(8,20,51,0.95) 100%)"
                          : "linear-gradient(180deg, rgba(8,20,51,0.42) 0%, rgba(8,20,51,0.68) 55%, rgba(8,20,51,0.96) 100%)",
                      }}
                    />

                    {/* Top Index + Corner Arrow */}
                    <div className="absolute top-5 inset-x-5 flex items-center justify-between gap-2 z-10">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.18em] border transition-colors duration-300 ${
                          isActive
                            ? "bg-[#C9A961] text-[#081433] border-[#C9A961]"
                            : "bg-[#081433]/85 text-[#F2D58B] border-[#C9A961]/40"
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${
                          isActive
                            ? "bg-[#C9A961] border-[#C9A961] text-[#081433] rotate-0"
                            : "bg-white/10 border-white/20 text-white"
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Bottom Content (Expands smoothly on active/hover) */}
                    <div className="absolute inset-x-0 bottom-0 p-6 xl:p-7 z-10 flex flex-col justify-end">
                      <div
                        className={`h-[2px] bg-[#C9A961] mb-3 transition-all duration-500 ${
                          isActive ? "w-14" : "w-7"
                        }`}
                      />
                      <h3
                        className={`font-serif font-bold text-white leading-snug transition-all duration-300 ${
                          isActive
                            ? "text-2xl xl:text-3xl mb-2.5"
                            : "text-xl mb-1.5"
                        }`}
                      >
                        {service.title}
                      </h3>

                      {/* Description smoothly reveals when expanded */}
                      <div
                        className={`overflow-hidden transition-all duration-500 ${
                          isActive
                            ? "max-h-36 opacity-100 mt-1"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <p className="text-sm text-slate-200/90 leading-relaxed max-w-lg line-clamp-3 mb-5">
                          {service.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-2 bg-[#C9A961] text-[#081433] px-4 py-2 rounded-md text-[11px] font-bold uppercase tracking-[0.15em]">
                          Explore Practice
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {!isActive && (
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F2D58B]/85 mt-1">
                          Explore <ArrowRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* MOBILE & TABLET: Smooth Single-Row Horizontal Snap Slider */}
            <div className="lg:hidden">
              <div
                ref={mobileTrackRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-5 px-5 sm:-mx-8 sm:px-8 scrollbar-hide"
              >
                {services.map((service, i) => {
                  const num = String(i + 1).padStart(2, "0");
                  return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setActiveIndex(i)}
                      className="group relative shrink-0 w-[82vw] sm:w-[340px] h-[360px] snap-start rounded-2xl overflow-hidden bg-[#081433] border border-slate-200/80 shadow-md"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/lawbg.jpg";
                        }}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(8,20,51,0.2) 0%, rgba(8,20,51,0.55) 48%, rgba(8,20,51,0.95) 100%)",
                        }}
                      />
                      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#081433]/85 border border-[#C9A961]/45 text-[10px] font-bold tracking-[0.18em] text-[#F2D58B]">
                          {num}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-5 z-10">
                        <div className="h-[2px] w-10 bg-[#C9A961] mb-2.5" />
                        <h3 className="font-serif text-xl font-bold text-white mb-2 leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-xs text-slate-200/85 leading-relaxed line-clamp-2 mb-4">
                          {service.excerpt}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#F2D58B]">
                          Explore Practice <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Subtle Pill Dots */}
              {count > 1 && (
                <div className="flex items-center justify-center gap-1.5 mt-3">
                  {services.map((s, idx) => (
                    <button
                      key={s.slug}
                      type="button"
                      aria-label={`Show ${s.title}`}
                      onClick={() => stepSlide(idx - safeActive)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === safeActive
                          ? "w-7 bg-[#0B1D48]"
                          : "w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <p className="text-center text-slate-500 text-sm py-12">
            Our services are being updated. Please check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
