import { projects } from "../data/portfolio"
import Section from "./Section"
import { ExternalIcon, GitHubIcon } from "./Icons"

export default function Projects() {
  return (
    <Section id="projects" eyebrow="03 — Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-black/30"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold leading-snug text-balance transition-colors group-hover:text-accent">
                {project.title}
              </h3>
              <div className="flex flex-none items-center gap-1">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="rounded-md p-2 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  <GitHubIcon />
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="rounded-md p-2 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                >
                  <ExternalIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted text-pretty">
              {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                Code
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent"
              >
                <ExternalIcon />
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
