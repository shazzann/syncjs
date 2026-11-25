import type { CSSProperties } from "react";
import { partners } from "@/content/partners";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { caseStudies } from "@/content/work";
import { Terminal } from "./terminal";
import { ButtonLink } from "./ui";

const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="container-site grid items-center gap-14 pt-16 pb-24 md:pt-24 md:pb-32 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <h1 id="hero-title" className="fade-up max-w-[11ch] text-[56px] leading-[0.95] font-medium tracking-[-0.055em] text-ink md:text-[88px] lg:text-[92px]">
          Software that <br className="hidden sm:block" />
          holds up.
        </h1>
        <p className="fade-up mt-8 max-w-[36ch] text-[19px] leading-[30px] text-ink-muted" style={d(150)}>
          We design, build and maintain websites, web apps and internal tools for growing businesses.
        </p>
        <div className="fade-up mt-10 flex flex-wrap gap-3" style={d(250)}>
          <ButtonLink href="/contact" arrow>
            Book a call
          </ButtonLink>
          <ButtonLink href="/work" variant="secondary">
            See our work
          </ButtonLink>
        </div>
      </div>

      {/* Terminal: tablets and up only; on phones the hero stays text and buttons. */}
      <div className="fade-up hidden md:block lg:col-span-6" style={d(350)}>
        <Terminal
          services={services.map((s) => s.name.toLowerCase())}
          projects={caseStudies.map((c) => ({ slug: c.slug, title: c.title, url: c.url }))}
          clients={partners.map((p) => p.name)}
          email={site.email}
        />
      </div>
    </section>
  );
}
