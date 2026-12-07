import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Calendar, ArrowUpRight, Scale } from "lucide-react";

const REGISTER_URL = "https://register.niac.org.np/";
const SUMMIT_PATH = "/events/asia-adr-summit-2026-2nd-nepal-adr-week";

export default function NiacFooter() {
  return (
    <footer className="bg-[#081433] text-slate-300 border-t border-[#C9A961]/25">
      {/* Subtle gold top hairline */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#C9A961]/60 to-transparent" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <div className="bg-white/95 rounded-md px-2.5 py-1.5 shadow-sm">
                <Image
                  src="/images/niac-logo.png"
                  alt="NIAC Logo"
                  width={90}
                  height={48}
                  className="h-9 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-300/80 leading-relaxed max-w-sm mb-6">
              Nepal International ADR Center (NIAC) — an accessible, neutral, and
              credible institution advancing Arbitration, Mediation, and Alternative
              Dispute Resolution across Nepal and the Asia-Pacific region.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.facebook.com/niac.asia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NIAC on Facebook"
                className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:border-[#C9A961] hover:text-[#F2D58B] transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 320 512" fill="currentColor">
                  <path d="M80 299.3V256H12v-54.7h68v-39.8c0-67.3 41.1-104 101.1-104 28.8 0 53.5 2.1 60.7 3v70.4h-41.7c-32.7 0-39 15.5-39 38.3V201h78l-10.2 54.7H161v192.3H80z" />
                </svg>
              </a>
              <a
                href="https://x.com/adr_nepal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NIAC on X"
                className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:border-[#C9A961] hover:text-[#F2D58B] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/nepal-international-adr-center/?originalSubdomain=np"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NIAC on LinkedIn"
                className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center text-slate-300 hover:border-[#C9A961] hover:text-[#F2D58B] transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 448 512" fill="currentColor">
                  <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 1 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Institution & Resources */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#E6C87A] mb-5">
              Institution
            </h4>
            <ul className="space-y-3 text-sm text-slate-300/80">
              <li>
                <Link href="/about" className="hover:text-[#F2D58B] transition-colors">
                  About NIAC
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-[#F2D58B] transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/about/kcmc" className="hover:text-[#F2D58B] transition-colors">
                  KCMC Mediation
                </Link>
              </li>
              <li>
                <Link href="/apcam" className="hover:text-[#F2D58B] transition-colors">
                  APCAM Network
                </Link>
              </li>
              <li>
                <Link
                  href="/fee-calculator"
                  className="hover:text-[#F2D58B] transition-colors"
                >
                  Fee Calculator
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#F2D58B] transition-colors">
                  NIAC Activities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#F2D58B] transition-colors">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Panelists & Rules */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#E6C87A] mb-5">
              Panel &amp; Rules
            </h4>
            <ul className="space-y-3 text-sm text-slate-300/80">
              <li>
                <Link
                  href="/national-panelist"
                  className="hover:text-[#F2D58B] transition-colors"
                >
                  National Arbitration Panelists
                </Link>
              </li>
              <li>
                <Link
                  href="/international-panelist"
                  className="hover:text-[#F2D58B] transition-colors"
                >
                  International Panelists
                </Link>
              </li>
              <li>
                <Link
                  href="/mediation-panelist"
                  className="hover:text-[#F2D58B] transition-colors"
                >
                  Mediation Panelists
                </Link>
              </li>
              <li>
                <Link
                  href="/#model-clauses"
                  className="hover:text-[#F2D58B] transition-colors"
                >
                  Model Dispute Clauses
                </Link>
              </li>
              <li>
                <a
                  href="/pdfs/NIAC-Arbitration-Rules-2077-English-PDF.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F2D58B] transition-colors"
                >
                  NIAC Arbitration Rules (EN)
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <Link
                  href="/supporting-organizations"
                  className="hover:text-[#F2D58B] transition-colors"
                >
                  Supporting Organizations
                </Link>
              </li>
            </ul>
          </div>

          {/* Flagship Summit Spotlight Card */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#E6C87A] mb-5">
              Upcoming Flagship Event
            </h4>
            <div className="rounded-xl bg-white/[0.04] border border-[#C9A961]/30 p-5">
              <p className="font-serif text-base font-bold text-white leading-snug mb-2">
                Asia ADR Summit &amp; Nepal ADR Week 2027
              </p>
              <div className="space-y-1.5 text-xs text-slate-300/85 mb-4">
                <p className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#E6C87A] shrink-0" />
                  5–7 March 2027
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#E6C87A] shrink-0" />
                  The Everest Hotel, Kathmandu
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#E6C87A] shrink-0" />
                  secretariat@niac.org.np
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded bg-gradient-to-b from-[#C9A961] to-[#A68536] hover:from-[#D8B970] hover:to-[#B89440] text-white text-[11px] font-bold uppercase tracking-wider transition-all"
                >
                  Register <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href={SUMMIT_PATH}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded border border-white/20 hover:border-[#C9A961] text-white text-[11px] font-semibold uppercase tracking-wider transition-colors"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} NIAC &mdash; Nepal International ADR
            Center. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/appointments" className="hover:text-[#F2D58B] transition-colors">
              Book Consultation
            </Link>
            <Link href="/contact" className="hover:text-[#F2D58B] transition-colors">
              Secretariat Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Zoteva × Hello Wokil Prestige Ecosystem Colophon Strip */}
      <div className="bg-[#050D24] border-t border-[#C9A961]/20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4 flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4">
          <span
            aria-hidden="true"
            className="hidden xl:block h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-[#C9A961]/40"
          />

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            {/* Agency Credit: Zoteva */}
            <a
              href="https://zoteva.com/?utm_source=niac&utm_medium=footer&utm_campaign=agency_credit"
              target="_blank"
              rel="noopener noreferrer"
              title="Zoteva — Digital Design & Software Engineering"
              className="btn-gold-sheen group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-[#09173A] hover:bg-[#0D1F4D] border border-[#C9A961]/35 hover:border-[#F2D58B]/80 px-4 py-2 shadow-[0_6px_22px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 transition-all duration-300"
            >
              {/* Geometric Z Monogram Crest */}
              <span className="w-6 h-6 rounded-full bg-[#050D24] border border-[#C9A961]/60 flex items-center justify-center shrink-0 group-hover:border-[#F2D58B] transition-colors">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 3.25H13L5.2 12.75H13"
                    stroke="#F2D58B"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-slate-300/85">
                Built by
              </span>

              <span className="inline-flex items-center gap-1.5">
                <span className="text-xs font-bold tracking-[0.12em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#F7E2A6] via-[#E2C06B] to-[#C9A961]">
                  Zoteva
                </span>
                <span className="h-3 w-px bg-white/15" />
                <span className="text-[11px] font-medium text-slate-300/80 group-hover:text-white transition-colors">
                  zoteva.com
                </span>
              </span>

              <span className="w-5 h-5 rounded-full bg-[#C9A961]/15 group-hover:bg-[#C9A961] text-[#F2D58B] group-hover:text-[#050D24] flex items-center justify-center transition-all duration-300 shrink-0">
                <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            {/* Flagship Legal AI Product: Hello Wokil */}
            <a
              href="https://hellowokil.com/?utm_source=niac&utm_medium=footer&utm_campaign=hellowokil_partner"
              target="_blank"
              rel="noopener noreferrer"
              title="Hello Wokil — Nepal Legal AI Research & Court Drafting by Zoteva"
              className="btn-gold-sheen group relative inline-flex items-center justify-center gap-2.5 rounded-full bg-[#09173A] hover:bg-[#0D1F4D] border border-[#C9A961]/45 hover:border-[#F2D58B] px-4 py-2 shadow-[0_6px_22px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="w-6 h-6 rounded-full bg-[#050D24] border border-[#C9A961]/60 flex items-center justify-center shrink-0 text-[#F2D58B] group-hover:border-[#F2D58B] transition-colors">
                <Scale className="w-3.5 h-3.5" />
              </span>

              <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-slate-300/85">
                Legal AI for Advocates
              </span>

              <span className="inline-flex items-center gap-1.5">
                <span className="text-xs font-bold tracking-[0.1em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#F7E2A6] via-[#E2C06B] to-[#C9A961]">
                  Hello Wokil
                </span>
                <span className="hidden sm:inline-block h-3 w-px bg-white/15" />
                <span className="hidden sm:inline text-[11px] font-medium text-slate-300/80 group-hover:text-white transition-colors">
                  hellowokil.com
                </span>
              </span>

              <span className="w-5 h-5 rounded-full bg-[#C9A961]/20 group-hover:bg-[#C9A961] text-[#F2D58B] group-hover:text-[#050D24] flex items-center justify-center transition-all duration-300 shrink-0">
                <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>

          <span
            aria-hidden="true"
            className="hidden xl:block h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-[#C9A961]/40"
          />
        </div>
      </div>
    </footer>
  );
}
