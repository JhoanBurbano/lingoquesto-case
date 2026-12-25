import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { authGuard } from './guards'
import { useAuthStore } from '../stores/auth'
import { trackEvent } from '../lib/analytics'

const TeacherDashboard = () => import('../views/TeacherDashboard.vue')
const SlidesView = () => import('../views/Slides.vue')
const CaseStudyView = () => import('../views/CaseStudyView.vue')
const OralPractice = () => import('../views/OralPractice.vue')
const ComingSoon = () => import('../views/ComingSoon.vue')
const HeroBanner = () => import('../views/HeroBanner.vue')
const Achievements = () => import('../views/Achievements.vue')
const VoiceChatView = () => import('../views/VoiceChatView.vue')

// Auth views
const LoginView = () => import('../views/auth/LoginView.vue')
const RegisterView = () => import('../views/auth/RegisterView.vue')
const ForgotPasswordView = () => import('../views/auth/ForgotPasswordView.vue')
const ResetPasswordView = () => import('../views/auth/ResetPasswordView.vue')
const AuthCallbackView = () => import('../views/auth/AuthCallbackView.vue')

const routes: RouteRecordRaw[] = [
  // Public routes
  {
    path: '/',
    redirect: '/welcome',
  },
  {
    path: '/welcome',
    component: HeroBanner,
    meta: {
      title: 'Bienvenida',
      requiresAuth: false,
    },
  },
  {
    // Entrada al demo: abre la app por dentro con datos inventados, sin registro
    path: '/demo',
    component: HeroBanner,
    meta: { title: 'Demo', requiresAuth: false },
    beforeEnter: (to) => {
      useAuthStore().enterDemo()
      trackEvent('demo_start', { from: 'link' })
      const { to: target, ...query } = to.query
      const path =
        typeof target === 'string' && target.startsWith('/') && !target.startsWith('//')
          ? target
          : '/dashboard'
      // Se conservan los demás parámetros (p. ej. ?demo para grabar sin aviso)
      return { path, query }
    },
  },
  {
    path: '/support',
    component: () => import('../views/SupportContact.vue'),
    meta: {
      title: 'Soporte',
      requiresAuth: false,
    },
  },

  // Auth routes
  {
    path: '/auth/login',
    component: LoginView,
    meta: {
      title: 'Iniciar sesión',
      requiresAuth: false,
    },
  },
  {
    path: '/auth/register',
    component: RegisterView,
    meta: {
      title: 'Registrarse',
      requiresAuth: false,
    },
  },
  {
    path: '/auth/forgot-password',
    component: ForgotPasswordView,
    meta: {
      title: 'Recuperar contraseña',
      requiresAuth: false,
    },
  },
  {
    path: '/auth/reset-password',
    component: ResetPasswordView,
    meta: {
      title: 'Restablecer contraseña',
      requiresAuth: false,
    },
  },
  {
    path: '/auth/callback',
    component: AuthCallbackView,
    meta: {
      title: 'Autenticando...',
      requiresAuth: false,
    },
  },

  // Protected routes - require authentication
  {
    path: '/dashboard',
    component: TeacherDashboard,
    meta: {
      title: 'Panel del profesor',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
    },
  },
  {
    path: '/slides',
    component: SlidesView,
    meta: {
      title: 'Caso de estudio',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
    },
  },
  {
    path: '/achievements',
    component: Achievements,
    meta: {
      title: 'Logros',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
    },
  },
  {
    path: '/students',
    component: ComingSoon,
    meta: {
      title: 'Gestión de estudiantes',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
      sectionName: 'Gestión de estudiantes',
      description:
        'Un sistema completo para administrar la información de tus estudiantes, su progreso y actividades de manera eficiente.',
    },
  },
  {
    path: '/activities',
    component: ComingSoon,
    meta: {
      title: 'Biblioteca de actividades',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
      sectionName: 'Biblioteca de actividades',
      description:
        'Crea, organiza y asigna actividades personalizadas para potenciar el aprendizaje de tus estudiantes.',
    },
  },
  {
    path: '/reports',
    component: ComingSoon,
    meta: {
      title: 'Reportes avanzados',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
      sectionName: 'Reportes avanzados',
      description:
        'Genera reportes detallados sobre el progreso, participación y rendimiento de tus estudiantes.',
    },
  },
  {
    path: '/progress',
    component: ComingSoon,
    meta: {
      title: 'Seguimiento de progreso',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
      sectionName: 'Seguimiento de progreso',
      description: 'Monitorea el avance individual y grupal con análisis y visualizaciones.',
    },
  },
  {
    path: '/calendar',
    component: ComingSoon,
    meta: {
      title: 'Calendario académico',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
      sectionName: 'Calendario académico',
      description: 'Organiza clases, tareas y eventos importantes en un calendario inteligente.',
    },
  },
  {
    path: '/notifications',
    component: ComingSoon,
    meta: {
      title: 'Centro de notificaciones',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
      sectionName: 'Centro de notificaciones',
      description: 'Mantente al día con actividades, mensajes y actualizaciones.',
    },
  },
  {
    path: '/settings',
    component: ComingSoon,
    meta: {
      title: 'Configuración avanzada',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
      sectionName: 'Configuración avanzada',
      description: 'Personaliza tu experiencia con opciones detalladas del sistema.',
    },
  },
  {
    path: '/oral-practice',
    component: OralPractice,
    meta: {
      title: 'Práctica oral',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
    },
  },
  {
    path: '/case-study',
    component: CaseStudyView,
    meta: {
      title: 'Caso de estudio',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
    },
  },
  {
    path: '/voice-chat',
    component: VoiceChatView,
    meta: {
      title: 'Chat de voz',
      requiresAuth: true,
      allowedRoles: ['teacher', 'student', 'admin'],
    },
  },

  // Legal mínimo
  {
    path: '/privacidad',
    component: () => import('../views/legal/PrivacyView.vue'),
    meta: { title: 'Privacidad', requiresAuth: false },
  },
  {
    path: '/terminos',
    component: () => import('../views/legal/TermsView.vue'),
    meta: { title: 'Condiciones de uso', requiresAuth: false },
  },

  // 404 propia: antes cualquier ruta desconocida mandaba al panel (o al login)
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: { title: 'Página no encontrada', requiresAuth: false },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Apply authentication guard to all routes
router.beforeEach(authGuard)

router.afterEach((to) => {
  const section = (to.meta?.title as string) || (to.meta?.sectionName as string)
  document.title = section
    ? `${section} · LingoQuesto`
    : 'LingoQuesto · Tutor de IA para práctica oral'
})

export default router
