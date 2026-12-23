import { FooterData } from '@/interface';

export const footerLinks: FooterData[] = [
  {
    title: 'Services',
    links: [
      { label: 'Website Design and Development', href: '/services/website-design-development' },
      { label: 'Mobile Application Development', href: '/services/mobile-app-development' },
      { label: 'UI/UX Design', href: '/services/ui-ux-design' },
      { label: 'Graphic Design and Branding', href: '/services/graphic-design-branding' },
    ],
  },
  {
    title: 'Growth',
    links: [
      { label: 'SEO', href: '/services/seo' },
      { label: 'Social Media Marketing', href: '/services/social-media-marketing' },
      { label: 'Paid Advertising', href: '/services/paid-advertising-performance-marketing' },
      { label: 'Video Production and Editing', href: '/services/video-production-editing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Projects', href: '/projects' },
      { label: 'Our Approach', href: '/process' },
      { label: 'Contact', href: '/contact-us' },
      { label: 'Business Automation', href: '/services/business-automation' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
];
