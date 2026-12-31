import { useTranslation } from 'react-i18next'

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t('home.heading')}</h1>
        <p className="mt-1 text-slate-600">{t('home.intro')}</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div
          dir="ltr"
          className="ltr-isolate flex aspect-square w-full max-w-lg items-center justify-center rounded-lg border-2 border-dashed border-slate-300 text-slate-400"
        >
          {t('home.boardPlaceholder')}
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-lg border border-slate-200 p-4">
            <h2 className="text-sm font-medium text-slate-500">{t('home.movesPlaceholder')}</h2>
            <p dir="ltr" className="ltr-isolate mt-2 font-mono text-sm">
              1. e4 e5 2. Nf3 Nc6
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <h2 className="text-sm font-medium text-slate-500">{t('home.evalPlaceholder')}</h2>
            <p dir="ltr" className="ltr-isolate mt-2 font-mono text-sm">
              +1.4
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
