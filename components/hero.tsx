import { Download, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SmartLink, Text } from "./content";
import { TechIcon } from "./tech-icon";

const step = (n: number) => ({ "--step": n }) as CSSProperties;

/** The name, one masked span per letter, so each can rise into place (CSS only, no JS needed). */
function RisingName({ name }: { name: string }) {
  let index = 0;
  return name.split(" ").map((word, w) => (
    <span key={`${word}-${w}`}>
      {w > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {Array.from(word).map((letter) => (
          <span key={index} className="char">
            <span style={{ "--i": index++ } as CSSProperties}>{letter}</span>
          </span>
        ))}
      </span>
    </span>
  ));
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="top-title" className="page-x pt-14 pb-18 md:pt-20 lg:pt-24 lg:pb-24">
      <div data-hero-copy>
        <h1 id="top-title" aria-label={site.name} translate="no" className="hero-name max-w-[14ch]">
          <span aria-hidden="true">
            <RisingName name={site.name} />
          </span>
        </h1>

        <p className="hero-step mt-6 text-xl font-medium md:text-2xl" style={step(0)}>
          {site.role}
        </p>
        <p className="hero-step mt-3 max-w-[44ch] text-lg/relaxed text-muted md:text-xl/relaxed" style={step(1)}>
          <Text>{site.valueStatement}</Text>
        </p>

        {/* Main stack: recognisable at a glance, each logo labelled. */}
        <ul aria-label="Main stack" translate="no" className="mt-7 flex flex-wrap gap-2">
          {site.mainStack.map((name, i) => (
            <li key={name} className="stack-pill hero-step" style={step(2 + i * 0.35)}>
              <TechIcon name={name} className="size-[18px]" />
              {name}
            </li>
          ))}
        </ul>

        <div className="hero-step mt-9 flex flex-wrap items-center gap-3" style={step(4.5)}>
          <a href={site.cv} download className="btn btn-primary" data-magnetic>
            <Download className="size-[18px]" aria-hidden="true" />
            Download CV
          </a>
          <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
          <SmartLink href={site.links.github} todoLabel="GitHub URL" className="icon-btn" ariaLabel="GitHub" external magnetic>
            <GitHubIcon className="size-5" />
          </SmartLink>
          <SmartLink
            href={site.links.linkedin}
            todoLabel="LinkedIn URL"
            className="icon-btn"
            ariaLabel="LinkedIn"
            external
            magnetic
          >
            <LinkedInIcon className="size-5" />
          </SmartLink>
        </div>

        <dl className="hero-step mt-12 grid max-w-2xl gap-6 border-t border-line pt-6 sm:grid-cols-2" style={step(5.5)}>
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
      </div>
    </section>
  );
}
