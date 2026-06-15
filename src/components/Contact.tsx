import { useState, type FormEvent } from 'react'
import { useContent } from '@/store/useLanguage'
import { profile } from '@/content/profile'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Contact() {
  const { t } = useContent()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  // Low-friction submission: open the visitor's mail client pre-filled.
  // Integration point for EmailJS / Formspree if server-less sending is wanted later.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[${profile.shortName}] ${name || 'New message'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const fieldClass =
    'w-full rounded-xl border border-ink-600/70 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-slatehaze-400 outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent'

  return (
    <section id="contact" className="border-t border-ink-700/40 py-20 sm:py-28">
      <div className="container-content grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} lead={t.contact.lead} />

        <Reveal delay={120}>
          <form onSubmit={handleSubmit} className="card p-7 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-slatehaze-400">
                  {t.contact.nameLabel}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className={fieldClass}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-slatehaze-400">
                  {t.contact.emailLabel}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.emailPlaceholder}
                  className={fieldClass}
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-slatehaze-400">
                {t.contact.messageLabel}
              </span>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className={`${fieldClass} resize-y`}
              />
            </label>

            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-soft sm:w-auto"
            >
              {t.contact.submit}
            </button>

            <p className="mt-6 text-sm text-slatehaze-400">
              {t.contact.directLine}{' '}
              <a href={`mailto:${profile.email}`} className="link-underline text-slatehaze-200">
                {profile.email}
              </a>
              {'  ·  '}
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-slatehaze-200"
              >
                LinkedIn
              </a>
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
