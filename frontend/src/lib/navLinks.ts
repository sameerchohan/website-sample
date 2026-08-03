export const serviceLinks = [
  {
    href: "/roof-cleaning",
    label: "Roof Cleaning",
    description: "Damage-free black streak & stain removal",
  },
  {
    href: "/power-washing",
    label: "Power Washing",
    description: "Low-pressure house, siding & fence washing",
  },
  {
    href: "/pressure-washing",
    label: "Pressure Washing",
    description: "Driveways, walkways & patios",
  },
] as const;

export const secondaryNavLinks = [
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Our Work" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/faq", label: "FAQ" },
] as const;

// Full set shown in the mobile menu, where there's room to list everything.
export const mobileNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  ...serviceLinks.map(({ href, label }) => ({ href, label })),
  { href: "/gallery", label: "Our Work" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/faq", label: "FAQ" },
  { href: "/coupon", label: "Coupon" },
  { href: "/equipment", label: "Equipment" },
] as const;
