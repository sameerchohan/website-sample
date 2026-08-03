export type GalleryGroup = {
  category: string;
  items: string[];
};

// Portfolio categories as organized on the business's existing site.
// Image slots are placeholders (see GalleryImage component) until real
// project photos are provided.
export const portfolioGroups: GalleryGroup[] = [
  { category: "Flatwork", items: ["Driveways", "Walkways", "Porches", "Patios"] },
  { category: "Houses", items: ["Hardi Plank", "Stucco", "Wood", "Vinyl", "Brick"] },
  { category: "Fences", items: ["Wood"] },
  { category: "Roofs", items: ["Shingle", "Tile"] },
  { category: "Decks", items: ["Decks"] },
];

// The business's existing "Movies" section. Titles are accurate; actual
// video files/embeds are TODO until provided.
export const videoLibrary: string[] = [
  "Cleaning a Composite Roof, Part 1",
  "Cleaning a Composite Roof, Part 2",
  "Cleaning a Composition Roof, Part 3",
  "Cleaning a Tile Roof, Part 1",
  "Cleaning a Tile Roof, Part 2",
  "Cleaning a Hardi Plank House",
  "Cleaning a Stucco House",
  "Cleaning a Wood Fence, Part 1",
  "Cleaning a Wood Fence, Part 2",
];
