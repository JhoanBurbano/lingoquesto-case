<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import PublicPage from '@/components/layouts/PublicPage.vue'
import { trackEvent } from '@/lib/analytics'

const route = useRoute()

// Solo la ruta, sin parámetros: nunca datos personales
onMounted(() => trackEvent('page_not_found', { path: route.path.slice(0, 120) }))
</script>

<template>
  <PublicPage>
    <section class="text-center py-16 sm:py-24" aria-labelledby="nf-title">
      <p class="text-sm font-semibold text-[#6b4fe0] mb-2">Error 404</p>
      <h1 id="nf-title" class="font-sat-bold text-3xl sm:text-4xl text-gray-900 mb-3">
        Esta página no existe
      </h1>
      <p class="text-gray-600 mb-8 max-w-md mx-auto">
        Puede que el enlace esté mal escrito o que la sección se haya movido. Desde aquí puedes
        volver al inicio o abrir el demo.
      </p>
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <router-link
          to="/demo"
          class="inline-flex items-center justify-center min-h-11 px-6 rounded-xl font-medium text-white bg-gradient-to-r from-[#7C5CF5] to-[#1F9A6C] shadow-md hover:shadow-lg transition-shadow"
        >
          Entrar al demo
        </router-link>
        <router-link
          to="/welcome"
          class="inline-flex items-center justify-center min-h-11 px-6 rounded-xl font-medium border-2 border-[#967AFE] text-[#6b4fe0] bg-white hover:bg-[#F4F0FF] transition-colors"
        >
          Volver al inicio
        </router-link>
      </div>
    </section>
  </PublicPage>
</template>
