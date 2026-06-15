import { useContent } from '@/store/useLanguage'
import { profile } from '@/content/profile'

export function Footer() {
  const { t } = useContent()

  return (
    <footer className="border-t border-ink-700/40 py-12">
      <div className="container-content flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md font-serif text-base italic text-slatehaze-300">{t.footer.tagline}</p>
        <div className="text-sm text-slatehaze-400">
          <p className="font-medium text-slatehaze-200">{profile.shortName}</p>
          <p className="mt-1">{profile.location}</p>
          <p className="mt-1">
            © {profile.shortName}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
