
import { GoogleAnalytics } from '@next/third-parties/google';
import SmoothScrollProvider from '@/components/shared/SmoothScroll';
import Footer from '@/components/shared/footer/Footer';
import MobileActionSheet from '@/components/shared/MobileActionSheet';
import Navbar from '@/components/shared/navbar/Navbar';
import { JsonLd } from '@/components/json-ld/JsonLd';
import CookieBanner from '@/components/cookie-banner';
import { cormorantGaramaond, manrope } from '@/utils/font';
import { generateMetadata } from '@/utils/generateMetaData';
import {
  BRAND_PITCH,
  EMAIL,
  PHONE,
  SERVICE_AREA,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  TAGLINE,
} from '@/lib/seo';
import { Metadata } from 'next';
import { ReactNode, Suspense } from 'react';
import './globals.css';

export const metadata: Metadata = {
  ...generateMetadata(),
  icons: {
    icon: '/icon.svg',
  },
};

const organizationSchema = {
  name: SITE_NAME,
  slogan: TAGLINE,
  description: BRAND_PITCH,
  url: `${SITE_URL}/`,
  email: EMAIL,
  telephone: PHONE,
  areaServed: [...SERVICE_AREA],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  sameAs: Object.values(SOCIAL_LINKS),
  knowsAbout: [
    'Website Development',
    'Mobile Application Development',
    'UI/UX Design',
    'Graphic Design',
    'Search Engine Optimization',
    'Social Media Marketing',
    'Paid Advertising',
    'Video Production',
    'Business Automation',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <JsonLd organization={organizationSchema} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
      </head>

      <body
        className={`${cormorantGaramaond.variable} ${manrope.variable} antialiased`}
      >
        <Suspense>
          <SmoothScrollProvider>
            <Navbar />
            {children}
            <Footer />
            <MobileActionSheet />
          </SmoothScrollProvider>
        </Suspense>

        <CookieBanner />

        {/* Google Analytics 4 */}
        <GoogleAnalytics gaId="G-Q7S4YB07NR" />
      </body>
    </html>
  );
}
