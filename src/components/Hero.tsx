import { useContent } from '@/store/useLanguage'
import { DisciplineNetwork } from './DisciplineNetwork'
import { profile } from '@/content/profile'
import portrait from '@/assets/imanol-portrait.png'

export function Hero() {
  const { t } = useContent()

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="container-content grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slatehaze-300">
            {t.hero.subhead}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft"
            >
              {t.hero.cta}
            </a>
            <a href="#approach" className="link-underline text-sm font-medium">
              {t.hero.secondaryCta}
              <span aria-hidden>→</span>
            </a>
          </div>

          {/* Portrait: present but secondary (PRD §8.1) — sits below the hero
              header, never over the primary visual. */}
          <div className="mt-10 border-t border-ink-700/40 pt-8">
            <img
              src={portrait}
              alt={profile.shortName}
              loading="lazy"
              decoding="async"
              className="h-32 w-32 rounded-full border border-accent/30 object-cover object-top opacity-90 grayscale-[30%] transition-all duration-500 hover:grayscale-0 hover:opacity-100 sm:h-36 sm:w-36"
            />
          </div>
        </div>

        <div
          className="relative mx-auto aspect-square w-full max-w-md animate-fade-in"
          style={{ animationDelay: '200ms' }}
        >
          <DisciplineNetwork labels={t.disciplines} />
        </div>
      </div>
    </section>
  )
}
