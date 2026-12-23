
import RevealAnimation from '@/components/animation/RevealAnimation';
import { Project } from '@/data/projects';
import { getServiceTitle } from '@/data/service-titles';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const ProjectCard = ({ project, index = 0 }: ProjectCardProps) => {
  return (
    <RevealAnimation delay={0.2 + index * 0.1} className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        className="group block h-full focus-visible:outline-3 focus-visible:outline-ring"
      >
        <article className="h-full border-t border-stroke-3 pt-5 transition-colors">

          {/* Project Image */}
          <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-background-3">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          {/* Project Details */}
          <p className="mb-2 text-tagline-2 text-ember-text">
            {project.industry}
          </p>

          <h3 className="mb-3 text-heading-5 transition-colors group-hover:text-primary-500">
            {project.title}
          </h3>

          <p className="mb-5 max-w-[560px] leading-relaxed text-muted-foreground">
            {project.summary}
          </p>

          {/* Services */}
          <ul
            className="flex flex-wrap gap-x-5 gap-y-2"
            aria-label="Services delivered"
          >
            {project.servicesDelivered.map((slug) => (
              <li
                key={slug}
                className="text-tagline-2 text-secondary underline decoration-primary-500/40 underline-offset-4"
              >
                {getServiceTitle(slug)}
              </li>
            ))}
          </ul>

        </article>
      </Link>
    </RevealAnimation>
  );
};

export default ProjectCard;
