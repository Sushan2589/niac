"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

/**
 * Lightweight antique-gold scroll progress line at the top of the viewport.
 */
export function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      rafId = null;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[70] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#C9A961] via-[#F2D58B] to-[#B08A2E]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

/**
 * Lightweight one-shot IntersectionObserver for `.reveal*` elements.
 * Observes once, activates when in view, then unobserves immediately.
 */
export function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const selector = ".reveal, .reveal-scale, .reveal-left, .reveal-right";
    const observed = new WeakSet();

    const activateAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        el.classList.add("active");
      });
    };

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      activateAll();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    const scan = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!observed.has(el) && !el.classList.contains("active")) {
          observed.add(el);
          io.observe(el);
        }
      });
    };

    scan();
    const t1 = window.setTimeout(scan, 350);
    const t2 = window.setTimeout(scan, 1000);
    const t3 = window.setTimeout(scan, 2200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}

/**
 * Optimized responsive Hero Backdrop using Next.js Image (automatic AVIF/WebP).
 * Uses a gentle one-shot CSS settle animation — zero JS scroll overhead.
 */
export function HeroBackdrop({
  src,
  alt,
  className = "",
  overlayStyle,
  radialStyle,
}) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        quality={75}
        className={`object-cover hero-bg-settle ${className}`}
      />
      {overlayStyle && <div className="absolute inset-0" style={overlayStyle} />}
      {radialStyle && <div className="absolute inset-0" style={radialStyle} />}
    </div>
  );
}

/**
 * Smooth ease-out counter that animates once when scrolled into view.
 * Accepts `end` (or `value` alias) and renders either a standalone stat block
 * (when `label` is provided) or an inline span (when `label` is omitted).
 */
export function AnimatedCounter({
  end,
  value: valueProp,
  suffix = "+",
  duration = 1100,
  label,
  sublabel,
}) {
  const target = Number.isFinite(Number(end ?? valueProp))
    ? Number(end ?? valueProp)
    : 0;
  const [display, setDisplay] = useState(target);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || target <= 0) {
      setDisplay(target);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const tick = (now) => {
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.round(eased * target));
            if (t < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);

  if (!label) {
    return (
      <span ref={ref} className="tabular-nums">
        {display}
        {suffix}
      </span>
    );
  }

  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#F2D58B] tracking-tight tabular-nums leading-none">
        {display}
        {suffix}
      </div>
      <div className="text-[11px] sm:text-xs text-white/90 font-semibold tracking-[0.16em] uppercase mt-2">
        {label}
      </div>
      {sublabel && (
        <div className="text-[11px] text-slate-300/70 mt-0.5">{sublabel}</div>
      )}
    </div>
  );
}
