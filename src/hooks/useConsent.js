import { useEffect, useState } from 'react'

const COOKIE_KEY = 'paskidev_consent'
export const CONSENT_ACCEPTED = 'accepted'
export const CONSENT_REJECTED = 'rejected'

const readCookie = (key) => {
  if (typeof document === 'undefined') return null
  const match = document.cookie.split('; ').find(c => c.startsWith(key + '='))
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null
}

const writeCookie = (key, value) => {
  if (typeof document === 'undefined') return
  const maxAge = 60 * 60 * 24 * 365 // 1 year
  document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`
}

const deleteCookie = (key) => {
  if (typeof document === 'undefined') return
  document.cookie = `${key}=; path=/; max-age=0; SameSite=Lax`
}

// Best-effort cleanup of GA cookies (set by gtag) when user revokes consent
const clearAnalyticsCookies = () => {
  if (typeof document === 'undefined') return
  const all = document.cookie.split('; ')
  for (const part of all) {
    const name = part.split('=')[0]
    if (!name) continue
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat') {
      // Drop both with leading-dot host (GA default) and current host
      const host = window.location.hostname
      document.cookie = `${name}=; path=/; max-age=0; domain=.${host}`
      document.cookie = `${name}=; path=/; max-age=0; domain=${host}`
      document.cookie = `${name}=; path=/; max-age=0`
    }
  }
}

const CONSENT_EVENT = 'paskidev:consent-changed'

export const useConsent = () => {
  const [status, setStatus] = useState(() => readCookie(COOKIE_KEY))

  useEffect(() => {
    const handler = () => setStatus(readCookie(COOKIE_KEY))
    window.addEventListener(CONSENT_EVENT, handler)
    return () => window.removeEventListener(CONSENT_EVENT, handler)
  }, [])

  const accept = () => {
    writeCookie(COOKIE_KEY, CONSENT_ACCEPTED)
    setStatus(CONSENT_ACCEPTED)
    window.dispatchEvent(new Event(CONSENT_EVENT))
  }

  const reject = () => {
    writeCookie(COOKIE_KEY, CONSENT_REJECTED)
    clearAnalyticsCookies()
    setStatus(CONSENT_REJECTED)
    window.dispatchEvent(new Event(CONSENT_EVENT))
  }

  const reset = () => {
    deleteCookie(COOKIE_KEY)
    clearAnalyticsCookies()
    setStatus(null)
    window.dispatchEvent(new Event(CONSENT_EVENT))
  }

  return { status, accept, reject, reset }
}
