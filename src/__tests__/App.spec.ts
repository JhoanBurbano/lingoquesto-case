import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

// Sin backend: la sesión de Supabase siempre está vacía
vi.mock('../lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(async () => ({ data: { session: null }, error: null })),
      signOut: vi.fn(async () => ({ error: null })),
    },
  },
}))

const setup = async () => {
  vi.resetModules()
  setActivePinia(createPinia())
  const { default: router } = await import('../router')
  const { useAuthStore } = await import('../stores/auth')
  const auth = useAuthStore()
  await auth.initializeAuth()
  return { router, auth }
}

describe('Entrada y modo demo', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.replaceState({}, '', '/')
  })

  it('«/» abre la bienvenida, no el login', async () => {
    const { router } = await setup()
    await router.push('/')
    expect(router.currentRoute.value.path).toBe('/welcome')
  })

  it('una ruta interna sin sesión lleva al login con la ruta de vuelta', async () => {
    const { router } = await setup()
    await router.push('/dashboard')
    expect(router.currentRoute.value.path).toBe('/auth/login')
    expect(router.currentRoute.value.query.redirect).toBe('/dashboard')
  })

  it('/demo entra sin registro y abre el panel con datos de ejemplo', async () => {
    const { router, auth } = await setup()
    await router.push('/demo')
    expect(router.currentRoute.value.path).toBe('/dashboard')
    expect(auth.isDemo).toBe(true)
    expect(auth.isAuthenticated).toBe(true)
    expect(auth.userRole).toBe('teacher')
  })

  it('el demo se recuerda al recargar', async () => {
    localStorage.setItem('lingoquesto_demo', '1')
    const { auth } = await setup()
    expect(auth.isDemo).toBe(true)
  })

  it('una ruta desconocida muestra la 404 propia sin pedir sesión', async () => {
    const { router } = await setup()
    await router.push('/no-existe')
    expect(router.currentRoute.value.name).toBe('not-found')
    expect(router.currentRoute.value.path).toBe('/no-existe')
  })

  it('privacidad y condiciones son públicas', async () => {
    const { router } = await setup()
    await router.push('/privacidad')
    expect(router.currentRoute.value.path).toBe('/privacidad')
    await router.push('/terminos')
    expect(router.currentRoute.value.path).toBe('/terminos')
  })
})
