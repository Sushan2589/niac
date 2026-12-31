"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  ChevronRight,
  ArrowUpRight,
  Cpu,
  Globe,
  Scale,
  Leaf,
  Landmark,
  Lightbulb,
  Building2,
  HeartHandshake,
  Quote,
  School,
  Verified,
  Mountain,
  Users,
  ChevronLeft,
  Sun,
  Flower2,
  TreePine,
  Sailboat,
  Plane,
  ArrowRight,
  Handshake,
} from "lucide-react";
import Image from "next/image";
import SummitCountdown from "@/app/components/SummitCountdown";
import DelegatePackages from "@/app/components/DelegatePackages";
import AddToCalendarButton from "@/app/components/AddToCalendarButton";
import { HeroBackdrop } from "@/app/components/MotionPrimitives";

const REGISTER_URL = "https://register.niac.org.np/";

/* ── Global RevealController in layout.js handles all .reveal elements ─── */

function Banner() {
  return (
    <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#081433] via-[#0F2454] to-[#081433] border border-[#C9A961]/35 text-center px-6 sm:px-10 py-10 shadow-[0_18px_40px_rgba(8,20,51,0.16)]">
      <p className="reveal font-serif text-2xl sm:text-3xl md:text-4xl text-white font-bold">
        Nepal is <span className="text-[#F2D58B] italic">calling</span>!
      </p>
      <p className="reveal text-slate-200/90 text-sm sm:text-base md:text-lg max-w-3xl mx-auto mt-3 leading-relaxed">
        AIADR and NIAC cordially invite arbitrators, mediators, jurists,
        lawyers, engineers, management professionals, chartered accountants, and
        academics to participate in this historic event.
      </p>
    </div>
  );
}

/* ── Counter ────────────────────────────────────────────────────────────── */

function Counter({ end, label, suffix }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          const steps = 60;
          const inc = end / steps;
          let cur = 0;
          const t = setInterval(() => {
            cur += inc;
            if (cur >= end) {
              setV(end);
              clearInterval(t);
            } else setV(Math.floor(cur));
          }, 2000 / steps);
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-4xl md:text-5xl text-[#9F8320] font-bold tracking-tight">
        {v}
        {suffix || "+"}
      </div>
      <div className="text-xs text-stone-400 mt-2 font-medium tracking-[0.15em] uppercase">
        {label}
      </div>
    </div>
  );
}

/* ── Section Decorator ──────────────────────────────────────────────────── */

function SectionHeading({ children, subtitle }) {
  return (
    <div className="text-center mb-6">
      {/* <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#1e3a8a] mb-4 tracking-tight leading-tight border-b-8 border-[#9F8320] py-3  inline-block ">
        {children}
      </h2> */}
      <h2 className="relative font-serif text-3xl md:text-4xl lg:text-5xl text-[#0B1D48] mb-4 pb-4 tracking-tight leading-tight inline-block after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-1 after:w-14 after:bg-[#C9A961] after:rounded-full">
        {children}
      </h2>
      {subtitle && (
        <p className="text-stone-500 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mt-8">
        <span className="h-px w-6 bg-[#9F8320]/40" />
        <span className="h-2 w-2 rotate-45 border border-[#9F8320]/60" />
        <span className="h-px w-6 bg-[#9F8320]/40" />
      </div>
    </div>
  );
}

/* ── Section Divider ────────────────────────────────────────────────────── */

function SectionDivider() {
  return (
    <div
      className="h-[3px] w-full"
      style={{
        background:
          "repeating-linear-gradient(90deg, #c9a961, #c9a961 8px, #0a1628 8px, #0a1628 16px)",
        opacity: 0.15,
      }}
    />
  );
}

/* ── Hero ───────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-32 pb-10 sm:pt-32 sm:pb-12">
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
        {/* Badge */}
        <div className="hero-enter hero-enter-1 mb-3 sm:mb-4 inline-flex items-center gap-2.5 sm:gap-3 bg-[#081433]/85 px-4 sm:px-5 py-1.5 rounded-full border border-[#C9A961]/45">
          <span className="h-px w-3 sm:w-4 bg-[#C9A961]" />
          <span className="text-[#F2D58B] font-sans text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] font-semibold">
            Reaching the Pinnacle of ADR in a Changing World
          </span>
          <span className="h-px w-3 sm:w-4 bg-[#C9A961]" />
        </div>

        {/* Title */}
        <h1
          id="title"
          className="hero-enter hero-enter-2 text-white font-serif font-bold text-[32px] sm:text-5xl lg:text-[54px] xl:text-[62px] mb-2.5 sm:mb-3 leading-[1.08] tracking-tight"
        >
          Asia ADR Summit &amp;{" "}
          <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-[#F2D58B] via-[#D8B665] to-[#C9A961] italic">
            Nepal ADR Week 2027
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-enter hero-enter-3 text-slate-200/90 font-sans text-xs sm:text-sm md:text-base max-w-3xl mx-auto mb-5 sm:mb-6 leading-relaxed">
          AIADR and NIAC cordially invite arbitrators, mediators, jurists,
          lawyers, engineers, management professionals, chartered accountants,
          and academics to participate in this historic event in Kathmandu.
        </p>

        {/* Live Summit Countdown */}
        <div className="hero-enter hero-enter-4 mb-5 sm:mb-6">
          <SummitCountdown variant="hero" />
        </div>

        {/* Hero CTAs */}
        <div
          id="register"
          className="hero-enter hero-enter-5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8"
        >
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#D4AF37] to-[#B08A2E] hover:from-[#E0BD49] hover:to-[#C0993A] text-white px-7 sm:px-8 py-3 sm:py-3.5 rounded-md font-sans text-xs sm:text-sm uppercase tracking-[0.16em] sm:min-w-[220px] shadow-lg hover:-translate-y-0.5 transition-all font-bold"
          >
            Register Now
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/40 bg-[#081433]/60 hover:bg-[#0F2454]/80 hover:border-[#E6C87A] text-white px-7 sm:px-8 py-3 sm:py-3.5 rounded-md font-sans text-xs sm:text-sm uppercase tracking-[0.16em] sm:min-w-[220px] transition-all font-semibold"
          >
            Explore Summit Details
            <ArrowRight className="w-4 h-4" />
          </a>
          <AddToCalendarButton label="Save Date" variant="hero" />
        </div>

        {/* Event Highlights (4 Crisp Translucent Navy Cards — zero blur lag) */}
        <div className="hero-enter hero-enter-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 max-w-5xl mx-auto">
          <div className="bg-[#081433]/82 border border-white/15 hover:border-[#C9A961]/55 hover:-translate-y-0.5 p-3 sm:p-4 rounded-xl text-white transition-all">
            <Calendar className="text-[#E6C87A] mb-1.5 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6 mx-auto" />
            <h3 className="font-serif font-bold text-sm sm:text-base mb-0.5">
              5-7 March 2027
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300/80">
              Main Summit &amp; Workshops
            </p>
          </div>
          <div className="bg-[#081433]/82 border border-white/15 hover:border-[#C9A961]/55 hover:-translate-y-0.5 p-3 sm:p-4 rounded-xl text-white transition-all">
            <MapPin className="text-[#E6C87A] mb-1.5 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6 mx-auto" />
            <h3 className="font-serif font-bold text-sm sm:text-base mb-0.5">
              The Everest Hotel
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300/80">
              Kathmandu, Nepal
            </p>
          </div>
          <div className="bg-[#081433]/82 border border-white/15 hover:border-[#C9A961]/55 hover:-translate-y-0.5 p-3 sm:p-4 rounded-xl text-white transition-all">
            <Users className="text-[#E6C87A] mb-1.5 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6 mx-auto" />
            <h3 className="font-serif font-bold text-sm sm:text-base mb-0.5">
              45+ Speakers
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-300/80">
              Elite Networking Opportunities
            </p>
          </div>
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

/* ── Stats ───────────────────────────────────────────────────────────────── */

function Stats() {
  return (
    <section
      id="stats"
      className="bg-[#0B1D48] border-y border-[#C9A961]/25 py-12 md:py-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
          <Counter end={45} label="Expert Speakers" />
          <Counter end={30} label="Countries" />
          <Counter end={3} label="Conference Days" />
          <Counter end={300} label="Delegates" />
        </div>
      </div>
    </section>
  );
}

/* ── Quick-Jump Section Nav ──────────────────────────────────────────────── */

function SummitQuickNav() {
  const links = [
    { label: "Invitation", href: "#invitation" },
    { label: "Overview", href: "#about" },
    { label: "Past Highlights", href: "#highlights" },
    { label: "Organizers", href: "#organizers" },
    { label: "Theme", href: "#theme" },
    { label: "Key Topics", href: "#topics" },
    { label: "Official Venue", href: "#venue" },
    { label: "Delegate Packages", href: "#packages" },
    { label: "Explore Nepal", href: "#explore-nepal" },
  ];

  return (
    <nav
      aria-label="Summit sections"
      className="bg-white border-b border-slate-200/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-3.5 flex items-center gap-2 overflow-x-auto scrollbar-hide">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9F8320] shrink-0 pr-2 border-r border-slate-200">
          On This Page
        </span>
        {links.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-3 py-1.5 rounded-md text-xs font-semibold text-slate-600 hover:text-[#0B1D48] hover:bg-[#F6F7FA] whitespace-nowrap transition-colors shrink-0"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

/* ── A Warm Invitation ──────────────────────────────────────────────────── */

function Invitation() {
  const cards = [
    {
      icon: Mountain,
      title: "A Sanctuary for Reflection and Harmony",
      desc: "Nepal is a land where nature and spirituality walk hand-in-hand. As home to the majestic Himalayas, the 'Third Pole' that sustains our world's climate, our country provides a serene sanctuary for the thoughtful reflection required in dispute resolution. From the sacred echoes of Pashupatinath to the tranquil birthplace of Lord Buddha in Lumbini, Nepal offers a unique space for both inner peace and professional clarity. Let the UNESCO World Heritage sites of the Kathmandu Valley and the breathtaking vistas of Pokhara inspire the balance necessary for fair and just ADR.",
    },
    {
      icon: Users,
      title: "Growing Together through Shared Expertise",
      desc: "This summit is a vibrant tapestry of knowledge, bringing together a diverse assembly of legal professionals, judges, engineers, management experts, arbitrators, and scholars. Beyond formal sessions, we foster genuine human connections and cross-cultural collaboration. As a global 'melting pot,' this event provides a premier platform to formalize MoUs and build strategic alliances in an atmosphere of deep mutual respect.",
    },
    {
      icon: Globe,
      title: "A Gateway to Opportunity and Service",
      desc: "As ADR professionals, we serve as the architects of trust and legal certainty that drive global progress. Nepal is currently blossoming with opportunities in hydropower, tourism, agro-farming, and infrastructure. By joining us, you help strengthen the foundation for Foreign Direct Investment (FDI) and contribute to the legal and economic prosperity of the region.",
    },
  ];

  return (
    <section
      id="invitation"
      className="section-auto py-16 sm:py-24 bg-[#F6F7FA] relative overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="It is with great humility and immense joy that the Nepal International ADR Center (NIAC) and the Asian Institute of Alternative Dispute Resolution (AIADR) extend a cordial invitation to our esteemed friends and colleagues in the global legal and ADR community. We invite you to join us in Kathmandu, where the earth meets the sky, to share our collective wisdom and reach the pinnacle of professional excellence.">
          A Warm Invitation from the Heart of the Himalayas
        </SectionHeading>

        <div className="text-center mb-10 sm:mb-14">
          <p className="reveal font-serif text-xl sm:text-2xl md:text-3xl text-[#9F8320] font-semibold italic">
            Why Join Us in Nepal?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="reveal bg-white p-6 sm:p-8 border border-slate-200/80 border-t-[3px] border-t-[#C9A961] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 rounded-xl"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="w-11 h-11 bg-[#0B1D48]/[0.05] border border-[#0B1D48]/10 rounded-lg flex items-center justify-center mb-5 text-[#9F8320]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[#0B1D48] mb-3 font-semibold">
                  {card.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

        <Banner />
      </div>
    </section>
  );
}

/* ── Nepal ADR Week 2027 ────────────────────────────────────────────────── */

function About() {
  return (
    <section
      id="about"
      className="section-auto py-16 sm:py-24 bg-white relative overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="The Asian Institute of Alternative Dispute Resolution (AIADR) and the Nepal International ADR Center (NIAC) are pleased to announce the Asia ADR Summit 2027 and the 2nd Nepal ADR Week, a landmark international event dedicated to advancing the field of Alternative Dispute Resolution (ADR).">
          Nepal ADR Week 2027
        </SectionHeading>

        <div className="grid grid-cols-1 mt-10 sm:mt-14 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-5">
            <p className="reveal text-slate-600 leading-relaxed text-base lg:text-lg">
              The summit will take place from{" "}
              <strong className="text-[#0B1D48]">5-7 March 2027</strong> at{" "}
              <strong className="text-[#0B1D48]">
                The Everest Hotel, Kathmandu, Nepal
              </strong>
              , under the theme{" "}
              <strong className="text-[#0B1D48]">
                &ldquo;Reaching the Pinnacle of ADR in a Changing World.&rdquo;
              </strong>
            </p>
            <p className="reveal text-slate-600 leading-relaxed text-base lg:text-lg">
              This prestigious gathering aims to bring together leading ADR
              practitioners, academics, policymakers, and industry experts from
              across Asia and beyond to exchange ideas, discuss emerging trends,
              and explore innovative approaches to dispute resolution in a
              rapidly evolving global landscape.
            </p>
          </div>

          <div className="reveal">
            <div className="bg-[#FAFBFD] p-6 sm:p-8 md:p-10 border border-slate-200/90 border-t-[3px] border-t-[#C9A961] rounded-2xl shadow-sm">
              <Quote className="w-7 h-7 text-[#C9A961]/50 mb-3" />
              <h3 className="font-serif text-xl sm:text-2xl text-[#0B1D48] mb-3 font-semibold leading-snug">
                A Platform for Collaboration{" "}
                <span className="text-[#9F8320]">and Innovation</span>
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm mb-5">
                As dispute resolution mechanisms continue to evolve in response
                to technological advancement, globalization, and societal
                changes, the Asia ADR Summit will serve as a vital platform for
                meaningful dialogue and professional collaboration.
              </p>
              <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/80">
                <p className="text-[#0B1D48] font-semibold text-sm mb-3">
                  Participants will:
                </p>
                <ul className="space-y-2">
                  {[
                    "Engage in high-level discussions and panel sessions",
                    "Strengthen regional and international networking",
                    "Share best practices in arbitration, mediation, and other ADR mechanisms",
                    "Explore future directions for ADR development",
                  ].map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-slate-600 text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C9A961] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Summit Highlights Carousel ─────────────────────────────────────────── */

function Summit2025Carousel() {
  const images = [
    "/images/adr-2025-1.webp",
    "/images/adr-2025-2.webp",
    "/images/past-events-2024-2.jpeg",
    "/images/past-events-2024-3.jpeg",
    "/images/past-events-2024-4.jpeg",
    "/images/adr-2025-3.webp",
    "/images/adr-2025-4.webp",
    "/images/adr-2025-5.webp",
    "/images/past-events-2024.jpeg",
  ];

  const [current, setCurrent] = useState(0);
  const len = images.length;

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % len), 4500);
    return () => clearInterval(t);
  }, [len]);

  const prev = () => setCurrent((c) => (c - 1 + len) % len);
  const next = () => setCurrent((c) => (c + 1) % len);

  return (
    <section
      id="highlights"
      className="section-auto py-16 sm:py-20 bg-[#F6F7FA] relative overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="Relive key moments from past Nepal ADR Weeks and international conclaves.">
          Past Summit Highlights
        </SectionHeading>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[540px] overflow-hidden rounded-2xl border border-slate-200 shadow-lg bg-[#081433]">
            {images.map((src, i) => (
              <div
                key={src}
                className="absolute inset-0 transition-opacity duration-700 ease-out"
                style={{
                  opacity: i === current ? 1 : 0,
                  pointerEvents: i === current ? "auto" : "none",
                }}
              >
                <Image
                  src={src}
                  alt={`Past ADR Summit Highlight ${i + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  quality={75}
                  className="object-cover"
                />
              </div>
            ))}

            <div className="absolute top-3.5 right-3.5 z-20 px-3 py-1 rounded-full bg-[#081433]/85 border border-white/15 text-[11px] font-semibold text-[#F2D58B] tabular-nums">
              {current + 1} / {len}
            </div>

            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 bg-[#081433]/80 hover:bg-[#C9A961] border border-white/20 text-white rounded-full flex items-center justify-center shadow-md transition-colors z-20"
              aria-label="Previous highlight"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 bg-[#081433]/80 hover:bg-[#C9A961] border border-white/20 text-white rounded-full flex items-center justify-center shadow-md transition-colors z-20"
              aria-label="Next highlight"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-5">
            {images.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-[#C9A961] w-8"
                    : "bg-slate-300 w-2 hover:bg-slate-400"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Nepal Gallery ───────────────────────────────────────────────────────── */

function NepalGallery() {
  const images = [
    {
      url: "/images/possibility1.jpg",
      caption: "The Himalayan Range",
      credit: "Peace & Majesty",
    },
    {
      url: "/images/possibility3.jpg",
      caption: "Lumbini: Birthplace of Buddha",
      credit: "Sacred Garden of Peace",
    },
    {
      url: "/images/possibility2.jpg",
      caption: "Kathmandu Valley",
      credit: "Where Tradition Meets Progress",
    },
  ];

  return (
    <section className="section-auto py-16 sm:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="Nepal, a land of peace, natural beauty, and cultural richness, hosting the world for the Asia ADR Summit 2027.">
          Welcome to Nepal
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {images.map((img, i) => (
            <div
              key={img.caption}
              className="reveal group relative overflow-hidden rounded-xl border border-slate-200 bg-[#081433] shadow-sm"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="relative aspect-[16/11] sm:aspect-[4/5] overflow-hidden">
                <Image
                  src={img.url}
                  alt={img.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  quality={75}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,20,51,0.05) 35%, rgba(8,20,51,0.85) 100%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white font-serif text-lg font-semibold leading-snug">
                  {img.caption}
                </p>
                <p className="text-[#F2D58B] text-xs mt-1 tracking-wide">
                  {img.credit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Explore Nepal ─────────────────────────────────────────────────────────── */

function ExploreNepal() {
  const categories = [
    {
      title: "Short Trips Near Kathmandu",
      duration: "1\u20132 Days",
      cards: [
        {
          icon: Mountain,
          title: "Chandragiri Hills",
          desc: "Take a scenic cable car ride just outside Kathmandu to get panoramic views of the Himalayan range and walk through lush, forested walking trails.",
        },
        {
          icon: Sun,
          title: "Nagarkot Sunrise",
          desc: "Travel to this famous hilltop village for an overnight stay to witness the sun rising over Mount Everest and the surrounding snow-capped peaks.",
        },
        {
          icon: TreePine,
          title: "Shivapuri Nagarjun National Park",
          desc: "Embark on a day hike through peaceful subtropical forests, hidden waterfalls, and active monasteries right on the northern edge of the valley.",
        },
      ],
    },
    {
      title: "Multi-Day Post-Summit Adventures",
      duration: "3-5 Days",
      cards: [
        {
          icon: Sailboat,
          title: "Pokhara Lakeside",
          desc: "Take a short 25-minute flight to Nepal's tourism capital to relax by Phewa Lake and see the iconic, mirror-like reflection of Mount Machhapuchhre (Fishtail).",
        },
        {
          icon: TreePine,
          title: "Chitwan National Park",
          desc: "Travel south to the tropical lowlands to experience a jungle safari, where you can spot endangered one-horned rhinos, Royal Bengal tigers, and exotic bird species.",
        },
        {
          icon: Mountain,
          title: "Dhulikhel Panorama",
          desc: "Visit this ancient Newari town to enjoy unobstructed views of the high Himalayas, terraced fields, and traditional rural mountain life.",
        },
        {
          icon: Mountain,
          title: "Annapurna & Dhaulagiri Panorama",
          desc: "Trek or drive up to Poon Hill or Sarangkot for a sweeping sunrise view of the Annapurna range and Dhaulagiri, two of the world's highest peaks rising above the Kaski and Myagdi foothills.",
        },
        {
          icon: Flower2,
          title: "Lumbini Pilgrimage",
          desc: "Journey to the birthplace of Buddha in the Terai plains, home to the sacred Maya Devi Temple, the Ashoka Pillar, and monasteries built by Buddhist communities from around the world.",
        },
      ],
    },
  ];

  return (
    <section
      id="explore-nepal"
      className="section-auto py-16 sm:py-24 bg-[#F6F7FA] relative overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="Here are the best ways to see and feel the natural beauty of Nepal during your trip.">
          Explore the Wonders of Nepal
        </SectionHeading>

        <p className="reveal text-stone-600 text-center text-base md:text-lg max-w-4xl mx-auto leading-relaxed mb-16">
          To fully experience the breathtaking landscapes and deep serenity of
          Nepal while attending the Asia ADR Summit and Nepal ADR Week 2027, you
          can easily blend professional networking with world-class nature
          excursions.
        </p>

        {categories.map((cat, ci) => (
          <div key={ci} className="mb-16 last:mb-0">
            <div className="reveal text-center mb-10">
              <span className="inline-block text-xs tracking-[0.2em] uppercase text-[#9F8320]/70 font-medium mb-2">
                {cat.duration}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-[#1e3a8a] font-semibold">
                {cat.title}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cat.cards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="reveal bg-white p-8 border-t-4 border-[#9F8320] shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 rounded-lg"
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center mb-6 text-[#9F8320]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-serif text-xl text-[#1e3a8a] mb-4 font-semibold">
                      {card.title}
                    </h4>
                    <p className="text-stone-500 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="reveal">
          <div className="text-center mb-10">
            <span className="inline-block text-xs tracking-[0.2em] uppercase text-[#9F8320]/70 font-medium mb-2">
              1 Hour
            </span>
            <h3 className="font-serif text-2xl md:text-3xl text-[#1e3a8a] font-semibold">
              Flight Excursions
            </h3>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 border-t-4 border-[#9F8320] shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 rounded-lg text-center">
              <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center mb-6 text-[#9F8320] mx-auto">
                <Plane className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl text-[#1e3a8a] mb-4 font-semibold">
                Everest Mountain Flight
              </h4>
              <p className="text-stone-500 text-sm leading-relaxed">
                Take an early morning scenic flight from Kathmandu&apos;s
                airport to fly directly past Mount Everest and the highest peaks
                on Earth if your schedule is tight.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Official Travel & Tour Partner ──────────────────────────────────────── */

function TravelPartner() {
  const sectionRef = useRef(null);

  // Sections above use content-visibility: auto and html has scroll-behavior: smooth,
  // so native hash navigation can stop short using intrinsic placeholder heights.
  useEffect(() => {
    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    const scrollToPartners = () => {
      if (cancelled || window.location.hash !== "#travel-partners" || !sectionRef.current) {
        return;
      }
      sectionRef.current.scrollIntoView({ behavior: "instant", block: "start" });
    };

    const onHashChange = () => {
      cancelled = false;
      scrollToPartners();
    };
    const userEvents = ["wheel", "touchstart", "pointerdown", "keydown"];
    userEvents.forEach((ev) => window.addEventListener(ev, cancel, { passive: true }));
    window.addEventListener("hashchange", onHashChange);

    scrollToPartners();
    const t1 = setTimeout(scrollToPartners, 150);
    const t2 = setTimeout(scrollToPartners, 500);
    const t3 = setTimeout(scrollToPartners, 1000);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => scrollToPartners())
        : null;
    if (observer) observer.observe(document.body);
    const stopObserver = setTimeout(() => {
      observer?.disconnect();
    }, 1800);

    return () => {
      cancelled = true;
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(stopObserver);
      observer?.disconnect();
      window.removeEventListener("hashchange", onHashChange);
      userEvents.forEach((ev) => window.removeEventListener(ev, cancel));
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="travel-partners"
      className="scroll-mt-32 py-16 sm:py-20 bg-white relative overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="Your official partner for travel and tour arrangements during the Asia ADR Summit 2027 and Nepal ADR Week.">
          Official Travel &amp; Tour Partner
        </SectionHeading>

        <div className="mt-10 reveal">
          {/* Full-Width Spotlight Card: Raintree Tours and Travel Pvt. Ltd. */}
          <div className="bg-gradient-to-br from-[#FAFBFD] via-white to-[#FAF6EA]/60 p-6 sm:p-9 lg:p-10 border border-slate-200/90 border-t-[4px] border-t-[#C9A961] shadow-[0_14px_40px_rgba(11,29,72,0.08)] rounded-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Prominent Logo */}
              <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
                <a
                  href="https://raintree.inproacademy.com.np/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Visit Raintree Tours and Travel website"
                  className="group w-full max-w-[380px] bg-white border border-[#C9A961]/45 hover:border-[#C9A961] rounded-2xl px-3 py-2 shadow-sm hover:shadow-md transition-all flex items-center justify-center"
                >
                  <Image
                    src="/logos/raintree.png"
                    unoptimized
                    alt="Raintree Tours and Travel Pvt. Ltd."
                    width={340}
                    height={110}
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </a>
              </div>

              {/* Details & Secretariat Coordination */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#0B1D48] text-[#F2D58B] text-[10px] font-bold uppercase tracking-[0.16em] mb-3">
                  Official Travel &amp; Tour Partner
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#0B1D48] font-bold leading-tight mb-3">
                  Raintree Tours and Travel Pvt. Ltd.
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-6">
                  Dedicated flight bookings, airport transfers, accommodation
                  coordination near The Everest Hotel, and curated Nepal tour
                  packages for Asia ADR Summit 2027 delegates.
                </p>

                <div className="pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                  <a
                    href="https://raintree.inproacademy.com.np/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#C9A961] to-[#B08E3E] hover:from-[#D8B970] hover:to-[#C09B45] text-[#07122E] text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition-all"
                  >
                    Visit Raintree Website
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="mailto:secretariat@niac.org.np"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0B1D48] hover:bg-[#132C6B] text-white text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition-all"
                  >
                    secretariat@niac.org.np
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F2D58B]" />
                  </a>
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#C9A961]/70 bg-white hover:bg-[#FAF6EA] text-[#0B1D48] text-xs font-bold uppercase tracking-[0.14em] transition-all"
                  >
                    Contact Secretariat <ArrowRight className="w-4 h-4 text-[#9F8320]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Why NIAC ────────────────────────────────────────────────────────────── */

function WhyNiac() {
  const cards = [
    {
      icon: School,
      title: "Fostering Expertise",
      desc: "Specialized workshops and continuous professional development tailored for the modern legal landscape in South Asia.",
    },
    {
      icon: Verified,
      title: "Driving Quality",
      desc: "Global partnerships and adherence to international standards as a founding member of the APCAM.",
    },
    {
      icon: Mountain,
      title: "Hospitality & Tours",
      desc: "Unique experiential learning through curated Himalayan tours, blending professional development with cultural immersion.",
    },
  ];

  return (
    <section className="section-auto py-16 sm:py-20 bg-[#F6F7FA] relative overflow-hidden">
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="NIAC is more than an institution; it is a gateway to excellence in dispute resolution within the Himalayan region.">
          Why Partner with NIAC?
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="reveal bg-white p-6 sm:p-8 border border-slate-200/80 border-t-[3px] border-t-[#C9A961] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 rounded-xl"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="w-11 h-11 bg-[#0B1D48]/[0.05] border border-[#0B1D48]/10 rounded-lg flex items-center justify-center mb-5 text-[#9F8320]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-[#0B1D48] mb-3 font-semibold">
                  {card.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 relative rounded-2xl overflow-hidden min-h-[260px] sm:min-h-[320px] flex items-center bg-[#081433]">
          <Image
            src="/images/lumbini.png"
            alt="Lumbini: Peace & ADR Heritage"
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            quality={75}
            className="object-cover opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,20,51,0.92) 0%, rgba(8,20,51,0.6) 60%, rgba(8,20,51,0.25) 100%)",
            }}
          />
          <div className="relative z-10 p-6 sm:p-10 md:p-12 max-w-lg text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2D58B] mb-2">
              Regional Leadership
            </p>
            <h4 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
              A Founding Voice
            </h4>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Proud founding member of the Asia Pacific Centre for Arbitration
              &amp; Mediation (APCAM), bringing Nepal to the forefront of
              regional dispute resolution.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Organizers ──────────────────────────────────────────────────────────── */

function Organizers() {
  const orgs = [
    {
      abbr: "AIADR",
      logo: "/images/aiadr-logo.webp",
      name: "AIADR",
      sub: "Asian Institute of Alternative Dispute Resolution",
      text: [
        "The Asian Institute of Alternative Dispute Resolution (AIADR) is a not-for-profit, member-based institution dedicated to advancing Alternative Dispute Resolution (ADR) across Asia, Africa, and emerging global regions. Established in April 2018, AIADR was launched by His Excellency Prof. Dr. Kennedy Gastorn, former Secretary General of AALCO, and Datuk Professor Sundra Rajoo, President of the AIADR Council.",
        "AIADR promotes the wider adoption of ADR through education, capacity building, professional development, and international cooperation. As an inclusive think-tank and professional platform, the Institute supports best practices in dispute resolution, strengthens access to justice, and contributes to economic growth by helping businesses, investors, and stakeholders manage conflicts effectively.",
        "With a particular focus on emerging economies, AIADR bridges regional gaps by fostering training, collaboration, and networking opportunities. Its work is guided by a culturally sensitive and internationally oriented approach to dispute resolution, supporting cross-border commerce, investment, and major development initiatives.",
        "Through its programmes and partnerships, AIADR continues to strengthen ADR frameworks and promote practical, innovative solutions for the resolution of disputes worldwide.",
      ],
      height: 400,
      width: 400,
    },
    {
      abbr: "NIAC",
      name: "NIAC",
      logo: "/images/niac-logo.png",
      sub: "Nepal International ADR Center",
      text: [
        "Nepal International ADR Center (NIAC) is a leading ADR institution committed to accessible and credible dispute resolution services in Nepal. Established in 2013, NIAC brings together a distinguished network of jurists, legal practitioners, arbitrators, mediators, engineers, chartered accountants, management professionals, and academics dedicated to strengthening and enhancing dispute resolution. We are closely connected with leading regional and international ADR organizations across Asia and beyond for institutional and professional development.",
        "NIAC represents our collective effort and multidisciplinary strength, uniting esteemed professionals under an unwavering commitment to independence, fairness, and justice.",
        "Our vision extends far beyond individual dispute resolution. NIAC actively collaborates with the judiciary and the private sector to spearhead vital legal and institutional reforms, cultivating a resilient ecosystem where commercial and investment justice can thrive.",
        "Guided by a deep responsibility to our changing world, we champion climate justice and are proud to spearhead the creation of the Himalayan ADR Academy in Nepal. When we envision the Academy, we look past the towering majesty of the Himalayas and its importance to a vulnerable world. The Himalayas are far more than a breathtaking landscape; they are the living lungs and beating heart of our planet, serving as an essential water tower, air purifier, and climate stabilizer for nearly two-thirds of humanity.",
        "We are committed to promoting a robust justice system for corporate and commercial parties through wide institutional collaboration, the exchange of professional rosters, and exposure tours for ADR neutrals as part of our ongoing promise to advance ADR ecosystem in Nepal. We look forward to broader collaboration with global ADR partners in the days to come.",
      ],
      height: 200,
      width: 200,
    },
  ];

  return (
    <section
      id="organizers"
      className="section-auto py-16 sm:py-24 bg-white relative"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="Two leading institutions joining forces to advance the future of dispute resolution in Asia and beyond.">
          Organizers
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {orgs.map((org, i) => (
            <div
              key={org.name}
              className="reveal bg-[#FAFBFD] p-6 sm:p-8 border border-slate-200/85 border-t-[3px] border-t-[#C9A961] shadow-sm hover:shadow-md transition-all duration-300 rounded-2xl"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="flex flex-col sm:flex-row items-center gap-4 pb-6 mb-6 border-b border-slate-200/80">
                <div className="bg-white border border-slate-200/80 rounded-xl px-5 py-3 flex items-center justify-center h-[88px] w-[170px] shrink-0">
                  <Image
                    src={org.logo}
                    width={org.width}
                    height={org.height}
                    className="max-h-14 w-auto object-contain"
                    alt={org.name}
                  />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1D48]">
                    {org.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9F8320] mt-0.5">
                    {org.sub}
                  </p>
                </div>
              </div>
              {org.text.map((p, j) => (
                <p
                  key={j}
                  className="text-slate-600 text-sm leading-relaxed mb-3 last:mb-0"
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Theme ───────────────────────────────────────────────────────────────── */

function Theme() {
  return (
    <section
      id="theme"
      className="section-auto py-20 sm:py-28 bg-[#081433] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/images/possibility1.jpg"
          alt="Himalayan Summit Theme Backdrop"
          fill
          sizes="100vw"
          quality={75}
          className="object-cover"
        />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,20,51,0.88) 0%, rgba(11,29,72,0.92) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-8 text-center">
        <div className="reveal text-[11px] tracking-[0.22em] uppercase text-[#F2D58B] font-bold mb-4">
          This Year&apos;s Theme
        </div>
        <h2 className="reveal font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-bold leading-tight mb-6">
          &ldquo;Reaching the Pinnacle of ADR{" "}
          <span className="block sm:inline text-[#F2D58B] italic">
            in a Changing World&rdquo;
          </span>
        </h2>
        <div className="reveal flex items-center justify-center gap-3 mb-8">
          <span className="h-px w-8 bg-[#C9A961]/60" />
          <span className="h-2 w-2 rotate-45 border border-[#C9A961]" />
          <span className="h-px w-8 bg-[#C9A961]/60" />
        </div>
        <p className="reveal text-slate-200/85 leading-relaxed text-sm sm:text-base lg:text-lg max-w-3xl mx-auto">
          Drawing together leading practitioners, institutions, policymakers,
          academics, and industry stakeholders, the Asia ADR Summit 2027 will
          explore how arbitration, mediation, and emerging ADR processes can
          continue to deliver legitimacy, efficiency, and access to justice in
          an increasingly complex international landscape.
        </p>
      </div>
    </section>
  );
}

/* ── Topics ──────────────────────────────────────────────────────────────── */

function Topics() {
  const items = [
    {
      icon: Globe,
      title: "ADR in an Era of Global Uncertainty",
      desc: "Exploring how dispute resolution adapts to geopolitical shifts and economic volatility.",
    },
    {
      icon: Cpu,
      title: "The Future of Arbitration, Mediation, and AI",
      desc: "Examining the intersection of technology and traditional dispute resolution mechanisms.",
    },
    {
      icon: Leaf,
      title: "Climate Justice and Environmental Disputes",
      desc: "Addressing the growing need for specialized frameworks in environmental conflict resolution.",
    },
    {
      icon: HeartHandshake,
      title: "Women Shaping the Future of ADR",
      desc: "Celebrating and advancing the role of women leaders in the dispute resolution field.",
    },
    {
      icon: Scale,
      title: "Expert Evidence in International Arbitration",
      desc: "Best practices for managing complex technical and scientific evidence in cross-border cases.",
    },
    {
      icon: Building2,
      title: "Energy Transition and Global Market Disputes",
      desc: "Navigating conflicts arising from the shift to sustainable energy and evolving markets.",
    },
    {
      icon: Lightbulb,
      title: "The Rise of Mediation in Commercial Disputes",
      desc: "Understanding the growing preference for mediation as a primary dispute resolution tool.",
    },
    {
      icon: Landmark,
      title: "The Future of ADR Institutions in Asia and Beyond",
      desc: "Charting the strategic direction for institutions serving evolving global needs.",
    },
  ];

  return (
    <section id="topics" className="section-auto py-16 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="Eight pivotal streams shaping the discourse on the future of dispute resolution.">
          Key Topics Covered
        </SectionHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="reveal group bg-white border border-slate-200/85 hover:border-[#C9A961]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md rounded-xl"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="w-11 h-11 bg-[#0B1D48]/[0.05] group-hover:bg-[#0B1D48] text-[#9F8320] group-hover:text-[#F2D58B] flex items-center justify-center mb-4 transition-colors duration-300 rounded-lg">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base text-[#0B1D48] font-semibold mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Official Venue: The Everest Hotel, Kathmandu ────────────────────────── */

function Venue() {
  const venueHighlights = [
    {
      title: "The Grande Ballroom & Plenary Halls",
      desc: "Purpose-built flagship conference halls and breakout rooms for plenaries, panels, and gala evenings.",
    },
    {
      title: "~10 Minutes from Tribhuvan International Airport",
      desc: "Convenient access for international delegates flying directly into Kathmandu (TIA).",
    },
    {
      title: "Central New Baneshwor Location",
      desc: "Minutes from diplomatic missions, legal chambers, corporate hubs, and UNESCO World Heritage sites.",
    },
  ];

  return (
    <section
      id="venue"
      className="section-auto py-16 sm:py-24 bg-[#F6F7FA] border-y border-slate-200/80 relative overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8">
        <SectionHeading subtitle="Hosting all main plenary sessions, workshops, and gala hospitality at Kathmandu's iconic 5-star landmark.">
          The Official Venue
        </SectionHeading>

        {/* Flagship 2-Column Venue Card */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: The Everest Hotel Hero Photo */}
          <div className="lg:col-span-7 reveal">
            <div className="relative h-full min-h-[240px] sm:min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-[#081433]">
              <Image
                src="/images/hotel1.jpg"
                alt="The Everest Hotel, Kathmandu: Official Summit Venue"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                quality={75}
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,20,51,0.08) 45%, rgba(8,20,51,0.88) 100%)",
                }}
              />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#081433]/90 border border-[#C9A961]/50 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F2D58B]">
                  Official 5-Star Venue
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <p className="font-serif text-xl sm:text-2xl md:text-3xl text-white font-bold">
                  The Everest Hotel
                </p>
                <p className="text-xs sm:text-sm text-[#F2D58B] mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  New Baneshwor, Kathmandu 44600, Nepal
                </p>
              </div>
            </div>
          </div>

          {/* Right: Venue Info & Delegate Details */}
          <div className="lg:col-span-5 reveal flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 border-t-[3px] border-t-[#C9A961] p-6 sm:p-8 shadow-sm">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9F8320] mb-2">
                5-7 March 2027 &middot; Kathmandu
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0B1D48] font-bold mb-3">
                The Everest Hotel, Kathmandu
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                One of Kathmandu&apos;s most distinguished 5-star conference
                hotels, offering The Grande Ballroom, executive suites, and
                seamless international delegate hospitality.
              </p>

              <ul className="space-y-4 mb-7">
                {venueHighlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-[#C9A961] shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#0B1D48]">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
              <a
                href="https://maps.google.com/?q=The+Everest+Hotel+Kathmandu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0B1D48] hover:bg-[#132C6B] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                Open in Google Maps
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Responsive Map */}
        <div className="mt-8 reveal rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-white p-2">
          <iframe
            src="https://maps.google.com/maps?q=The%20Everest%20Hotel%20Kathmandu&output=embed"
            width="100%"
            height="320"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="The Everest Hotel, Kathmandu Location Map"
            className="w-full h-[260px] sm:h-[320px] rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}

/* ── Looking Ahead ──────────────────────────────────────────────────────── */

function LookingAhead() {
  return (
    <section className="section-auto py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-8 text-center">
        <SectionHeading subtitle="The Asia ADR Summit 2027 and 2nd Nepal ADR Week promise to be an important milestone in strengthening ADR cooperation and knowledge exchange throughout the region.">
          Looking Ahead to March 2027
        </SectionHeading>

        <div className="reveal max-w-2xl mx-auto">
          <div className="bg-[#FAFBFD] p-6 sm:p-8 rounded-2xl border border-slate-200/90">
            <h3 className="font-serif text-xl text-[#0B1D48] font-semibold mb-3">
              Invitation to the Global ADR Community
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              The organizers warmly invite international and regional
              practitioners, legal professionals, scholars, and industry
              stakeholders to participate in this significant event at The
              Everest Hotel, Kathmandu.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Participants will gain valuable insights, connect with peers, and
              contribute to discussions shaping the future of dispute resolution
              in Asia and beyond.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <p className="reveal font-serif text-2xl sm:text-3xl text-[#9F8320] font-bold">
            Nepal is <span className="text-[#0B1D48]">calling</span>!
          </p>
          <p className="reveal text-slate-500 text-sm sm:text-base mt-2">
            Join NIAC and AIADR for the Asia ADR Summit and Nepal ADR Week 2027.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── CTA ─────────────────────────────────────────────────────────────────── */

function Cta() {
  return (
    <section className="section-auto py-20 sm:py-28 bg-[#081433] relative overflow-hidden">
      <div className="relative z-10 max-w-[800px] mx-auto px-4 sm:px-8 text-center">
        <div className="reveal flex items-center justify-center gap-3 text-xs tracking-[0.2em] uppercase text-[#9F8320]/70 font-medium mb-6">
          <span className="h-px w-8 bg-[#9F8320]/40" />
          Join Us
          <span className="h-px w-8 bg-[#9F8320]/40" />
        </div>

        <h2 className="reveal font-serif text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight mb-6">
          Secure Your Place at the Asia ADR Summit 2027 &amp; 2nd Nepal ADR Week
        </h2>

        <p className="reveal text-white/60 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Early registration is recommended due to limited seating. Register
          your interest to receive updates.
        </p>

        <div className="reveal flex flex-wrap justify-center items-center gap-4">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-to-b from-[#D4AF37] to-[#B08A2E] hover:from-[#E0BD49] hover:to-[#C0993A] text-white font-bold px-10 py-4 text-xs sm:text-sm tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_12px_30px_rgba(201,169,97,0.3)] hover:-translate-y-0.5 rounded-md"
          >
            Register Now
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <AddToCalendarButton label="Add to Calendar" variant="hero" dropUp />
        </div>
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function EventsPage() {
  return (
    <>
      <Hero />
      <Stats />
      <SummitQuickNav />
      <Invitation />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Summit2025Carousel />
      <SectionDivider />
      <Organizers />
      <Theme />
      <Topics />
      <Venue />
      <DelegatePackages registerUrl={REGISTER_URL} />
      <NepalGallery />
      <ExploreNepal />
      <TravelPartner />
      <WhyNiac />
      <LookingAhead />
      <Cta />
    </>
  );
}
