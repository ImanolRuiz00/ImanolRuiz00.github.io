import { useLanguage } from '@/store/useLanguage'
import { cn } from '@/lib/cn'

/** Compact EN / ES switch. */
export function LanguageToggle() {
  const lang = useLanguage((s) => s.lang)
  const setLang = useLanguage((s) => s.setLang)

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-ink-600/70 bg-ink-800/50 p-0.5 font-mono text-xs"
    >
      {(['en', 'es'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(
            'rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors',
            lang === code ? 'bg-accent text-ink-950' : 'text-slatehaze-400 hover:text-white',
          )}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
