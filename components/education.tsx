import { site } from "@/data/site";
import { Text } from "./content";
import { Section } from "./section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="max-w-[64ch] space-y-8">
        {site.education.map((entry, index) => (
          <li key={`${entry.title}-${index}`} data-reveal>
            {entry.start && (
              <p className="text-sm text-muted tabular-nums">
                <Text>{entry.start}</Text>
                {entry.end && (
                  <>
                    {" "}
                    – <Text>{entry.end}</Text>
                  </>
                )}
              </p>
            )}
            <h3 className="mt-1 text-xl/snug font-semibold">
              <Text>{entry.title}</Text>
            </h3>
            <p className="mt-0.5 text-muted">
              <span className="font-medium">
                <Text>{entry.school}</Text>
              </span>
              {entry.location && <>, {entry.location}</>}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
