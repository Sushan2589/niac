"use client";

import { useRef } from "react";
import {
  ArrowUpRight,
  BedDouble,
  Bus,
  Building2,
  Check,
  Mail,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { useHashScroll } from "@/app/hooks/useHashScroll";
import { delegatePackage } from "@/data/delegate-package";

const INCLUSION_ICONS = {
  hotel: BedDouble,
  occupancy: Users,
  transport: Bus,
  catering: UtensilsCrossed,
};

export default function DelegatePackages({ registerUrl }) {
  const {
    price,
    guestPrice,
    intro,
    earlyArrival,
    hotels,
    days,
    inclusions,
    booking,
    note,
  } = delegatePackage;
  const sectionRef = useRef(null);
  useHashScroll(sectionRef, "packages");

  return (
    <section
      ref={sectionRef}
      id="packages"
      className="py-16 sm:py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="relative font-serif text-3xl md:text-4xl lg:text-5xl text-[#0B1D48] mb-4 pb-4 tracking-tight leading-tight inline-block after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-1 after:w-14 after:bg-[#C9A961] after:rounded-full">
            Delegate Packages
          </h2>
          <p className="text-stone-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {intro}
          </p>
        </div>

        {/* Price */}
        <div className="reveal rounded-2xl bg-[#081433] border border-[#C9A961]/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_40px_rgba(11,29,72,0.16)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <p className="font-serif font-bold text-[#F2D58B] whitespace-nowrap">
              <span className="text-4xl sm:text-5xl">USD {price}</span>
              <span className="text-base sm:text-lg text-white/80 font-normal ml-2">
                per person
              </span>
            </p>
            <p className="text-sm text-white/75 leading-relaxed sm:border-l sm:border-white/20 sm:pl-8">
              Accompanying spouse or guest
              <span className="block text-base font-semibold text-white">
                Additional USD {guestPrice}
              </span>
            </p>
          </div>
          <a
            href={registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#C9A961] to-[#B08E3E] hover:from-[#D8B970] hover:to-[#C09B45] text-[#07122E] text-xs font-bold uppercase tracking-[0.14em] transition-colors shrink-0"
          >
            Register Now <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Hotels */}
        <div className="reveal mt-6 rounded-2xl bg-[#F6F7FA] border border-slate-200/80 p-6 sm:p-8">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1D48] mb-5">
            Stay at one of two designated hotels
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {hotels.map((hotel) => (
              <li
                key={hotel.name}
                className="flex items-start gap-4 bg-white rounded-xl border border-slate-200/90 p-5"
              >
                <span className="w-11 h-11 rounded-lg bg-[#0B1D48] text-[#F2D58B] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#80691A]">
                    {hotel.role}
                  </p>
                  <h4 className="text-lg font-bold text-[#0B1D48]">
                    {hotel.name}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {hotel.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base text-slate-700">
            <strong className="text-[#0B1D48]">{earlyArrival.title}</strong>{" "}
            {earlyArrival.text}
          </p>
        </div>

        {/* Day by day */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {days.map((d) => (
            <div
              key={d.day}
              className="reveal bg-white rounded-2xl border border-slate-200/90 border-t-[3px] border-t-[#C9A961] p-6 sm:p-7 shadow-sm"
            >
              <p className="text-xs font-bold text-[#80691A]">
                {d.day} &middot; {d.weekday}, {d.date}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1D48] mt-1.5 mb-5">
                {d.title}
              </h3>
              <ul className="space-y-3">
                {d.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 text-[#9F8320] shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Inclusions */}
        <div className="reveal mt-6 rounded-2xl bg-[#F6F7FA] border border-slate-200/80 p-6 sm:p-8">
          <h3 className="font-serif text-xl font-bold text-[#0B1D48] mb-5">
            Package Inclusions
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {inclusions.map(({ icon, label }) => {
              const Icon = INCLUSION_ICONS[icon];
              return (
                <li key={label} className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-lg bg-[#0B1D48] text-[#F2D58B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#0B1D48] leading-snug">
                    {label}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 pt-4 border-t border-slate-200 text-sm text-slate-600">
            {note}
          </p>
        </div>

        {/* Booking */}
        <div className="reveal mt-6 rounded-2xl border border-[#C9A961]/60 bg-[#FFFDF7] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <h3 className="font-serif text-xl font-bold text-[#0B1D48] mb-2">
              {booking.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {booking.text}
            </p>
          </div>
          <a
            href={`mailto:${booking.email}?subject=Delegate%20Package%20booking`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B1D48] hover:bg-[#132C6B] text-white text-sm font-bold transition-colors shrink-0"
          >
            <Mail className="w-4 h-4 text-[#F2D58B]" aria-hidden="true" />
            Ask how to book
          </a>
        </div>
      </div>
    </section>
  );
}
