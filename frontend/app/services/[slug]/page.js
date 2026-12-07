import { fetchServices, fetchService } from '@/lib/api';
import { generateServiceSchema, generateBreadcrumbSchema, baseUrl } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ChevronRight, FileText, Phone } from 'lucide-react';
import PageHero from '../../components/PageHero';
import HelloWokilCard from '../../components/HelloWokilCard';

export async function generateStaticParams() {
  const areas = await fetchServices();
  return areas.map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const area = await fetchService(slug);

  if (!area) {
    return { title: 'Service Not Found' };
  }

  const plainDescription = area.description?.replace(/<[^>]*>/g, '').substring(0, 160) || '';

  return {
    title: `${area.name} – NIAC`,
    description: plainDescription || `${area.name} services at the Nepal International ADR Center.`,
    openGraph: {
      title: `${area.name} | NIAC`,
      description: plainDescription || `${area.name} services.`,
      url: `${baseUrl}/services/${area.slug}`,
      type: 'website',
      siteName: 'NIAC - Nepal International ADR Center',
      images: area.featured_image_url ? [{
        url: area.featured_image_url,
        width: 1200,
        height: 630,
        alt: area.name,
      }] : [{
        url: `${baseUrl}/images/screen.png`,
        width: 1200,
        height: 630,
        alt: 'NIAC',
      }],
    },
    alternates: {
      canonical: `${baseUrl}/services/${area.slug}`,
    },
  };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const area = await fetchService(slug);

  if (!area) {
    notFound();
  }

  const serviceSchema = generateServiceSchema(area);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Services', url: '/services' },
    { name: 'Consulting', url: '/services' },
    { name: area.name, url: `/services/${area.slug}` },
  ]);

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <style>{`
        .service-content blockquote {
          border-left: 4px solid #9f8320;
          padding: 1rem 1.5rem;
          margin: 1.5rem 0;
          background: #f9f9f9;
          font-style: italic;
          color: #444;
          border-radius: 0 0.5rem 0.5rem 0;
        }
      `}</style>

      {/* Hero */}
      <PageHero
        eyebrow="Dispute Resolution Service"
        title={area.name}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: area.name },
        ]}
      />

      {/* Main Content */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column - 8/12 */}
          <div className="lg:col-span-8">
            {area.featured_image_url && (
              <div className="mb-10 overflow-hidden border border-slate-200">
                <Image
                  src={area.featured_image_url}
                  alt={area.name}
                  width={1000}
                  height={550}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
            )}

            <h2 className="relative text-[#0B1D48] inline-block after:content-[''] mb-8 after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-1.5 after:bg-[#C9A961] after:rounded-full">
              {area.name}
            </h2>
            <div className="service-content text-slate-700 leading-relaxed space-y-4">
              <div
                dangerouslySetInnerHTML={{
                  __html: area.description,
                }}
              />
            </div>
          </div>

          {/* Right Sidebar - 4/12 */}
          <div className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-32">
              {/* NIAC Arbitration Rules Button */}
              <div>
                <a
                  href="/pdfs/NIAC-Arbitration-Rules-2077-English-PDF.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 w-full bg-[#081433] text-white px-6 py-5 text-[12px] font-semibold tracking-[0.08em] uppercase hover:bg-[#0B1D48] transition-all border-t-2 border-t-[#C9A961]"
                >
                  <FileText className="w-5 h-5 text-[#C9A961] shrink-0" />
                  <span>NIAC Arbitration Rules (PDF)</span>
                </a>
              </div>

              {/* How can we help you? */}
              <div className="bg-[#FAFBFD] border border-slate-200 border-t-2 border-t-[#C9A961] p-7">
                <h3 className="font-serif text-lg font-semibold text-[#0B1D48] mb-3">
                  How can we help you?
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Contact us at the NIAC Secretariat in Kathmandu or submit an inquiry online.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#081433] text-white px-5 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-[#0B1D48] transition-all"
                >
                  <Phone className="w-4 h-4 text-[#C9A961]" />
                  Contact Secretariat
                </Link>
              </div>

              {/* Nepal Legal Research Companion (Hello Wokil) */}
              <HelloWokilCard variant="sidebar" medium="service_sidebar" />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#081433] border-t border-[#C9A961]/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                Need Institutional Arbitration or Mediation?
              </h2>
              <p className="text-sm text-white/75 mt-1">
                Speak with the NIAC Secretariat or estimate your institutional fees online.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#C9A961] text-[#081433] px-7 py-3.5 text-[12px] font-bold tracking-[0.12em] uppercase hover:bg-[#F2D58B] transition-all shrink-0"
            >
              Contact Secretariat <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
