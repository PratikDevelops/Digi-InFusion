import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/LinkButton';
import { getAllProjects, getProjectBySlug, type ServiceSlug } from '@/data/projects';
import { getServiceTitle } from '@/data/service-titles';
import gradientImage from '@public/images/ns-img-497.png';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>;
};

type ServiceContent = {
  highlightsHeading: string;
  ctaText: string;
  gallery: 'website' | 'app' | 'creative';
};

// Page copy and gallery layout, chosen by a project's FIRST service
const serviceContent: Record<ServiceSlug, ServiceContent> = {
  'website-design-development': {
    highlightsHeading: 'What the website includes',
    ctaText: 'Tell us about your products, audience and what you want your website to do.',
    gallery: 'website',
  },
  'mobile-app-development': {
    highlightsHeading: 'What the app includes',
    ctaText: 'Tell us about your app idea, its users and the problem it should solve.',
    gallery: 'app',
  },
  'ui-ux-design': {
    highlightsHeading: 'What the design covers',
    ctaText: 'Tell us about your users and the experience you want to improve.',
    gallery: 'creative',
  },
  'graphic-design-branding': {
    highlightsHeading: 'What we created',
    ctaText: 'Tell us about your brand, audience and how you want to be seen.',
    gallery: 'creative',
  },
  seo: {
    highlightsHeading: 'What the SEO work covers',
    ctaText: 'Tell us about your business and the searches you want to be found for.',
    gallery: 'creative',
  },
  'social-media-marketing': {
    highlightsHeading: 'What we manage',
    ctaText: 'Tell us about your brand, audience and social media goals.',
    gallery: 'creative',
  },
  'paid-advertising-performance-marketing': {
    highlightsHeading: 'What the campaigns cover',
    ctaText: 'Tell us about your offer, audience and advertising goals.',
    gallery: 'creative',
  },
  'video-production-editing': {
    highlightsHeading: 'What we produced',
    ctaText: 'Tell us about your story, audience and where the videos will run.',
    gallery: 'creative',
  },
  'business-automation': {
    highlightsHeading: 'What the automation covers',
    ctaText: 'Tell us about the repetitive work and processes you want to simplify.',
    gallery: 'creative',
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  const url = `https://www.digiinfusion.com/projects/${project.slug}`;
  return {
    title: `${project.title} | Projects | Digi InFusion`,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url,
      siteName: 'Digi InFusion',
      title: `${project.title} | Digi InFusion`,
      description: project.summary,
      images: [
        {
          url: `https://www.digiinfusion.com${project.cover.src}`,
          width: 1600,
          height: 1000,
          alt: project.cover.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Digi InFusion`,
      description: project.summary,
      images: [`https://www.digiinfusion.com${project.cover.src}`],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const primaryService = project.servicesDelivered[0];
  const content = serviceContent[primaryService];

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const previousProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const story = [
    { heading: 'The requirement', text: project.requirement },
    { heading: 'The challenge', text: project.problem },
    { heading: 'Our solution', text: project.solution },
    { heading: 'Our role', text: project.ourRole },
  ].filter((item) => item.text);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: `https://www.digiinfusion.com/projects/${project.slug}`,
    image: `https://www.digiinfusion.com${project.cover.src}`,
    creator: {
      '@type': 'Organization',
      name: 'Digi InFusion',
      url: 'https://www.digiinfusion.com/',
    },
  };

  return (
    <main className="bg-background-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-[150px] pb-16 md:pt-[180px] md:pb-20 lg:pt-[200px] lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <Link
              href="/projects"
              className="mb-8 inline-block text-tagline-2 text-muted-foreground underline underline-offset-4 hover:text-secondary">
              Projects
            </Link>
          </RevealAnimation>
          <div className="max-w-[820px]">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-secondary">Project</span>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h1 className="mt-6 mb-5">{project.title}</h1>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="max-w-[680px] text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.5}>
            <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-stroke-3 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="mb-2 text-tagline-2 text-muted-foreground">Industry</dt>
                <dd className="text-secondary">{project.industry}</dd>
              </div>
              {project.year && (
                <div>
                  <dt className="mb-2 text-tagline-2 text-muted-foreground">Year</dt>
                  <dd className="text-secondary">{project.year}</dd>
                </div>
              )}
              {project.client && (
                <div>
                  <dt className="mb-2 text-tagline-2 text-muted-foreground">Client</dt>
                  <dd className="text-secondary">{project.client}</dd>
                </div>
              )}
              <div>
                <dt className="mb-2 text-tagline-2 text-muted-foreground">Services</dt>
                <dd className="space-y-1">
                  {project.servicesDelivered.map((serviceSlug) => (
                    <Link
                      key={serviceSlug}
                      href={`/services/${serviceSlug}`}
                      className="block text-secondary underline decoration-primary-500/40 underline-offset-4 hover:text-primary-500">
                      {getServiceTitle(serviceSlug)}
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
          </RevealAnimation>

          {project.liveUrl && (
            <RevealAnimation delay={0.6}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 items-center text-secondary underline decoration-ember-text underline-offset-4 hover:text-primary-500">
                View live project
              </a>
            </RevealAnimation>
          )}
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation>
            <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-background-3">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={1600}
                height={1000}
                priority
                sizes="(max-width: 768px) 100vw, 1260px"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealAnimation>
        </div>
      </section>

      {story.length > 0 && (
        <section className="pb-16 md:pb-20 lg:pb-[100px]">
          <div className="main-container">
            {story.map(({ heading, text }) => (
              <RevealAnimation key={heading}>
                <div className="grid gap-4 border-t border-stroke-1 py-10 md:grid-cols-[280px_1fr] md:gap-8 lg:gap-[100px]">
                  <h2 className="text-heading-5 md:text-heading-4">{heading}</h2>
                  <p className="max-w-[720px] text-lg leading-relaxed text-secondary">{text}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </section>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <section className="bg-background-3 py-16 md:py-20 lg:py-[100px]">
          <div className="main-container">
            <RevealAnimation>
              <div>
                <h2 className="mb-10">{content.highlightsHeading}</h2>
                <ul className="grid gap-x-10 sm:grid-cols-2">
                  {project.highlights.map((highlight, index) => (
                    <li key={highlight} className="flex gap-4 border-b border-stroke-3 py-4 text-secondary">
                      <span aria-hidden="true" className="text-muted-foreground tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealAnimation>
          </div>
        </section>
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section className="py-16 md:py-20 lg:py-[100px]">
          <div className="main-container">
            <RevealAnimation>
              <div>
                {content.gallery === 'website' && (
                  <div className="grid items-start gap-6 md:grid-cols-[1fr_1.6fr]">
                    {project.gallery.map((image) => {
                      const isMobile = image.src.includes('mobile');
                      return (
                        <div
                          key={image.src}
                          className={
                            isMobile
                              ? 'mx-auto overflow-hidden rounded-[20px] bg-background-3'
                              : 'aspect-[16/10] overflow-hidden rounded-[20px] bg-background-3'
                          }>
                          <Image
                            src={image.src}
                            alt={image.alt}
                            width={isMobile ? 800 : 1600}
                            height={isMobile ? 1400 : 1000}
                            sizes={isMobile ? '(max-width: 768px) 100vw, 360px' : '(max-width: 768px) 100vw, 800px'}
                            className={
                              isMobile ? 'h-full w-full object-contain object-center' : 'h-full w-full object-cover'
                            }
                          />
                        </div>
                      );
                    })}
                  </div>
                )}

                {content.gallery === 'app' && (
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
                    {project.gallery.map((image) => (
                      <div key={image.src} className="aspect-[9/16] overflow-hidden rounded-[20px] bg-background-3">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={900}
                          height={1600}
                          sizes="(max-width: 768px) 50vw, 400px"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {content.gallery === 'creative' && (
                  <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
                    {project.gallery.map((image) => (
                      <div key={image.src} className="mb-6 break-inside-avoid overflow-hidden rounded-[20px] bg-background-3">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={1200}
                          height={1200}
                          sizes="(max-width: 640px) 100vw, 400px"
                          className="h-auto w-full object-contain object-center"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </RevealAnimation>
          </div>
        </section>
      )}

      {project.technologies && project.technologies.length > 0 && (
        <section className="pb-16 md:pb-20 lg:pb-[100px]">
          <div className="main-container">
            <div className="grid gap-8 border-t border-stroke-1 pt-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">Tools and technologies</h2>
              <ul className="flex flex-wrap content-start items-start gap-3">
                {project.technologies.map((technology) => (
                  <li key={technology} className="rounded-full border border-stroke-3 px-4 py-2 text-secondary">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {project.outcomes && project.outcomes.length > 0 && (
        <section className="bg-secondary py-16 text-accent md:py-20 lg:py-[100px]">
          <div className="main-container">
            <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 text-accent md:text-heading-4">Outcomes</h2>
              <ul className="divide-y divide-primary-50/30">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="py-4 text-primary-50">{outcome}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-20 lg:py-[100px]">
        <div className="main-container">
          <nav aria-label="Project navigation" className="grid border-y border-stroke-3 md:grid-cols-2">
            <Link
              href={`/projects/${previousProject.slug}`}
              className="border-b border-stroke-3 py-6 text-secondary md:border-r md:border-b-0 md:pr-8">
              <span className="mb-2 block text-tagline-2 text-muted-foreground">Previous project</span>
              <span className="text-heading-6">← {previousProject.title}</span>
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="py-6 text-right text-secondary md:pl-8">
              <span className="mb-2 block text-tagline-2 text-muted-foreground">Next project</span>
              <span className="text-heading-6">{nextProject.title} →</span>
            </Link>
          </nav>
        </div>
      </section>

      <section className="px-5 pb-16 md:pb-20 lg:pb-[100px]">
        <div className="mx-auto max-w-[1260px]">
          <RevealAnimation>
            <div className="relative overflow-hidden rounded-[20px] bg-secondary px-6 py-12 md:px-10 lg:px-16 lg:py-[70px]">
              <div className="pointer-events-none absolute -bottom-52 left-7 -z-0 h-[600px] w-[600px] -translate-x-1/2 rotate-[120deg] opacity-50">
                <Image src={gradientImage} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="relative z-10 max-w-[720px]">
                <span className="badge badge-blur mb-5 text-primary">Start a project</span>
                <h2 className="mb-4 text-accent">Want something similar for your business?</h2>
                <p className="mb-7 max-w-[620px] text-primary-50">{content.ctaText}</p>
                <LinkButton
                  href={`/contact-us?service=${primaryService}`}
                  className="btn btn-md btn-accent hover:btn-primary">
                  Start a project
                </LinkButton>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </main>
  );
}