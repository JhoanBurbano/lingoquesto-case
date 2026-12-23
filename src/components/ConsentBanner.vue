<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { clarityId, getConsent, loadClarity, setConsent, type Consent } from '@/lib/analytics'

// Solo se pregunta si hay algo que pedir: sin ID de Clarity no hay aviso.
// Con ?demo en la URL (grabaciones) tampoco se muestra.
const visible = ref(false)

onMounted(() => {
  if (!clarityId) return
  const hideForRecording = new URLSearchParams(window.location.search).has('demo')
  const current = getConsent()
  if (current === 'granted') loadClarity()
  visible.value = current === null && !hideForRecording
})

const choose = (value: Consent) => {
  setConsent(value)
  visible.value = false
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="opacity-0 translate-y-4"
  >
    <section
      v-if="visible"
      role="region"
      aria-label="Aviso de medición"
      class="fixed bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm z-[60] bg-white border border-purple-100 shadow-xl rounded-2xl p-4 text-sm text-gray-700"
    >
      <p class="mb-3">
        Usamos Microsoft Clarity para ver, sin datos personales, cómo se navega el demo y mejorarlo.
        ¿Nos dejas medir tu visita?
      </p>
      <div class="flex gap-2 justify-end">
        <button
          type="button"
          class="px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          @click="choose('denied')"
        >
          No, gracias
        </button>
        <button
          type="button"
          class="px-3 py-2 rounded-lg bg-[#967AFE] text-white font-medium hover:bg-[#7f63f0] transition-colors"
          @click="choose('granted')"
        >
          Aceptar
        </button>
      </div>
    </section>
  </Transition>
</template>
