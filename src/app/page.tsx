import React from 'react';
import type { Metadata } from 'next';
import { keywords } from '@/config/keywords';
import { site } from '@/config/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import ServicesStrip from './components/ServicesStrip';
import StatsSection from './components/StatsSection';
import FeaturedWork from './components/FeaturedWork';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';

const homeKeyword = keywords.home || {
  primary: 'digital agency',
  secondaries: ['web design and development', 'SEO and digital marketing services', 'video production', 'social media marketing'],
  title: 'Digital Agency | Digi InFusion',
  description: 'Digi InFusion is a digital agency helping ambitious brands grow through strategy, design, and digital experiences. Book a free consultation.',
  h1: 'Digital Agency Services for Growing Brands',
  canonical: '/',
};

export const metadata: Metadata = {
  ...homeKeyword,
  metadataBase: new URL(site.url),
  openGraph: {
    title: homeKeyword.title,
    description: homeKeyword.description,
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
    title: homeKeyword.title,
    description: homeKeyword.description,
    images: [
      {
        url: `${site.url}/assets/images/app_logo.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesStrip />
        <StatsSection />
        <FeaturedWork />
        <ProcessSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}