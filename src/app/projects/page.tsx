
'use client';

import { useMemo, useState } from 'react';
import RevealAnimation from '@/components/animation/RevealAnimation';
import ProjectCard from '@/components/projects/ProjectCard';
import LinkButton from '@/components/ui/button/LinkButton';
import gradientImage from '@public/images/ns-img-497.png';
import { getAllProjects } from '@/data/projects';
import Image from 'next/image';

const filters = [
  { label: 'All Projects', value: 'all' },
  { label: 'Web Development', value: 'website-design-development' },
  { label: 'Mobile Apps', value: 'mobile-app-development' },
  { label: 'UI/UX Design', value: 'ui-ux-design' },
  { label: 'Branding & Design', value: 'graphic-design-branding' },
  { label: 'SEO', value: 'seo' },
  { label: 'Social Media', value: 'social-media-marketing' },
  { label: 'Paid Marketing', value: 'paid-advertising-performance-marketing' },
  { label: 'Video Production', value: 'video-production-editing' },
  { label: 'Automation', value: 'business-automation' },
];

export default function ProjectsPage() {
  const projects = getAllProjects();
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;

    return projects.filter((project) =>
      project.servicesDelivered.includes(activeFilter as any)
    );
  }, [projects, activeFilter]);

  return (
    <main className="bg-background-2">

      {/* Hero Section */}
      <section className="pt-[150px] pb-16 md:pt-[180px] md:pb-20 lg:pt-[200px] lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-secondary">Projects</span>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <h1 className="mt-6 mb-5 max-w-[820px]">
              Selected digital work
            </h1>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <p className="max-w-[680px] text-lg leading-relaxed text-muted-foreground">
              Explore our work across websites, mobile applications,
              digital experiences and technology solutions.
            </p>
          </RevealAnimation>
        </div>
      </section>

      {/* Projects Section */}
      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">

          {/* Filter Navigation */}
          <RevealAnimation>
            <div className="mb-12">
              <div className="flex flex-wrap items-center gap-3">
                {filters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${activeFilter === filter.value
                      ? 'border-primary bg-primary text-white'
                      : 'border-border bg-transparent text-foreground hover:border-primary hover:text-primary'
                      }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </RevealAnimation>

          {/* Project Count */}
          <div className="mb-8 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>

          {/* Project Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid gap-12 md:grid-cols-2">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <h3 className="mb-3">More projects coming soon</h3>
              <p className="text-muted-foreground">
                We are working on adding more projects to this category.
              </p>
              <button
                onClick={() => setActiveFilter('all')}
                className="mt-6 rounded-full bg-primary px-6 py-3 text-sm text-white"
              >
                View all projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-5 pb-16 md:pb-20 lg:pb-[100px]">
        <div className="mx-auto max-w-[1260px]">
          <RevealAnimation>
            <div className="relative overflow-hidden rounded-[20px] bg-secondary px-6 py-12 md:px-10 lg:px-16 lg:py-[70px]">

              <div className="pointer-events-none absolute -bottom-52 left-7 -z-0 h-[600px] w-[600px] -translate-x-1/2 rotate-[120deg] opacity-50">
                <Image
                  src={gradientImage}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="relative z-10 max-w-[720px]">
                <span className="badge badge-blur mb-5 text-primary">
                  Start a project
                </span>

                <h2 className="mb-4 text-accent">
                  Have a project in mind?
                </h2>

                <p className="mb-7 max-w-[620px] text-primary-50">
                  Tell us about the digital requirement and the next step your business needs to take.
                </p>

                <LinkButton
                  href="/contact-us?service=website-design-development"
                  className="btn btn-md btn-accent hover:btn-primary"
                >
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
