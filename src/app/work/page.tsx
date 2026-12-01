import React from 'react';
import type { Metadata } from 'next';
import { keywords } from '@/config/keywords';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WorkContent from './components/WorkContent';

const workKeyword = keywords.work || {
  primary: 'web design portfolio',
  secondaries: ['digital agency case studies', 'website projects'],
  title: 'Web Design Portfolio | Digi InFusion',
  description: 'Explore Digi InFusion web design portfolio of selected case studies and website projects.',
}

export const metadata: Metadata = {
    ...workKeyword,
    description: workKeyword.description,
};

export default function WorkPage() {
    return (
        <>
            <Header />
            <main>
                <WorkContent />
            </main>
            <Footer />
        </>
    );
}
