import React from 'react'
import { site } from '@/config/site';
import { keywords } from '@/config/keywords';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { services } from '@/data/services';
import ServiceDetailContent from './components/ServiceDetailContent';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const serviceKeywords = Object.values(keywords).find(
    (entry) => entry.canonical === `/services/${service.slug}`
  );
  const title = serviceKeywords?.title ?? `${service.title} | Digi InFusion`;
  const description = serviceKeywords?.description ?? service.valueProp;
  const image = `${site.url}/opengraph-image`;
  return {
    title: { absolute: title },
    description,
    keywords: serviceKeywords
      ? [serviceKeywords.primary, ...serviceKeywords.secondaries]
      : undefined,
    alternates: {
      canonical: serviceKeywords?.canonical ?? `/services/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
        },
      ],
    },
  }
};

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) notFound();

  return (
    <>
      <Header />
      <main>
        <ServiceDetailContent service={service} />
      </main>
      <Footer />
    </>
  );
}
