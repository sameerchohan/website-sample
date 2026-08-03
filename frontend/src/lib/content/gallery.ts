export type GalleryGroup = {
  category: string;
  items: string[];
};

// Portfolio categories as organized on the business's existing site.
// Image slots are placeholders (see GalleryImage component) until real
// project photos are provided for the categories not covered by
// beforeAfterShowcase below.
export const portfolioGroups: GalleryGroup[] = [
  { category: "Flatwork", items: ["Walkways", "Porches", "Patios"] },
  { category: "Houses", items: ["Hardi Plank", "Vinyl", "Brick"] },
  { category: "Roofs", items: [] },
];

export type VideoEntry = {
  title: string;
  youtubeId: string;
};

// Pulled directly from the business's existing site (k-mpw.com/_htm/movies).
export const videoLibrary: VideoEntry[] = [
  { title: "Cleaning a Composite Roof, Part 1", youtubeId: "LoXEn8rhR7E" },
  { title: "Cleaning a Composite Roof, Part 2", youtubeId: "aG-SFkYml8w" },
  { title: "Cleaning a Composition Roof, Part 3", youtubeId: "xG4gg9W3jVo" },
  { title: "Tile Roof: Before & After", youtubeId: "IskWiNJE42k" },
  { title: "Cleaning a Tile Roof, Part 1", youtubeId: "QX5gd74iZVM" },
  { title: "Cleaning a Tile Roof, Part 2", youtubeId: "QX5gd74iZVM" },
  { title: "Cleaning a Hardi Plank House", youtubeId: "MBkUlHbbao8" },
  { title: "Cleaning a Stucco House", youtubeId: "Bp-aS_Kl3lI" },
  { title: "Cleaning a Wood Fence, Part 1", youtubeId: "twy5Y2JZYEI" },
  { title: "Cleaning a Wood Fence, Part 2", youtubeId: "4PEpcHAg5qE" },
];

export type BeforeAfterEntry = {
  title: string;
  category: string;
  location: string;
  beforeSrc: string;
  afterSrc: string;
};

// Real project photos pulled from the business's existing site
// (k-mpw.com/_htm/portfolio) — genuine before/after pairs with the
// original site's watermark still baked into the image. Good enough to
// prove real work now; swap in fresh, unwatermarked photography when
// available for the full production launch.
export const beforeAfterShowcase: BeforeAfterEntry[] = [
  {
    title: "Barrel Tile Roof Cleaning",
    category: "Roof Cleaning",
    location: "Katy, TX",
    beforeSrc: "/images/portfolio/tile-roof/before.jpg",
    afterSrc: "/images/portfolio/tile-roof/after.jpg",
  },
  {
    title: "Composition Shingle Roof Cleaning",
    category: "Roof Cleaning",
    location: "Houston, TX",
    beforeSrc: "/images/portfolio/shingle-roof/before.jpg",
    afterSrc: "/images/portfolio/shingle-roof/after.jpg",
  },
  {
    title: "Stucco Home Power Washing",
    category: "Power Washing",
    location: "Houston, TX",
    beforeSrc: "/images/portfolio/stucco-house/before.jpg",
    afterSrc: "/images/portfolio/stucco-house/after.jpg",
  },
  {
    title: "Wood Fence Power Washing",
    category: "Power Washing",
    location: "Katy, TX",
    beforeSrc: "/images/portfolio/wood-fence/before.jpg",
    afterSrc: "/images/portfolio/wood-fence/after.jpg",
  },
  {
    title: "Concrete Driveway Pressure Washing",
    category: "Pressure Washing",
    location: "Cypress, TX",
    beforeSrc: "/images/portfolio/driveway/before.jpg",
    afterSrc: "/images/portfolio/driveway/after.jpg",
  },
  {
    title: "Vinyl Deck Power Washing",
    category: "Power Washing",
    location: "Houston, TX",
    beforeSrc: "/images/portfolio/deck/before.jpg",
    afterSrc: "/images/portfolio/deck/after.jpg",
  },
];
