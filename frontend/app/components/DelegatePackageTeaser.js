import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { delegatePackage } from "@/data/delegate-package";

export default function DelegatePackageTeaser({ summitPath, registerUrl }) {
  const { price, guestPrice, earlyArrival, hotels, days } = delegatePackage;

  return (
    <section
      aria-labelledby="delegate-package-title"
      className="py-14 sm:py-20 bg-[#F6F7FA]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-[0_18px_50px_rgba(11,29,72,0.10)]">
          {/* Hotel photo with price */}
          <div className="relative lg:col-span-5 min-h-[300px] sm:min-h-[360px] bg-[#081433]">
            <Image
              src="/images/hotel1.jpg"
              alt="The Everest Hotel, Kathmandu"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              quality={75}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081433] via-[#081433]/55 to-[#081433]/5" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
              <p className="font-serif font-bold text-[#F2D58B] leading-none">
                <span className="text-5xl sm:text-6xl">USD {price}</span>
              </p>
              <p className="mt-2 text-base text-white">
                per person, all-inclusive
              </p>
              <p className="mt-4 pt-4 border-t border-white/25 text-sm sm:text-base text-white/90">
                Bring your spouse or a guest for an additional{" "}
                <strong className="font-semibold text-white">
                  USD {guestPrice}
                </strong>
              </p>
            </div>
          </div>

          {/* Plan */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10">
            <h2
              id="delegate-package-title"
              className="font-serif text-3xl sm:text-4xl text-[#0B1D48] font-bold leading-tight"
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
                    <p className="w-14 shrink-0 text-center text-[#0B1D48]">
                      <span className="block font-serif text-3xl font-bold leading-none">
                        {dayOfMonth}
                      </span>
                      <span className="block mt-1 text-xs font-semibold text-[#80691A]">
                        {month}
                      </span>
                    </p>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0B1D48] leading-snug">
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
            <p className="mt-4 text-sm sm:text-base text-slate-700">
              <strong className="text-[#0B1D48]">{earlyArrival.title}</strong>{" "}
              {earlyArrival.text}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href={`${summitPath}#packages`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B1D48] hover:bg-[#132C6B] text-white text-sm font-bold transition-colors"
              >
                See full package details
                <ArrowRight className="w-4 h-4 text-[#F2D58B]" aria-hidden="true" />
              </Link>
              <a
                href={registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#C9A961] hover:bg-[#FAF6EA] text-[#0B1D48] text-sm font-bold transition-colors"
              >
                Register now
                <ArrowUpRight className="w-4 h-4 text-[#80691A]" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#80691A]" aria-hidden="true" />
              Stay at {hotels.map((h) => h.name).join(" or ")}, Kathmandu
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
