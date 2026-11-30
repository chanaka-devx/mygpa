interface LegalSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

interface LegalPageProps {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}

export function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <div className="mx-auto w-full max-w-4xl p-4 sm:p-6">
      <article className="m3-card p-6 sm:p-8">
        <header className="mb-8 border-b border-outline-variant pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            MCM GPA Tracker
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-on-surface">
            {title}
          </h1>
          <p className="mt-2 text-sm text-on-surface-variant">Last updated: {updated}</p>
        </header>

        <p className="mb-8 text-sm leading-relaxed text-on-surface-variant">{intro}</p>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold text-on-surface">{section.heading}</h2>
              <div className="mt-2 space-y-2">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-on-surface-variant">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.list && (
                <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm leading-relaxed text-on-surface-variant">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    </div>
  )
}
