import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const clarityScripts = () =>
  [...document.querySelectorAll('script')].filter((s) => s.src.includes('clarity.ms'))

describe('Clarity con consentimiento', () => {
  beforeEach(() => {
    vi.resetModules()
    localStorage.clear()
    document.head.innerHTML = ''
  })
  afterEach(() => vi.unstubAllEnvs())

  it('sin ID no carga aunque haya consentimiento', async () => {
    vi.stubEnv('VITE_CLARITY_ID', '')
    const a = await import('../lib/analytics')
    a.setConsent('granted')
    expect(clarityScripts()).toHaveLength(0)
  })

  it('con ID no carga hasta que la persona acepta', async () => {
    vi.stubEnv('VITE_CLARITY_ID', 'abc123')
    const a = await import('../lib/analytics')
    a.loadClarity()
    expect(clarityScripts()).toHaveLength(0)
    a.setConsent('denied')
    expect(clarityScripts()).toHaveLength(0)
    a.setConsent('granted')
    expect(clarityScripts()).toHaveLength(1)
    expect(clarityScripts()[0].src).toBe('https://www.clarity.ms/tag/abc123')
  })
})
