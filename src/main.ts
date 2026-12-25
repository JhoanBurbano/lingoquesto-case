import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { MotionPlugin } from '@vueuse/motion'

import App from './App.vue'
import router from './router'

import './styles/globals.css'
import 'vue-sonner/style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
// Con «reducir movimiento» activado, v-motion no anima nada: los elementos aparecen
// directamente en su estado final (WCAG 2.3.3). Las animaciones CSS ya las apaga globals.css.
const reduceMotion =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (reduceMotion) {
  app.directive('motion', {})
} else {
  app.use(MotionPlugin)
}

app.mount('#app')
