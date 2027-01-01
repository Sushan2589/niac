import { fetchTeams } from '@/lib/api';
import { baseUrl } from '@/lib/seo';
import PanelistTable from '../components/PanelistTable';
import PageHero from '../components/PageHero';
import Link from 'next/link';

export const metadata = {
  title: 'International Panelist - NIAC',
  description: 'Discover our international panel of arbitrators and ADR experts serving the global dispute resolution community.',
  keywords: 'NIAC international panelists, international arbitrators, global ADR, cross-border dispute resolution',
  openGraph: {
    title: 'International Panelist | NIAC',
    description: 'Discover our international panel of arbitrators and ADR experts.',
    url: `${baseUrl}/international-panelist`,
    type: 'website',
    siteName: 'NIAC - Nepal International ADR Center',
    images: [{
      url: `${baseUrl}/images/screen.png`,
      width: 1200,
      height: 630,
      alt: 'NIAC International Panelists',
    }],
  },
  alternates: {
    canonical: `${baseUrl}/international-panelist`,
  },
};

export default async function InternationalPanelistPage() {
  const teams = await fetchTeams();
  const panelists = teams.filter(t =>
    t.panelist?.split(',').map(s => s.trim()).includes('International Panelist')
  );

  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <PageHero
        eyebrow="Global Panel of Neutrals"
        title="International Panelists"
        subtitle="Globally renowned arbitrators and ADR professionals serving cross-border commercial and investment dispute resolution."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'International Panelists' },
        ]}
        align="center"
      />

      {/* Table */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-4">
            <h2 className="font-serif text-2xl sm:text-[32px] leading-[1.3] font-medium text-navy-800">
              International Panel of Arbitrators
            </h2>
            <div className="w-24 h-0.5 bg-gold-500 hidden md:block" />
          </div>
        </div>
        <div className="border border-slate-200 rounded-sm overflow-hidden">
          <PanelistTable panelists={panelists} />
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 pb-20">
        <div className="bg-navy-900 border-t-[3px] border-t-gold-500 text-white px-6 sm:px-10 py-10 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-[28px] mb-2">Global Dispute Resolution</h2>
            <p className="text-sm text-white/75 max-w-xl">
              Contact the NIAC Secretariat to appoint an international arbitrator or learn about cross-border ADR services.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/35 text-xs font-semibold tracking-[0.16em] uppercase px-7 py-3.5 hover:bg-white hover:text-navy-900 transition-all"
            >
              Contact Secretariat
            </Link>
            <Link
              href="/services/arbitration"
              className="inline-flex items-center justify-center bg-gold-500 text-xs font-bold tracking-[0.16em] uppercase px-7 py-3.5 text-navy-900 hover:bg-gold-300 transition-all"
            >
              Arbitration Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
