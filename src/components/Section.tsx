import type { ReactNode } from "react"

type SectionProps = {
  id: string
  eyebrow?: string
  title?: string
  children: ReactNode
  className?: string
}

export default function Section({ id, eyebrow, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      {(eyebrow || title) && (
        <div className="mb-12 md:mb-16">
          {eyebrow && (
            <p className="mb-3 font-mono text-sm font-medium tracking-widest text-accent uppercase">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
          )}
        </div>
      )}
      {children}
    </section>
  )
}
