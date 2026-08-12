import { education } from "../data/portfolio"
import Section from "./Section"

export default function Education() {
  return (
    <Section id="education" eyebrow="04 — Education" title="My academic journey">
      <div className="relative border-l border-border pl-8 sm:pl-10">
        {education.map((item, index) => (
          <div key={item.institution} className={index === education.length - 1 ? "" : "mb-12"}>
            <span className="absolute -left-[7px] mt-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-accent bg-background" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-balance">{item.institution}</h3>
              <span className="font-mono text-sm text-muted">{item.period}</span>
            </div>
            <p className="mt-1 font-medium text-accent">{item.degree}</p>
            <p className="mt-1 text-sm text-muted">{item.details}</p>
            <ul className="mt-4 space-y-2">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
                  <span className="text-pretty">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
