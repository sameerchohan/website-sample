/**
 * Single source of truth for business info, contact details, and external
 * links. Update this file (and .env.local) when wiring up the real domain,
 * social profiles, and review platform URLs — everything that renders a
 * link or NAP (name/address/phone) detail pulls from here.
 */

export const siteConfig = {
  name: "Katy Memorial Roof Cleaning & Power Washing",
  shortName: "Katy Memorial",
  // Registered business name per its BBB listing — the public-facing brand
  // above is what's used everywhere except formal/legal contexts.
  legalName: "Katy Memorial Services, LLC",
  tagline: "Low Pressure and Damage Free!",
  quote:
    "The bitterness of poor quality is remembered long after the sweetness of low price has faded from your memory.",
  foundedYear: 1994,
  description:
    "Houston Texas's oldest and most experienced roof cleaning, power washing, and pressure washing company, serving Katy and the greater Houston metro since 1994. Low-pressure, damage-free soft washing with a 5-year spot-free warranty.",

  // Pulled from the business's own marketing materials (site metadata +
  // business card) — this is the actual owner-operator, not a placeholder.
  owner: {
    name: "Marcus Raif",
    firstName: "Marcus",
    title: "Owner & Master Certified Roof Cleaning Instructor",
    credential: "Master Certified Roof Cleaning Instructor for the Roof Cleaning Institute of America",
    quote: "Honesty & Experience You Can Trust!",
    photo: "/images/owner/owner-photo.jpg",
  },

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

  // Pulled from the business's existing site. Note it's tied to the old
  // k-mpw.com domain — worth switching to an address on the new domain
  // once one's live (or keep this one alive with a forward).
  email: "support@k-mpw.com",

  // TODO: set the real production domain before launch. Used for
  // canonical URLs, sitemap.xml, robots.txt, and Open Graph tags.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  social: {
    facebookPage: "https://www.facebook.com/Katy.Memorial.Services.LLC",
    facebookGroup: "https://www.facebook.com/groups/174087666708523/",
    youtube: "https://www.youtube.com/user/katymemorialpowerwas",
  },

  // Review / directory platforms the business is listed on. Leave a value
  // empty until the real profile URL is available — components only
  // render a link when a URL is present.
  reviewProfiles: [
    {
      name: "Better Business Bureau",
      key: "bbb",
      url: "http://www.bbb.org/houston/business-reviews/roof-cleaning-and-stain-removal/katy-memorial-services-llc-in-katy-tx-31005592/",
    },
    // TODO: this is a generic search link, not a direct Google Business
    // Profile URL — swap in the real listing URL once you have it (it'll
    // carry the actual star rating and review count into search results).
    {
      name: "Google",
      key: "google",
      url: "https://www.google.com/search?q=Katy+Memorial+Roof+Cleaning+%26+Power+Washing+Katy+TX",
    },
    {
      name: "Angie's List",
      key: "angiesList",
      url: "http://business.angieslist.com/companylist/us/tx/katy/katy-memorial-roof-cleaning-and-power-washing-reviews-341856.aspx",
    },
    { name: "Yelp", key: "yelp", url: "https://www.yelp.com/biz/katy-memorial-roof-cleaning-and-power-washing-katy" },
    {
      name: "Nextdoor",
      key: "nextdoor",
      url: "https://nextdoor.com/pages/katy-memorial-roof-cleaning-power-washing-katy-tx/",
    },
  ],

  // Explicit `string` annotation on `url` keeps this widened instead of a
  // non-empty literal type — otherwise, once every entry has a real URL,
  // TypeScript treats "cert.url is falsy" as unreachable (`never`) anywhere
  // this list is conditionally rendered.
  certifications: [
    {
      name: "Roof Cleaning Institute of America",
      abbreviation: "RCIA",
      url: "https://roofcleaninginstitute.org/" as string,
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
      url: "http://www.bbb.org/houston/business-reviews/roof-cleaning-and-stain-removal/katy-memorial-services-llc-in-katy-tx-31005592/",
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
