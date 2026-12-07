import { fetchTeams } from '@/lib/api';
import { baseUrl } from '@/lib/seo';
import PanelistTable from '../components/PanelistTable';
import PageHero from '../components/PageHero';
import Link from 'next/link';
import { FileText, Phone } from 'lucide-react';

export const metadata = {
  title: 'Mediation Panelist - NIAC',
  description: 'Explore our distinguished panel of mediation experts at the Nepal International ADR Center.',
  keywords: 'NIAC mediation panelists, mediators Nepal, ADR mediation, dispute resolution',
  openGraph: {
    title: 'Mediation Panelist | NIAC',
    description: 'Explore our distinguished panel of mediation experts.',
    url: `${baseUrl}/mediation-panelist`,
    type: 'website',
    siteName: 'NIAC - Nepal International ADR Center',
    images: [{
      url: `${baseUrl}/images/screen.png`,
      width: 1200,
      height: 630,
      alt: 'NIAC Mediation Panelists',
    }],
  },
  alternates: {
    canonical: `${baseUrl}/mediation-panelist`,
  },
};

export default async function MediationPanelistPage() {
  const teams = await fetchTeams();
  const panelists = teams.filter(t =>
    t.panelist?.split(',').map(s => s.trim()).includes('Mediation Panelist')
  );

  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <PageHero
        eyebrow="KCMC Panel of Mediators"
        title="Mediation Panelists"
        subtitle="Our distinguished panel of accredited mediation professionals committed to fair, confidential, and amicable dispute resolution."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Mediation Panelists' },
        ]}
        align="center"
      />

      {/* Table */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-4">
            <h2 className="font-serif text-2xl sm:text-[32px] leading-[1.3] font-medium text-[#0B1D48]">
              Roster of Mediators
            </h2>
            <div className="w-24 h-0.5 bg-[#C9A961] hidden md:block" />
          </div>
        </div>
        <div className="border border-slate-200 grid grid-cols-1 lg:grid-cols-7 gap-6 rounded-sm overflow-hidden p-0 lg:p-4">
          <div className="lg:col-span-5">
            <PanelistTable panelists={panelists} />
          </div>
          <div className="hidden lg:block lg:col-span-2">
            <div className="space-y-6">
              {/* KCMC Mediation Rules Button */}
              <div>
                <a
                  href="/pdfs/KCMC-Mediation-Rules-2077-Nepali-PDF.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 w-full bg-[#081433] text-white px-6 py-5 text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#0B1D48] transition-all border-t-2 border-t-[#C9A961]"
                >
                  <FileText className="w-5 h-5 text-[#C9A961] shrink-0" />
                  <span>KCMC Mediation Rules (PDF)</span>
                </a>
              </div>

              {/* How can we help you? */}
              <div className="bg-[#FAFBFD] border border-slate-200 border-t-2 border-t-[#C9A961] p-7">
                <h3 className="font-serif text-lg font-semibold text-[#0B1D48] mb-3">
                  How can we help you?
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Contact the NIAC Secretariat in Kathmandu to initiate mediation or appoint an accredited mediator.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#081433] text-white px-5 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-[#0B1D48] transition-all"
                >
                  <Phone className="w-4 h-4 text-[#C9A961]" />
                  Contact Secretariat
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 pb-20">
        <div className="bg-[#081433] border-t-[3px] border-t-[#C9A961] text-white px-6 sm:px-10 py-10 sm:py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-[28px] mb-2">Need a Mediator?</h2>
            <p className="text-sm text-white/75 max-w-xl">
              Contact the NIAC Secretariat to appoint a mediator or learn more about our mediation services.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/35 text-xs font-semibold tracking-[0.16em] uppercase px-7 py-3.5 hover:bg-white hover:text-[#081433] transition-all"
            >
              Contact Secretariat
            </Link>
            <Link
              href="/services/mediation"
              className="inline-flex items-center justify-center bg-[#C9A961] text-xs font-bold tracking-[0.16em] uppercase px-7 py-3.5 text-[#081433] hover:bg-[#F2D58B] transition-all"
            >
              Mediation Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
