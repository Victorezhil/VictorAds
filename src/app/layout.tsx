import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ConsentBanner } from '@/components/ConsentBanner';
import { legalConfig } from '@/config/legal.config';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${legalConfig.companyName} | Production Security & Legal Compliance`,
  description: `Production-ready application featuring robust Firebase security rules, Ads.txt validation, secret scanner, Razorpay webhook verification, and comprehensive legal compliance pages.`,
  metadataBase: new URL(legalConfig.website),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: legalConfig.companyName,
    description: 'Production Security & Privacy Compliance Architecture',
    url: legalConfig.website,
    siteName: legalConfig.companyName,
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: legalConfig.companyName,
    description: 'Production Security & Privacy Compliance Architecture'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-100 min-h-screen flex flex-col antialiased`}>
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <ConsentBanner />
      </body>
    </html>
  );
}
