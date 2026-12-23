<template>
  <div id="app">
    <!-- Loading Screen -->
    <AppLoader v-if="!authStore.initialized" message="Inicializando LingoQuesto..." />

    <!-- Public Routes (Welcome, Support, Auth) - Sin AppLayout -->
    <div v-else-if="isPublicRoute" class="min-h-screen">
      <router-view />
    </div>

    <!-- Protected Routes - Con AppLayout -->
    <AppLayout v-else>
      <router-view />
    </AppLayout>

    <!-- Toast Notifications -->
    <Toaster position="top-center" rich-colors />

    <!-- Medición: Vercel Analytics (sin cookies) y aviso para Clarity -->
    <Analytics />
    <ConsentBanner />
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { PUBLIC_ROUTES } from './router/guards'
import { Toaster } from 'vue-sonner'
import { Analytics } from '@vercel/analytics/vue'
import ConsentBanner from './components/ConsentBanner.vue'
import AppLayout from './components/layouts/AppLayout.vue'
import { AppLoader } from './components'
import { useAuthStore } from './stores/auth'

const authStore = useAuthStore()
const route = useRoute()

// Rutas públicas: se muestran sin el layout de la app
const isPublicRoute = computed(() => PUBLIC_ROUTES.includes(route.path))

// La guarda del router decide las redirecciones; aquí solo se inicializa la sesión.
// (Antes se redirigía desde aquí antes de que el router resolviera la ruta inicial,
// y «/» acababa en el login en vez de en la bienvenida.)
onMounted(async () => {
  try {
    await authStore.initializeAuth()
  } catch (error) {
    console.error('Error initializing auth:', error)
  }
})
</script>
