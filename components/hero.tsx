import { Download, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SmartLink, Text } from "./content";

const step = (n: number) => ({ "--step": n }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" aria-labelledby="top-title" className="page-x pt-16 pb-18 md:pt-24 lg:pt-28 lg:pb-24">
      <h1 id="top-title" className="hero-name max-w-[14ch]" translate="no">
        {site.name}
      </h1>

      <p className="hero-step mt-6 text-xl font-medium md:text-2xl" style={step(0)}>
        {site.role}
      </p>
      <p className="hero-step mt-3 max-w-[44ch] text-lg/relaxed text-muted md:text-xl/relaxed" style={step(1)}>
        <Text>{site.valueStatement}</Text>
      </p>

      <div className="hero-step mt-9 flex flex-wrap items-center gap-x-3 gap-y-4" style={step(2)}>
        {/* Phones: CV full width, the two secondary actions side by side. */}
        <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto">
          <a href={site.cv} download className="btn btn-primary col-span-2">
            <Download className="size-[18px]" aria-hidden="true" />
            Download CV
          </a>
          <a href="#projects" className="btn btn-secondary">
            View projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact
          </a>
        </div>

        <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />

        <div className="flex flex-wrap items-center gap-1">
          <SmartLink href={site.links.github} todoLabel="GitHub URL" className="icon-btn" ariaLabel="GitHub" external>
            <GitHubIcon className="size-5" />
          </SmartLink>
          <SmartLink
            href={site.links.linkedin}
            todoLabel="LinkedIn URL"
            className="icon-btn"
            ariaLabel="LinkedIn"
            external
          >
            <LinkedInIcon className="size-5" />
          </SmartLink>
        </div>
      </div>

      <dl className="hero-step mt-14 grid max-w-2xl gap-6 border-t border-line pt-6 sm:grid-cols-2" style={step(3)}>
        <div>
          <dt className="text-sm text-muted">Based in</dt>
          <dd className="mt-1 flex items-center gap-2 font-medium">
            <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
            {site.location.city}, {site.location.country}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Availability</dt>
          <dd className="mt-1 font-medium">{site.availability}</dd>
        </div>
      </dl>
    </section>
  );
}
