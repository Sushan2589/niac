import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import PhotoGallery from "@/app/components/PhotoGallery";
import { GALLERY_PHOTOS } from "@/data/gallery";

export const metadata = {
  title: "Photo Gallery",
  description:
    "Explore moments from Nepal ADR Week, NIAC international conferences, institutional partnerships, and the Kathmandu venue for Asia ADR Summit 2027.",
};

const REGISTER_URL = "https://register.niac.org.np/";
const SUMMIT_PATH = "/events/asia-adr-summit-2026-2nd-nepal-adr-week";

export default function GalleryPage() {
  return (
    <>
      {/* Editorial Navy Header */}
      <section className="relative pt-36 pb-16 sm:pt-40 sm:pb-20 bg-[#081433] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/adr-2025-1.webp"
            alt="NIAC Photo Archive"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,20,51,0.82) 0%, rgba(11,29,72,0.92) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 text-center">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F2D58B] mb-4">
            <span className="h-px w-8 bg-[#C9A961]/60" />
            Visual Archive &middot; {GALLERY_PHOTOS.length} Photographs
            <span className="h-px w-8 bg-[#C9A961]/60" />
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-bold leading-tight mb-4">
            NIAC Photo Gallery
          </h1>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Highlights from Nepal ADR Week, regional dispute resolution forums,
            international MoUs, and the Kathmandu hospitality welcoming global
            delegates to Asia ADR Summit 2027.
          </p>
        </div>
      </section>

      {/* Full Categorized Gallery + Lightbox */}
      <PhotoGallery showHeader={false} />

      {/* Bottom Summit CTA */}
      <section className="py-16 bg-white border-t border-slate-200/70">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9F8320] mb-1">
              5-7 March 2027 &middot; Kathmandu, Nepal
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0B1D48] font-bold">
              Be Part of Asia ADR Summit &amp; Nepal ADR Week 2027
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-gradient-to-b from-[#D4AF37] to-[#B08A2E] hover:from-[#E0BD49] hover:to-[#C0993A] text-white text-xs font-bold uppercase tracking-[0.15em] shadow-sm transition-all"
            >
              Register Now <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href={SUMMIT_PATH}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[#0B1D48]/25 hover:bg-[#0B1D48] hover:text-white text-[#0B1D48] text-xs font-bold uppercase tracking-[0.15em] transition-all"
            >
              Summit Details <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
