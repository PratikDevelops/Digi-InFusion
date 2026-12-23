import RevealAnimation from '@/components/animation/RevealAnimation';
import ProjectCard from '@/components/projects/ProjectCard';
import { getFeaturedProjects } from '@/data/projects';
import Link from 'next/link';

const SelectedWork = () => {
  const featuredProjects = getFeaturedProjects(4);

  return (
    <section className="py-16 md:py-20 lg:py-[100px] xl:py-[120px]">
      <div className="main-container">
        <RevealAnimation delay={0.1}>
          <div className="mx-auto mb-12 max-w-[750px] space-y-5 text-center">
            <span className="badge badge-green">Selected work</span>
            <div>
              <h2 className="mb-3">Work that shows how we think</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground">
                E-commerce projects shaped around clear product journeys and practical online purchasing.
              </p>
            </div>
          </div>
        </RevealAnimation>
        <div className="grid gap-10 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
        <RevealAnimation delay={0.4}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/projects"
              className="btn btn-md btn-secondary hover:btn-primary">
              View all projects
            </Link>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default SelectedWork;
