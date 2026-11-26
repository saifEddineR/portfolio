import { MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { isTodo } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { SmartLink, Text } from "./content";
import { Section } from "./section";

/** "https://www.linkedin.com/in/saif-romdhane" → "linkedin.com/in/saif-romdhane" */
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Detail({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="flex items-center gap-2 text-sm text-muted">
        <span className="text-accent" aria-hidden="true">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="mt-1.5 font-medium break-words">{children}</dd>
    </div>
  );
}

export function Contact() {
  const { email, github, linkedin, phone } = site.links;

  return (
    <Section id="contact" title="Contact">
      <div data-reveal>
        <p className="max-w-[46ch] text-lg/relaxed text-muted">
          <Text>{site.contact.availability}</Text>
        </p>
        <p className="mt-6">
          {isTodo(email) ? (
            <Text>{email}</Text>
          ) : (
            <a href={`mailto:${email}`} className="contact-email" data-magnetic>
              {email}
            </a>
          )}
        </p>
      </div>

      <dl data-reveal className="mt-14 flex flex-wrap gap-x-14 gap-y-8 border-t border-line pt-8">
        {phone && (
          <Detail label="Phone" icon={<Phone className="size-4" />}>
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className="link tabular-nums">
              {phone}
            </a>
          </Detail>
        )}
        <Detail label="LinkedIn" icon={<LinkedInIcon className="size-4" />}>
          <SmartLink href={linkedin} todoLabel="LinkedIn URL" className="link" external>
            {displayUrl(linkedin)}
          </SmartLink>
        </Detail>
        <Detail label="GitHub" icon={<GitHubIcon className="size-4" />}>
          <SmartLink href={github} todoLabel="GitHub URL" className="link" external>
            {displayUrl(github)}
          </SmartLink>
        </Detail>
        <Detail label="Based in" icon={<MapPin className="size-4" />}>
          {site.location.city}, {site.location.country}
        </Detail>
      </dl>
    </Section>
  );
}
