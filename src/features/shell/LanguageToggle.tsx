import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const next = i18n.language === 'ar' ? 'en' : 'ar'

  return (
    <button
      type="button"
      aria-label={t('language.label')}
      onClick={() => void i18n.changeLanguage(next)}
      className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
    >
      <Languages className="size-4" aria-hidden="true" />
      {t('language.switchTo')}
    </button>
  )
}
