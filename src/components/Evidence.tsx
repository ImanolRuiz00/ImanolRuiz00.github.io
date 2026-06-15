import { useContent } from '@/store/useLanguage'
import type { CaseStudy } from '@/types'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

const STEP_KEYS = ['context', 'analysis', 'decisions', 'execution'] as const

const STEP_LABELS: Record<'en' | 'es', Record<(typeof STEP_KEYS)[number], string>> = {
  en: { context: 'Context', analysis: 'Analysis', decisions: 'Decisions', execution: 'Execution' },
  es: { context: 'Contexto', analysis: 'Análisis', decisions: 'Decisiones', execution: 'Ejecución' },
}

export function Evidence() {
  const { t, lang } = useContent()
  const labels = STEP_LABELS[lang]

  return (
    <section id="evidence" className="border-t border-ink-700/40 py-20 sm:py-28">
      <div className="container-content">
        <SectionHeading eyebrow={t.evidence.eyebrow} title={t.evidence.title} lead={t.evidence.lead} />

        <div className="mt-14 space-y-6">
          {t.evidence.cases.map((c: CaseStudy, i) => (
            <Reveal key={c.id} as="article" delay={i * 90} className="card p-7 sm:p-9 hover:border-accent/40">
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                {/* Result first */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-px w-6 bg-accent" />
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                      {lang === 'en' ? 'Result' : 'Resultado'}
                    </span>
                  </div>
                  <p className="mt-4 font-serif text-2xl leading-snug text-white">{c.result}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.domains.map((d) => (
                      <li
                        key={d}
                        className="rounded-full border border-ink-600/70 bg-ink-800/60 px-3 py-1 font-mono text-xs text-slatehaze-300"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* The work behind it */}
                <div className="space-y-5">
                  {STEP_KEYS.map((key) => (
                    <div key={key} className="grid grid-cols-[7.5rem_1fr] gap-4">
                      <span className="pt-0.5 font-mono text-xs uppercase tracking-wider text-slatehaze-400">
                        {labels[key]}
                      </span>
                      <p className="text-sm leading-relaxed text-slatehaze-200">{c[key]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
