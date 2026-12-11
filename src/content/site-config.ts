/**
 * Central brand & site settings.
 * Change company-wide details here — every page reads from this file.
 */
export const siteConfig = {
  name: "Tideveda",
  tagline: "Heal by the sea. Restore in the hills.",
  description:
    "Tideveda plans medical and wellness journeys to Mangaluru, India: accredited hospitals, a personal case manager and nature-cure recovery.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  email: "hello@themangalore.in",
  phone: {
    /** International format, used for tap-to-call links and search engines. */
    value: "+916366507370",
    /** How it's shown on the page. */
    display: "+91 63665 07370",
  },
  location: {
    street: "Kelle Court, 3rd Floor, Hampankatte",
    city: "Mangalore",
    region: "Karnataka",
    country: "India",
  },
} as const;
