import { site } from "@/data/site";
import { Text } from "./content";
import { Section } from "./section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[62ch] space-y-5 text-lg/relaxed">
        {site.about.map((paragraph) => (
          <p key={paragraph} data-reveal>
            <Text>{paragraph}</Text>
          </p>
        ))}
      </div>
    </Section>
  );
}
