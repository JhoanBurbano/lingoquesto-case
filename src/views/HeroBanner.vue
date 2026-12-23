<template>
  <div
    class="fixed inset-0 w-full h-full bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 overflow-x-hidden overflow-y-auto z-50"
  >
    <!-- Fondo animado -->
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <!-- Círculos flotantes -->
      <div
        v-motion
        :animate="{ y: [0, -20, 0], rotate: [0, 5, 0] }"
        :transition="{ duration: 6, repeat: Infinity, ease: 'easeInOut' }"
        class="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-500/20 rounded-full blur-xl"
      />
      <div
        v-motion
        :animate="{ y: [0, 30, 0], rotate: [0, -5, 0] }"
        :transition="{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }"
        class="absolute top-60 right-20 w-48 h-48 bg-gradient-to-r from-purple-400/20 to-indigo-500/20 rounded-full blur-xl"
      />
      <div
        v-motion
        :animate="{ y: [0, -40, 0], x: [0, 20, 0] }"
        :transition="{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }"
        class="absolute bottom-40 left-1/4 w-24 h-24 bg-gradient-to-r from-indigo-400/20 to-blue-500/20 rounded-full blur-xl"
      />

      <!-- Patrón decorativo -->
      <div class="absolute inset-0 opacity-5">
        <DecorativePattern />
      </div>
    </div>

    <!-- Contenido principal -->
    <main class="relative z-10 flex flex-col items-center min-h-full px-6 text-center">
      <div class="flex-1 flex flex-col items-center justify-center pt-10 pb-6">
        <!-- Personaje -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :enter="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.8 }"
          class="mb-4 sm:mb-6"
        >
          <div
            class="relative mb-2 sm:mb-4 scale-75 sm:scale-90 [@media(min-height:860px)]:scale-100"
          >
            <div
              v-motion
              :animate="{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }"
              :transition="{ duration: 4, repeat: Infinity, ease: 'easeInOut' }"
              class="relative"
            >
              <div
                class="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-3xl opacity-30 scale-150"
              ></div>
              <LingoCharacter size="xl" class="relative z-10" />
            </div>

            <!-- Iconos orbitando -->
            <div
              v-for="(feature, index) in features"
              :key="index"
              v-motion
              :animate="{
                rotate: [0, 360],
                scale: currentFeature === index ? [1, 1.2, 1] : 1,
              }"
              :transition="{
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                scale: { duration: 0.5 },
              }"
              class="absolute w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300"
              :class="
                currentFeature === index
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                  : ''
              "
              :style="orbStyle(index)"
            >
              <component :is="feature.icon" class="w-6 h-6" />
            </div>
          </div>
        </div>

        <!-- Marca / título -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :enter="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.8, delay: 0.2 }"
          class="mb-6"
        >
          <h1 class="text-5xl sm:text-7xl font-black text-gray-900 mb-4 leading-tight">
            <span
              class="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent"
              >LingoQuesto</span
            >
          </h1>
          <div class="flex items-center justify-center gap-2 mb-4">
            <Sparkles class="w-6 h-6 text-purple-500" />
            <p class="text-lg sm:text-2xl text-gray-700 font-medium">
              Tutor de IA para práctica oral
            </p>
            <Sparkles class="w-6 h-6 text-blue-500" />
          </div>
        </div>

        <!-- Feature dinámica -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 20 }"
          :enter="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.8, delay: 0.4 }"
          class="mb-8"
        >
          <Badge
            class="bg-white/80 text-purple-800 border border-purple-200 shadow-sm text-sm sm:text-base px-4 py-2 mb-2 pointer-events-none"
            aria-live="polite"
          >
            <Transition name="fade-slide-x" mode="out-in">
              <div :key="currentFeature" class="flex items-center gap-2">
                <component :is="features[currentFeature].icon" class="w-5 h-5" />
                {{ features[currentFeature].text }}
              </div>
            </Transition>
          </Badge>
        </div>

        <!-- Botones -->
        <div
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :enter="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.8, delay: 0.6 }"
          class="flex flex-col gap-6 items-center justify-center"
        >
          <GradientButton
            @click="onNavigateToDashboard"
            class="text-xl font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300"
            size="lg"
          >
            <span class="flex items-center gap-3">
              <Play class="w-6 h-6" aria-hidden="true" />
              Entrar al demo
            </span>
          </GradientButton>

          <p class="text-sm text-gray-600 -mt-3">Sin registro · datos de ejemplo</p>

          <div class="flex items-center gap-4 text-sm sm:text-base">
            <button
              type="button"
              class="font-semibold text-purple-700 hover:text-purple-900 underline-offset-4 hover:underline transition-colors"
              @click="onNavigateToSlides"
            >
              Ver el caso de estudio
            </button>
            <span class="text-gray-300" aria-hidden="true">|</span>
            <router-link
              to="/auth/login"
              class="font-medium text-gray-600 hover:text-gray-900 underline-offset-4 hover:underline transition-colors"
            >
              Iniciar sesión
            </router-link>
          </div>
        </div>
      </div>

      <!-- Info inferior -->
      <div
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :enter="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.8, delay: 0.8 }"
        class="w-full pb-6 text-center flex flex-col"
      >
        <p class="text-gray-600 text-base sm:text-lg mb-2">Caso de estudio · UX/UI y frontend</p>
        <div class="flex items-center justify-center gap-4 text-sm text-gray-500">
          <span>Vue 3 + TypeScript</span>
          <span>•</span>
          <span>Tailwind CSS v4</span>
          <span>•</span>
          <span>WCAG AA</span>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import GradientButton from '@/components/molecules/GradientButton.vue'
import Badge from '@/components/atoms/Badge.vue'
import LingoCharacter from '@/components/atoms/LingoCharacter.vue'
import DecorativePattern from '@/components/atoms/DecorativePattern.vue'
import { Play, Sparkles, MessageCircle, Users, BookOpen } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { trackEvent } from '@/lib/analytics'

const router = useRouter()

const authStore = useAuthStore()

// El demo abre la app por dentro sin registro, con datos de ejemplo
const onNavigateToDashboard = () => {
  authStore.enterDemo()
  trackEvent('demo_start', { from: 'welcome' })
  router.push('/dashboard')
}

const onNavigateToSlides = () => {
  authStore.enterDemo()
  trackEvent('case_study_open', { from: 'welcome' })
  router.push('/slides')
}

const features = [
  { icon: MessageCircle, text: 'Práctica oral con IA' },
  { icon: Users, text: 'Seguimiento de estudiantes' },
  { icon: BookOpen, text: 'Actividades personalizadas' },
] as const

const currentFeature = ref(0)
let timer: number | undefined

onMounted(() => {
  timer = window.setInterval(() => {
    currentFeature.value = (currentFeature.value + 1) % features.length
  }, 3000)
})

onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer)
})

function orbStyle(index: number) {
  const top = 50 + 35 * Math.sin((index * 120 * Math.PI) / 180)
  const left = 50 + 35 * Math.cos((index * 120 * Math.PI) / 180)
  return { top: top + '%', left: left + '%', transform: 'translate(-50%, -50%)' }
}
</script>

<style scoped>
.fade-slide-x-enter-active,
.fade-slide-x-leave-active {
  transition: all 0.25s ease;
}
.fade-slide-x-enter-from {
  opacity: 0;
  transform: translateX(12px);
}
.fade-slide-x-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}
</style>
