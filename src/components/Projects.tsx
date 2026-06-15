import { useContent } from '@/store/useLanguage'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Projects() {
  const { t } = useContent()

  return (
    <section id="projects" className="border-t border-ink-700/40 py-20 sm:py-28">
      <div className="container-content">
        <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} lead={t.projects.lead} />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t.projects.items.map((p, i) => (
            <Reveal key={p.id} as="article" delay={i * 90} className="card group flex flex-col p-7 hover:border-accent/40">
              <p className="font-serif text-xl leading-snug text-white">{p.outcome}</p>
              <h3 className="mt-4 text-sm font-semibold uppercase tracking-wider text-accent">{p.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-slatehaze-300">{p.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.domains.map((d) => (
                  <li
                    key={d}
                    className="rounded-full border border-ink-600/70 bg-ink-800/60 px-3 py-1 font-mono text-xs text-slatehaze-300"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
