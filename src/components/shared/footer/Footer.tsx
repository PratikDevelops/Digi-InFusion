
import RevealAnimation from '@/components/animation/RevealAnimation';
import { footerLinks } from '@/data/footer-data';
import { cn } from '@/utils/cn';
import gradientImg from '@public/images/ns-img-532.png';
import Image from 'next/image';
import Link from 'next/link';
import FooterDivider from './FooterDivider';

const Footer = ({ className }: { className?: string }) => {
  return (
    <footer
      className={cn(
        'bg-secondary relative z-0 isolate overflow-hidden',
        className
      )}
    >
      {/* Footer Background Gradient */}
      <figure className="pointer-events-none absolute -top-[1320px] left-1/2 z-0 size-[1635px] -translate-x-1/2 select-none">
        <Image
          src={gradientImg}
          alt=""
          aria-hidden="true"
          className="size-full object-cover"
          priority={false}
        />
      </figure>

      {/* Footer Content */}
      <div className="main-container relative z-10 px-5">
        <div className="grid grid-cols-12 justify-between gap-x-0 gap-y-16 pt-16 pb-12 xl:pt-[90px]">

          {/* Footer Brand */}
          <RevealAnimation delay={0.1}>
            <div className="col-span-12 xl:col-span-4">
              <div className="max-w-[306px]">

                {/* Digi InFusion Logo */}
                <Link href="/" className="inline-flex items-center">
                  <span className="sr-only">
                    Digi InFusion homepage
                  </span>

                  <span className="inline-flex items-center rounded-lg bg-white px-3 py-2">
                    <Image
                      src="/images/digi-infusion-logo.png"
                      alt="Digi InFusion"
                      width={1234}
                      height={458}
                      priority
                      className="block h-auto w-[150px] object-contain"
                    />
                  </span>
                </Link>

                <p className="text-primary-50 text-tagline-1 mt-4 mb-7 font-normal">
                  A creative technology and digital growth agency helping
                  businesses establish, improve and grow their digital presence.
                </p>

                {/* Contact Details */}
                <div className="mt-6 flex flex-col gap-2">
                  <a
                    className="footer-link"
                    href="tel:+918928166954"
                  >
                    +91 89281 66954
                  </a>

                  <a
                    className="footer-link"
                    href="mailto:digiinfusion.contact@gmail.com"
                  >
                    digiinfusion.contact@gmail.com
                  </a>

                  <a
                    className="footer-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://wa.me/918928166954"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </RevealAnimation>

          {/* Footer Navigation Links */}
          <div className="col-span-12 grid grid-cols-12 gap-x-0 gap-y-8 xl:col-span-8">
            {footerLinks.map(({ title, links }, index) => (
              <div className="col-span-12 md:col-span-4" key={title}>
                <RevealAnimation delay={0.2 + index * 0.1}>
                  <div className="space-y-8">
                    <p className="sm:text-heading-6 text-tagline-1 text-primary-50 font-normal">
                      {title}
                    </p>

                    <ul className="space-y-5">
                      {links.map(({ label, href }) => (
                        <li key={label}>
                          <Link href={href} className="footer-link">
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealAnimation>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="relative pt-[26px] pb-[42px] text-center">
          <FooterDivider className="bg-accent/10" />

          <RevealAnimation
            delay={0.7}
            offset={10}
            start="top 105%"
          >
            <p className="text-tagline-1 text-primary-50 font-normal">
              Copyright © 2026 digiinfusion.com | Digi InFusion
            </p>
          </RevealAnimation>
        </div>
      </div>
    </footer>
  );
};

Footer.displayName = 'Footer';

export default Footer;
