import { site } from "@/data/site";
import { Text } from "./content";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {/* The wrapper's left border is the track; the accent line draws down over it as you scroll (MotionRoot). */}
      <div className="relative ml-1 max-w-[64ch] border-l border-line">
        <span
          aria-hidden="true"
          data-timeline-line
          className="absolute top-0 bottom-0 -left-px w-px origin-top bg-accent"
        />
        <ol className="space-y-12">
          {site.experience.map((job, index) => (
            <li key={`${job.company}-${index}`} data-reveal className="relative pl-8">
              <span
                aria-hidden="true"
                className="absolute top-[0.45rem] -left-[5px] size-[9px] rounded-full bg-accent ring-4 ring-bg"
              />
              <p className="text-sm text-muted tabular-nums">
                <Text>{job.start}</Text> – <Text>{job.end}</Text>
              </p>
              <h3 className="mt-1 text-xl/snug font-semibold">
                <Text>{job.title}</Text>
              </h3>
              <p className="mt-0.5 text-muted">
                <span className="font-medium">
                  <Text>{job.company}</Text>
                </span>
                {job.location && <>, {job.location}</>}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-field">
                {job.bullets.map((bullet, i) => (
                  <li key={i}>
                    <Text>{bullet}</Text>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
