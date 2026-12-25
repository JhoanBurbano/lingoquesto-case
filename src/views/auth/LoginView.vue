<template>
  <div
    class="min-h-screen bg-gradient-to-br from-[#F9F6FF] via-white to-[#E8F8F5] relative overflow-hidden"
  >
    <!-- Formas decorativas de marca, visibles pero detrás del contenido -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#967AFE]/15 blur-3xl"></div>
      <div
        class="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#48D19C]/15 blur-3xl"
      ></div>
      <div class="absolute top-16 right-[12%] w-10 h-6 bg-[#FFAF54]/50 rotate-12 rounded-sm"></div>
      <div class="absolute top-28 left-[10%] w-7 h-7 bg-[#48D19C]/45 rotate-45 rounded-sm"></div>
      <div
        class="absolute bottom-24 left-[16%] w-6 h-8 bg-[#9AD0F0]/60 -rotate-12 rounded-sm"
      ></div>
      <div class="absolute bottom-32 right-[18%] w-8 h-8 bg-[#967AFE]/35 rounded-full"></div>
    </div>

    <main class="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
      <div class="w-full max-w-md">
        <!-- Marca y propuesta de valor -->
        <div class="lq-rise text-center mb-6">
          <div class="flex justify-center mb-5">
            <LingoLogo :to="'/welcome'" class-name="w-16 h-16 shadow-lg rounded-[28%]" />
          </div>
          <h1 class="font-sat-bold text-3xl text-gray-900 mb-2">Inicia sesión en LingoQuesto</h1>
          <p class="text-gray-600">Práctica oral con un tutor de IA, retos y progreso visible.</p>
        </div>

        <!-- Camino principal para quien llega desde el portafolio -->
        <div
          class="lq-rise lq-rise-1 mb-4 rounded-2xl border-2 border-[#967AFE]/40 bg-white/90 p-4 sm:p-5 shadow-sm"
        >
          <p class="font-sat-bold text-gray-900">¿Vienes a ver el demo?</p>
          <p class="text-sm text-gray-600 mb-3">
            Entra sin registrarte. Verás la app por dentro con datos de ejemplo. Las cuentas reales
            están en pausa en esta versión de muestra.
          </p>
          <button
            type="button"
            :disabled="loading"
            class="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-medium border-2 border-[#967AFE] text-[#6b4fe0] bg-[#F4F0FF] hover:bg-[#967AFE] hover:text-white active:scale-[0.99] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            @click="handleDemo"
          >
            <Play class="w-4 h-4" aria-hidden="true" />
            Entrar al demo
          </button>
        </div>

        <!-- Formulario -->
        <div
          class="lq-rise lq-rise-2 bg-white rounded-2xl shadow-xl border border-purple-100 p-6 sm:p-8"
        >
          <form class="space-y-5" novalidate @submit.prevent="handleLogin">
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                Correo electrónico
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                required
                :disabled="loading"
                :aria-invalid="!!error"
                aria-describedby="login-error"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#967AFE] focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <div class="flex items-center justify-between mb-2">
                <label for="password" class="block text-sm font-medium text-gray-700">
                  Contraseña
                </label>
                <router-link
                  to="/auth/forgot-password"
                  class="text-sm text-[#6b4fe0] hover:text-[#4f37b8] transition-colors"
                >
                  ¿Olvidaste tu contraseña?
                </router-link>
              </div>
              <input
                id="password"
                v-model="form.password"
                type="password"
                autocomplete="current-password"
                required
                :disabled="loading"
                :aria-invalid="!!error"
                aria-describedby="login-error"
                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#967AFE] focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="••••••••"
              />
            </div>

            <div id="login-error" aria-live="polite">
              <div
                v-if="error"
                role="alert"
                class="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700"
              >
                {{ error }}
              </div>
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="w-full bg-gradient-to-r from-[#967AFE] to-[#7a5cf5] text-white py-3 px-6 rounded-xl font-medium hover:brightness-110 active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-[#967AFE]/25"
            >
              <span v-if="loading" class="flex items-center justify-center gap-3">
                <Loader2 class="w-5 h-5 animate-spin" aria-hidden="true" />
                Iniciando sesión...
              </span>
              <span v-else>Iniciar sesión</span>
            </button>
          </form>

          <p class="text-center text-gray-600 mt-6">
            ¿No tienes una cuenta?
            <router-link
              to="/auth/register"
              class="font-medium text-[#6b4fe0] hover:text-[#4f37b8] transition-colors"
            >
              Regístrate aquí
            </router-link>
          </p>
        </div>

        <div class="text-center mt-6">
          <router-link
            to="/welcome"
            class="inline-flex items-center justify-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft class="w-4 h-4" aria-hidden="true" />
            <span>Volver al inicio</span>
          </router-link>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { toast } from 'vue-sonner'
import { ArrowLeft, Loader2, Play } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import LingoLogo from '@/components/atoms/LingoLogo.vue'
import { trackEvent } from '@/lib/analytics'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref('')

const redirectTarget = () => {
  const r = route.query.redirect
  return typeof r === 'string' && r.startsWith('/') && !r.startsWith('/auth') ? r : '/dashboard'
}

const handleLogin = async () => {
  if (loading.value) return
  if (!form.email || !form.password) {
    error.value = 'Escribe tu correo y tu contraseña.'
    return
  }

  try {
    loading.value = true
    error.value = ''
    trackEvent('login_submit')

    const result = await authStore.signIn(form.email, form.password)

    if (result.success) {
      toast.success('¡Bienvenido de vuelta!')
      router.push(redirectTarget())
    } else {
      error.value = result.error || 'No pudimos iniciar sesión.'
      trackEvent('login_error')
    }
  } catch (err) {
    error.value = 'Ocurrió un error inesperado al iniciar sesión.'
    trackEvent('login_error')
    console.error('Login error:', err)
  } finally {
    loading.value = false
  }
}

const handleDemo = () => {
  authStore.enterDemo()
  trackEvent('demo_start', { from: 'login' })
  router.push(redirectTarget())
}

onMounted(() => {
  authStore.clearError()
})
</script>
