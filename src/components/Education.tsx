import { useContent } from '@/store/useLanguage'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Education() {
  const { t } = useContent()
  const e = t.education

  return (
    <section id="education" className="border-t border-ink-700/40 py-20 sm:py-28">
      <div className="container-content">
        <SectionHeading eyebrow={e.eyebrow} title={e.title} lead={e.lead} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Degrees */}
          <ol className="relative space-y-8 border-l border-ink-600/60 pl-8">
            {e.items.map((item, i) => (
              <Reveal key={item.id} as="li" delay={i * 90} className="relative">
                <span className="absolute -left-[2.05rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink-950" />
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{item.period}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.degree}</h3>
                <p className="mt-1 text-sm text-slatehaze-300">{item.institution}</p>
                {item.detail && (
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slatehaze-400">{item.detail}</p>
                )}
              </Reveal>
            ))}
          </ol>

          {/* Languages + certifications */}
          <div className="space-y-6">
            <Reveal as="article" className="card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">{e.languagesLabel}</h3>
              <ul className="mt-4 space-y-2">
                {e.languages.map((l) => (
                  <li key={l} className="text-sm text-slatehaze-200">
                    {l}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="article" delay={90} className="card p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                {e.certificationsLabel}
              </h3>
              <ul className="mt-4 space-y-2">
                {e.certifications.map((c) => (
                  <li key={c} className="text-sm text-slatehaze-200">
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
