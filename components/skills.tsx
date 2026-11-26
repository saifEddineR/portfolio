import { site } from "@/data/site";
import { Text } from "./content";
import { Section } from "./section";
import { TechIcon } from "./tech-icon";

export function Skills() {
  const groups = site.skills.filter((group) => group.items.length > 0);

  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.name} data-reveal>
            <h3 className="text-base font-semibold">{group.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-2" translate="no">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  <TechIcon name={item} />
                  <Text>{item}</Text>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
