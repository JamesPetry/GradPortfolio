import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Instrument_Serif, Inter, Schibsted_Grotesk } from 'next/font/google';
import { SiteHeader } from '@/components/SiteHeader';
import { SITE } from '@/lib/content';
import './globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-inter', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif', display: 'swap' });
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: '700', variable: '--font-hanken', display: 'swap' });
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], weight: '700', variable: '--font-schibsted', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s — ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: '/images/negotiating-design-agency/framework.png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F4F4F2',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${serif.variable} ${hanken.variable} ${schibsted.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
