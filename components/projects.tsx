import { ArrowUpRight, ImageIcon } from "lucide-react";
import Image from "next/image";
import { site, type Project } from "@/data/site";
import { GitHubIcon } from "./brand-icons";
import { SmartLink, Text } from "./content";
import { Section } from "./section";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
        {site.projects.map((project, index) => (
          <ProjectCard key={`${project.title}-${index}`} project={project} id={`project-${index + 1}`} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, id }: { project: Project; id: string }) {
  return (
    <article aria-labelledby={id} className="group flex flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-line bg-surface">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 100vw"
            className="object-cover object-top transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
            <ImageIcon className="size-6" aria-hidden="true" />
            <span className="todo">TODO: screenshot</span>
          </div>
        )}
      </div>

      <h3 id={id} className="mt-5 text-xl/snug font-semibold">
        <Text>{project.title}</Text>
      </h3>
      <p className="mt-2 text-muted">
        <Text>{project.summary}</Text>
      </p>

      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[0.9375rem]">
        <dt className="text-muted">Role</dt>
        <dd>
          <Text>{project.role}</Text>
        </dd>
        <dt className="text-muted">Outcome</dt>
        <dd>
          <Text>{project.outcome}</Text>
        </dd>
      </dl>

      {project.tags.length > 0 ? (
        <ul aria-label="Tech used" className="mt-4 flex flex-wrap gap-2" translate="no">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              <Text>{tag}</Text>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 font-medium">
        <SmartLink href={project.liveUrl} todoLabel="live demo URL" className="link inline-flex items-center gap-1" external>
          Live demo
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </SmartLink>
        <SmartLink href={project.repoUrl} todoLabel="GitHub repo URL" className="link inline-flex items-center gap-1.5" external>
          <GitHubIcon className="size-4" />
          GitHub
        </SmartLink>
      </div>
    </article>
  );
}
