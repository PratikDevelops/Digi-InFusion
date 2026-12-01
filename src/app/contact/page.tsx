import React from 'react';
import type { Metadata } from 'next';
import { keywords } from '@/config/keywords';
import { site } from '@/config/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactContent from './components/ContactContent';

const contactKeyword = keywords.contact || {
  primary: 'contact digital agency',
  secondaries: ['free consultation', 'book a strategy call'],
  title: 'Contact Digi InFusion',
  description: 'Get in touch with Digi InFusion digital agency. We respond to every inquiry within one business day.',
}

export const metadata: Metadata = {
  ...contactKeyword,
  openGraph: {
    title: contactKeyword.title,
    description: contactKeyword.description,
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
    title: contactKeyword.title,
    description: contactKeyword.description,
    images: [
      {
        url: `${site.url}/assets/images/app_logo.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}