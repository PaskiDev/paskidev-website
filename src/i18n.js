import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from './i18n/en'
import { es } from './i18n/es'
import { ja } from './i18n/ja'
import { ca } from './i18n/ca'

const COOKIE_KEY = 'paskidev_lang'
const SUPPORTED = ['en', 'es', 'ja', 'ca']

const readCookie = (key) => {
  if (typeof document === 'undefined') return null
  const match = document.cookie.split('; ').find(c => c.startsWith(key + '='))
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null
}

const writeCookie = (key, value) => {
  if (typeof document === 'undefined') return
  // 1 year, root path, SameSite=Lax (no Secure flag so it works on localhost http)
  const maxAge = 60 * 60 * 24 * 365
  document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`
}

const detectLang = () => {
  const fromCookie = readCookie(COOKIE_KEY)
  if (fromCookie && SUPPORTED.includes(fromCookie)) return fromCookie
  if (typeof navigator !== 'undefined') {
    const nav = (navigator.language || 'en').toLowerCase().split('-')[0]
    if (SUPPORTED.includes(nav)) return nav
  }
  return 'en'
}

const initialLang = detectLang()

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      ja: { translation: ja },
      ca: { translation: ca }
    },
    lng: initialLang,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    returnObjects: true
  })

i18n.on('languageChanged', (lng) => {
  if (SUPPORTED.includes(lng)) writeCookie(COOKIE_KEY, lng)
})

export const SUPPORTED_LANGS = SUPPORTED
export default i18n
