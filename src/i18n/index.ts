import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ar from './locales/ar/translation'
import en from './locales/en/translation'

export type Language = 'en' | 'ar'

const STORAGE_KEY = 'pinguchess.lang'

function isLanguage(value: string | null): value is Language {
  return value === 'en' || value === 'ar'
}

export function applyDocumentLanguage(language: Language): void {
  document.documentElement.lang = language
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
}

const stored = localStorage.getItem(STORAGE_KEY)
const initialLanguage: Language = isLanguage(stored) ? stored : 'en'

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initialLanguage,
  fallbackLng: 'en',
  initAsync: false,
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (language) => {
  if (isLanguage(language)) {
    localStorage.setItem(STORAGE_KEY, language)
    applyDocumentLanguage(language)
  }
})

applyDocumentLanguage(initialLanguage)

export default i18n
