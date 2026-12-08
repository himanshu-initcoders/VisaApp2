/**
 * Canonical public site identity for metadata, JSON-LD, and UI chrome.
 * Keep social URLs here so Footer, Organization sameAs, and SEO stay aligned.
 */

export const SITE_NAME = 'Viserv';

export const SITE_TAGLINE = 'Visa & Passport Services for Indians';

/** Default document title (home / fallback). */
export const SITE_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`;

export const SITE_DESCRIPTION =
  'Visa and passport services for Indian citizens — clear pricing, guided applications, expert document review, and real-time tracking on Viserv.';

/**
 * Focused root keywords (page-level sets live in lib/seo/pages.ts).
 * Prefer unique titles/descriptions over stuffing this list.
 */
export const SITE_KEYWORDS = [
  'visa for Indians',
  'Indian passport services',
  'visa application India',
  'tourist visa India',
  'passport renewal India',
  'Tatkaal passport',
  'e-visa for Indians',
  'Viserv',
] as const;

export const SITE_LOCALE = 'en_IN';

/** Default Open Graph / Twitter share image (public/). */
export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1733,
  height: 907,
  alt: `${SITE_NAME} — simplifying visas and passports for Indians`,
} as const;

/**
 * Primary brand mark used in UI + Organization.logo JSON-LD.
 * Prefer the wordmark over apple-touch icons for crawlers.
 */
export const SITE_LOGO = {
  url: '/logo.png',
  width: 1367,
  height: 535,
  alt: SITE_NAME,
} as const;

/** Clean profile URLs (no tracking query params). */
export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/share/1cbfZ2NBYE/',
  instagram: 'https://www.instagram.com/viserv.visa',
  linkedin: 'https://www.linkedin.com/company/viserv-visa/',
} as const;

export type SocialNetwork = keyof typeof SOCIAL_LINKS;

/** Ordered list for UI + Organization.sameAs. */
export const SOCIAL_PROFILES = [
  { network: 'instagram' as const, label: 'Instagram', href: SOCIAL_LINKS.instagram },
  { network: 'linkedin' as const, label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
  { network: 'facebook' as const, label: 'Facebook', href: SOCIAL_LINKS.facebook },
];

export const SAME_AS = SOCIAL_PROFILES.map((profile) => profile.href);
