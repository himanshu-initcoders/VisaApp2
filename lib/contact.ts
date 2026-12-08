/**
 * Canonical public contact details for UI chrome and transactional email.
 * Keep Footer / ContactBar / email templates / Organization JSON-LD aligned.
 */

export const CONTACT_PHONE = '+917019902821';
export const CONTACT_EMAIL = 'hello@viserv.in';

/** Registered office (Bengaluru) — matches Terms / Privacy. */
export const REGISTERED_OFFICE = {
  streetAddress: 'No 5/1, 1st Cross, RRMR Extn, KH Road',
  addressLocality: 'Bengaluru',
  addressRegion: 'Karnataka',
  postalCode: '560027',
  addressCountry: 'IN',
} as const;

export const CONTACT_ADDRESS =
  'Viserv, No 5/1, 1st Cross, RRMR Extn, KH Road, Bengaluru, Karnataka 560027';
export const CONTACT_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CONTACT_ADDRESS
)}`;

/** Display form for email footers (spaces for readability). */
export const CONTACT_PHONE_DISPLAY = '+91 70199 02821';
