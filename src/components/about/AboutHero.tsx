
import RevealAnimation from '../animation/RevealAnimation';
import { servicesData } from '@/data/services-data';
import Link from 'next/link';

const stages = [
  ['Discovery', 'Understand the business, industry, audience, requirements, challenges, existing presence, budget and timeline.'],
  ['Strategic Planning', 'Recommend the solution, required services, technical approach, design direction, scope and milestones.'],
  ['Agile Execution', 'Move through planning, design, development or content creation with reviews, testing and revisions.'],
  ['Ongoing Support', 'Where agreed, maintain the work and continue with improvements, support and consultation.'],
];

const AboutHero = () => {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-44 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-cyan">About</span>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <h2 className="mt-6 mb-6 max-w-[820px]">Digi InFusion</h2>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <p className="max-w-[760px] text-lg leading-relaxed text-muted-foreground">
              Digi InFusion is a full-service digital agency based in Mumbai, India. It combines creativity, strategy and technology to help businesses establish, improve and grow their digital presence.
            </p>
          </RevealAnimation>
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation>
            <div className="grid gap-8 border-t border-stroke-1 pt-10 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">Our idea</h2>

              <div className="max-w-[760px] space-y-5 text-lg leading-relaxed text-secondary">
                <p>
                  Digi InFusion represents the integration of disciplines, ideas, approaches and technologies into one solution.
                </p>

                <p>
                  The name communicates connected creative and technical thinking: collaboration across digital disciplines, strategic decisions and a continuous approach to improvement. It does not refer to a claimed linguistic origin or trademark meaning.
                </p>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20 lg:py-[100px]">
        <div className="main-container">
          <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-[100px]">
            <RevealAnimation>
              <h2 className="text-heading-5 md:text-heading-4">What we believe</h2>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <ul className="border-t border-stroke-3">
                {[
                  'Strategy gives creative and technical work a clear purpose.',
                  'Creative communication makes decisions, brands and experiences understandable.',
                  'Technology should support real business requirements and customer needs.',
                  'Connected services work better than isolated improvements.',
                  'Consistent execution matters across planning, delivery and support.',
                ].map((item, index) => (
                  <li
                    key={item}
                    className="grid grid-cols-[44px_1fr] gap-4 border-b border-stroke-3 py-5"
                  >
                    <span className="text-tagline-2 text-secondary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-secondary">{item}</p>
                  </li>
                ))}
              </ul>
            </RevealAnimation>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 lg:py-[100px]">
        <div className="main-container">
          <div className="grid gap-10 lg:grid-cols-3">
            {[
              [
                'Vision',
                'To build a recognised digital agency that helps businesses adapt, innovate and grow in an increasingly digital world.',
              ],
              [
                'Mission',
                'To combine strategic thinking, creative design and modern technology to deliver meaningful digital solutions that help businesses strengthen their presence, improve customer experiences and achieve their business objectives.',
              ],
              [
                'Purpose',
                'To simplify the digital journey for businesses by bringing multiple digital capabilities together through a collaborative and integrated approach.',
              ],
            ].map(([title, text], index) => (
              <RevealAnimation key={title} delay={0.1 + index * 0.1}>
                <div className="border-t border-stroke-3 pt-6">
                  <h2 className="mb-5 text-heading-5">{title}</h2>
                  <p className="leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16 text-accent md:py-20 lg:py-[100px]">
        <div className="main-container">
          <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-[100px]">
            <RevealAnimation>
              <div>
                <span className="badge badge-blur mb-5 text-primary">
                  Services
                </span>
                <h2 className="text-accent">What we do</h2>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <div>
                <p className="mb-8 max-w-[700px] text-lg leading-relaxed text-primary-50">
                  Digi InFusion connects digital identity, website and application development, creative communication, marketing and business automation.
                </p>

                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {servicesData.map((service) => (
                    <li
                      key={service.slug}
                      className="border-b border-primary-50/30"
                    >
                      <Link
                        href={`/services/${service.slug}`}
                        className="group flex items-center justify-between py-4 text-primary-50 transition-colors hover:text-accent"
                      >
                        <span>{service.title}</span>

                        <span
                          aria-hidden="true"
                          className="text-xl leading-none transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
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
                  The approach stays clear from the first conversation through delivery and, when agreed, ongoing support.
                </p>
              </div>
            </div>
          </RevealAnimation>

          <div className="border-t border-stroke-3">
            {stages.map(([title, text], index) => (
              <RevealAnimation key={title} delay={0.2 + index * 0.1}>
                <div className="grid gap-3 border-b border-stroke-3 py-7 md:grid-cols-[70px_220px_1fr] md:items-start md:gap-6">
                  <span className="text-tagline-2 font-semibold text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3 className="text-heading-6">{title}</h3>

                  <p className="max-w-[620px] text-muted-foreground">{text}</p>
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
              <h2 className="text-heading-5 md:text-heading-4">
                Who we work with
              </h2>

              <ul className="grid gap-x-8 gap-y-3 text-secondary sm:grid-cols-2">
                {[
                  'Startups',
                  'Small businesses',
                  'Medium-sized businesses',
                  'Established companies',
                  'E-commerce businesses',
                  'Retail brands',
                  'Entrepreneurs',
                  'Personal brands',
                  'Professional service providers',
                  'Organisations requiring digital solutions',
                ].map((audience) => (
                  <li
                    key={audience}
                    className="border-b border-stroke-1 py-3"
                  >
                    {audience}
                  </li>
                ))}
              </ul>
            </div>
          </RevealAnimation>
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation>
            <div className="grid gap-8 border-t border-stroke-1 pt-10 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">
                Where we are heading
              </h2>

              <p className="max-w-[760px] text-lg leading-relaxed text-secondary">
                Our direction is to build stronger creative and development capabilities, dedicated digital marketing and application teams, practical automation and AI-assisted solutions, and lasting service relationships. We aim to serve international clients as well as the Indian market as the agency grows.
              </p>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </>
  );
};

AboutHero.displayName = 'AboutHero';

export default AboutHero;
