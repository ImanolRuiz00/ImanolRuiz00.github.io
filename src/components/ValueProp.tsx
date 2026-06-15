import { useContent } from '@/store/useLanguage'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function ValueProp() {
  const { t } = useContent()

  return (
    <section id="approach" className="border-t border-ink-700/40 py-20 sm:py-28">
      <div className="container-content">
        <SectionHeading eyebrow={t.valueProp.eyebrow} title={t.valueProp.title} lead={t.valueProp.lead} />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-600/50 bg-ink-600/40 sm:grid-cols-2">
          {t.valueProp.items.map((item, i) => (
            <Reveal
              key={item.title}
              as="article"
              delay={i * 80}
              className="bg-ink-900/70 p-7 transition-colors hover:bg-ink-800/70"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-semibold">{item.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-slatehaze-300">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
