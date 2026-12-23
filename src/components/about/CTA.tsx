import gradientImage from '@public/images/ns-img-497.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const AboutCTA = () => {
  return (
    <section className="px-5 pb-16 md:pb-20 lg:pb-[100px]" aria-label="cta section wrapper">
      <div className="mx-auto max-w-[1260px]">
        <RevealAnimation>
          <div className="relative overflow-hidden rounded-[20px] bg-primary px-6 py-12 md:px-10 lg:px-16 lg:py-[70px]">
            <div className="pointer-events-none absolute -bottom-52 left-7 -z-0 h-[600px] w-[600px] -translate-x-1/2 rotate-[120deg] opacity-50">
              <Image src={gradientImage} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="relative z-10 max-w-[720px]">
              <span className="badge badge-blur mb-5 text-primary">Start your project</span>
              <h2 className="mb-4 text-accent">Build a stronger connected digital presence.</h2>
              <p className="mb-7 max-w-[620px] text-primary-50">
                Discuss your business requirements with Digi InFusion and define a practical next step.
              </p>
              <LinkButton href="/contact-us" className="btn btn-md btn-accent hover:btn-primary">
                Start your project
              </LinkButton>
            </div>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

AboutCTA.displayName = 'AboutCTA';
export default AboutCTA;


