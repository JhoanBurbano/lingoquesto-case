<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import LingoSidebar from '@/components/LingoSidebar.vue'
import { RouterView, useRoute } from 'vue-router'
import LingoLogo from '@/components/atoms/LingoLogo.vue'
import { trackEvent } from '@/lib/analytics'
import { provideSidebar } from '@/composables/useSidebar'
import { useAuthStore } from '@/stores/auth'

import { Menu, X, ChevronRight, ChevronLeft, LogOut, User } from 'lucide-vue-next'
import Button from '@/components/atoms/Button.vue'

const authStore = useAuthStore()
const route = useRoute()

// Título de la sección actual, tomado de la ruta
const pageTitle = computed(
  () => (route.meta?.title as string) || (route.meta?.sectionName as string) || 'LingoQuesto',
)

const roleLabels: Record<string, string> = {
  teacher: 'Profesor/a',
  student: 'Estudiante',
  admin: 'Administración',
}
const roleLabel = computed(() => roleLabels[authStore.userRole] ?? authStore.userRole)

const isCollapsed = ref(false)
const currentSection = ref('dashboard')
const isMobileSidebarOpen = ref(false)

// Detección de móvil, reactiva al cambiar el tamaño de la ventana
const viewportWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)
const onResize = () => (viewportWidth.value = window.innerWidth)
const isMobileWorking = computed(() => viewportWidth.value < 768)

// Provide sidebar context for all routed views
const sidebar = provideSidebar({ initialSection: currentSection.value })

// Sidebar toggle functions
function handleToggle() {
  if (isMobileWorking.value) {
    isMobileSidebarOpen.value = !isMobileSidebarOpen.value
  } else {
    isCollapsed.value = !isCollapsed.value
  }
}

// Mobile specific toggle function
function handleMobileToggle() {
  isMobileSidebarOpen.value = !isMobileSidebarOpen.value
}

function handleSectionChange(section: string) {
  currentSection.value = section
  // Keep provider state in sync
  sidebar.setCurrentSection(section)

  // Close mobile sidebar after navigation
  if (isMobileWorking.value) {
    isMobileSidebarOpen.value = false
  }
}

// Handle logout
async function handleLogout() {
  trackEvent('logout', { demo: authStore.isDemo })
  try {
    await authStore.signOut()
    // Router will automatically redirect to login due to auth guard
  } catch (error) {
    console.error('Logout error:', error)
  }
}

// Close mobile sidebar when clicking outside
function handleOutsideClick(event: Event) {
  const target = event.target as HTMLElement

  // Don't close if clicking on mobile header or toggle button
  if (target.closest('.mobile-header') || target.closest('button')) {
    return
  }

  if (
    isMobileWorking.value &&
    isMobileSidebarOpen.value &&
    !target.closest('.sidebar-mobile-overlay')
  ) {
    isMobileSidebarOpen.value = false
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  window.addEventListener('resize', onResize, { passive: true })
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick)
  window.removeEventListener('resize', onResize)
})

// Computed classes
const sidebarClasses = computed(() => {
  // En desktop, el sidebar está en el flujo normal del layout
  // Con animación para ocultarse al cambiar a mobile
  if (isMobileWorking.value) {
    return 'w-0 opacity-0 pointer-events-none'
  }
  return isCollapsed.value ? 'w-20' : 'w-80'
})

const layoutClasses = computed(() => {
  // Layout base que funciona para todos los dispositivos
  return 'min-h-screen flex bg-background text-foreground relative'
})

// Watch for mobile changes to animate sidebar
watch(isMobileWorking, (newIsMobile) => {
  if (newIsMobile) {
    // Cuando cambia a mobile, cerrar sidebar desktop
    isCollapsed.value = false
  }
})
</script>

<template>
  <div :class="layoutClasses">
    <!-- Mobile overlay for smooth animation -->
    <div
      v-if="isMobileWorking && authStore.isAuthenticated"
      class="fixed inset-0 bg-black/50 z-40 lg:hidden transition-all duration-300 ease-out pointer-events-none"
      :class="isMobileSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0'"
      @click="isMobileSidebarOpen = false"
    />

    <!-- Sidebar - Solo mostrar si está autenticado -->
    <aside
      v-if="!isMobileWorking && authStore.isAuthenticated"
      :class="[
        'sidebar-container transition-all duration-500 ease-in-out border-r border-border bg-sidebar text-sidebar-foreground relative',
        sidebarClasses,
      ]"
    >
      <LingoSidebar
        :is-collapsed="isCollapsed"
        :current-section="currentSection"
        :is-mobile="isMobileWorking"
        @toggle="handleToggle"
        @section-change="handleSectionChange"
      />

      <!-- Floating Toggle Button (Desktop only) -->
      <div v-if="!isMobileWorking" class="absolute -right-0 top-10 z-50">
        <Button variant="default" size="sm" @click="handleToggle" class="sidebar-toggle-floating">
          <ChevronRight v-if="isCollapsed" class="w-4 h-4" />
          <ChevronLeft v-else class="w-4 h-4" />
        </Button>
      </div>
    </aside>

    <!-- Mobile Sidebar - Solo mostrar si está autenticado -->
    <aside
      v-if="isMobileWorking && authStore.isAuthenticated"
      :class="[
        'fixed inset-y-0 left-0 z-50 w-80 border-r border-gray-200 bg-white sidebar-mobile-overlay shadow-2xl',
        isMobileSidebarOpen
          ? 'transform translate-x-0 opacity-100'
          : 'transform -translate-x-full opacity-0',
      ]"
      style="transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
    >
      <LingoSidebar
        :is-collapsed="false"
        :current-section="currentSection"
        :is-mobile="true"
        @toggle="handleMobileToggle"
        @section-change="handleSectionChange"
      />
    </aside>

    <!-- Main content -->
    <main :class="['overflow-auto h-screen', isMobileWorking ? 'main-mobile' : 'main-desktop']">
      <!-- Mobile header with toggle button - Solo mostrar si está autenticado -->
      <div
        v-if="isMobileWorking && authStore.isAuthenticated"
        class="mobile-header sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-3 lg:hidden"
      >
        <div class="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            @click="handleMobileToggle"
            class="p-2 hover:bg-[#967AFE]/10 text-gray-600 hover:text-[#967AFE]"
          >
            <Menu v-if="!isMobileSidebarOpen" class="w-5 h-5" />
            <X v-else class="w-5 h-5" />
          </Button>

          <div class="flex items-center gap-2">
            <LingoLogo class-name="w-8 h-8" />
            <span class="font-semibold text-gray-900">LingoQuesto</span>
            <span
              v-if="authStore.isDemo"
              class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800"
              >Demo</span
            >
          </div>

          <!-- User Menu (Mobile) - Solo mostrar si está autenticado -->
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <User class="w-4 h-4" aria-hidden="true" />
              <span class="hidden sm:inline">{{ authStore.displayName }}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              @click="handleLogout"
              class="p-2 hover:bg-red-50 text-gray-600 hover:text-red-600"
              title="Cerrar sesión"
              aria-label="Cerrar sesión"
            >
              <LogOut class="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <!-- Desktop Header with User Info - Solo mostrar si está autenticado -->
      <div
        v-if="!isMobileWorking && authStore.isAuthenticated"
        class="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <p class="text-xl font-semibold text-gray-900">{{ pageTitle }}</p>
            <span
              v-if="authStore.isDemo"
              class="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-100 text-amber-800"
              title="Sesión de demostración: los datos son de ejemplo"
              >Demo · datos de ejemplo</span
            >
          </div>

          <!-- User Menu (Desktop) - Solo mostrar si está autenticado -->
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-3 text-sm text-gray-600">
              <div
                class="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center"
              >
                <span class="text-white font-bold text-xs">{{
                  authStore.displayName.charAt(0).toUpperCase()
                }}</span>
              </div>
              <div class="hidden md:block">
                <p class="font-medium text-gray-900">{{ authStore.displayName }}</p>
                <p class="text-xs text-gray-500">{{ roleLabel }}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              @click="handleLogout"
              class="flex items-center gap-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
            >
              <LogOut class="w-4 h-4" />
              <span class="hidden lg:inline">Cerrar sesión</span>
            </Button>
          </div>
        </div>
      </div>

      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.sidebar-container {
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

@media (min-width: 1024px) {
  .sidebar-container {
    box-shadow: none;
  }
}

/* Mobile Sidebar Animations */
.sidebar-mobile-overlay {
  will-change: transform, opacity;
  backface-visibility: hidden;
  transform-style: preserve-3d;
}

/* Enhanced shadow for mobile sidebar */
.sidebar-mobile-overlay {
  box-shadow:
    0 25px 50px -12px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(0, 0, 0, 0.05);
}

/* Smooth content animation inside sidebar */
.sidebar-mobile-overlay > * {
  transition: opacity 0.3s ease-out;
  transition-delay: 0.15s;
}

.sidebar-mobile-overlay:not(.transform.translate-x-0) > * {
  opacity: 0;
  transition-delay: 0s;
}

/* Smooth slide animation for mobile sidebar */
@keyframes sidebar-slide-in {
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes sidebar-slide-out {
  0% {
    transform: translateX(0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translateX(-100%) scale(0.95);
    opacity: 0;
  }
}

/* Apply smooth slide animation when sidebar opens */
.sidebar-mobile-overlay.transform.translate-x-0 {
  animation: sidebar-slide-in 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Keep current exit animation */
.sidebar-mobile-overlay:not(.transform.translate-x-0) {
  animation: sidebar-slide-out 0.3s ease-in-out;
}
</style>
