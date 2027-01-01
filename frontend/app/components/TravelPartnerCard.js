import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const WEBSITE = "https://www.touchkailash.com/";

/* Second travel partner, shown below the main partner card */
export default function TravelPartnerCard() {
  return (
    <div className="reveal mt-6 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-8 flex flex-col lg:flex-row items-center gap-6 lg:gap-9 text-center lg:text-left">
      <Image
        src="/logos/touch-kailash.svg"
        unoptimized
        alt="Touch Kailash Travels & Tours logo"
        width={150}
        height={130}
        className="w-[120px] sm:w-[140px] h-auto object-contain shrink-0"
      />
      <div className="flex-1">
        <p className="text-sm font-semibold text-gold-700">Travel Partner</p>
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-800 mt-1 mb-2 leading-tight">
          Touch Kailash Travels &amp; Tours
        </h3>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
          Nepal-based tour operator for Kailash Mansarovar, Tibet, Nepal and
          Bhutan, for delegates who want to travel further before or after the
          summit.
        </p>
      </div>
      <a
        href={WEBSITE}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-gold-500/70 bg-white hover:bg-gold-50 text-navy-800 text-xs font-bold uppercase tracking-[0.14em] transition-colors shrink-0"
      >
        Visit Touch Kailash
        <ArrowUpRight className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
      </a>
    </div>
  );
}
