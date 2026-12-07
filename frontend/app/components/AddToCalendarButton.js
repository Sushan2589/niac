"use client";

import { useState, useRef, useEffect } from "react";
import { CalendarPlus, Download, ExternalLink, Check, ChevronDown } from "lucide-react";

const EVENT_TITLE = "Asia ADR Summit & 2nd Nepal ADR Week 2027";
const EVENT_LOCATION =
  "Best Western Plus Kathmandu, Pingalasthan, Vijay Chowk, Kathmandu 44600, Nepal";
const EVENT_DESCRIPTION =
  "Co-hosted by Nepal International ADR Center (NIAC) and Asian Institute of Alternative Dispute Resolution (AIADR). Theme: Reaching the Pinnacle of ADR in a Changing World. Summit details: https://www.niac.org.np/events/asia-adr-summit-2026-2nd-nepal-adr-week | Register: https://register.niac.org.np/";

// Multi-day all-day event: 5–7 March 2027 (RFC 5545 exclusive end date = 8 March 2027)
const START_DATE = "20270305";
const END_DATE = "20270308";

const GOOGLE_CALENDAR_URL = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
  EVENT_TITLE
)}&dates=${START_DATE}/${END_DATE}&details=${encodeURIComponent(
  EVENT_DESCRIPTION
)}&location=${encodeURIComponent(EVENT_LOCATION)}`;

function escapeIcs(text) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function downloadIcsFile() {
  const dtstamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NIAC//Asia ADR Summit 2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:asia-adr-summit-2027@niac.org.np",
    `DTSTAMP:${dtstamp}`,
    `DTSTART;VALUE=DATE:${START_DATE}`,
    `DTEND;VALUE=DATE:${END_DATE}`,
    `SUMMARY:${escapeIcs(EVENT_TITLE)}`,
    `DESCRIPTION:${escapeIcs(EVENT_DESCRIPTION)}`,
    `LOCATION:${escapeIcs(EVENT_LOCATION)}`,
    "URL:https://www.niac.org.np/events/asia-adr-summit-2026-2nd-nepal-adr-week",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Asia-ADR-Summit-2027-Kathmandu.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function AddToCalendarButton({
  label = "Save Date",
  variant = "hero",
  align = "center",
  dropUp = false,
}) {
  const [open, setOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const handleDownload = () => {
    downloadIcsFile();
    setDownloaded(true);
    setOpen(false);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const buttonClasses =
    variant === "banner"
      ? "w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-[#C9A961]/45 bg-[#0B1D48]/80 hover:bg-[#132C6B] hover:border-[#E6C87A] text-[#F2D58B] text-xs font-semibold uppercase tracking-[0.14em] transition-all whitespace-nowrap"
      : "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-md border border-[#C9A961]/50 bg-[#081433]/75 hover:bg-[#0F2454]/90 hover:border-[#E6C87A] text-[#F2D58B] text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold transition-all whitespace-nowrap";

  const menuAlignClass =
    align === "right"
      ? "right-0"
      : align === "left"
        ? "left-0"
        : "left-1/2 -translate-x-1/2";

  return (
    <div ref={containerRef} className="relative w-full sm:w-auto">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={buttonClasses}
      >
        {downloaded ? (
          <>
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Saved to Calendar</span>
          </>
        ) : (
          <>
            <CalendarPlus className="w-4 h-4" />
            <span>{label}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute ${
            dropUp ? "bottom-full mb-2" : "top-full mt-2"
          } ${menuAlignClass} z-40 w-60 rounded-lg bg-white border border-slate-200 shadow-xl py-1.5 text-left`}
        >
          <div className="px-3.5 py-1.5 border-b border-slate-100">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9F8320]">
              5–7 March 2027 &middot; Kathmandu
            </p>
          </div>
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#0B1D48] hover:bg-slate-50 transition-colors"
          >
            <span>Google Calendar</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
          <button
            type="button"
            role="menuitem"
            onClick={handleDownload}
            className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#0B1D48] hover:bg-slate-50 transition-colors"
          >
            <span>Outlook / Apple (.ics)</span>
            <Download className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      )}
    </div>
  );
}
