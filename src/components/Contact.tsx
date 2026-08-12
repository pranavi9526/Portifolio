import { profile } from "../data/portfolio"
import Section from "./Section"
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons"

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/johndoe",
    href: profile.github,
    Icon: GitHubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/johndoe",
    href: profile.linkedin,
    Icon: LinkedInIcon,
    external: true,
  },
]

export default function Contact() {
  return (
    <Section id="contact" eyebrow="05 — Contact" title="Let's build something together">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-lg leading-relaxed text-pretty">
            I&apos;m actively seeking software engineering internships and new-grad opportunities.
            Whether you have a role in mind or just want to connect, my inbox is always open.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <MailIcon className="h-4 w-4" />
            Say hello
          </a>
        </div>

        <ul className="grid gap-3">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-accent/40 hover:bg-surface-elevated"
              >
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block truncate font-medium text-foreground transition-colors group-hover:text-accent">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
