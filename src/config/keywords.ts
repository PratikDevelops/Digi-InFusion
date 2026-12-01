export interface KeywordMap {
  primary: string;
  secondaries: string[];
  title: string;
  description: string;
  h1: string;
  canonical: string;
}

// Services overview page
// Web Design & Development page
// App Design & Development page
// SEO page
// Social Media Marketing page
// Ads & Paid Marketing page
// Automation page
// Video Editing page
// Video Production page
// Work page
// About page
// Contact page
// FAQ page
export const faq: KeywordMap = {
  primary: 'digital agency FAQ',
  secondaries: ['web design questions', 'how a digital agency works'],
  title: 'FAQ | Digi InFusion',
  description: 'Find answers about Digi InFusion services, process, and working together. Frequently asked questions about our digital agency services and approach.',
  h1: 'Frequently Asked Questions',
  canonical: '/faq',
};
export const contact: KeywordMap = {
  primary: 'contact digital agency',
  secondaries: ['free consultation', 'book a strategy call'],
  title: 'Contact Digi InFusion',
  description: 'Get in touch with Digi InFusion digital agency. We respond to every inquiry within one business day and schedule free strategy calls for new clients.',
  h1: 'Contact Digi InFusion',
  canonical: '/contact',
};
export const about: KeywordMap = {
  primary: 'Digi InFusion',
  secondaries: ['digital agency', 'strategy-led design'],
  title: 'About Digi InFusion',
  description: 'Learn about Digi InFusion, a strategy-led digital agency helping ambitious brands grow through design and digital experiences. Based in India, we combine web design, development, and marketing expertise.',
  h1: 'About Digi InFusion',
  canonical: '/about',
};
export const work: KeywordMap = {
  primary: 'web design portfolio',
  secondaries: ['digital agency case studies', 'website projects'],
  title: 'Web Design Portfolio | Digi InFusion',
  description: 'Explore Digi InFusion web design portfolio of selected case studies and website projects. See real examples of strategy, design, and digital experiences that drive growth.',
  h1: 'Web Design Portfolio',
  canonical: '/work',
};
export const videoProduction: KeywordMap = {
  primary: 'video production services',
  secondaries: ['brand video production', 'commercial video shoot', 'corporate video production'],
  title: 'Video Production Services | Digi InFusion',
  description: 'Video production services including brand video production, commercial video shoot, and corporate video production. End-to-end video from concept to camera-ready content. Book a free consultation.',
  h1: 'Video Production Services',
  canonical: '/services/video-shooting-production',
};
export const videoEditing: KeywordMap = {
  primary: 'video editing services',
  secondaries: ['short-form video editing', 'social media video editing', 'ad video editing'],
  title: 'Video Editing Services | Digi InFusion',
  description: 'Video editing services including short-form video editing for social media and ad video editing. Professional editing with fast turnaround, ready for YouTube, Reels, and ads. Book a free consultation.',
  h1: 'Video Editing Services',
  canonical: '/services/video-editing',
};
export const automation: KeywordMap = {
  primary: 'marketing automation services',
  secondaries: ['business process automation', 'workflow automation', 'lead follow-up automation'],
  title: 'Marketing Automation Services | Digi InFusion',
  description: 'Marketing automation services including business process automation, workflow automation, and lead follow-up automation. Eliminate repetitive work and let your systems run themselves. Book a free consultation.',
  h1: 'Marketing Automation Services',
  canonical: '/services/automation',
};
export const ads: KeywordMap = {
  primary: 'paid advertising services',
  secondaries: ['Google Ads management', 'Meta ads management', 'performance marketing'],
  title: 'Paid Advertising Services | Digi InFusion',
  description: 'Paid advertising services including Google Ads management, Meta ads management, and performance marketing. We run campaigns that pay for themselves and then some. Book a free consultation.',
  h1: 'Paid Advertising Services',
  canonical: '/services/ads-paid-marketing',
};
export const socialMedia: KeywordMap = {
  primary: 'social media marketing services',
  secondaries: ['social media management', 'social media content creation', 'social media strategy'],
  title: 'Social Media Marketing Services | Digi InFusion',
  description: 'Social media marketing services including social media management, content creation, and strategy. Build an audience that trusts your brand and drives real pipeline. Book a free consultation.',
  h1: 'Social Media Marketing Services',
  canonical: '/services/social-media-marketing',
};
export const seo: KeywordMap = {
  primary: 'SEO services',
  secondaries: ['on-page SEO', 'technical SEO', 'local SEO'],
  title: 'SEO Services | Digi InFusion',
  description: 'Data-driven SEO services that include on-page optimization, technical SEO fixes, and local SEO strategy. Rank higher and get found faster. Book a free consultation.',
  h1: 'SEO Services',
  canonical: '/services/seo',
};
export const appDesign: KeywordMap = {
  primary: 'app design and development',
  secondaries: ['mobile app development', 'app UI/UX design', 'web app development'],
  title: 'App Design & Development | Digi InFusion',
  description: 'Native-quality iOS and Android app design and development with intuitive UX. We ship polished mobile apps that users love, on both platforms and on schedule. Book a free consultation.',
  h1: 'App Design & Development Services',
  canonical: '/services/app-design-development',
};
export const graphicDesigning: KeywordMap = {
  primary: 'graphic design services',
  secondaries: ['brand identity design', 'visual design', 'marketing collateral'],
  title: 'Graphic Designing Services | Digi InFusion',
  description: 'Graphic design services including brand identity design, visual design, and marketing collateral. Scroll-stopping, on-brand design for every touchpoint. Book a free consultation.',
  h1: 'Graphic Designing Services',
  canonical: '/services/graphic-designing',
};
export const webDesign: KeywordMap = {
  primary: 'web design and development services',
  secondaries: ['custom website development', 'business website design', 'responsive website design'],
  title: 'Web Design & Development Services | Digi InFusion',
  description: 'Custom website development and responsive website design for businesses that want to grow online. We build fast, conversion-focused websites turned into paying customers. Book a free consultation.',
  h1: 'Web Design & Development Services',
  canonical: '/services/web-design-development',
};
export const services: KeywordMap = {
  primary: 'digital marketing and web development services',
  secondaries: ['web design services', 'SEO services', 'video production services'],
  title: 'Digital Marketing and Web Development Services | Digi InFusion',
  description: 'Explore comprehensive digital marketing and web development services including web design, SEO, social media, and paid advertising. Book a free consultation.',
  h1: 'Digital Marketing & Web Development Services',
  canonical: '/services',
};
// Home page
export const home: KeywordMap = {
  primary: 'digital agency',
  secondaries: ['web design and development', 'SEO and digital marketing services', 'video production', 'social media marketing'],
  title: 'Digital Agency | Digi InFusion',
  description: 'Digi InFusion is a digital agency in India helping ambitious brands grow through strategy, design, and digital experiences. Book a free consultation.',
  h1: 'Digital Agency Services for Growing Brands',
  canonical: '/',
};

// Export combined keywords object for easy importing
export const keywords = {
  home,
  services,
  webDesign,
  appDesign,
  'graphic-designing': graphicDesigning,
  seo,
  socialMedia,
  ads,
  automation,
  videoEditing,
  videoProduction,
  work,
  about,
  contact,
  faq,
};
