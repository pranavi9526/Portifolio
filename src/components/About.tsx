import { highlights, profile } from "../data/portfolio"
import Section from "./Section"
import { CheckIcon } from "./Icons"

export default function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="A bit about me">
      <div className="grid gap-12 md:grid-cols-5 md:gap-16">
        <div className="md:col-span-3">
          <p className="text-lg leading-relaxed text-pretty">
            I&apos;m a Computer Science Engineering student who fell in love with programming after
            writing my first line of code. Since then, I&apos;ve been building projects that blend
            solid engineering with thoughtful user experience.
          </p>
          <p className="mt-4 leading-relaxed text-muted text-pretty">
            I enjoy the full journey of software — designing data models, architecting APIs,
            crafting responsive interfaces, and shipping features that people actually use. Outside
            of class, you&apos;ll find me contributing to open source, competing in hackathons, and
            sharpening my problem-solving on coding platforms.
          </p>
          <p className="mt-4 leading-relaxed text-muted text-pretty">
            I&apos;m currently looking for an internship or new-grad role where I can learn from
            experienced engineers and contribute to products at scale.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h3 className="text-sm font-semibold tracking-wide text-muted uppercase">
              What I bring
            </h3>
            <ul className="mt-4 space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent/15 text-accent">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-block text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              Let&apos;s work together →
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
