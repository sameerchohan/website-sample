/**
 * Single source of truth for business info, contact details, and external
 * links. This is a SAMPLE / TEMPLATE configuration for a fictional roof
 * cleaning & power washing company — no part of this file (name, owner,
 * phone, email, socials) refers to a real business or person. Swap every
 * value here (and the owner photo) when reusing this template for a real
 * client.
 */

export const siteConfig = {
  name: "Crystal Clear Roof & Power Washing",
  shortName: "Crystal Clear",
  legalName: "Crystal Clear Exterior Services, LLC",
  tagline: "Low Pressure and Damage Free!",
  quote: "Quality work and honest pricing, every time.",
  foundedYear: 2005,
  description:
    "A locally owned roof cleaning, power washing, and pressure washing company serving Katy and the greater Houston metro. Low-pressure, damage-free soft washing with a 5-year spot-free warranty.",

  // SAMPLE OWNER — fictional. Set `photo` to a real image path when reusing
  // this template; leave it "" to fall back to the placeholder avatar.
  owner: {
    name: "Dave Sullivan",
    firstName: "Dave",
    title: "Owner & Certified Roof Cleaning Specialist",
    credential: "Certified Roof Cleaning Specialist through the Roof Cleaning Institute of America",
    quote: "Quality you can see, service you can trust.",
    photo: "",
  },

  // SAMPLE CONTACT INFO — placeholder values, not a working number/inbox.
  phone: {
    display: "(555) 019-2837",
    href: "tel:+15550192837",
  },

  address: {
    locality: "Katy",
    region: "TX",
    regionName: "Texas",
    postalCode: "",
    country: "US",
  },

  email: "info@crystalclearroofing.com",

  // TODO: set the real production domain before launch. Used for
  // canonical URLs, sitemap.xml, robots.txt, and Open Graph tags.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  // SAMPLE SOCIAL LINKS — intentionally blank. Components only render a
  // link when a URL is present, so fill these in per-client.
  social: {
    facebookPage: "",
    facebookGroup: "",
    youtube: "",
  },

  // SAMPLE REVIEW PROFILES — URLs intentionally blank for the same reason.
  reviewProfiles: [
    { name: "Better Business Bureau", key: "bbb", url: "" },
    { name: "Google", key: "google", url: "" },
    { name: "Angie's List", key: "angiesList", url: "" },
    { name: "Yelp", key: "yelp", url: "" },
    { name: "Nextdoor", key: "nextdoor", url: "" },
  ],

  // These three are real, generic industry associations (not tied to any
  // specific business) so their homepage links are safe to keep as-is in
  // the template. The BBB entry's URL is blanked since a real BBB listing
  // is always business-specific — keep at least one entry with an empty
  // `url` here, or `cert.url ? … : …` becomes an unreachable branch under
  // `as const`'s literal-type inference wherever this list is rendered.
  certifications: [
    {
      name: "Roof Cleaning Institute of America",
      abbreviation: "RCIA",
      url: "https://roofcleaninginstitute.org/",
    },
    {
      name: "Power Washers of North America",
      abbreviation: "PWNA",
      url: "https://www.pwna.org/",
    },
    {
      name: "UAMCC",
      abbreviation: "UAMCC",
      url: "https://www.uamcc.org/",
    },
    {
      name: "Better Business Bureau Accredited",
      abbreviation: "BBB",
      url: "",
    },
  ],

  warranty: {
    headline: "Exclusive 5-Year Spot-Free Limited Warranty",
    detail:
      "Every roof we clean is backed by our Exclusive 5-Year Spot-Free Limited Warranty. No maintenance contracts, ever. Repeat customers get a discount instead.",
  },

  freeEstimate: {
    headline: "Free Onsite Estimates",
    detail:
      "We never quote roof cleaning, power washing, or pressure washing over the phone. Too many variables (dirt level, landscaping, water access, and accessibility) affect the price. A free onsite estimate means the price we quote is the price you pay, no last-minute surprises.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
