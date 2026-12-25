<script setup lang="ts">
import LingoLogo from '@/components/atoms/LingoLogo.vue'
import SiteFooterLinks from '@/components/SiteFooterLinks.vue'
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-[#F9F6FF] via-white to-[#E8F8F5] flex flex-col">
    <header class="px-4 sm:px-6 py-4 flex items-center justify-between max-w-3xl w-full mx-auto">
      <router-link
        to="/welcome"
        class="flex items-center gap-2 font-sat-bold text-gray-900 rounded-lg"
        aria-label="LingoQuesto, ir a la bienvenida"
      >
        <LingoLogo :to="null" class-name="w-9 h-9 rounded-[28%]" />
        <span>LingoQuesto</span>
      </router-link>
      <router-link
        to="/demo"
        class="text-sm font-medium text-[#6b4fe0] hover:text-[#4f37b8] underline-offset-4 hover:underline"
      >
        Entrar al demo
      </router-link>
    </header>
    <main class="flex-1 px-4 sm:px-6 pb-10 max-w-3xl w-full mx-auto">
      <slot />
    </main>
    <footer class="px-4 sm:px-6 py-6 border-t border-purple-100">
      <SiteFooterLinks class="max-w-3xl mx-auto" />
    </footer>
  </div>
</template>
