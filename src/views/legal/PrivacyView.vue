<script setup lang="ts">
import PublicPage from '@/components/layouts/PublicPage.vue'
import { clarityId, getConsent, setConsent } from '@/lib/analytics'
import { ref } from 'vue'
import { toast } from 'vue-sonner'

const consent = ref(getConsent())

const change = (value: 'granted' | 'denied') => {
  setConsent(value)
  consent.value = value
  toast.success(value === 'granted' ? 'Medición con Clarity activada' : 'Medición con Clarity desactivada')
}
</script>

<template>
  <PublicPage>
    <article class="prose-lq bg-white/90 rounded-2xl border border-purple-100 shadow-sm p-6 sm:p-8">
      <h1 class="font-sat-bold text-3xl text-gray-900 mb-2">Privacidad</h1>
      <p class="text-sm text-gray-500 mb-6">Última revisión: 25 de diciembre de 2026</p>

      <p>
        LingoQuesto, en esta dirección, es un caso de estudio de UX/UI y frontend de Jhoan Burbano.
        Se puede recorrer como demo, con datos de ejemplo y sin crear cuenta.
      </p>

      <h2>Qué se guarda en tu navegador</h2>
      <ul>
        <li>
          <code>lingoquesto_demo</code>: recuerda que entraste al demo, para no pedírtelo en cada
          pantalla.
        </li>
        <li><code>lingoquesto_consent</code>: tu respuesta al aviso de medición, si lo hubo.</li>
        <li>
          Los mensajes de voz que grabes en el demo se quedan en la memoria del navegador y
          desaparecen al cerrar la pestaña. No se suben a ningún servidor.
        </li>
      </ul>

      <h2>Medición</h2>
      <ul>
        <li>
          <strong>Vercel Web Analytics</strong> cuenta páginas vistas y algunos eventos de uso (por
          ejemplo, «entró al demo»). No usa cookies ni guarda tu nombre, tu correo o el contenido
          de tus mensajes.
        </li>
        <li>
          <strong>Microsoft Clarity</strong> (mapas de calor y grabaciones de sesión) solo se carga si
          aceptas el aviso. Si no respondes o dices que no, no se carga.
        </li>
      </ul>

      <div v-if="clarityId" class="mt-4 rounded-xl bg-[#F4F0FF] p-4 text-sm text-gray-700">
        <p class="mb-3">
          Tu elección actual:
          <strong>{{
            consent === 'granted' ? 'aceptada' : consent === 'denied' ? 'rechazada' : 'sin responder'
          }}</strong>
        </p>
        <div class="flex gap-2">
          <button
            type="button"
            class="min-h-11 px-4 rounded-lg border border-gray-300 bg-white hover:bg-gray-50"
            @click="change('denied')"
          >
            No medir mi visita
          </button>
          <button
            type="button"
            class="min-h-11 px-4 rounded-lg bg-[#6b4fe0] text-white hover:bg-[#4f37b8]"
            @click="change('granted')"
          >
            Aceptar la medición
          </button>
        </div>
      </div>
      <p v-else>Ahora mismo Clarity no está configurado, así que no se carga en ningún caso.</p>

      <h2>Cuentas</h2>
      <p>
        El inicio de sesión y el registro reales no están disponibles en esta versión. Los
        formularios no guardan lo que escribas.
      </p>

      <h2>Borrar tus datos</h2>
      <p>
        Todo lo anterior vive en tu navegador. Para borrarlo, elimina los datos de este sitio desde
        la configuración del navegador.
      </p>
    </article>
  </PublicPage>
</template>
