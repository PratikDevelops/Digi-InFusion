import React from 'react';
import type { Metadata } from 'next';
import { keywords } from '@/config/keywords';
import { site } from '@/config/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutContent from './components/AboutContent';

const aboutKeyword = keywords.about || {
  primary: 'Digi InFusion',
  secondaries: ['digital agency', 'strategy-led design'],
  title: 'About Digi InFusion',
  description: 'Learn about Digi InFusion, a strategy-led digital agency helping ambitious brands grow through design and digital experiences.',
}

export const metadata: Metadata = {
  ...aboutKeyword,
  openGraph: {
    title: aboutKeyword.title,
    description: aboutKeyword.description,
    images: [
      {
        url: `${site.url}/assets/images/app_logo.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: aboutKeyword.title,
    description: aboutKeyword.description,
    images: [
      {
        url: `${site.url}/assets/images/app_logo.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
