// Client testimonials shown on the home page.
// Keep each quote to two or three lines, and only use quotes clients have approved.
// The second entry is shown front and centre when the page loads.

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** 1 to 5, as given by the client. */
  rating?: number;
  project?: string; // slug in work.ts, links the quote to its case study
};

export const testimonials: Testimonial[] = [
  {
    // DRAFT: written from the Almera project; confirm the wording with Hafsha before launch.
    quote: "Orders used to mean hours of Instagram messages. Now customers pick their size and pay on their own, and I run the whole store from my phone.",
    name: "Hafsha Shiyam",
    role: "Founder",
    company: "Almera",
    rating: 5,
    project: "almera-ecommerce",
  },
  {
    quote: "Our new order system streamlined operations, and dispatch and daily metrics are effortless now. SyncJS delivered exactly what we needed to scale.",
    name: "Hussain Moulana",
    role: "Director",
    company: "Colombo Cosmetics",
    rating: 5,
    project: "colombocosmetics-oms",
  },
  {
    // DRAFT: written from the Colombo Cosmetics store project; confirm the wording with Anwer before launch.
    quote: "After 25 years of selling over the counter, we now take orders from every district online, with stock and payments handled for us.",
    name: "Hussain Moulana",
    role: "Director",
    company: "Colombo Cosmetics",
    rating: 5,
    project: "colombocosmetics-ecommerce",
  },
];
