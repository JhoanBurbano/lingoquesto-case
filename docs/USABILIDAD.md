# Usabilidad · LingoQuesto

Evaluación heurística del 25 de diciembre de 2026 sobre el build de producción, recorriendo el modo demo en 375 px y 1440 px. Es una revisión experta: **no sustituye la prueba con usuarios** del final de este documento, que todavía no se ha hecho.

## Heurísticas de Nielsen

| # | Heurística | Hallazgo | Estado |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema | La cabecera muestra la sección actual y la etiqueta «Demo · datos de ejemplo» en todo el demo. Hay pantalla de carga al iniciar y avisos (toasts) para acciones que no envían nada. Falta comprobar con usuarios que el estado de grabación en la práctica oral se entiende | Bien; validar grabación en la prueba |
| 2 | Relación con el mundo real | Todo en español. Quedaban «Dashboard» y mayúsculas por palabra a la inglesa («Nuevo Estudiante») | ✅ Unificado en este PR |
| 3 | Control y libertad | «Cerrar sesión» sale del demo y vuelve a la bienvenida. La 404 y las páginas legales tienen salida al inicio y al demo | Bien |
| 4 | Consistencia y estándares | La barra lateral mostraba contadores (12, 3) en secciones vacías. Conviven dos estilos de botón primario (degradado de marca y botón sólido en páginas de auth) | Contadores ✅ en este PR; estilos de botón pendiente (baja) |
| 5 | Prevención de errores | El registro dejaba rellenar el formulario entero para fallar al final. Ahora avisa antes, y lo mismo recuperar contraseña | ✅ En este PR |
| 6 | Reconocer antes que recordar | Navegación con icono y texto siempre visibles en escritorio. Siete de las doce entradas de la barra lateral son «Próximamente» y no se distinguen de las que funcionan hasta entrar | Pendiente (media): marcar en la barra lateral qué secciones son «Próximamente» |
| 7 | Flexibilidad y eficiencia | Enlaces profundos `/demo?to=<ruta>` para entrar directo a cualquier pantalla. Sin atajos de teclado | Bien para el alcance |
| 8 | Estética y diseño minimalista | La bienvenida es limpia. El panel del profesor es denso (métricas, filtros, tres vistas) y es lo esperable para su usuario | Bien; validar en la prueba |
| 9 | Ayudar a reconocer y recuperarse de errores | El login traduce los errores a mensajes claros (sin red: «No pudimos conectar con el servidor. Prueba el demo sin registrarte»). Hay 404 propia | ✅ |
| 10 | Ayuda y documentación | `/support` existe pero en el demo no envía mensajes, y lo dice. No hay canal real de contacto | Pendiente del dueño |

## Accesibilidad (WCAG 2.2 AA)

| Criterio | Resultado | Evidencia |
|---|---|---|
| Contraste (1.4.3) | Sin fallos automáticos. El degradado del CTA se oscureció en el PR #1 para cumplir 4.5:1 | Lighthouse accesibilidad 100 en `/welcome` y `/privacidad` (móvil) |
| Foco visible (2.4.7) | Anillo `:focus-visible` global | `src/styles/globals.css` |
| Teclado (2.1.1) | Los CTA, enlaces y formularios son elementos nativos (`button`, `a`, `input`). No hay trampas de foco conocidas | Revisión de código; falta una pasada manual completa con Tab en el panel y la práctica oral |
| Etiquetas (1.3.1, 3.3.2) | Campos de login y registro con `<label for>`. El error de login usa `role="alert"` y `aria-describedby` | `LoginView.vue`, `RegisterView.vue` |
| Idioma (3.1.1) | `<html lang="es">` | `index.html` |
| Movimiento (2.3.3) | `prefers-reduced-motion` apaga animaciones y transiciones CSS, incluidas las nuevas de la bienvenida. Desde este PR, con movimiento reducido `v-motion` se registra vacío y nada entra animado | `src/styles/globals.css`, `src/main.ts` |
| Objetivos táctiles (2.5.8) | Botones nuevos con `min-h-11` (44 px). Los enlaces del pie son texto de 14 px separados 16 px entre sí (cumplen por espaciado) | `PublicPage.vue`, `SiteFooterLinks.vue` |
| Nombres accesibles (4.1.2) | Iconos decorativos con `aria-hidden`; logo con `aria-label` | `LingoLogo.vue`, `HeroBanner.vue` |

## Guion de prueba con 5 usuarios

**Perfil:** 3 profesores de idiomas y 2 estudiantes adultos (A2–B2). Ninguno ha visto LingoQuesto.
**Formato:** remoto o presencial, 20 minutos, pensando en voz alta. Móvil para 2 personas y escritorio para 3.
**Inicio:** https://lingoquesto-case.vercel.app/welcome en una ventana privada.

| # | Tarea (lo que se lee a la persona) | Éxito | Tiempo esperado |
|---|---|---|---|
| 1 | «Mira esta pantalla 5 segundos. ¿Qué es y para quién?» | Menciona practicar un idioma hablando, o profesores y estudiantes | 5 s de exposición |
| 2 | «Quieres probarlo sin crear cuenta. Hazlo.» | Llega al panel del profesor sin pasar por el registro | < 30 s |
| 3 | «Encuentra a un estudiante que necesite atención y abre su ficha.» | Abre la ficha de un estudiante marcado «Necesita atención» | < 90 s |
| 4 | «Practica: deja un mensaje de voz en la sala de conversación.» | El mensaje grabado aparece en la conversación | < 2 min |
| 5 | «Quieres saber qué datos guarda este sitio sobre ti. Averígualo.» | Llega a `/privacidad` | < 60 s |

**Registrar por tarea:** éxito (sí / con ayuda / no), tiempo, errores y frases textuales.

**Al terminar, SUS (System Usability Scale)**, de 1 (muy en desacuerdo) a 5 (muy de acuerdo):

1. Creo que me gustaría usar LingoQuesto con frecuencia.
2. Lo encontré innecesariamente complejo.
3. Me pareció fácil de usar.
4. Creo que necesitaría ayuda de alguien técnico para usarlo.
5. Las funciones están bien integradas.
6. Hay demasiada inconsistencia.
7. Imagino que la mayoría aprendería a usarlo muy rápido.
8. Me resultó muy incómodo de usar.
9. Me sentí con confianza al usarlo.
10. Necesité aprender muchas cosas antes de empezar.

Puntuación: (suma de (respuesta − 1) en los ítems impares + suma de (5 − respuesta) en los pares) × 2,5.

**Resultados:** por hacer. No hay resultados todavía; anotarlos aquí con la fecha de cada sesión.
