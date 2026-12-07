"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Calendar,
  MapPin,
  Users,
  Handshake,
  Calculator,
  BookOpen,
  Scale,
  Clock,
  ShieldCheck,
  Award,
  CheckCircle2,
} from "lucide-react";
import { useServices } from "./hooks/usePracticeAreas";
import { useBlogs } from "./hooks/useBlogs";
import { useBulletins } from "./hooks/useBulletins";
import SummitCountdown from "./components/SummitCountdown";
import PhotoGallery from "./components/PhotoGallery";
import ModelClausesSection from "./components/ModelClausesSection";
import AddToCalendarButton from "./components/AddToCalendarButton";
import { HeroBackdrop, AnimatedCounter } from "./components/MotionPrimitives";
import { getBlogFallbackImage } from "@/lib/media";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
const REGISTER_URL = "https://register.niac.org.np/";
const SUMMIT_PATH = "/events/asia-adr-summit-2026-2nd-nepal-adr-week";

function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-12">
      {/* Lightweight Responsive Himalayan Backdrop */}
      <HeroBackdrop
        src="/images/screen.png"
        alt="Kathmandu cityscape with Himalayan mountains"
        overlayStyle={{
          background:
            "linear-gradient(180deg, rgba(6,15,41,0.72) 0%, rgba(9,23,61,0.78) 52%, rgba(6,15,41,0.92) 100%)",
        }}
        radialStyle={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 25%, rgba(201,169,97,0.16) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-20 text-center px-4 sm:px-8 max-w-6xl mx-auto w-full">
        {/* Co-host Event Pill */}
        <div className="hero-enter hero-enter-1 mb-3 sm:mb-4 inline-flex items-center gap-2.5 sm:gap-3 bg-[#081433]/85 px-4 sm:px-5 py-1.5 rounded-full border border-[#C9A961]/45">
          <span className="h-px w-3 sm:w-4 bg-[#C9A961]" />
          <span className="text-[#F2D58B] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em]">
            NIAC &times; AIADR &middot; Flagship International Summit
          </span>
          <span className="h-px w-3 sm:w-4 bg-[#C9A961]" />
        </div>

        {/* Display Headline */}
        <h1 className="hero-enter hero-enter-2 text-white font-serif font-bold text-[32px] sm:text-5xl lg:text-[54px] xl:text-[62px] mb-2.5 sm:mb-3 leading-[1.08] tracking-tight">
          Asia ADR Summit &amp;{" "}
          <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-[#F2D58B] via-[#D8B665] to-[#C9A961] italic">
            Nepal ADR Week 2027
          </span>
        </h1>

        {/* Theme Statement */}
        <p className="hero-enter hero-enter-3 font-serif italic text-base sm:text-lg md:text-xl text-white/90 mb-2.5 sm:mb-3">
          &ldquo;Reaching the Pinnacle of ADR in a Changing World&rdquo;
        </p>

        {/* Subtitle */}
        <p className="hero-enter hero-enter-3 text-slate-200/90 font-sans text-xs sm:text-sm md:text-base max-w-3xl mx-auto mb-5 sm:mb-6 leading-relaxed">
          NIAC and AIADR cordially invite arbitrators, mediators, jurists,
          lawyers, engineers, management professionals, chartered accountants,
          and academics to participate in this historic gathering in Kathmandu.
        </p>

        {/* Live Summit Countdown */}
        <div className="hero-enter hero-enter-4 mb-5 sm:mb-6">
          <SummitCountdown variant="hero" />
        </div>

        {/* Hero CTAs */}
        <div className="hero-enter hero-enter-5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#D4AF37] to-[#B08A2E] hover:from-[#E0BD49] hover:to-[#C0993A] text-white px-7 sm:px-8 py-3 sm:py-3.5 rounded-md font-sans text-xs sm:text-sm uppercase tracking-[0.16em] sm:min-w-[220px] shadow-lg hover:-translate-y-0.5 transition-all font-bold"
          >
            Register Now
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            href={SUMMIT_PATH}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/40 bg-[#081433]/60 hover:bg-[#0F2454]/80 hover:border-[#E6C87A] text-white px-7 sm:px-8 py-3 sm:py-3.5 rounded-md font-sans text-xs sm:text-sm uppercase tracking-[0.16em] sm:min-w-[220px] transition-all font-semibold"
          >
            Explore Summit Details
            <ArrowRight className="w-4 h-4" />
          </Link>
          <AddToCalendarButton label="Save Date" variant="hero" />
        </div>

        {/* Event Highlights (4 Crisp Translucent Navy Cards — zero blur lag) */}
        <div className="hero-enter hero-enter-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 max-w-5xl mx-auto">
          <div className="bg-[#081433]/82 border border-white/15 hover:border-[#C9A961]/55 hover:-translate-y-0.5 p-3 sm:p-4 rounded-xl text-white transition-all">
            <Calendar className="text-[#E6C87A] mb-1.5 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6 mx-auto" />
            <h3 className="font-serif font-bold text-sm sm:text-base mb-0.5">
              5–7 March 2027
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300/80">
              Main Summit &amp; Workshops
            </p>
          </div>

          <div className="bg-[#081433]/82 border border-white/15 hover:border-[#C9A961]/55 hover:-translate-y-0.5 p-3 sm:p-4 rounded-xl text-white transition-all">
            <MapPin className="text-[#E6C87A] mb-1.5 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6 mx-auto" />
            <h3 className="font-serif font-bold text-sm sm:text-base mb-0.5">
              Kathmandu, Nepal
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300/80">
              Gateway to the Himalayas
            </p>
          </div>

          <Link
            href="/international-panelist"
            className="bg-[#081433]/82 border border-white/15 hover:border-[#C9A961]/60 hover:bg-[#0F2454]/85 hover:-translate-y-0.5 p-3 sm:p-4 rounded-xl text-white transition-all block"
          >
            <Users className="text-[#E6C87A] mb-1.5 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6 mx-auto" />
            <h3 className="font-serif font-bold text-sm sm:text-base mb-0.5">
              45+ Speakers
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300/80">
              Global ADR Thought Leaders
            </p>
          </Link>

          <Link
            href="/supporting-organizations"
            className="bg-[#081433]/82 border border-white/15 hover:border-[#C9A961]/60 hover:bg-[#0F2454]/85 hover:-translate-y-0.5 p-3 sm:p-4 rounded-xl text-white transition-all block"
          >
            <Handshake className="text-[#E6C87A] mb-1.5 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6 mx-auto" />
            <h3 className="font-serif font-bold text-sm sm:text-base mb-0.5">
              40+ Partners
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300/80">
              Supporting Organizations
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}

function PractitionerQuickBar() {
  const actions = [
    {
      icon: Calculator,
      title: "Fee Calculator",
      desc: "Estimate institutional & arbitrator fees",
      href: "/fee-calculator",
      external: false,
    },
    {
      icon: Scale,
      title: "Panel of Neutrals",
      desc: "National, international & mediation rosters",
      href: "/national-panelist",
      external: false,
    },
    {
      icon: BookOpen,
      title: "Arbitration Rules",
      desc: "NIAC Rules 2077 (English & Nepali)",
      href: "/pdfs/NIAC-Arbitration-Rules-2077-English-PDF.pdf",
      external: true,
    },
    {
      icon: Calendar,
      title: "Book Consultation",
      desc: "Schedule with NIAC Secretariat",
      href: "/appointments",
      external: false,
    },
  ];

  return (
    <section className="bg-[#0B1D48] border-y border-[#C9A961]/25">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {actions.map((item) => {
            const Icon = item.icon;
            const inner = (
              <div className="group flex items-center gap-4 py-6 px-3 sm:px-5 transition-colors hover:bg-white/[0.04]">
                <div className="w-11 h-11 rounded-lg bg-[#C9A961]/15 border border-[#C9A961]/30 flex items-center justify-center text-[#E6C87A] shrink-0 group-hover:bg-[#C9A961] group-hover:text-[#081433] transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#F2D58B] transition-colors">
                    <span>{item.title}</span>
                    {item.external ? (
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    )}
                  </div>
                  <p className="text-xs text-slate-300/75 truncate mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );

            return item.external ? (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {inner}
              </a>
            ) : (
              <Link key={item.title} href={item.href} className="block">
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const { Services: apiServices, loading } = useServices();

  const services = apiServices.map((s) => ({
    title: s.name,
    slug: s.slug,
    excerpt: s.excerpt,
    image: s.featured_image_url || "/images/lawbg.jpg",
  }));

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-3">
            <span className="h-px w-6 bg-[#C9A961]" />
            Dispute Resolution Services
            <span className="h-px w-6 bg-[#C9A961]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-[#0B1D48] font-bold leading-tight mb-3">
            Our Services
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Institutional arbitration, commercial mediation, hybrid dispute
            resolution, and capacity building tailored to domestic and
            cross-border mandates.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl overflow-hidden border border-slate-200"
              >
                <div className="aspect-[4/3] bg-slate-200" />
                <div className="p-5 space-y-2">
                  <div className="h-5 bg-slate-200 rounded w-2/3" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : services.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group block reveal relative rounded-xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-[0_18px_40px_rgba(11,29,72,0.14)] hover:border-[#C9A961]/60 transition-all duration-500 hover:-translate-y-1 bg-[#0B1D48]"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={service.image}
                    alt={service.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/lawbg.jpg";
                    }}
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(8,20,51,0.1) 0%, rgba(8,20,51,0.45) 48%, rgba(8,20,51,0.92) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                    <div className="h-[2px] w-8 bg-[#C9A961] mb-3 group-hover:w-14 transition-all duration-300" />
                    <h3 className="font-serif font-bold text-xl text-white mb-2 leading-snug">
                      {service.title}
                    </h3>
                    {service.excerpt && (
                      <p className="text-xs text-slate-200/85 leading-relaxed line-clamp-2 mb-4">
                        {service.excerpt}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F2D58B] group-hover:gap-2.5 transition-all">
                      Explore Service <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-500 text-sm py-16">
            Our services are being updated. Please check back soon.
          </p>
        )}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const features = [
    {
      icon: Clock,
      title: "Accessibility",
      description:
        "NIAC has a dynamic secretariat in Kathmandu, Nepal which is accessible to domestic as well as international clientele. For clients based elsewhere, we also provide seamless services across eight countries of the Asia-Pacific region.",
      href: "/about",
    },
    {
      icon: ShieldCheck,
      title: "Credibility",
      description:
        "NIAC maintains an international roster of neutrals who have passed a rigorous accreditation process and are selected for impartiality and competence—giving parties complete confidence in every proceeding.",
      href: "/about",
    },
    {
      icon: Award,
      title: "Expertise",
      description:
        "NIAC brings together a distinguished panel of ADR experts with decades of experience across commercial, infrastructure, investment, and civil disputes, delivering principled, tailor-made procedures.",
      href: "/about",
    },
  ];

  return (
    <section className="section-auto py-20 sm:py-24 bg-[#F6F7FA] border-y border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-3">
            <span className="h-px w-6 bg-[#C9A961]" />
            The NIAC Standard
            <span className="h-px w-6 bg-[#C9A961]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-[#0B1D48] font-bold leading-tight">
            Why Choose NIAC
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="reveal group bg-white p-8 sm:p-9 rounded-xl border border-slate-200/80 border-t-[3px] border-t-[#C9A961] shadow-sm hover:shadow-[0_16px_36px_rgba(11,29,72,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-[#0B1D48]/[0.05] border border-[#0B1D48]/10 flex items-center justify-center text-[#0B1D48] group-hover:bg-[#0B1D48] group-hover:text-[#F2D58B] transition-colors mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-[#0B1D48] font-bold mb-3">
                  <Link
                    href={feature.href}
                    className="hover:text-[#9F8320] transition-colors"
                  >
                    {feature.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 mb-6 flex-1">
                  {feature.description}
                </p>
                <Link
                  href={feature.href}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#9F8320] hover:text-[#0B1D48] transition-colors"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SummitFeatureBanner() {
  return (
    <section className="section-auto py-16 sm:py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="reveal-scale relative rounded-2xl overflow-hidden bg-[#081433] border border-[#C9A961]/30 shadow-xl">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="/images/herobg.png"
              alt="Kathmandu Summit Banner"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              quality={75}
              className="object-cover"
            />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(8,20,51,0.96) 0%, rgba(15,36,84,0.88) 55%, rgba(8,20,51,0.75) 100%)",
            }}
          />
          <div className="relative z-10 p-6 sm:p-12 lg:p-14">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 sm:pb-10 border-b border-white/10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2D58B] mb-3">
                  <span className="h-px w-6 bg-[#C9A961]" />
                  5–7 March 2027 &middot; Kathmandu, Nepal
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-bold leading-tight mb-3">
                  Join 300+ Global Delegates from 30+ Countries in the Heart of
                  the Himalayas
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Explore the full conference theme, venue details, travel &amp;
                  heritage highlights, and co-organizing institutions for Asia ADR
                  Summit &amp; 2nd Nepal ADR Week 2027.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-sheen inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-gradient-to-b from-[#D4AF37] to-[#B08A2E] hover:from-[#E0BD49] hover:to-[#C0993A] text-white text-xs font-bold uppercase tracking-[0.15em] shadow-lg transition-all whitespace-nowrap"
                >
                  Register Now <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href={SUMMIT_PATH}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md border border-white/30 hover:border-[#E6C87A] hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.15em] transition-all whitespace-nowrap"
                >
                  View Summit Page <ArrowRight className="w-4 h-4" />
                </Link>
                <AddToCalendarButton
                  label="Add to Calendar"
                  variant="banner"
                  align="right"
                />
              </div>
            </div>

            {/* Animated Summit Impact Counters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 pt-8">
              <AnimatedCounter end={45} suffix="+" label="Expert Speakers" />
              <AnimatedCounter end={30} suffix="+" label="Countries" />
              <AnimatedCounter end={3} suffix="" label="Conference Days" />
              <AnimatedCounter end={300} suffix="+" label="Global Delegates" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LatestNews() {
  const { blogs, loading } = useBlogs();
  const displayBlogs = blogs.slice(0, 4);

  return (
    <section className="section-auto py-16 sm:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 reveal">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-2">
              <span className="h-px w-6 bg-[#C9A961]" />
              Updates &amp; Publications
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-[#0B1D48] font-bold leading-tight">
              NIAC Activities
            </h2>
          </div>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#0B1D48] hover:text-[#9F8320] transition-colors"
          >
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl overflow-hidden border border-slate-200"
              >
                <div className="aspect-[16/11] bg-slate-200" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-1/3" />
                  <div className="h-5 bg-slate-200 rounded w-3/4" />
                  <div className="h-4 bg-slate-100 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : displayBlogs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayBlogs.map((blog, i) => (
              <Link
                key={blog.slug || blog.id}
                href={`/blogs/${blog.slug}`}
                className="group flex flex-col reveal rounded-xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-[0_16px_36px_rgba(11,29,72,0.1)] hover:border-[#C9A961]/50 hover:-translate-y-1 transition-all duration-300"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="relative aspect-[16/11] overflow-hidden bg-slate-100">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={
                      blog.featured_image ||
                      getBlogFallbackImage(blog.slug || blog.title, i)
                    }
                    alt={blog.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = getBlogFallbackImage(
                        blog.slug || blog.title,
                        i
                      );
                    }}
                  />
                  {blog.category && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#081433]/90 text-[10px] font-bold uppercase tracking-wider text-[#F2D58B]">
                      {blog.category}
                    </span>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] font-medium text-slate-400 mb-2">
                    {blog.published_date
                      ? new Date(blog.published_date).toLocaleDateString(
                          "en-US",
                          { month: "long", day: "numeric", year: "numeric" }
                        )
                      : ""}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0B1D48] mb-2 line-clamp-2 group-hover:text-[#9F8320] transition-colors leading-snug">
                    {blog.title}
                  </h3>
                  {blog.excerpt && (
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2 flex-1">
                      {blog.excerpt.replace(/<[^>]*>/g, "")}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9F8320] group-hover:text-[#0B1D48] transition-colors mt-auto">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-500 text-sm py-16">
            No news articles yet.
          </p>
        )}
      </div>
    </section>
  );
}

function BulletinSection() {
  const { bulletins, loading } = useBulletins();
  if (!loading && bulletins.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-[#F6F7FA] border-t border-slate-200/70">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-5">
            {loading ? (
              <div className="animate-pulse aspect-[4/3] bg-slate-200 rounded-xl" />
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200 shadow-md">
                <img
                  className="w-full h-auto max-h-[360px] object-cover"
                  src={bulletins[0].image_url || "/images/niac-slider-1.png"}
                  alt={bulletins[0].title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/niac-slider-1.png";
                  }}
                />
              </div>
            )}
          </div>
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-3">
              <span className="h-px w-6 bg-[#C9A961]" />
              NIAC Publication
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0B1D48] font-bold mb-4 leading-snug">
              {loading ? "NIAC Bulletin" : bulletins[0].title}
            </h2>
            {!loading && bulletins[0].description && (
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                {bulletins[0].description}
              </p>
            )}
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0B1D48] hover:bg-[#132C6B] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
            >
              Explore Publications <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  return (
    <section className="section-auto relative py-20 sm:py-28 overflow-hidden bg-[#081433]">
      <div className="absolute inset-0 z-0">
        <Image
          className="object-cover opacity-25"
          src="/images/lawbg.jpg"
          alt="Dispute Resolution Heritage"
          fill
          sizes="100vw"
          quality={75}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,20,51,0.85) 0%, rgba(11,29,72,0.88) 100%)",
          }}
        />
      </div>
      <div className="relative z-20 max-w-[880px] mx-auto px-5 sm:px-8 text-center reveal">
        <div className="font-serif text-6xl text-[#C9A961]/60 leading-none mb-2">
          &ldquo;
        </div>
        <blockquote className="text-white font-serif text-xl sm:text-2xl md:text-[26px] leading-relaxed font-normal italic mb-6">
          Discourage litigation. Persuade your neighbours to compromise whenever
          you can. Point out to them how the nominal winner is often the real
          loser &ndash; in fees, and expenses, and waste of time. As a
          peace-maker, the lawyer has a superior opportunity of being a good
          man. There will still be business enough.
        </blockquote>
        <div className="inline-flex items-center gap-3">
          <span className="h-px w-8 bg-[#C9A961]/60" />
          <p className="text-[#F2D58B] text-sm sm:text-base font-semibold tracking-wider uppercase">
            Abraham Lincoln
          </p>
          <span className="h-px w-8 bg-[#C9A961]/60" />
        </div>
      </div>
    </section>
  );
}

function ApcamSection() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="reveal rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-[#FAFBFD] to-[#F5F1E6]/40 p-8 sm:p-12 flex flex-col md:flex-row gap-10 md:gap-14 items-center shadow-sm">
          <div className="shrink-0 bg-white p-6 rounded-xl border border-slate-200/80 shadow-sm">
            <img
              className="w-[140px] sm:w-[160px] h-auto object-contain"
              src="/images/apcam-logo.png"
              alt="APCAM — Asia Pacific Centre for Arbitration & Mediation"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#9F8320] mb-2">
              <span className="h-px w-6 bg-[#C9A961]" />
              Regional Institutional Network
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#0B1D48] font-bold mb-4">
              APCAM
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 mb-7">
              APCAM (Asia Pacific Centre for Arbitration &amp; Mediation) is an
              international ADR center formed jointly by leading arbitration and
              mediation institutions across Asia-Pacific countries. APCAM
              enables businesses to resolve cross-border commercial disputes
              under a single harmonized set of Mediation and Arbitration Rules
              with a uniform fee structure across all member jurisdictions.
            </p>
            <Link
              href="/apcam"
              className="inline-flex items-center gap-2 border-2 border-[#0B1D48] text-[#0B1D48] px-7 py-3 text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#0B1D48] hover:text-white transition-all duration-300 rounded-md"
            >
              Explore APCAM <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function RequestCallback() {
  const [formData, setFormData] = useState({
    service: "Arbitration",
    name: "",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/callback-requests/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          service: formData.service,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ service: "Arbitration", name: "", phone: "" });
      } else {
        setErrorMsg("Unable to submit right now. Please try again.");
      }
    } catch {
      setErrorMsg("Network error. Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-auto relative py-20 sm:py-24 overflow-hidden bg-[#081433]">
      <div className="absolute inset-0 z-0">
        <Image
          className="object-cover opacity-20"
          src="/images/herobg.png"
          alt="Kathmandu Skyline"
          fill
          sizes="100vw"
          quality={75}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(120deg, rgba(8,20,51,0.95) 0%, rgba(15,36,84,0.88) 100%)",
          }}
        />
      </div>

      <div className="relative z-20 max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 reveal">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2D58B] mb-3">
              <span className="h-px w-6 bg-[#C9A961]" />
              Secretariat Assistance
            </div>
            <h2 className="text-white text-3xl sm:text-4xl font-bold font-serif mb-4 leading-tight">
              Request a Call Back
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Need guidance on initiating an arbitration, mediation, or summit
              participation? Leave your details and our secretariat will reach
              out between 8:00 and 18:00, Monday to Friday.
            </p>
          </div>

          <div className="lg:col-span-7 reveal">
            {submitted ? (
              <div className="bg-[#0F2454]/90 border border-[#C9A961]/45 text-white p-8 rounded-xl flex items-start gap-4">
                <CheckCircle2 className="w-7 h-7 text-[#E6C87A] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl font-bold mb-1">
                    Request Received
                  </h3>
                  <p className="text-sm text-slate-200">
                    Thank you for contacting NIAC. Our secretariat team will
                    call you back shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#0F2454]/80 border border-white/15 p-6 sm:p-8 rounded-xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="bg-white/10 border border-white/20 text-white px-4 py-3.5 text-sm focus:outline-none focus:border-[#C9A961] transition-colors rounded-md"
                  >
                    <option value="Arbitration" className="text-slate-900">
                      Arbitration
                    </option>
                    <option value="Mediation" className="text-slate-900">
                      Mediation
                    </option>
                    <option value="Adjudication" className="text-slate-900">
                      Adjudication
                    </option>
                    <option value="Med-Arb/ Arb-Med" className="text-slate-900">
                      Med-Arb / Arb-Med
                    </option>
                  </select>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="bg-white/10 border border-white/20 text-white px-4 py-3.5 text-sm placeholder:text-slate-300/60 focus:outline-none focus:border-[#C9A961] transition-colors rounded-md"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                    className="bg-white/10 border border-white/20 text-white px-4 py-3.5 text-sm placeholder:text-slate-300/60 focus:outline-none focus:border-[#C9A961] transition-colors rounded-md"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-gradient-to-b from-[#D4AF37] to-[#B08A2E] hover:from-[#E0BD49] hover:to-[#C0993A] disabled:opacity-60 text-white px-7 py-3.5 text-xs font-bold tracking-[0.15em] uppercase transition-all flex items-center justify-center gap-2 rounded-md shadow-md"
                  >
                    {submitting ? "Submitting..." : "Request Call Back"}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                {errorMsg && (
                  <p className="text-xs text-rose-300 mt-3">{errorMsg}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <PractitionerQuickBar />
      <ServicesSection />
      <WhyChooseUs />
      <ModelClausesSection />
      <SummitFeatureBanner />
      <LatestNews />
      <BulletinSection />
      <QuoteSection />
      <ApcamSection />
      <RequestCallback />
      <PhotoGallery limit={8} showHeader={true} showViewAllLink={true} />
    </>
  );
}
