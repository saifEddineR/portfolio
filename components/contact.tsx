import { site } from "@/data/site";
import { formEndpoint, isTodo } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { ContactForm } from "./contact-form";
import { SmartLink, Text } from "./content";
import { Section } from "./section";

export function Contact() {
  const { email, github, linkedin } = site.links;

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-12 lg:grid-cols-9 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="max-w-[40ch] text-lg/relaxed">
            <Text>{site.contact.availability}</Text>
          </p>

          <p className="mt-8">
            {isTodo(email) ? (
              <Text>{email}</Text>
            ) : (
              <a href={`mailto:${email}`} className="link text-2xl font-semibold break-all">
                {email}
              </a>
            )}
          </p>

          <ul className="mt-8 space-y-3">
            <li>
              <SmartLink href={linkedin} todoLabel="LinkedIn URL" className="link inline-flex items-center gap-2.5" external>
                <LinkedInIcon className="size-[18px]" />
                LinkedIn
              </SmartLink>
            </li>
            <li>
              <SmartLink href={github} todoLabel="GitHub URL" className="link inline-flex items-center gap-2.5" external>
                <GitHubIcon className="size-[18px]" />
                GitHub
              </SmartLink>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          <ContactForm endpoint={formEndpoint} />
        </div>
      </div>
    </Section>
  );
}
