import { skillCategories } from "../data/portfolio"
import Section from "./Section"

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02 — Skills" title="Technologies I work with">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 hover:bg-surface-elevated"
          >
            <h3 className="mb-4 font-mono text-sm font-semibold tracking-wide text-accent">
              {category.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-border bg-background px-2.5 py-1 text-sm text-foreground transition-colors group-hover:border-border"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
