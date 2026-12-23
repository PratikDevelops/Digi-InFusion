export type ServiceSlug =
  | 'website-design-development'
  | 'mobile-app-development'
  | 'ui-ux-design'
  | 'graphic-design-branding'
  | 'seo'
  | 'social-media-marketing'
  | 'paid-advertising-performance-marketing'
  | 'video-production-editing'
  | 'business-automation';

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  servicesDelivered: ServiceSlug[];
  cover: ProjectImage;
  featured: boolean;
  client?: string;
  year?: string;
  requirement?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  technologies?: string[];
  liveUrl?: string;
  gallery?: ProjectImage[];
  outcomes?: string[];
  ourRole?: string;
}

export const projects: Project[] = [
  // --------------------------------------------------
  // ELDER MART
  // --------------------------------------------------
  {
    slug: 'elder-mart',
    title: 'Elder-Mart',
    industry: 'Skincare, Haircare and Wellness E-commerce',
    summary:
      'A Shopify-powered e-commerce platform for a skincare, haircare and wellness brand. Developed to showcase product collections, highlight featured products and bundles, and create a convenient online shopping experience.',
    servicesDelivered: ['website-design-development'],
    cover: {
      src: '/images/projects/elder-mart/cover.webp',
      alt: 'Elder-Mart e-commerce website homepage',
    },
    featured: true,
    client: 'Elder Mart',
    requirement:
      'Build a professional e-commerce website for a skincare, haircare and wellness brand where customers can explore products, discover curated collections, compare offerings and purchase products through a smooth online shopping experience.',
    problem:
      'The brand needed a structured digital storefront to present multiple product categories and make product discovery easier. It also needed an engaging way to communicate product benefits, showcase customer feedback and guide visitors towards purchasing the right products.',
    solution:
      'Developed a Shopify-based e-commerce storefront with organised product collections, featured product sections, bundle offers, shoppable content and responsive layouts. The website brings product discovery, brand information and shopping functionality together in one experience.',
    ourRole:
      'Digi InFusion worked on the Shopify website design and development, storefront customisation, product and collection presentation, responsive implementation and e-commerce user experience.',
    highlights: [
      'Shopify e-commerce website development',
      'Dedicated product collections for Skincare, Haircare, Vitality and Combos',
      'New arrivals and best-selling product sections',
      'Product bundles and promotional offers',
      'Shoppable video section with Watch & Buy functionality',
      'Key ingredients section to explain product benefits',
      'Customer reviews and testimonials presentation',
      'Frequently asked questions section',
      'Blog section for skincare and wellness guidance',
      'Online payment and cash-on-delivery options',
      'Marketplace links for additional product discovery',
      'Newsletter subscription functionality',
      'Customer support and contact options',
      'Responsive experience across desktop, tablet and mobile',
    ],
    technologies: [
      'Shopify',
      'Shopify Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Web Design',
      'Shopify Theme Customisation',
      'Shopify Product Management',
      'Shopify Collections',
      'E-commerce UI/UX',
    ],
    liveUrl: 'https://elder-mart.com/',
    gallery: [
      {
        src: '/images/projects/elder-mart/mobile.webp',
        alt: 'Elder-Mart mobile website experience',
      },
      {
        src: '/images/projects/elder-mart/collection.webp',
        alt: 'Elder-Mart product collection page',
      },
    ],
    outcomes: [
      'Established a dedicated online storefront for skincare, haircare and wellness products.',
      'Created organised product collections for easier browsing.',
      'Presented product benefits and ingredients through dedicated content sections.',
      'Combined promotional offers, customer reviews and product discovery in one platform.',
      'Delivered a responsive shopping experience across different devices.',
    ],
  },

  // --------------------------------------------------
  // BOGA BAGS
  // --------------------------------------------------
  {
    slug: 'boga-bags',
    title: 'Boga Bags',
    industry: 'Fashion, Handbags and Accessories E-commerce',
    summary:
      'A Shopify-powered fashion e-commerce website for a handbag brand, designed to showcase collections, highlight trending styles and provide customers with a convenient online shopping experience.',
    servicesDelivered: ['website-design-development'],
    cover: {
      src: '/images/projects/boga-bags/cover.webp',
      alt: 'Boga Bags e-commerce website homepage',
    },
    featured: true,
    client: 'Boga Bags',
    requirement:
      'Create an attractive online shopping platform for a handbag brand that showcases its product range, organises different handbag categories and makes it easy for customers to discover and purchase products.',
    problem:
      'The brand needed a professional digital storefront to present its handbag collections in an engaging way. Customers needed an easy way to explore different bag styles, discover trending products and access essential brand and store information.',
    solution:
      'Developed a Shopify-based e-commerce website with organised product categories, curated collections, promotional sections and product-focused layouts. The storefront combines fashion-oriented presentation with a straightforward shopping experience across devices.',
    ourRole:
      'Digi InFusion handled the Shopify website design and development, storefront customisation, product catalogue presentation, collection organisation and responsive implementation.',
    highlights: [
      'Shopify e-commerce website development',
      'Fashion-focused storefront design',
      'Shop by category navigation',
      'Handbags, backpacks, clutch bags, crossbody bags and frame bags collections',
      'Trending and best-selling product sections',
      'New arrivals and latest launches',
      'Curated collections and limited editions',
      'Celebrity-inspired styling and Get the Celebrity Look section',
      'Promotional banners and free-shipping offers',
      'Customer reviews and social proof sections',
      'Newsletter subscription functionality',
      'Store address and contact information',
      'Store directions for customers who want to visit in person',
      'Responsive layouts for mobile, tablet and desktop',
      'Organised product browsing and shopping experience',
    ],
    technologies: [
      'Shopify',
      'Shopify Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Web Design',
      'Shopify Theme Customisation',
      'Shopify Product Management',
      'Shopify Collections',
      'E-commerce UI/UX',
    ],
    liveUrl: 'https://bogabags.in/',
    gallery: [
      {
        src: '/images/projects/boga-bags/mobile.webp',
        alt: 'Boga Bags mobile website experience',
      },
      {
        src: '/images/projects/boga-bags/collection.webp',
        alt: 'Boga Bags handbag collection page',
      },
    ],
    outcomes: [
      'Created a dedicated e-commerce storefront for the handbag brand.',
      'Organised different handbag styles into accessible shopping categories.',
      'Improved product discovery through trending, bestseller and new-arrival sections.',
      'Connected online brand presentation with physical store information.',
      'Delivered a consistent shopping experience across desktop and mobile devices.',
    ],
  },

  // --------------------------------------------------
  // elmento
  // --------------------------------------------------

  {
    slug: 'elmento',
    title: 'Elmento',
    industry: 'Men’s Fashion and Apparel E-commerce',
    summary:
      'An e-commerce website for a clothing store offering formal shirts, trousers and casual T-shirts, designed to showcase its collections and make online shopping simple.',
    servicesDelivered: ['website-design-development'],
    cover: {
      src: '/images/projects/elmento/cover.webp',
      alt: 'Elmento clothing store website homepage',
    },
    featured: true,
    client: 'Elmento',
    requirement:
      'Create a modern online store for a clothing brand where customers can browse formal shirts, trousers and casual T-shirts, select their preferred sizes and shop with ease.',
    problem:
      'Clothing shoppers need to compare styles, colours and sizes before purchasing. The brand needed a clean digital storefront that organised formal and casual wear and made products easy to explore.',
    solution:
      'Developed a Shopify-based storefront with dedicated collections for formal shirts, trousers and casual T-shirts, product pages with size and colour selection, and a responsive shopping experience across devices.',
    ourRole:
      'Digi InFusion handled the Shopify website design and development, storefront customisation, collection organisation, product presentation and responsive implementation.',
    highlights: [
      'Shopify e-commerce website development',
      'Clean, fashion-focused storefront design',
      'Dedicated collections for Formal Shirts, Trousers and Casual T-Shirts',
      'Size and colour selection on product pages',
      'New arrivals and best-selling product sections',
      'Shopping cart and secure checkout',
      'Responsive layouts for mobile, tablet and desktop',
    ],
    technologies: [
      'Shopify',
      'Shopify Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Web Design',
      'E-commerce UI/UX',
    ],
    gallery: [
      {
        src: '/images/projects/elmento/mobile.webp',
        alt: 'Elmento mobile website experience',
      },
      {
        src: '/images/projects/elmento/collection.webp',
        alt: 'Elmento clothing collection page',
      },
    ],
    outcomes: [
      'Created a dedicated online storefront for the clothing brand.',
      'Organised formal and casual wear into easy-to-browse collections.',
      'Delivered a consistent shopping experience across devices.',
    ],
  },


  // --------------------------------------------------
  // FG TRACKER
  // --------------------------------------------------
  {
    slug: 'fg-tracker',
    title: 'FG Tracker',
    industry: 'Mobile Applications, Communication and Location Tracking',
    summary:
      'A real-time communication and group tracking mobile application combining voice calls, video calls, push-to-talk walkie-talkie communication and live location sharing in one platform.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/fg-tracker/cover.webp',
      alt: 'FG Tracker mobile application preview',
    },
    featured: true,
    client: 'FG Tracker',
    requirement:
      'Develop a mobile application that combines real-time voice and video communication, walkie-talkie functionality and live group location tracking into one seamless platform. The application should allow trusted members to communicate instantly and coordinate their activities through location sharing.',
    problem:
      'Users often need separate applications for voice communication, video calls and location tracking. Switching between these platforms can make group coordination less convenient, especially during travel, outdoor activities and team operations.',
    solution:
      'Developed FG Tracker, a unified mobile communication and tracking application that enables users to make voice and video calls, communicate through push-to-talk conversations and track trusted group members in real time. The application also includes incoming call alerts designed to make communication more immediate and accessible.',
    ourRole:
      'Digi InFusion handled mobile application development using Flutter and Dart, application interface implementation, communication feature development, call notification functionality and live location tracking implementation.',
    highlights: [
      'Cross-platform mobile application development using Flutter',
      'Real-time one-to-one voice calling',
      'High-quality video calling functionality',
      'Push-to-talk walkie-talkie communication',
      'Instant voice communication without traditional calling workflows',
      'Live group location tracking',
      'Location sharing among trusted members',
      'Full-screen incoming call notifications',
      'Phone-dialer-style incoming call experience',
      'Instant call accept and decline functionality',
      'Push notifications for incoming calls',
      'Individual and group communication capabilities',
      'Location-based coordination for family and teams',
      'User-friendly mobile application interface',
      'Designed for group travel, coordination and safety use cases',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Firebase',
      'Firebase Cloud Messaging',
      'WebRTC',
      'WebSockets',
      'Node.js',
      'REST APIs',
      'Google Maps API',
    ],
    gallery: [
      {
        src: '/images/projects/fg-tracker/mobile.webp',
        alt: 'FG Tracker mobile application interface',
      },
      {
        src: '/images/projects/fg-tracker/tracking.webp',
        alt: 'FG Tracker live group location tracking interface',
      },
    ],
    outcomes: [
      'Combined voice, video and walkie-talkie communication in one mobile application.',
      'Enabled live location sharing for group coordination.',
      'Created an incoming call experience with prominent call notifications.',
      'Provided a unified platform for communication and location-based coordination.',
      'Delivered a Flutter-based mobile application experience.',
    ],
  },

  // --------------------------------------------------
  // NINE PLUS NINE WHOLESALE
  // --------------------------------------------------
  {
    slug: 'nine-plus-nine-wholesale',
    title: 'Nine Plus Nine Wholesale',
    industry: 'Wholesale',
    summary:
      'Social media management and paid advertising for Nine Plus Nine Wholesale, focused on building a consistent online presence and reaching potential customers.',
    servicesDelivered: [
      'social-media-marketing',
      'paid-advertising-performance-marketing',
    ],
    cover: {
      src: '/images/projects/nine-plus-nine/cover.webp',
      alt: 'Nine Plus Nine Wholesale social media campaign preview',
    },
    featured: true,
    client: 'Nine Plus Nine Wholesale',
    requirement:
      'Build an active social media presence for the wholesale business and use paid advertising to promote it to potential customers.',
    problem:
      'Wholesale buyers need to see what a business offers and have an easy way to get in touch. Staying visible takes regular content and well-targeted promotion.',
    solution:
      'We combined social media management with paid advertising, using regular posts to present the business and targeted campaigns to reach potential customers.',
    ourRole:
      'Digi InFusion provides social media management and paid advertising services, including content planning, creative design and campaign management.',
    highlights: [
      'Social media account management',
      'Content planning and publishing',
      'Post, story and reel design',
      'Product and offer promotions',
      'Paid advertising campaign setup',
      'Audience and location targeting',
      'Enquiry-focused ad creatives',
      'Campaign monitoring and optimisation',
    ],
    technologies: ['Meta Business Suite', 'Meta Ads Manager', 'Instagram', 'Facebook'],
    gallery: [
      {
        src: '/images/projects/nine-plus-nine/posts.webp',
        alt: 'Nine Plus Nine Wholesale social media post designs',
      },
      {
        src: '/images/projects/nine-plus-nine/ads.webp',
        alt: 'Nine Plus Nine Wholesale advertising creatives',
      },
    ],
    outcomes: [
      'Set up a structured approach to social media content.',
      'Promoted the business to potential customers through paid campaigns.',
      'Brought content and advertising together under one team.',
    ],
  },

  // --------------------------------------------------
  // ZENSOKI
  // --------------------------------------------------
  {
    slug: 'zensoki',
    title: 'ZenSoki',
    industry: 'Relaxation and Colouring Mobile Application',
    summary:
      'A relaxing digital colouring app built with Flutter, where users explore artwork, colour illustrations and take part in daily colouring challenges through a calming interface.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/zensoki/cover.webp',
      alt: 'ZenSoki colouring app preview',
    },
    featured: true,
    solution:
      'A Flutter application with a touch-based colour-by-number canvas, a categorised artwork gallery and a calendar-based daily challenge area, presented in a soft pastel theme.',
    ourRole:
      'Flutter UI development, GetX state management, REST API integration with Dio, SVG-based artwork rendering, colouring controls and progress-related UI.',
    highlights: [
      'Interactive touch-based colouring canvas',
      'Colour-by-number experience with a numbered palette',
      'Artwork gallery with categories such as flowers and animals',
      'Daily challenges with calendar, streak and completion indicators',
      'Undo and reset controls',
      'Pastel visual theme with artwork previews and music control',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'GetX',
      'Dio',
      'REST APIs',
      'SVG Rendering',
      'SharedPreferences',
    ],
    gallery: [
      { src: '/images/projects/zensoki/canvas.webp', alt: 'ZenSoki colouring canvas' },
      { src: '/images/projects/zensoki/daily-challenge.webp', alt: 'ZenSoki daily challenge calendar' },
      { src: '/images/projects/zensoki/gallery.webp', alt: 'ZenSoki artwork gallery and categories' },
      { src: '/images/projects/zensoki/onboarding.webp', alt: 'ZenSoki onboarding screen' },
    ],
  },

  // --------------------------------------------------
  // PEDOMETER KING
  // --------------------------------------------------
  {
    slug: 'pedometer-king',
    title: 'Pedometer King™',
    industry: 'Health and Fitness Mobile Application',
    summary:
      'A Flutter fitness app that brings step tracking, activity recording, personalised metrics and everyday wellness trackers into one mobile experience.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/pedometer-king/cover.webp',
      alt: 'Pedometer King fitness tracking app preview',
    },
    featured: true,
    solution:
      'A modular, offline-first Flutter application that uses profile details to personalise stride length, distance and calorie calculations. It is designed to support background step tracking, with location-based filtering intended to reduce inaccurate readings when the device is stationary.',
    ourRole:
      'Development of onboarding, tracking and dashboard screens, GetX state management and routing, background activity support, geolocation filtering, fitness calculations, charts and local storage.',
    highlights: [
      'Step counter with background tracking and live notifications',
      'GPS fallback with speed and distance filtering',
      'Personalised stride, distance and calorie metrics',
      'Workout recording with daily, weekly and monthly reports',
      'Water intake, weight and BMI trackers',
      'Heart rate and blood pressure logs',
      'Guided multi-step onboarding',
      'Offline-first storage with no mandatory cloud account',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'GetX',
      'GetStorage',
      'flutter_foreground_task',
      'geolocator',
      'fl_chart',
      'Device Pedometer Sensors',
    ],
    gallery: [
      { src: '/images/projects/pedometer-king/splash.webp', alt: 'Pedometer King splash screen' },
      { src: '/images/projects/pedometer-king/welcome.webp', alt: 'Pedometer King welcome screen' },
      { src: '/images/projects/pedometer-king/goals.webp', alt: 'Pedometer King health goal selection' },
      { src: '/images/projects/pedometer-king/permissions.webp', alt: 'Pedometer King activity permission screen' },
      { src: '/images/projects/pedometer-king/activity.webp', alt: 'Pedometer King activity and workout tracking' },
      { src: '/images/projects/pedometer-king/dashboard.webp', alt: 'Pedometer King step dashboard and water tracker' },
    ],
  },
];

// --------------------------------------------------
// PROJECT HELPER FUNCTIONS
// --------------------------------------------------

// Homepage featured projects, shown in this order
const featuredSlugs = [
  'elder-mart',
  'boga-bags',
  'elmento',
  'nine-plus-nine-wholesale',
];

export const getAllProjects = () => projects;

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getFeaturedProjects = (limit = 4) =>
  featuredSlugs
    .slice(0, limit)
    .flatMap((slug) => projects.filter((project) => project.slug === slug));

export const getRelatedProjects = (slug: string) =>
  projects.filter((project) => project.slug !== slug);