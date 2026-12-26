/**
 * Central SEO configuration - single source of truth
 * All components and metadata exports read from this file
 */

export const SITE_NAME = 'Digi InFusion';
export const TAGLINE = 'Where Creativity Meets Technology.';
export const SUPPORTING_LINE = 'Web, App and Marketing Solutions from Mumbai.';
export const BRAND_PITCH = 'Digi InFusion is a Mumbai-based digital agency that fuses creativity, strategy and technology to help businesses grow online.';
export const SITE_URL = 'https://www.digiinfusion.com';
export const PHONE = '+91 89281 66954';
export const EMAIL = 'hello@digiinfusion.com';
export const LOCATION = 'Mumbai, Maharashtra, India';

// Social links
export const SOCIAL_LINKS = {
  twitter: 'https://x.com/diginfusion',
  linkedin: 'https://linkedin.com/company/diginfusion',
  instagram: 'https://instagram.com/diginfusion',
  youtube: 'https://youtube.com/c/DigiInFusion'
};

// Default OG image - 1200x630 logo + tagline
export const DEFAULT_OG_IMAGE = '/images/og-image.png';

// Theme color for browser UI
export const THEME_COLOR = '#183b32';

// Canonical host - enforce www or non-www
export const CANONICAL_HOST = 'www.digiinfusion.com';

export const SERVICE_AREA = ['Mumbai', 'Maharashtra', 'India'] as const;

// GA4 measurement ID - use env variable NEXT_PUBLIC_GA_ID
// Set this in .env: NEXT_PUBLIC_GA_ID=G-XXXXXX
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

// Cookie consent configuration
export const COOKIE_BANNER = {
  enabled: true,
  message: 'We use cookies to improve your experience. Learn more in our Privacy Policy.',
  acceptButton: 'Accept',
  denyButton: 'Reject',
  // Styles are applied via CSS class .cookie-banner
};