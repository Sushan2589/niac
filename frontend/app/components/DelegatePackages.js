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
          <h2 className="relative font-serif text-3xl md:text-4xl lg:text-5xl text-navy-800 mb-4 pb-4 tracking-tight leading-tight inline-block after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0 after:h-1 after:w-14 after:bg-gold-500 after:rounded-full">
            Delegate Packages
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {intro}
          </p>
        </div>

        {/* Price */}
        <div className="reveal rounded-2xl bg-navy-900 border border-gold-500/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_40px_rgba(11,29,72,0.16)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <p className="font-serif font-bold text-gold-300 whitespace-nowrap">
              <span className="text-4xl sm:text-5xl">USD {price}</span>
              <span className="text-base sm:text-lg text-white/80 font-normal ml-2">
                per person
              </span>
            </p>
            <p className="border-t border-white/20 pt-5 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-8">
              <span className="block font-serif font-bold text-gold-300 text-3xl sm:text-4xl whitespace-nowrap">
                + USD {guestPrice}
              </span>
              <span className="block mt-1 text-base text-white/85">
                for a spouse or guest accompanying you
              </span>
            </p>
          </div>
          <a
            href={registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-gold-500 hover:bg-gold-300 text-navy-900 text-xs font-bold uppercase tracking-[0.14em] transition-colors shrink-0"
          >
            Register Now <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Hotels */}
        <div className="reveal mt-6 rounded-2xl bg-mist border border-slate-200/80 p-6 sm:p-8">
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-800 mb-5">
            Stay at one of two designated hotels
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {hotels.map((hotel) => (
              <li
                key={hotel.name}
                className="flex items-start gap-4 bg-white rounded-xl border border-slate-200/90 p-5"
              >
                <span className="w-11 h-11 rounded-lg bg-navy-800 text-gold-300 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gold-700">
                    {hotel.role}
                  </p>
                  <h4 className="text-lg font-bold text-navy-800">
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
            <strong className="text-navy-800">{earlyArrival.title}</strong>{" "}
            {earlyArrival.text}
          </p>
        </div>

        {/* Day by day */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {days.map((d) => (
            <div
              key={d.day}
              className="reveal bg-white rounded-2xl border border-slate-200/90 border-t-[3px] border-t-gold-500 p-6 sm:p-7 shadow-sm"
            >
              <p className="text-xs font-bold text-gold-700">
                {d.day} &middot; {d.weekday}, {d.date}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-navy-800 mt-1.5 mb-5">
                {d.title}
              </h3>
              <ul className="space-y-3">
                {d.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 text-gold-700 shrink-0"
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
        <div className="reveal mt-6 rounded-2xl bg-mist border border-slate-200/80 p-6 sm:p-8">
          <h3 className="font-serif text-xl font-bold text-navy-800 mb-5">
            Package Inclusions
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {inclusions.map(({ icon, label }) => {
              const Icon = INCLUSION_ICONS[icon];
              return (
                <li key={label} className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-lg bg-navy-800 text-gold-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-navy-800 leading-snug">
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
        <div className="reveal mt-6 rounded-2xl border border-gold-500/60 bg-gold-50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <h3 className="font-serif text-xl font-bold text-navy-800 mb-2">
              {booking.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {booking.text}
            </p>
          </div>
          <a
            href={`mailto:${booking.email}?subject=Delegate%20Package%20booking`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-sm font-bold transition-colors shrink-0"
          >
            <Mail className="w-4 h-4 text-gold-300" aria-hidden="true" />
            Ask how to book
          </a>
        </div>
      </div>
    </section>
  );
}
