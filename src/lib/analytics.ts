import { track } from '@vercel/analytics'

/**
 * Eventos de producto. La lista y su significado están en docs/EVENTOS.md.
 * Vercel Analytics no usa cookies; Microsoft Clarity solo se carga con
 * consentimiento explícito y si existe VITE_CLARITY_ID.
 */
export type EventName =
  | 'demo_start'
  | 'case_study_open'
  | 'login_submit'
  | 'login_error'
  | 'signup_submit'
  | 'student_open'
  | 'oral_room_join'
  | 'oral_message_send'
  | 'support_contact'
  | 'logout'
  | 'consent_set'
  | 'page_not_found'

type Props = Record<string, string | number | boolean | null>

export function trackEvent(name: EventName, props?: Props) {
  try {
    track(name, props)
  } catch {
    // La medición nunca debe romper la interfaz
  }
}

// ---- Consentimiento y Microsoft Clarity ----

const CONSENT_KEY = 'lingoquesto_consent'
export type Consent = 'granted' | 'denied'

// Sin encadenamiento opcional: rolldown-vite compila `undefined?.trim()` sobre
// import.meta.env como `(void 0)()` y la app no arranca si la variable no existe.
const rawClarityId: unknown = import.meta.env.VITE_CLARITY_ID
export const clarityId = typeof rawClarityId === 'string' ? rawClarityId.trim() : ''

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function setConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    // sin almacenamiento: la decisión vale solo para esta visita
  }
  trackEvent('consent_set', { value })
  if (value === 'granted') loadClarity()
}

let clarityLoaded = false

/** Carga Clarity solo si hay ID y la persona aceptó. */
export function loadClarity() {
  if (clarityLoaded || !clarityId || getConsent() !== 'granted') return
  if (!/^[a-z0-9]+$/i.test(clarityId)) return
  clarityLoaded = true
  type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] }
  const w = window as unknown as { clarity?: ClarityFn }
  if (!w.clarity) {
    const fn: ClarityFn = (...args: unknown[]) => {
      ;(fn.q = fn.q || []).push(args)
    }
    w.clarity = fn
  }
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.clarity.ms/tag/${clarityId}`
  document.head.appendChild(s)
}
