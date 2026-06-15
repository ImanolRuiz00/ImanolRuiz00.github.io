import { useEffect, useState } from 'react'
import { useContent } from '@/store/useLanguage'
import { profile } from '@/content/profile'
import { LanguageToggle } from './LanguageToggle'
import { cn } from '@/lib/cn'

export function Navbar() {
  const { t } = useContent()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#approach', label: t.nav.approach },
    { href: '#evidence', label: t.nav.evidence },
    { href: '#projects', label: t.nav.projects },
    { href: '#education', label: t.nav.education },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'border-b border-ink-700/60 bg-ink-950/80 backdrop-blur-md' : 'border-b border-transparent',
      )}
    >
      <nav className="container-content flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold text-white">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgba(94,176,201,0.8)]" />
          {profile.shortName}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-underline text-sm">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft sm:inline-block"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </header>
  )
}
