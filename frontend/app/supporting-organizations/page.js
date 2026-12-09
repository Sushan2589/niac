import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { organizations } from "@/data/organizations";
import PageHero from "../components/PageHero";

export const metadata = {
  title: "Supporting Organizations | Asia ADR Summit 2027 | NIAC",
  description:
    "International arbitration centers, bar associations, and ADR institutions supporting the Asia ADR Summit & 2nd Nepal ADR Week 2027 in Kathmandu.",
};

export default function SupportingOrganizationsPage() {
  return (
    <main className="bg-white min-h-screen">
      <PageHero
        eyebrow="Asia ADR Summit 2027"
        title="Supporting Organizations"
        subtitle="Global arbitration centers, mediation institutions, and legal associations collaborating to support the Asia ADR Summit & 2nd Nepal ADR Week 2027 in Kathmandu."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Summit 2027", href: "/events/asia-adr-summit-2026-2nd-nepal-adr-week" },
          { label: "Supporting Organizations" },
        ]}
        align="center"
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {organizations.map((org) => {
            const card = (
              <div className="group h-full flex flex-col items-center justify-between gap-3 p-4 sm:p-5 bg-white border border-slate-200 hover:border-[#C9A961] hover:shadow-md transition-all">
                <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                  <Image
                    src={org.logo}
                    alt={org.name}
                    fill
                    sizes="120px"
                    className="object-contain"
                  />
                </div>
                <span className="text-[11px] font-medium text-center text-slate-600 group-hover:text-[#0B1D48] line-clamp-2 inline-flex items-center gap-1">
                  <span>{org.name}</span>
                  {org.url && <ExternalLink className="w-3 h-3 text-[#C9A961] shrink-0" />}
                </span>
              </div>
            );

            return org.url ? (
              <a
                key={org.name}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {card}
              </a>
            ) : (
              <div key={org.name} className="h-full">
                {card}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/events/asia-adr-summit-2026-2nd-nepal-adr-week"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1D48] hover:text-[#9F8320] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Asia ADR Summit 2027
          </Link>
        </div>
      </section>
    </main>
  );
}
