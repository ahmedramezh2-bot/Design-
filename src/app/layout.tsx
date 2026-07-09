import type { Metadata, Viewport } from 'next';
import { Marcellus, Inter } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/data';

const display = Marcellus({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'HEBRA — Premium Digital Creative Studio',
    template: '%s · HEBRA',
  },
  description: SITE.description,
  keywords: [
    'digital agency',
    'creative studio',
    'web design',
    'UI/UX design',
    'motion design',
    'web development',
    'branding',
    'luxury websites',
    'HEBRA',
  ],
  authors: [{ name: 'HEBRA Studio' }],
  creator: 'HEBRA Studio',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE.url,
    title: 'HEBRA — Premium Digital Creative Studio',
    description: SITE.description,
    siteName: 'HEBRA',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HEBRA — Premium Digital Creative Studio',
    description: SITE.description,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0b0b',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HEBRA',
  alternateName: 'HEBRA Studio',
  url: SITE.url,
  email: SITE.email,
  description: SITE.description,
  slogan: 'Design · Experience · Impact',
  address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
  sameAs: ['https://instagram.com', 'https://www.behance.net', 'https://www.linkedin.com'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
