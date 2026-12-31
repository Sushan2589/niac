"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowUpRight, Scale, Calculator } from "lucide-react";
import SummitCountdown from "./SummitCountdown";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
const REGISTER_URL = "https://register.niac.org.np/";
const SUMMIT_PATH = "/events/asia-adr-summit-2026-2nd-nepal-adr-week";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "#",
    dropdown: [
      { label: "Overview", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "KCMC", href: "/about/kcmc" },
      { label: "APCAM", href: "/apcam" },
    ],
  },
  { label: "Services", href: "#" },
  {
    label: "Panelists",
    href: "#",
    dropdown: [
      {
        label: "Arbitration Panelist",
        href: "#",
        submenu: [
          { label: "National Panelist", href: "/national-panelist" },
          { label: "International Panelist", href: "/international-panelist" },
        ],
      },
      { label: "Mediation Panelist", href: "/mediation-panelist" },
    ],
  },
  {
    label: "Events",
    href: "/events",
    dropdown: [
      {
        label: "Asia ADR Summit & Nepal ADR Week 2027",
        href: SUMMIT_PATH,
        featured: true,
      },
      { label: "All NIAC Events", href: "/events" },
      { label: "Photo Gallery", href: "/gallery" },
      { label: "Supporting Organizations", href: "/supporting-organizations" },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  {
    label: "Rules",
    href: "#",
    dropdown: [
      {
        label: "Model Dispute Clauses",
        href: "/#model-clauses",
      },
      {
        label: "NIAC Arbitration Rules (English)",
        href: "/pdfs/NIAC-Arbitration-Rules-2077-English-PDF.pdf",
        target: "_blank",
      },
      {
        label: "NIAC Arbitration Rules (Nepali)",
        href: "/pdfs/NIAC-Arbitration-Rules-2077-Nepali-PDF.pdf",
        target: "_blank",
      },
      {
        label: "NIAC's KCMC Mediation Rules",
        href: "/pdfs/KCMC-Mediation-Rules-2077-Nepali-PDF.pdf",
        target: "_blank",
      },
      {
        label: "Nepal Law AI (Hello Wokil)",
        sublabel: "NKP Najir, Acts & Niti AI",
        badge: "Legal Research Companion",
        href: "https://hellowokil.com/?utm_source=niac&utm_medium=navbar_rules&utm_campaign=hellowokil_partner",
        target: "_blank",
        partnerTool: true,
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

function Dropdown({ link, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const onMouseEnter = () => setOpen(true);
    const onMouseLeave = () => setOpen(false);
    const el = ref.current;
    if (!el) return;
    el.addEventListener("mouseenter", onMouseEnter);
    el.addEventListener("mouseleave", onMouseLeave);
    return () => {
      el.removeEventListener("mouseenter", onMouseEnter);
      el.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`relative flex items-center gap-1 px-2.5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
          active ? "text-[#0B1D48]" : "text-slate-600 hover:text-[#0B1D48]"
        }`}
      >
        <span>{link.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180 text-[#9F8320]" : ""
          }`}
        />
        {active && (
          <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#C9A961]" />
        )}
      </button>

      <div
        className={`absolute top-full left-0 pt-2 min-w-[260px] transition-all duration-200 ${
          open
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-1.5 pointer-events-none"
        }`}
      >
        <div className="bg-white border border-slate-200/90 shadow-[0_18px_45px_rgba(11,29,72,0.12)] rounded-md py-1.5">
          {link.dropdown.map((item) =>
            item.submenu ? (
              <SubDropdown key={item.label} item={item} />
            ) : item.partnerTool ? (
              <div
                key={item.label}
                className="mt-1.5 pt-1.5 px-2 pb-1 border-t border-slate-100"
              >
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-start justify-between gap-3 rounded-md bg-[#081433] hover:bg-[#0D1F4D] px-3.5 py-2.5 border border-[#C9A961]/30 transition-colors"
                >
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#F2D58B] mb-0.5">
                      <Scale className="w-3 h-3 text-[#C9A961] shrink-0" />
                      {item.badge}
                    </span>
                    <span className="block text-[12.5px] font-semibold text-white leading-snug">
                      {item.label}
                    </span>
                    {item.sublabel && (
                      <span className="block text-[11px] text-slate-300/80 mt-0.5">
                        {item.sublabel}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F2D58B] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            ) : item.target === "_blank" ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-5 py-2.5 text-[13px] font-medium text-slate-700 hover:text-[#0B1D48] hover:bg-slate-50 transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-5 py-2.5 text-[13px] transition-colors ${
                  item.featured
                    ? "bg-[#0B1D48]/[0.03] border-b border-slate-100 font-semibold text-[#0B1D48] hover:bg-[#C9A961]/10"
                    : pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "text-[#0B1D48] bg-slate-50 font-semibold border-l-2 border-[#C9A961]"
                    : "text-slate-700 font-medium hover:text-[#0B1D48] hover:bg-slate-50"
                }`}
              >
                {item.featured ? (
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9F8320]">
                      Flagship Event &middot; 5-7 Mar 2027
                    </span>
                    <span>{item.label}</span>
                  </span>
                ) : (
                  item.label
                )}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function SubDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const onMouseEnter = () => setOpen(true);
    const onMouseLeave = () => setOpen(false);
    const el = ref.current;
    if (!el) return;
    el.addEventListener("mouseenter", onMouseEnter);
    el.addEventListener("mouseleave", onMouseLeave);
    return () => {
      el.removeEventListener("mouseenter", onMouseEnter);
      el.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <div className="flex items-center justify-between px-5 py-2.5 text-[13px] font-medium text-slate-700 hover:text-[#0B1D48] hover:bg-slate-50 transition-colors cursor-pointer">
        <span>{item.label}</span>
        <ChevronDown className="w-3.5 h-3.5 -rotate-90 text-slate-400" />
      </div>
      <div
        className={`absolute left-full top-0 pl-1 min-w-[230px] transition-all duration-200 ${
          open
            ? "opacity-100 visible translate-x-0"
            : "opacity-0 invisible -translate-x-1.5 pointer-events-none"
        }`}
      >
        <div className="bg-white border border-slate-200/90 shadow-[0_18px_45px_rgba(11,29,72,0.12)] rounded-md py-1.5">
          {item.submenu.map((sub) => (
            <Link
              key={sub.label}
              href={sub.href}
              className={`block px-5 py-2.5 text-[13px] transition-colors ${
                pathname === sub.href || pathname.startsWith(sub.href + "/")
                  ? "text-[#0B1D48] bg-slate-50 font-semibold border-l-2 border-[#C9A961]"
                  : "text-slate-700 font-medium hover:text-[#0B1D48] hover:bg-slate-50"
              }`}
            >
              {sub.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

const SUMMIT_BAR_KEY = "niac_summit_bar_dismissed";
const subscribeNoop = () => () => {};
const readSummitBarDismissed = () => {
  try {
    return sessionStorage.getItem(SUMMIT_BAR_KEY) === "1";
  } catch {
    return false;
  }
};

export default function NiacHeader() {
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const storedDismissed = useSyncExternalStore(
    subscribeNoop,
    readSummitBarDismissed,
    () => false,
  );
  const showAnnouncement = !dismissed && !storedDismissed;
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile menu whenever the route changes.
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    fetch(`${API_URL}/services/`)
      .then((res) => res.json())
      .then((data) => setServices(data.results || data))
      .catch(() => {});
  }, []);

  const dismissBar = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(SUMMIT_BAR_KEY, "1");
    } catch {}
  };

  const serviceOrder = {
    Arbitration: 1,
    Arbitrations: 1,
    Mediation: 2,
  };

  const serviceItems = [...services]
    .sort((a, b) => (serviceOrder[a.name] ?? 999) - (serviceOrder[b.name] ?? 999))
    .map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
    }));

  const isLinkActive = (link) => {
    if (link.href === "/") return pathname === "/";
    if (link.dropdown && link.dropdown.length > 0) {
      return link.dropdown.some(
        (item) =>
          item.href !== "#" &&
          (pathname === item.href || pathname.startsWith(item.href + "/"))
      );
    }
    if (link.label === "Services") {
      return (
        pathname === "/services" ||
        pathname.startsWith("/services/") ||
        pathname === "/fee-calculator"
      );
    }
    return pathname === link.href || pathname.startsWith(link.href + "/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Dismissible Flagship Summit Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-gradient-to-r from-[#07122E] via-[#0F2454] to-[#07122E] text-white border-b border-[#C9A961]/35">
          <div className="max-w-[1360px] mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <span className="hidden sm:inline-flex items-center shrink-0 px-2 py-0.5 rounded bg-[#C9A961]/15 border border-[#C9A961]/45 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#F2D58B]">
                Summit 2027
              </span>
              <Link
                href={SUMMIT_PATH}
                className="text-[11px] sm:text-[13px] font-medium text-white/95 hover:text-[#F2D58B] transition-colors truncate"
              >
                <span className="font-semibold">
                  Asia ADR Summit &amp; Nepal ADR Week 2027
                </span>
                <span className="hidden md:inline text-white/70">
                  {" "}
                  &middot; 5-7 March 2027 &middot; Kathmandu
                </span>
              </Link>
              <div className="hidden lg:flex items-center pl-2 border-l border-white/15 shrink-0">
                <SummitCountdown variant="compact" />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href="https://raintree.inproacademy.com.np/"
                target="_blank"
                rel="noopener noreferrer"
                title="Official Travel & Tour Partner: Raintree Tours and Travel Pvt. Ltd."
                className="group inline-flex items-center gap-2 rounded-md bg-white hover:bg-[#FFFDF7] border border-[#C9A961]/80 px-1 sm:px-2 shadow-[0_2px_10px_rgba(0,0,0,0.22)] transition-all shrink-0"
              >
                <span className="hidden xl:inline text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#0B1D48]/80 border-r border-slate-200 pr-2 whitespace-nowrap">
                  Travel Partner
                </span>
                <Image
                  src="/logos/raintree.png"
                  unoptimized
                  alt="Raintree Tours and Travel Pvt. Ltd."
                  width={186}
                  height={60}
                  priority
                  className="h-7 w-24 sm:h-9 sm:w-36 object-fill transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </a>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded bg-gradient-to-r from-[#C9A961] to-[#B08E3E] hover:from-[#D8B970] hover:to-[#C09B45] text-[#07122E] text-[11px] font-bold uppercase tracking-wider transition-all"
              >
                Register <ArrowUpRight className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={dismissBar}
                aria-label="Dismiss summit announcement"
                className="p-1.5 rounded text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Primary Institutional Navigation */}
      <div
        className={`transition-shadow duration-300 border-b bg-white ${
          scrolled
            ? "border-slate-200 shadow-md"
            : "border-slate-200/70 shadow-sm"
        }`}
      >
        <div className="px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto flex items-center justify-between h-16 sm:h-[74px]">
          {/* Brand Logo */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            <Image
              src="/images/niac-logo.png"
              alt="NIAC - Nepal International ADR Center"
              width={96}
              height={96}
              priority
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((link) =>
              link.dropdown ? (
                <Dropdown key={link.label} link={link} active={isLinkActive(link)} />
              ) : link.label === "Services" ? (
                <ServicesDropdown
                  key="Services"
                  items={serviceItems}
                  active={isLinkActive(link)}
                />
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative px-2.5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    isLinkActive(link)
                      ? "text-[#0B1D48]"
                      : "text-slate-600 hover:text-[#0B1D48]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isLinkActive(link) && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] rounded-full bg-[#C9A961]" />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <a
              href="https://hellowokil.com/?utm_source=niac&utm_medium=navbar_pill&utm_campaign=hellowokil_partner"
              target="_blank"
              rel="noopener noreferrer"
              title="Hello Wokil: Nepal Legal AI Research (NKP Najir, Acts & Niti AI)"
              className="group inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#C9A961]/70 bg-[#FAF7EE] hover:bg-[#081433] hover:border-[#081433] text-[#0B1D48] hover:text-[#F2D58B] text-[11.5px] font-bold tracking-[0.04em] transition-all whitespace-nowrap"
            >
              <Scale className="w-3.5 h-3.5 text-[#9F8320] group-hover:text-[#F2D58B] shrink-0 transition-colors" />
              <span>Hello Wokil</span>
              <ArrowUpRight className="w-3 h-3 opacity-75 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              href={SUMMIT_PATH}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0B1D48] hover:bg-[#132C6B] text-white text-[11.5px] font-semibold uppercase tracking-[0.11em] transition-all shadow-sm whitespace-nowrap"
            >
              Summit 2027
            </Link>
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-gradient-to-b from-[#C9A961] to-[#A68536] hover:from-[#D4B46A] hover:to-[#B59240] text-white text-[11.5px] font-semibold uppercase tracking-[0.11em] transition-all shadow-sm whitespace-nowrap"
            >
              Register <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile / Tablet Right Actions */}
          <div className="flex xl:hidden items-center gap-2.5">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-gradient-to-b from-[#C9A961] to-[#A68536] text-white text-[11px] font-bold uppercase tracking-wider"
            >
              Register <ArrowUpRight className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md text-[#0B1D48] hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-slate-200 px-5 sm:px-8 py-5 flex flex-col gap-1 shadow-2xl max-h-[calc(100vh-8rem)] overflow-y-auto">
            {navLinks.map((link) =>
              link.dropdown ? (
                <MobileDropdown
                  key={link.label}
                  link={link}
                  active={isLinkActive(link)}
                  onNavigate={() => setOpen(false)}
                />
              ) : link.label === "Services" ? (
                <MobileServicesDropdown
                  key="Services"
                  items={serviceItems}
                  active={isLinkActive(link)}
                  onNavigate={() => setOpen(false)}
                />
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`py-3.5 border-b border-slate-100 text-[13px] font-bold uppercase tracking-[0.08em] transition-colors ${
                    isLinkActive(link)
                      ? "text-[#9F8320]"
                      : "text-[#0B1D48] hover:text-[#9F8320]"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}

            {/* Mobile Legal Research Companion (Hello Wokil) */}
            <a
              href="https://hellowokil.com/?utm_source=niac&utm_medium=mobile_drawer&utm_campaign=hellowokil_partner"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-[#081433] border border-[#C9A961]/35 px-4 py-3 text-white"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-md bg-[#C9A961]/20 border border-[#C9A961]/45 flex items-center justify-center text-[#F2D58B] shrink-0">
                  <Scale className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#F2D58B]">
                    Legal Research Companion
                  </span>
                  <span className="block text-xs font-semibold text-white truncate">
                    Nepal Law AI &middot; Hello Wokil
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#F2D58B] shrink-0" />
            </a>

            <div className="pt-3 mt-1 flex flex-col sm:flex-row gap-3">
              <Link
                href={SUMMIT_PATH}
                onClick={() => setOpen(false)}
                className="flex-1 text-center py-3 rounded-md bg-[#0B1D48] text-white text-xs font-bold uppercase tracking-widest"
              >
                Explore Summit 2027
              </Link>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 rounded-md bg-gradient-to-b from-[#C9A961] to-[#A68536] text-white text-xs font-bold uppercase tracking-widest"
              >
                Register Now <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ServicesDropdown({ items, active }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const onMouseEnter = () => setOpen(true);
    const onMouseLeave = () => setOpen(false);
    const el = ref.current;
    if (!el) return;
    el.addEventListener("mouseenter", onMouseEnter);
    el.addEventListener("mouseleave", onMouseLeave);
    return () => {
      el.removeEventListener("mouseenter", onMouseEnter);
      el.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`relative flex items-center gap-1 px-2.5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
          active ? "text-[#0B1D48]" : "text-slate-600 hover:text-[#0B1D48]"
        }`}
      >
        <span>Services</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180 text-[#9F8320]" : ""
          }`}
        />
        {active && (
          <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#C9A961]" />
        )}
      </button>
      <div
        className={`absolute top-full left-0 pt-2 min-w-[260px] transition-all duration-200 ${
          open
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-1.5 pointer-events-none"
        }`}
      >
        <div className="bg-white border border-slate-200/90 shadow-[0_18px_45px_rgba(11,29,72,0.12)] rounded-md py-1.5">
          {items.length === 0 ? (
            <div className="px-5 py-3 text-[13px] text-slate-500">
              Loading services...
            </div>
          ) : (
            items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-5 py-2.5 text-[13px] transition-colors ${
                  pathname === item.href
                    ? "text-[#0B1D48] bg-slate-50 font-semibold border-l-2 border-[#C9A961]"
                    : "text-slate-700 font-medium hover:text-[#0B1D48] hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))
          )}
          <div className="mt-1 pt-1 border-t border-slate-100">
            <Link
              href="/fee-calculator"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2.5 px-5 py-2.5 text-[13px] transition-colors ${
                pathname === "/fee-calculator"
                  ? "text-[#0B1D48] bg-slate-50 font-semibold border-l-2 border-[#C9A961]"
                  : "text-[#0B1D48] font-semibold hover:text-[#9F8320] hover:bg-slate-50"
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-[#C9A961] shrink-0" />
              <span>Fee Calculator</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileServicesDropdown({ items, active, onNavigate }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="border-b border-slate-100">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-between w-full py-3.5 text-[13px] font-bold tracking-[0.08em] uppercase transition-colors ${
          active ? "text-[#9F8320]" : "text-[#0B1D48]"
        }`}
      >
        <span>Services</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? "max-h-[400px] opacity-100 mb-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pl-4 flex flex-col gap-1 border-l-2 border-[#C9A961]/40 ml-1">
          {items.length === 0 ? (
            <span className="py-2 text-xs text-slate-500">Loading...</span>
          ) : (
            items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                className={`py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  pathname === item.href
                    ? "text-[#9F8320]"
                    : "text-slate-600 hover:text-[#0B1D48]"
                }`}
              >
                {item.label}
              </Link>
            ))
          )}
          <Link
            href="/fee-calculator"
            onClick={onNavigate}
            className={`mt-1 pt-2 border-t border-slate-100 inline-flex items-center gap-2 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
              pathname === "/fee-calculator"
                ? "text-[#9F8320]"
                : "text-[#0B1D48] hover:text-[#9F8320]"
            }`}
          >
            <Calculator className="w-3.5 h-3.5 text-[#C9A961] shrink-0" />
            <span>Fee Calculator</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function MobileDropdown({ link, active, onNavigate }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="border-b border-slate-100">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-between w-full py-3.5 text-[13px] font-bold tracking-[0.08em] uppercase transition-colors ${
          active ? "text-[#9F8320]" : "text-[#0B1D48]"
        }`}
      >
        <span>{link.label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? "max-h-[500px] opacity-100 mb-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pl-4 flex flex-col gap-1 border-l-2 border-[#C9A961]/40 ml-1">
          {link.dropdown.map((item) =>
            item.submenu ? (
              <MobileSubDropdown
                key={item.label}
                item={item}
                onNavigate={onNavigate}
              />
            ) : item.partnerTool ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                className="mt-1 flex items-center justify-between gap-2 rounded bg-[#081433] px-3 py-2 text-white"
              >
                <span className="text-[11px] font-semibold text-[#F2D58B]">
                  {item.label}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F2D58B] shrink-0" />
              </a>
            ) : item.target === "_blank" ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 text-xs font-semibold tracking-wider uppercase text-slate-600 hover:text-[#0B1D48]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={onNavigate}
                className={`py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "text-[#9F8320]"
                    : "text-slate-600 hover:text-[#0B1D48]"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function MobileSubDropdown({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-2 text-xs font-semibold tracking-wider uppercase text-slate-600"
      >
        <span>{item.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          open ? "max-h-[300px] opacity-100 mb-1" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pl-3 flex flex-col gap-1 border-l border-slate-200 ml-1">
          {item.submenu.map((sub) => (
            <Link
              key={sub.label}
              href={sub.href}
              onClick={onNavigate}
              className={`py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                pathname === sub.href || pathname.startsWith(sub.href + "/")
                  ? "text-[#9F8320]"
                  : "text-slate-500 hover:text-[#0B1D48]"
              }`}
            >
              {sub.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
