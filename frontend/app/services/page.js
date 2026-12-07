import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { fetchServices } from "@/lib/api";
import { baseUrl } from "@/lib/seo";
import PageHero from "../components/PageHero";

export const metadata = {
  title: "ADR Services | NIAC",
  description:
    "Explore institutional arbitration, mediation, conciliation, and neutral appointment services at the Nepal International ADR Center (NIAC).",
  openGraph: {
    title: "ADR Services | NIAC - Nepal International ADR Center",
    description:
      "Institutional arbitration, mediation, and dispute resolution services in Kathmandu, Nepal.",
    url: `${baseUrl}/services`,
    type: "website",
    siteName: "NIAC - Nepal International ADR Center",
    images: [
      {
        url: `${baseUrl}/images/screen.png`,
        width: 1200,
        height: 630,
        alt: "NIAC Services",
      },
    ],
  },
  alternates: {
    canonical: `${baseUrl}/services`,
  },
};

export default async function ServicesPage() {
  const services = await fetchServices();

  return (
    <div className="bg-white min-h-screen">
      <PageHero
        eyebrow="Dispute Resolution"
        title="Our ADR Services"
        subtitle="Institutional arbitration, mediation, conciliation, and specialized dispute resolution administered under NIAC Rules."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        {services.length === 0 ? (
          <div className="text-center py-16 border border-slate-200 bg-slate-50/60">
            <Scale className="w-10 h-10 text-[#C9A961] mx-auto mb-3" />
            <h2 className="font-serif text-2xl text-[#0B1D48] mb-2">
              Services Updating
            </h2>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Contact the NIAC Secretariat for arbitration, mediation, and case administration inquiries.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 bg-[#081433] text-white px-6 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-[#0B1D48] transition-colors"
            >
              Contact Secretariat <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service) => {
              const excerpt =
                service.description
                  ?.replace(/<[^>]*>/g, " ")
                  .replace(/\s+/g, " ")
                  .trim()
                  .slice(0, 160) || "";

              return (
                <Link
                  key={service.id || service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between bg-white border border-slate-200 border-t-2 border-t-[#C9A961] p-6 sm:p-7 hover:shadow-lg hover:border-[#0B1D48]/30 transition-all"
                >
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#0B1D48] group-hover:text-[#9F8320] transition-colors mb-3">
                      {service.name}
                    </h2>
                    {excerpt && (
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-4">
                        {excerpt}
                        {excerpt.length >= 160 ? "..." : ""}
                      </p>
                    )}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#9F8320]">
                    Explore Service
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
