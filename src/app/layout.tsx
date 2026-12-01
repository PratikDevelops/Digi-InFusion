import React from 'react';
import type { Metadata, Viewport } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { GoogleTagManager } from '@next/third-parties/google';
import { site } from '@/config/site';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '../styles/tailwind.css';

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

  // Google Search Console verification (meta tag method)
  verification: {
    google: 'diXTqqf7d9UAPiNuaWPkjxTVWFej0bKLlJzMKfPRHV4',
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
    <html lang="en">
      <GoogleTagManager gtmId="GTM-W6H3R5PW" />
      <body>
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