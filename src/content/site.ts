// Company-wide facts. Everything marked PLACEHOLDER must be confirmed before launch.

function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : "https://syncjs.com");
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

export const site = {
  name: "SyncJS",
  legalName: "SyncJS", // PLACEHOLDER: registered company name
  tagline: "Software that holds up.",
  description:
    "SyncJS designs, builds and looks after websites, web apps and internal tools for growing businesses. Fixed scope, weekly demos, the same people after launch.",
  url: resolveSiteUrl(),
  email: "syncjs.dev@gmail.com",
  phone: "+94 77 127 2725",
  phones: [
    { label: "+94 77 127 2725", href: "tel:+94771272725" },
    { label: "+94 77 065 1964", href: "tel:+94770651964" },
  ],
  location: { city: "Colombo", country: "Sri Lanka", countryCode: "LK" }, // PLACEHOLDER
  foundedYear: 2024, // PLACEHOLDER
  responseTime: "Replies within one working day.",
  social: [
    { label: "linkedin", href: "https://www.linkedin.com/company/syncjs" }, // PLACEHOLDER
    { label: "github", href: "https://github.com/syncjs" }, // PLACEHOLDER
  ],
} as const;

// Blog is hidden for now: no nav links, no sitemap entries, and /blog returns 404.
// Set to true to bring it back.
export const showBlog = false;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/about" },
  ...(showBlog ? [{ label: "Blog", href: "/blog" }] : []),
];

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
