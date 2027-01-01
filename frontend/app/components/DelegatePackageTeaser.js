import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Star } from "lucide-react";
import { delegatePackage } from "@/data/delegate-package";

const STAY_OPTIONS = [
  { arrival: "5 March", nights: "3 nights", note: "Check-out 8 March" },
  { arrival: "4 March", nights: "4 nights", note: "Same package price" },
];

export default function DelegatePackageTeaser({ summitPath, registerUrl }) {
  const { price, guestPrice, hotels, days } = delegatePackage;

  return (
    <section
      aria-labelledby="delegate-package-title"
      className="py-14 sm:py-20 bg-mist"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_18px_50px_rgba(11,29,72,0.10)]">
          {/* Hotel name with price */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 bg-navy-900 border-t-4 border-gold-500 p-6 sm:p-9 lg:p-10 text-white">
            <div>
              <div className="flex gap-1.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-6 h-6 fill-gold-300 text-gold-300" />
                ))}
              </div>
              <ul className="mt-5 divide-y divide-white/15">
                {hotels.map((hotel) => (
                  <li key={hotel.name} className="py-4 first:pt-0 last:pb-0">
                    <p className="font-serif font-bold text-3xl sm:text-4xl leading-[1.1]">
                      {hotel.name}
                    </p>
                    <p className="mt-1.5 text-base text-white/85">
                      {hotel.role}, Kathmandu
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xl sm:text-2xl font-semibold leading-snug text-gold-300">
                3-night stay at a 5-star deluxe hotel
              </p>
              <dl className="mt-4 rounded-xl border border-gold-500/50 bg-white/[0.06] divide-y divide-white/15">
                {STAY_OPTIONS.map((o) => (
                  <div key={o.arrival} className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <dt className="text-base text-white">
                      If you arrive on{" "}
                      <strong className="font-bold whitespace-nowrap">{o.arrival}</strong>
                    </dt>
                    <dd className="text-right shrink-0">
                      <span className="block text-lg sm:text-xl font-bold text-gold-300">{o.nights}</span>
                      <span className="block text-sm text-white/85">{o.note}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="pt-7 border-t border-white/25">
              <p className="font-serif font-bold text-gold-300 leading-none">
                <span className="text-5xl sm:text-6xl">USD {price}</span>
              </p>
              <p className="mt-2 text-base text-white">
                per person, all-inclusive
              </p>
              <div className="mt-4 pt-4 border-t border-white/25">
                <p className="font-serif font-bold text-gold-300 leading-none">
                  <span className="text-4xl sm:text-5xl">+ USD {guestPrice}</span>
                </p>
                <p className="mt-2 text-base text-white">
                  for a spouse or guest accompanying you
                </p>
              </div>
            </div>
          </div>

          {/* Plan */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10">
            <h2
              id="delegate-package-title"
              className="font-serif text-3xl sm:text-4xl text-navy-800 font-bold leading-tight"
            >
              Summit Delegate Package
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              One price for your whole stay: three nights in a 5-star hotel, airport transfers, meals and a
              Patan tour for Asia ADR Summit 2027 delegates.
            </p>

            <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {days.map((d) => {
                const [dayOfMonth, month] = d.date.split(" ");
                return (
                  <li key={d.day} className="flex items-center gap-5 py-4">
                    <p className="w-14 shrink-0 text-center text-navy-800">
                      <span className="block font-serif text-3xl font-bold leading-none">
                        {dayOfMonth}
                      </span>
                      <span className="block mt-1 text-xs font-semibold text-gold-700">
                        {month}
                      </span>
                    </p>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-navy-800 leading-snug">
                        {d.title}
                      </h3>
                      <p className="mt-0.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {d.summary}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href={`${summitPath}#packages`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-gold-500 hover:bg-gold-300 text-navy-900 text-base sm:text-lg font-bold shadow-[0_8px_24px_rgba(201,169,97,0.4)] transition-colors"
              >
                See full package details
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <a
                href={registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-gold-500 hover:bg-gold-50 text-navy-800 text-sm font-bold transition-colors"
              >
                Register now
                <ArrowUpRight className="w-4 h-4 text-gold-700" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gold-700" aria-hidden="true" />
              Stay at {hotels.map((h) => h.name).join(" or ")}, Kathmandu
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
