import { profile, stats } from "../data/portfolio"
import { ArrowDownIcon, DownloadIcon, GitHubIcon, LinkedInIcon, LocationIcon, MailIcon } from "./Icons"

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* subtle grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pt-24 pb-16 sm:px-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for internships &amp; new-grad roles
          </span>
        </div>

        <h1
          className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-balance animate-fade-up sm:text-5xl md:text-6xl"
          style={{ animationDelay: "80ms" }}
        >
          Hi, I&apos;m {profile.name}. I build{" "}
          <span className="text-accent">reliable software</span> for the web.
        </h1>

        <p
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted text-pretty animate-fade-up sm:text-lg"
          style={{ animationDelay: "160ms" }}
        >
          {profile.role} &amp; {profile.tagline}. {profile.summary}
        </p>

        <div
          className="mt-6 flex items-center gap-2 text-sm text-muted animate-fade-up"
          style={{ animationDelay: "200ms" }}
        >
          <LocationIcon />
          {profile.location}
        </div>

        <div
          className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up"
          style={{ animationDelay: "240ms" }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            View My Work
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-elevated"
          >
            <DownloadIcon />
            Download Resume
          </a>
          <div className="ml-1 flex items-center gap-1">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-md p-2.5 text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <MailIcon />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-md p-2.5 text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <GitHubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-md p-2.5 text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <dl
          className="mt-16 grid max-w-lg grid-cols-3 gap-6 animate-fade-up"
          style={{ animationDelay: "320ms" }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-2xl font-bold sm:text-3xl">{stat.value}</dd>
              <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-foreground md:block"
      >
        <span className="inline-block" style={{ animation: "float 2.5s ease-in-out infinite" }}>
          <ArrowDownIcon />
        </span>
      </a>
    </section>
  )
}
