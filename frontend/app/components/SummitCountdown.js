"use client";

import { useEffect, useState } from "react";

// Target: Asia ADR Summit & Nepal ADR Week 2027 — 5 March 2027, 09:00 NPT (+05:45)
const SUMMIT_TARGET_MS = new Date("2027-03-05T09:00:00+05:45").getTime();

function computeRemaining(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isLive: diff === 0 };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function SummitCountdown({
  variant = "hero",
  className = "",
}) {
  const [timeLeft, setTimeLeft] = useState(() =>
    computeRemaining(SUMMIT_TARGET_MS)
  );

  useEffect(() => {
    setTimeLeft(computeRemaining(SUMMIT_TARGET_MS));
    const timer = setInterval(() => {
      setTimeLeft(computeRemaining(SUMMIT_TARGET_MS));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (variant === "compact") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-[#F2D58B] tabular-nums ${className}`}
        aria-label="Countdown to Asia ADR Summit 2027"
        suppressHydrationWarning
      >
        {timeLeft.isLive ? (
          <span className="uppercase tracking-widest text-emerald-300">
            Happening Now
          </span>
        ) : (
          <>
            <span
              suppressHydrationWarning
              className="bg-white/10 border border-white/15 px-1.5 py-0.5 rounded"
            >
              {timeLeft.days}d
            </span>
            <span className="text-white/40">:</span>
            <span
              suppressHydrationWarning
              className="bg-white/10 border border-white/15 px-1.5 py-0.5 rounded"
            >
              {pad(timeLeft.hours)}h
            </span>
            <span className="text-white/40">:</span>
            <span
              suppressHydrationWarning
              className="bg-white/10 border border-white/15 px-1.5 py-0.5 rounded"
            >
              {pad(timeLeft.minutes)}m
            </span>
            <span className="hidden md:inline text-white/40">:</span>
            <span
              suppressHydrationWarning
              className="hidden md:inline bg-white/10 border border-white/15 px-1.5 py-0.5 rounded"
            >
              {pad(timeLeft.seconds)}s
            </span>
          </>
        )}
      </span>
    );
  }

  const units = [
    { label: "Days", value: String(timeLeft.days) },
    { label: "Hours", value: pad(timeLeft.hours) },
    { label: "Minutes", value: pad(timeLeft.minutes) },
    { label: "Seconds", value: pad(timeLeft.seconds) },
  ];

  return (
    <div
      className={`inline-flex flex-col items-center w-full sm:w-auto ${className}`}
      aria-label="Countdown to Asia ADR Summit and Nepal ADR Week 2027"
    >
      <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E6C87A] mb-2">
        <span className="h-px w-5 sm:w-6 bg-[#C9A961]/60" />
        <span>Summit Countdown &middot; Kathmandu</span>
        <span className="h-px w-5 sm:w-6 bg-[#C9A961]/60" />
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-[360px] sm:max-w-none sm:w-auto">
        {units.map((u) => (
          <div
            key={u.label}
            className="min-w-0 sm:min-w-[80px] px-2 py-2 sm:px-3.5 sm:py-2.5 rounded-lg bg-[#081433]/88 border border-[#C9A961]/40 shadow-md"
          >
            <div
              suppressHydrationWarning
              className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white leading-none tabular-nums"
            >
              {u.value}
            </div>
            <div className="text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-[#E6C87A]/85 mt-1">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
