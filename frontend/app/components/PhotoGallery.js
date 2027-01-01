"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
  Images,
} from "lucide-react";
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from "@/data/gallery";
import { normalizeMediaUrl } from "@/lib/media";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export default function PhotoGallery({
  limit = null,
  showHeader = true,
  showViewAllLink = false,
}) {
  const [photos, setPhotos] = useState(GALLERY_PHOTOS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/gallery/`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const rows = Array.isArray(data) ? data : data.results || [];
        const mapped = rows
          .filter((item) => item && (item.image_url || item.image))
          .map((item) => ({
            id: `api-${item.id}`,
            src: normalizeMediaUrl(item.image_url || item.image),
            title: item.title || "NIAC Highlight",
            caption: item.caption || "",
            category: item.category || "Institutional Highlights",
            year: item.year || "",
          }));
        if (mapped.length > 0) {
          setPhotos(mapped);
        }
      })
      .catch(() => {
        // Silently keep curated local fallback photos
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const dynamicCategories = Array.from(
    new Set(photos.map((p) => p.category).filter(Boolean))
  );
  const categories =
    photos === GALLERY_PHOTOS
      ? GALLERY_CATEGORIES
      : ["All", ...dynamicCategories];

  const filtered =
    activeCategory === "All"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((idx) =>
      idx === null ? null : (idx + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section className="section-auto py-16 sm:py-24 bg-mist border-t border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {showHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 reveal">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-700 mb-2.5">
                <span className="h-px w-6 bg-gold-500" />
                Archives &amp; Moments
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-navy-800 font-bold leading-tight">
                NIAC Photo Gallery
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                Highlights from Nepal ADR Week, regional institutional
                gatherings, and the Kathmandu venue welcoming delegates in 2027.
              </p>
            </div>

            {showViewAllLink && (
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-navy-800/20 bg-white hover:bg-navy-800 hover:text-white text-navy-800 text-xs font-bold uppercase tracking-[0.14em] transition-all shrink-0 self-start md:self-auto"
              >
                <Images className="w-4 h-4" />
                Full Gallery ({photos.length})
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? photos.length
                : photos.filter((p) => p.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold tracking-wide whitespace-nowrap transition-all border ${
                  isActive
                    ? "bg-navy-800 text-white border-navy-800 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-gold-500 hover:text-navy-800"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isActive
                      ? "bg-gold-500/25 text-gold-300"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayed.map((photo, index) => {
            const isHeroTile = !limit && index === 0;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`group relative overflow-hidden rounded-xl bg-navy-900 border border-slate-200/80 shadow-sm hover:shadow-[0_18px_40px_rgba(8,20,51,0.16)] hover:border-gold-500/60 transition-all duration-300 text-left focus:outline-none ${
                  isHeroTile
                    ? "sm:col-span-2 sm:row-span-2 aspect-[16/11] sm:aspect-auto sm:min-h-[380px]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  unoptimized={/^https?:\/\//.test(photo.src)}
                  sizes={
                    isHeroTile
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                  quality={75}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,20,51,0.06) 0%, rgba(8,20,51,0.22) 55%, rgba(8,20,51,0.88) 100%)",
                  }}
                />

                {/* Top Category Tag & Zoom Indicator */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-navy-900/90 border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                    {photo.category}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-navy-900/85 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Caption Footer */}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-serif text-base font-bold text-white leading-snug line-clamp-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-200/80 line-clamp-1 mt-0.5">
                    {photo.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom CTA when truncated on Homepage */}
        {showViewAllLink && filtered.length > displayed.length && (
          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-navy-800 hover:bg-navy-700 text-white text-xs font-bold uppercase tracking-[0.15em] shadow-sm transition-all"
            >
              Browse All {filtered.length} Photos in Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[100] bg-navy-950/96 flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
                {activePhoto.category}
              </span>
              <span className="text-xs text-slate-400">
                {lightboxIndex + 1} / {filtered.length}
              </span>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image & Controls */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-navy-900/80 border border-white/20 hover:bg-gold-500 hover:border-gold-500 text-white hover:text-navy-900 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[72vh] max-w-[85vw] sm:max-w-[78vw] object-contain rounded-lg shadow-2xl border border-white/10"
            />

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-navy-900/80 border border-white/20 hover:bg-gold-500 hover:border-gold-500 text-white hover:text-navy-900 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption Bar */}
          <div
            className="max-w-3xl w-full mx-auto text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
              {activePhoto.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
