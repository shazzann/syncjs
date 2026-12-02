import Image from "next/image";
import { ClientMarquee } from "@/components/client-marquee";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, PageHeader, Section } from "@/components/ui";
import { absoluteUrl, site } from "@/content/site";
import { founders, initials } from "@/content/team";
import { breadcrumbJsonLd, organizationId, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Meet the founders of SyncJS and how we work: fixed scope, weekly demos and the same people after launch.",
  path: "/about",
});

const principles = [
  { title: "Fixed scope", line: "A written scope and price before any code." },
  { title: "Weekly demos", line: "Working software every Friday, so you can steer early." },
  { title: "Same team after launch", line: "The people who built it handle support." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: absoluteUrl("/about"),
            about: { "@id": organizationId },
            mainEntity: founders.map((f) => ({
              "@type": "Person",
              name: f.name,
              jobTitle: f.role,
              worksFor: { "@id": organizationId },
              ...(f.photo ? { image: absoluteUrl(f.photo) } : {}),
              sameAs: f.links?.map((l) => l.href),
            })),
          },
        ]}
      />

      <PageHeader title="A small studio that keeps client, team and code in step." lead={`Founded in ${site.location.city} in ${site.foundedYear}. We build software growing businesses can rely on.`} />

      <Section id="founders-title" label="Founders">
        <ul className="grid max-w-[720px] gap-x-8 gap-y-14 sm:grid-cols-2">
          {founders.map((f, i) => (
            <li key={f.photo ?? `${f.name}-${i}`} data-reveal style={{ ["--d" as string]: i }}>
              <div className="relative aspect-square overflow-hidden rounded-[20px] bg-ink">
                {f.photo ? (
                  <Image src={f.photo} alt={`${f.name}, ${f.role}`} fill sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-[56px] font-medium tracking-[-0.04em] text-canvas/80">
                    {initials(f.name)}
                  </span>
                )}
              </div>
              <h3 className="mt-6 text-[22px] leading-7 font-medium tracking-[-0.02em] text-ink">{f.name}</h3>
              <p className="mt-1 text-[14px] text-ink-muted">{f.role}</p>
              <p className="mt-4 max-w-[44ch] text-[15px] leading-6 text-ink-muted">{f.bio}</p>
              {f.links && f.links.length > 0 && (
                <p className="mt-5 flex flex-wrap gap-2">
                  {f.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${f.name} on ${l.label}`}
                      className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 px-4 text-[13px] text-ink transition-colors hover:border-ink/40"
                    >
                      {l.label}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="principles-title" label="How we work">
        <dl className="grid gap-8 md:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} data-reveal style={{ ["--d" as string]: i }}>
              <dt className="text-[17px] font-medium text-ink">{p.title}</dt>
              <dd className="mt-2 text-[15px] leading-6 text-ink-muted">{p.line}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="clients-title" label="Clients">
        <ClientMarquee contained={false} />
      </Section>

      <CtaBand />
    </>
  );
}
