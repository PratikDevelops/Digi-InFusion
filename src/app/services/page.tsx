import React from 'react'
import type { Metadata } from 'next'
import { keywords } from '@/config/keywords';
import { site } from '@/config/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesOverviewContent from './components/ServicesOverviewContent';

const servicesKeyword = keywords.services || {
  primary: 'digital marketing and web development services',
  secondaries: ['web design services', 'SEO services', 'video production services'],
  title: 'Digital Marketing and Web Development Services | Digi InFusion',
  description: 'Explore comprehensive digital marketing and web development services including web design, SEO, social media, and paid advertising. Book a free consultation.',
}

export const metadata: Metadata = {
  ...servicesKeyword,
  openGraph: {
    title: servicesKeyword.title,
    description: servicesKeyword.description,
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
    title: servicesKeyword.title,
    description: servicesKeyword.description,
    images: [
      {
        url: `${site.url}/assets/images/app_logo.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesOverviewContent />
      </main>
      <Footer />
    </>
  );
}