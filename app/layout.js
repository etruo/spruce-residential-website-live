import { Figtree } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/site';
import LocalBusinessJsonLd from '@/components/LocalBusinessJsonLd';

// Brand typeface is Basic Sans (Adobe Fonts). Until the Adobe kit ID arrives, Figtree
// stands in with the same two weights the kit uses (regular 400, semibold 600).
// To swap: replace this loader with the Adobe <link> in <head> and set
// --font-brand: 'basic-sans' on :root. Nothing else changes.
const brandFont = Figtree({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-brand',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Wichita Property Management`,
  description: site.description,
  keywords: 'property management, Wichita, Kansas, apartments, rentals, Spruce Residential',
  openGraph: {
    title: `${site.name} | Wichita Property Management`,
    description: site.description,
    type: 'website',
    url: site.url,
    siteName: site.name,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={brandFont.variable}>
      <body className="font-brand">
        <LocalBusinessJsonLd />
        {children}
      </body>
    </html>
  );
}
