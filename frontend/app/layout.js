import NiacHeader from './components/NiacHeader';
import NiacFooter from './components/NiacFooter';
import { ScrollProgressBar, RevealController } from './components/MotionPrimitives';
import './globals.css';

import { baseUrl } from '@/lib/seo';
import '@fontsource-variable/inter';
import '@fontsource-variable/playfair-display';

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'NIAC - Nepal International ADR Center',
    template: '%s | NIAC',
  },
  description: 'Premier dispute resolution forum serving the Asia-Pacific region with integrity, expertise, and cultural insight.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: baseUrl,
    siteName: 'NIAC',
    title: 'NIAC - Nepal International ADR Center',
    description: 'Premier dispute resolution forum serving the Asia-Pacific region with integrity, expertise, and cultural insight.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-black antialiased">
        <ScrollProgressBar />
        <RevealController />
        <NiacHeader />
        <main className="min-h-screen bg-white text-black">
          {children}
        </main>
        <NiacFooter />
      </body>
    </html>
  );
}
