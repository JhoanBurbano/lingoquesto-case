import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '../stores/auth'

// Rutas que no requieren sesión
export const PUBLIC_ROUTES = [
  '/welcome',
  '/demo',
  '/support',
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/callback',
  '/privacidad',
  '/terminos',
]

/** Pública si está en la lista o si la ruta lo declara (p. ej. la página 404). */
export function isPublicPath(path: string, meta?: { requiresAuth?: unknown }) {
  return PUBLIC_ROUTES.includes(path) || meta?.requiresAuth === false
}

export interface RouteMeta {
  requiresAuth?: boolean
  allowedRoles?: ('teacher' | 'student' | 'admin')[]
}

export const authGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore()

  // Wait for auth store to initialize
  if (!authStore.initialized) {
    await new Promise<void>((resolve) => {
      const unwatch = authStore.$subscribe((_mutation, state) => {
        if (state.initialized) {
          unwatch()
          resolve()
        }
      })
    })
  }

  // Check if the target route is public
  const isPublicRoute = isPublicPath(to.path, to.meta)

  // Check if user is authenticated
  const isAuthenticated = authStore.isAuthenticated

  // If user is authenticated and trying to access auth pages, redirect to dashboard
  if (isAuthenticated && to.path.startsWith('/auth/')) {
    next('/dashboard')
    return
  }

  // If user is not authenticated and trying to access protected route
  if (!isAuthenticated && !isPublicRoute) {
    // Store the intended destination for after login
    next({
      path: '/auth/login',
      query: { redirect: to.fullPath },
    })
    return
  }

  // If user is authenticated and accessing protected route, check roles
  if (isAuthenticated && to.meta.requiresAuth) {
    const allowedRoles = to.meta.allowedRoles as string[] | undefined

    if (allowedRoles && allowedRoles.length > 0) {
      const userRole = authStore.userRole

      if (!allowedRoles.includes(userRole)) {
        next('/dashboard')
        return
      }
    }
  }

  // Allow navigation
  next()
}

// Specific guards for single role checks
export const teacherOnlyGuard = (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore()

  if (!authStore.isTeacher) {
    next('/dashboard')
    return
  }

  next()
}

export const studentOnlyGuard = (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore()

  if (!authStore.isStudent) {
    next('/dashboard')
    return
  }

  next()
}

export const adminOnlyGuard = (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore()

  if (!authStore.isAdmin) {
    next('/dashboard')
    return
  }

  next()
}
