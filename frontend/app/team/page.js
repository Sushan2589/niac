import { fetchTeams } from "@/lib/api";
import { baseUrl } from "@/lib/seo";
import TeamCard from "../components/TeamCard";
import PageHero from "../components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Our Team - NIAC Panelists & Mediators",
  description:
    "Meet our distinguished panel of arbitrators, mediators, and ADR professionals at the Nepal International ADR Center.",
  keywords:
    "NIAC panelists, arbitrators Nepal, mediators Nepal, ADR professionals, dispute resolution experts",
  openGraph: {
    title: "Our Team | NIAC",
    description:
      "Meet our distinguished panel of arbitrators, mediators, and ADR professionals.",
    url: `${baseUrl}/team`,
    type: "website",
    siteName: "NIAC - Nepal International ADR Center",
    images: [
      {
        url: `${baseUrl}/images/screen.png`,
        width: 1200,
        height: 630,
        alt: "NIAC Team",
      },
    ],
  },
  alternates: {
    canonical: `${baseUrl}/team`,
  },
};

export default async function TeamPage() {
  const teams = await fetchTeams();

  const categoryOrder = ["Patron in Chief", "Executive Committee", "Founders"];

  const categoryMap = {};
  teams.forEach((team) => {
    if (team.category) {
      const cats = team.category
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
      cats.forEach((cat) => {
        if (!categoryMap[cat]) categoryMap[cat] = [];
        categoryMap[cat].push(team);
      });
    }
  });

  const sortedCategories = Object.keys(categoryMap).sort((a, b) => {
    const ai = categoryOrder.indexOf(a);
    const bi = categoryOrder.indexOf(b);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.localeCompare(b);
  });

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <PageHero
        eyebrow="Governance & Neutrals"
        title="Our Leadership & Team"
        subtitle="Meet our distinguished patrons, executive leadership, founders, and ADR professionals at the Nepal International ADR Center."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Team" },
        ]}
      />

      {/* Team by Category */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        {teams.length === 0 ? (
          <div className="text-center max-w-7xl mx-auto py-20">
            <div className="text-6xl mb-4">⚖</div>
            <h3 className="text-2xl font-serif text-primary mb-2">
              No Panelists Found
            </h3>
            <p className="text-on-surface-variant text-sm">
              Our panel information is being updated. Please check back soon.
            </p>
          </div>
        ) : (
          sortedCategories.map((category) => (
            <div key={category} className="mb-16 last:mb-0">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-slate-200 pb-4">
                <h2 className="relative font-serif text-3xl sm:text-4xl font-semibold text-[#0B1D48] inline-block after:content-[''] after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-1.5 after:bg-[#C9A961] after:rounded-full">
                  {category}
                </h2>
                <div className="w-24 h-0.5 bg-[#C9A961] hidden md:block" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center gap-6">
                {categoryMap[category].map((team, idx) => (
                  <div
                    key={team.id}
                    style={{ transitionDelay: `${idx * 50}ms` }}
                    className="animate-fade-in w-full flex justify-center"
                  >
                    <TeamCard team={team} priority={idx < 4} />
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </section>

      {/* CTA Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 pb-20 text-center">
        <div className="bg-[#081433] border-t-[3px] border-t-[#C9A961] px-6 sm:px-12 py-12 text-white">
          <h2 className="font-serif text-2xl sm:text-3xl leading-[1.3] font-medium text-white mb-4 italic">
            Commitment to Global Justice.
          </h2>
          <p className="text-sm sm:text-base leading-[1.6] text-white/80 max-w-xl mx-auto mb-7">
            Our team represents decades of combined expertise in domestic and international
            dispute resolution, ensuring the highest standards of neutrality and
            procedural integrity.
          </p>
          <Link
            className="inline-block text-xs font-bold tracking-[0.14em] uppercase bg-[#C9A961] text-[#081433] px-8 py-3.5 hover:bg-[#F2D58B] transition-colors duration-300"
            href="/contact"
          >
            Contact the Secretariat
          </Link>
        </div>
      </section>
    </div>
  );
}
