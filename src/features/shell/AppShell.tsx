import { useTranslation } from 'react-i18next'
import { Route, Routes } from 'react-router'
import HomePage from '../home/HomePage'
import LanguageToggle from './LanguageToggle'

export default function AppShell() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <span className="text-lg font-semibold">{t('appName')}</span>
        <LanguageToggle />
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 px-4 py-3 text-center text-sm text-slate-500">
        {t('tagline')}
      </footer>
    </div>
  )
}
