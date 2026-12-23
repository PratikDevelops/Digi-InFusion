import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/LinkButton';
import { JsonLd } from '@/components/json-ld/JsonLd';
import { getServiceBySlug, servicesData } from '@/data/services-data';
import { getAllProjects } from '@/data/projects';
import { SITE_NAME, SITE_URL } from '@/lib/seo';
import gradientImage from '@public/images/ns-img-497.png';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return servicesData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    title: service.seoTitle,
    description: service.metaDescription,
    keywords: [service.h1, service.title, 'digital services Mumbai'],
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url,
      siteName: SITE_NAME,
      title: service.seoTitle,
      description: service.metaDescription,
    },
    twitter: {
      card: 'summary',
      title: service.seoTitle,
      description: service.metaDescription,
    },
  };
}

const stages = [
  ['Discovery', 'Understand the business, industry, audience, requirements, challenges, existing presence, budget and timeline.'],
  ['Strategic Planning', 'Define the recommended solution, required services, scope, deliverables, milestones and timeline.'],
  ['Agile Execution', 'Plan, design, implement and test the agreed work with reviews and revisions.'],
  ['Ongoing Support', 'Where agreed, provide maintenance, improvements, technical support and continued consultation.'],
];

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  return (
    <main className="bg-background-2">
      <JsonLd
        service={{
          name: service.h1,
          description: service.metaDescription,
          provider: { '@type': 'Organization', name: SITE_NAME },
          areaServed: 'Mumbai',
          serviceType: service.title,
        }}
        breadcrumbs={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { position: 3, name: service.title, item: `${SITE_URL}/services/${service.slug}` },
        ]}
      />

      <section className="pt-[150px] pb-16 md:pt-[180px] md:pb-20 lg:pt-[200px] lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <Link
              href="/services"
              className="mb-8 inline-block text-tagline-2 text-muted-foreground underline underline-offset-4 transition-colors hover:text-secondary">
              Services
            </Link>
          </RevealAnimation>
          <div className="max-w-[820px]">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-secondary">{service.shortTitle}</span>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h1 className="mt-6 mb-5">{service.h1}</h1>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="max-w-[680px] text-lg leading-relaxed text-muted-foreground">{service.intro}</p>
            </RevealAnimation>
            <RevealAnimation delay={0.5}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LinkButton
                  href={`/contact-us?service=${service.contactValue}`}
                  className="btn btn-md btn-primary hover:btn-secondary">
                  Start a project
                </LinkButton>
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center px-2 text-secondary underline decoration-ember-text underline-offset-4 transition-colors hover:text-primary-500">
                  View all services
                </Link>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <div className="grid gap-8 border-t border-stroke-1 pt-10 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">What this means for your business</h2>
              <p className="max-w-[720px] text-lg leading-relaxed text-secondary">{service.businessMeaning}</p>
            </div>
          </RevealAnimation>
        </div>
      </section>
      {slug === 'website-design-development' && (
        <section className="pb-16 md:pb-20 lg:pb-[100px]">
          <div className="main-container">
            <RevealAnimation>
              <div className="grid gap-6 border-t border-stroke-1 pt-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
                <h2 className="text-heading-5">Related work</h2>
                <div className="divide-y divide-stroke-1">
                  {getAllProjects().map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="flex items-center justify-between py-4 text-secondary underline-offset-4 transition-colors hover:text-primary-500">
                      <span className="text-lg font-medium">{project.title}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </RevealAnimation>
          </div>
        </section>
      )}

      <section className="bg-background-3 py-16 md:py-20 lg:py-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <div className="mb-10 max-w-[720px]">
              <span className="badge badge-green mb-5">Scope</span>
              <h2>What we do</h2>
            </div>
          </RevealAnimation>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {service.included.map((group, index) => (
              <RevealAnimation key={group.title} delay={0.2 + index * 0.1}>
                <div className="border-t border-stroke-3 pt-6">
                  <h3 className="mb-5 text-heading-6">{group.title}</h3>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="border-b border-stroke-1 pb-3 text-muted-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 text-accent md:py-20 lg:py-[100px]">
        <div className="main-container">
          <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-[100px]">
            <RevealAnimation delay={0.1}>
              <div>
                <span className="badge badge-blur mb-5 text-primary-50">Principles</span>
                <h2 className="text-accent">How we approach it</h2>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <ol className="border-t border-primary-50/30">
                {service.principles.map((principle, index) => (
                  <li
                    key={principle}
                    className="grid grid-cols-[44px_1fr] gap-4 border-b border-primary-50/30 py-5">
                    <span className="text-tagline-2 text-primary-50">{String(index + 1).padStart(2, '0')}</span>
                    <p className="text-primary-50">{principle}</p>
                  </li>
                ))}
              </ol>
            </RevealAnimation>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <div className="mb-10 grid gap-5 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <span className="badge badge-green h-fit w-fit">Our process</span>
              <div>
                <h2 className="mb-4">How we work</h2>
                <p className="max-w-[620px] text-muted-foreground">
                  Each stage gives the work a clear purpose and keeps decisions, scope and delivery visible.
                </p>
              </div>
            </div>
          </RevealAnimation>
          <div className="border-t border-stroke-3">
            {stages.map(([title, description], index) => (
              <RevealAnimation key={title} delay={0.2 + index * 0.1}>
                <div className="grid gap-3 border-b border-stroke-3 py-7 md:grid-cols-[70px_220px_1fr] md:items-start md:gap-6">
                  <span className="text-tagline-2 font-semibold text-ember-text">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-heading-6">{title}</h3>
                  <p className="max-w-[620px] text-muted-foreground">{description}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation>
            <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">Who it is for</h2>
              <ul className="grid gap-x-8 gap-y-3 text-secondary sm:grid-cols-2">
                {service.whoFor.map((audience) => (
                  <li key={audience} className="border-b border-stroke-1 py-3">{audience}</li>
                ))}
              </ul>
            </div>
          </RevealAnimation>
        </div>
      </section>

      <section className="px-5 pb-16 md:pb-20 lg:pb-[100px]">
        <div className="mx-auto max-w-[1260px]">
          <RevealAnimation>
            <div className="relative overflow-hidden rounded-[20px] bg-secondary px-6 py-12 md:px-10 lg:px-16 lg:py-[70px]">
              <div className="pointer-events-none absolute -bottom-52 left-7 -z-0 h-[600px] w-[600px] -translate-x-1/2 rotate-[120deg] opacity-50">
                <Image src={gradientImage} alt="" className="h-full w-full object-contain" />
              </div>
              <div className="relative z-10 max-w-[720px]">
                <span className="badge badge-blur mb-5 text-primary-50">Start a project</span>
                <h2 className="mb-4 text-accent">{service.ctaHeading}</h2>
                <p className="mb-7 max-w-[620px] text-primary-50">{service.ctaDescription}</p>
                <LinkButton
                  href={`/contact-us?service=${service.contactValue}`}
                  className="btn btn-md btn-accent hover:btn-primary">
                  Start a project
                </LinkButton>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation>
            <div className="grid gap-6 border-t border-stroke-1 pt-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5">Other services</h2>
              <div className="divide-y divide-stroke-1">
                {service.related.slice(0, 3).map((relatedSlug) => {
                  const related = getServiceBySlug(relatedSlug);
                  return related ? (
                    <Link
                      key={related.slug}
                      href={`/services/${related.slug}`}
                      className="flex items-center justify-between py-4 text-secondary underline-offset-4 transition-colors hover:text-primary-500">
                      <span className="text-lg font-medium">{related.title}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </main>
  );
}
