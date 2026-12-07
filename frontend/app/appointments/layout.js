export const metadata = {
  title: 'Schedule a Consultation | NIAC',
  description:
    'Schedule a consultation with the Nepal International ADR Center (NIAC) Secretariat for arbitration, mediation, or case filing guidance in Kathmandu.',
  keywords:
    'NIAC appointment, arbitration consultation Nepal, mediation Kathmandu, Nepal International ADR Center, case filing',
  openGraph: {
    title: 'Schedule a Consultation | NIAC - Nepal International ADR Center',
    description:
      'Schedule a consultation with the NIAC Secretariat for institutional arbitration and mediation guidance in Nepal.',
    url: 'https://niac.org.np/appointments',
    type: 'website',
    siteName: 'NIAC - Nepal International ADR Center',
    images: [
      {
        url: 'https://niac.org.np/images/screen.png',
        width: 1200,
        height: 630,
        alt: 'NIAC - Nepal International ADR Center',
      },
    ],
  },
  alternates: {
    canonical: 'https://niac.org.np/appointments',
  },
};

export default function AppointmentsLayout({ children }) {
  return children;
}
