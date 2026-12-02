// Founders.
// Photos: put square images in /public/team/ (e.g. founder-1.jpg, 800px or larger)
// and set `photo: "/team/founder-1.jpg"`. Without a photo, initials are shown.

export type Person = {
  name: string;
  role: string;
  bio: string;
  focus: string[];
  photo?: string;
  links?: { label: string; href: string }[];
};

export const founders: Person[] = [
  {
    name: "Shazan Shaheed",
    role: "Co-founder · engineering & AI",
    bio: "Leads system architecture, backend engineering, and code review at SyncJS. Computer Science & Engineering undergraduate at the University of Moratuwa, focused on scalable APIs, internal tools, and applied AI.",
    focus: ["architecture", "backend & APIs", "applied AI"],
    photo: "/team/cofounder-1-46b9cba7.webp",
    links: [
      { label: "Portfolio", href: "https://shazanshaheed.dev/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/shazanshaheed/" },
      { label: "GitHub", href: "https://github.com/shazzann" },
    ],
  },
  {
    name: "Jisfaaz Ahmed",
    role: "Co-founder · full-stack & product",
    bio: "Leads frontend engineering, e-commerce systems, and product delivery at SyncJS. Information Technology undergraduate at the University of Moratuwa, building full-stack storefronts, payment flows, and cloud web apps.",
    focus: ["full-stack", "e-commerce & payments", "cloud & delivery"],
    photo: "/team/cofounder-2-5130c1c8.webp",
    links: [
      { label: "Portfolio", href: "https://portfolio-jisfaaz.vercel.app/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jisfaaz/" },
      { label: "GitHub", href: "https://github.com/jisfaazahmed" },
    ],
  },
];

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}
