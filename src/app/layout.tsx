
import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { site } from '@/config/site';
import '../styles/tailwind.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#183b32',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: 'Digi InFusion | Digital Solutions',
    template: '%s | Digi InFusion',
  },

  description: site.description,

  applicationName: 'Digi InFusion',
  authors: [{ name: 'Digi InFusion' }],
  creator: 'Digi InFusion',
  publisher: 'Digi InFusion',

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    siteName: 'Digi InFusion',
    title: 'Digi InFusion',
    description: site.description,
    url: site.url,
    locale: 'en_IN',
    images: [
      {
        url: '/assets/images/app_logo.png',
        width: 1200,
        height: 630,
        alt: 'Digi InFusion logo',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Digi InFusion',
    description: site.description,
    images: ['/assets/images/app_logo.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  icons: {
    icon: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Digi InFusion',
  url: site.url,
  logo: `${site.url}/assets/images/app_logo.png`,
  email: 'digiinfusion.contact@gmail.com',
  telephone: '+918928166954',
  sameAs: [],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Digi InFusion',
  url: site.url,
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className={dmSans.className}>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c'),
          }}
        />

        <SpeedInsights />
      </body>
    </html>
  );
}
