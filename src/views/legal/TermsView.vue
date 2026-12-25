<script setup lang="ts">
import PublicPage from '@/components/layouts/PublicPage.vue'
</script>

<template>
  <PublicPage>
    <article class="prose-lq bg-white/90 rounded-2xl border border-purple-100 shadow-sm p-6 sm:p-8">
      <h1 class="font-sat-bold text-3xl text-gray-900 mb-2">Condiciones de uso</h1>
      <p class="text-sm text-gray-500 mb-6">Última revisión: 25 de diciembre de 2026</p>

      <h2>Qué es</h2>
      <p>
        Una versión de muestra de LingoQuesto, publicada como caso de estudio de diseño y desarrollo
        frontend. No es un servicio comercial: no hay planes de pago ni compromiso de
        disponibilidad.
      </p>

      <h2>Datos de ejemplo</h2>
      <p>
        Las personas, salas, logros y cifras que ves dentro del demo son inventados para mostrar
        cómo funciona la interfaz. No representan a estudiantes ni resultados reales.
      </p>

      <h2>Cuentas</h2>
      <p>
        El inicio de sesión y el registro reales no están activos en esta versión. Para recorrer
        la app usa el demo.
      </p>

      <h2>Privacidad</h2>
      <p>
        Lo que se guarda y se mide está en la página de
        <router-link to="/privacidad">privacidad</router-link>.
      </p>
    </article>
  </PublicPage>
</template>
