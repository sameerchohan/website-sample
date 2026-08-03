/**
 * Single source of truth for business info, contact details, and external
 * links. Update this file (and .env.local) when wiring up the real domain,
 * social profiles, and review platform URLs — everything that renders a
 * link or NAP (name/address/phone) detail pulls from here.
 */

export const siteConfig = {
  name: "Katy Memorial Roof Cleaning & Power Washing",
  shortName: "Katy Memorial",
  legalName: "Katy Memorial Roof Cleaning & Power Washing",
  tagline: "Low Pressure and Damage Free!",
  quote:
    "The bitterness of poor quality is remembered long after the sweetness of low price has faded from your memory.",
  foundedYear: 1994,
  description:
    "Houston Texas's oldest and most experienced roof cleaning, power washing, and pressure washing company, serving Katy and the greater Houston metro since 1994. Low-pressure, damage-free soft washing with a 5-year spot-free warranty.",

  phone: {
    display: "(281) 392-2304",
    href: "tel:+12813922304",
  },

  // TODO: no public street address was provided in the source content —
  // many soft-wash/service-area businesses operate without a public
  // storefront. Fill in if the business wants a physical address listed
  // (improves Google Business Profile / local pack ranking).
  address: {
    locality: "Katy",
    region: "TX",
    regionName: "Texas",
    postalCode: "",
    country: "US",
  },

  // TODO: no email address was provided yet — add it here once available
  // and the "Email Us" links across the site will appear automatically.
  email: "",

  // TODO: set the real production domain before launch. Used for
  // canonical URLs, sitemap.xml, robots.txt, and Open Graph tags.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  social: {
    // TODO: two separate Facebook pages were referenced ("Roof Cleaning
    // Houston Texas" and "Roof Cleaning Katy Texas") — add both URLs.
    facebookHouston: "",
    facebookKaty: "",
  },

  // Review / directory platforms the business is listed on. Leave a value
  // empty until the real profile URL is available — components only
  // render a link when a URL is present.
  reviewProfiles: [
    { name: "Better Business Bureau", key: "bbb", url: "" },
    { name: "Google", key: "google", url: "" },
    { name: "Angie's List", key: "angiesList", url: "" },
    { name: "Facebook", key: "facebook", url: "" },
    { name: "Nextdoor", key: "nextdoor", url: "" },
    { name: "Yelp", key: "yelp", url: "" },
  ],

  certifications: [
    {
      name: "Roof Cleaners Institute of America",
      abbreviation: "RCIA",
      url: "",
    },
    {
      name: "Power Washers of North America",
      abbreviation: "PWNA",
      url: "",
    },
    {
      name: "UAMCC",
      abbreviation: "UAMCC",
      url: "",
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
      "Every roof we clean is backed by our Exclusive 5-Year Spot-Free Limited Warranty — no maintenance contracts, ever. Repeat customers get a discount instead.",
  },

  freeEstimate: {
    headline: "Free Onsite Estimates",
    detail:
      "We never quote roof cleaning, power washing, or pressure washing over the phone. Too many variables (dirt level, landscaping, water access, and accessibility) affect the price. A free onsite estimate means the price we quote is the price you pay — no last-minute surprises.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
