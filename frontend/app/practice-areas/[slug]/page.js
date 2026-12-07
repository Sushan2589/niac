import { permanentRedirect } from 'next/navigation';
import { fetchServices } from '@/lib/api';

export async function generateStaticParams() {
  const areas = await fetchServices();
  return areas.map((area) => ({
    slug: area.slug,
  }));
}

export default async function LegacyPracticeAreaRedirect({ params }) {
  const { slug } = await params;
  permanentRedirect(`/services/${slug}`);
}
