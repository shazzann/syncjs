// Founders. PLACEHOLDER: replace names, roles, bios and links.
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
    role: "Co-founder · engineering",
    bio: "Leads architecture and code review on every project. Ten years building web apps for retail and logistics before starting SyncJS.",
    focus: ["architecture", "next.js", "postgres"],
    photo: "/team/cofounder-1-46b9cba7.webp",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/shazanshaheed/" },
      { label: "GitHub", href: "https://github.com/shazzann" },
    ],
  },
  {
    name: "Jisfaaz Ahmed",
    role: "Co-founder · product and delivery",
    bio: "Runs discovery, scope and weekly demos, and is the person clients call. Previously led product for a regional fintech.",
    focus: ["discovery", "product design", "delivery"],
    photo: "/team/cofounder-2-5130c1c8.webp",
    links: [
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
