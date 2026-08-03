export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqCategory = {
  category: string;
  slug: string;
  items: FaqItem[];
};

// Sourced directly from the business's existing copy (roof cleaning process
// details, the Power Washing Q&A section, and the pressure washing warnings).
export const faqCategories: FaqCategory[] = [
  {
    category: "Roof Cleaning",
    slug: "roof-cleaning",
    items: [
      {
        question: "Why does my roof have black streaks?",
        answer:
          "The black streaks are caused by gloeocapsa magma, a bacteria that feeds on the limestone filler in asphalt shingles and on morning dew. As it grows it forms a dark, UV-protective coating that shows up as black streaking, and it holds moisture against the shingle, leading to premature aging, rotting, and granule loss.",
      },
      {
        question: "Will roof cleaning void my shingle warranty?",
        answer:
          "Pressure washing a composition roof can void the manufacturer's warranty because it strips the protective granules. Our process uses ARMA-approved (Asphalt Roofing Manufacturers Association) chlorine-based solutions applied at no pressure, so your roof's warranty stays intact.",
      },
      {
        question: "Do you use a pressure washer to clean my roof?",
        answer:
          "No. We never use a pressure washer or a \"pitch witch\" on a roof — pressure destroys shingles and tile and is not ARMA-approved. Our soft-wash process uses a 12-volt or air pump to apply cleaning solution at no pressure.",
      },
      {
        question: "How do you protect my landscaping during roof cleaning?",
        answer:
          "Before cleaning, we water any plants beneath the roofline being treated so they absorb water instead of cleaning solution, and we keep watering throughout the job to prevent overspray damage. Afterward, we restore your soil's pH and neutralize any runoff.",
      },
      {
        question: "What warranty do you offer on roof cleaning?",
        answer:
          "Every roof we clean is backed by our Exclusive 5-Year Spot-Free Limited Warranty. We don't believe in maintenance contracts — repeat customers get a discount instead.",
      },
    ],
  },
  {
    category: "Power Washing",
    slug: "power-washing",
    items: [
      {
        question: "Are you affiliated with a power washing organization, and are you insured?",
        answer:
          "Yes. We're one of only four power washing companies in the greater Houston metro area certified by the Power Washers of North America (PWNA), and we're fully insured. We attend PWNA's yearly conferences to stay current on techniques and cleaning solutions.",
      },
      {
        question: "Do you give free onsite power washing estimates?",
        answer:
          "Yes, every job gets a free onsite estimate. Estimates given over the phone without seeing the property often lead to underpriced jobs where a contractor cuts back on cleaning solution and doesn't clean thoroughly.",
      },
      {
        question: "Do you do the power washing yourself, or subcontract it?",
        answer: "We do all power washing ourselves — we never subcontract the work to anyone else.",
      },
      {
        question: "Will power washing strip the paint off my house?",
        answer:
          "No. Power washing is performed at low pressure and will not strip paint. Our deep-pore, no-pressure cleaning solution kills mold and mildew at the spore level without harming windows, siding, or paint, and it's safe for children, pets, and plants.",
      },
      {
        question: "How often should I have my home power washed?",
        answer:
          "For optimum results we recommend power washing every 18 months on all painted exterior surfaces — hardi plank, wood, brick, stucco, vinyl siding, aluminum, or pressed wood.",
      },
    ],
  },
  {
    category: "Pressure Washing",
    slug: "pressure-washing",
    items: [
      {
        question: "When is pressure washing the right method?",
        answer:
          "Pressure washing is best reserved for concrete — driveways, walkways, and patios. Used on siding, roofs, wood, or brick, high pressure can force water behind siding, strip paint, blow granules off shingles, scar wood, and even damage older or poorly mortared brick.",
      },
      {
        question: "Is hot water better for cleaning my house?",
        answer:
          "No — that's a common but misleading claim. Hot water can damage asphalt shingles and wood and warp vinyl siding. It's mainly useful for removing gum or tar from commercial surfaces, not for residential house washing.",
      },
    ],
  },
];
