import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SITE } from '@/lib/site';
import { orgLd } from '@/lib/seo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Logo } from '@/components/Logo';
import { JsonLd } from '@/components/Bits';
import { Motion } from '@/components/Motion';
import './globals.css';

const mona = localFont({
  src: '../public/fonts/mona-sans-latin-standard-normal.woff2',
  weight: '200 900',
  display: 'swap',
  variable: '--mona',
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'VUORA Digital | Design & Technology Agency', template: '%s | VUORA Digital' },
  description: SITE.description,
  applicationName: SITE.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#EFECFA', width: 'device-width', initialScale: 1 };

// Chrome prepares a page while the pointer rests on its link, so it opens almost at once.
const speculation = { prerender: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*.*' } }] }, eagerness: 'moderate' }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header logo={<Logo />} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Motion />
        <JsonLd data={orgLd} />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: JSON.stringify(speculation) }} />
      </body>
    </html>
  );
}
