# Auditoría de producto · LingoQuesto

Revisión del 25 de diciembre de 2026, sobre producción (https://lingoquesto-case.vercel.app) después del pulido de UX/UI (PR #1 y #2). Esta pasada busca que el producto quede **listo para mercado (RFM)**: alguien que llega sin contexto entiende qué es, lo prueba sin ayuda y sabe qué hacer después, sin nada roto ni inventado.

## Qué es

| | |
|---|---|
| **Propuesta de valor** | Un tutor de IA para practicar idiomas hablando, con un panel para que el profesor vea quién avanza y quién necesita ayuda. |
| **Usuario objetivo** | Profesores de idiomas de grupos pequeños (A1–B2) y sus estudiantes. En esta URL, además, quien revisa el portafolio del autor. |
| **Trabajo a resolver (JTBD)** | «Cuando mis estudiantes practican poco la expresión oral fuera de clase, quiero que tengan con quién hablar y yo saber quién lo hace, para dedicar la clase a quien más lo necesita.» |
| **Alternativa actual** | Notas de voz por WhatsApp, apps genéricas de idiomas sin visibilidad para el profesor, o una hoja de cálculo para seguir el avance. |

### Contexto que condiciona todo

El backend original (Supabase, proyecto `uindviwzltdeiorzxuov`) **no resuelve en DNS**. Login, registro, recuperación de contraseña y el chat de voz en tiempo real (`/voice-chat`) no pueden funcionar. El camino RFM es el **modo demo** (`/demo`), que abre la app con datos de ejemplo guardados solo en el navegador. Reactivar el backend es decisión del dueño (ver «Brechas RFM»).

## Recorrido de punta a punta

**Llegada → entender → probar → convertir → volver**

| Etapa | Qué pasa | Fricción encontrada | Sev. | Evidencia | Arreglo |
|---|---|---|---|---|---|
| Llegada | Se comparte el enlace en el portafolio o en redes | La vista previa usaba `favicon.svg` como `og:image`: sin imagen al compartir | Alta | `index.html` (antes) | ✅ `public/og-image.png` 1200×630, `og:url`, `og:locale` y `twitter:*` con URL absoluta |
| Llegada | Un buscador indexa la SPA | Sin `robots.txt`, `sitemap.xml` ni `canonical` | Media | `public/` (antes) | ✅ Añadidos; `/auth/*` y rutas internas fuera del índice |
| Llegada | Primera carga en móvil | Lighthouse móvil 30 en rendimiento: 10 s de bloqueo del hilo principal por animaciones infinitas en JS (`v-motion`) y un bundle inicial de 699 KB con todo el layout de la app | Alta | `src/views/HeroBanner.vue`, `src/App.vue` (antes) | ✅ Animaciones ambientales en CSS, layout de la app cargado bajo demanda y fuente sin bloquear el pintado. Bundle inicial de 306 KB |
| Entender | `/welcome`: marca, «Tutor de IA para práctica oral», CTA «Entrar al demo» | La propuesta se entiende. El título (elemento LCP) entraba con animación retardada | Baja | `HeroBanner.vue` | ✅ El título se pinta sin animación |
| Probar | «Entrar al demo» → panel del profesor | Sin fricción: sin registro y con la etiqueta «Demo · datos de ejemplo» visible | — | `/demo` | — |
| Probar | Barra lateral | «Estudiantes 12» y «Actividades 3» llevaban a pantallas «Próximamente»: números que prometían contenido que no existe | Media | `src/components/LingoSidebar.vue` (antes) | ✅ Contadores quitados |
| Probar | Pantallas «Próximamente» | Mostraban «60 % completado», un avance inventado | Alta | `src/views/ComingSoon.vue` (antes) | ✅ Quitado |
| Probar | Textos | Mezcla de «Dashboard» con «Panel» y mayúsculas por palabra («Nuevo Estudiante», «Necesita Atención») | Baja | varias vistas | ✅ Unificado a «Panel» y mayúscula inicial |
| Probar | Registro | El formulario terminaba en error de red; «Continuar con Google» no podía funcionar; los enlaces a términos y privacidad iban a `#` y se veía `{' '}` como texto | Alta | `src/views/auth/RegisterView.vue` (antes) | ✅ Aviso antes del formulario con «Entrar al demo», Google retirado y enlaces reales |
| Probar | Recuperar contraseña | Prometía un correo que nunca llega | Media | `ForgotPasswordView.vue` | ✅ Aviso de que no llegará correo, con acceso al demo |
| Probar | Práctica oral sin sesión | El bloqueo pedía iniciar sesión, que falla | Media | `OralPractice.vue` | ✅ Ahora lleva a `/demo?to=/oral-practice` |
| Probar | Ruta inexistente | Redirigía al panel o al login sin explicar nada | Media | `src/router/index.ts` (antes) | ✅ 404 propia y pública, con salida al demo y al inicio |
| Probar | Ruta de desarrollo `/responsive-test` en producción | Código muerto expuesto | Baja | `src/views/ResponsiveTest.vue` | ✅ Eliminada |
| Convertir | Para un caso de portafolio, convertir es abrir el caso de estudio o contactar al autor | «Ver el caso de estudio» funciona. **No hay un canal de contacto real con el autor** dentro del producto; `/support` es un formulario de demo y lo dice | Media | `SupportContact.vue` | ⏳ Dueño: decidir el canal (enlace al portafolio o correo real) |
| Convertir | Un profesor real querría crear cuenta | El registro está en pausa porque el backend no responde | Alta | Supabase no resuelve | ⏳ Dueño: reactivar o sustituir el backend |
| Volver | Sin cuenta no hay motivo para volver; el demo se recuerda en el navegador | Sin notificaciones ni correo (no hay backend) | Baja | — | ⏳ Depende del backend |
| Confianza | Medición activa sin páginas de privacidad ni condiciones | Faltaba el legal mínimo | Alta | — | ✅ `/privacidad` (con control para cambiar el consentimiento de Clarity) y `/terminos`, enlazadas desde la bienvenida, el registro y todas las páginas públicas |

## Brechas RFM

| Brecha | Estado |
|---|---|
| Imagen para compartir y SEO básico | Cerrada en este PR |
| Legal mínimo (privacidad, condiciones) | Cerrada en este PR |
| 404 propia | Cerrada en este PR. La SPA responde HTTP 200 en rutas inexistentes («soft 404»): aceptable para un demo, y `robots.txt` limita el índice |
| Cifras inventadas fuera de los datos de ejemplo | Cerrada en este PR («60 % completado», contadores de la barra lateral, afirmaciones del README) |
| Caminos que terminan en un backend caído sin explicarlo | Cerrada en este PR (registro, recuperar contraseña, práctica oral sin sesión) |
| Rendimiento móvil | Cerrada en este PR (medición de producción en `docs/RFM.md`) |
| Backend real (cuentas, chat de voz en tiempo real) | **Pendiente del dueño**: reactivar Supabase o migrar |
| ID de Microsoft Clarity | **Pendiente del dueño**: crear el proyecto y cargar `VITE_CLARITY_ID` en Vercel |
| Canal de contacto con el autor | **Pendiente del dueño** |
| Fuente alojada en el propio sitio | **Pendiente**: hoy viene de Fontshare |

## Refactor hecho y por qué

- **`App.vue` carga `AppLayout` con `defineAsyncComponent`.** El layout arrastraba al bundle inicial todos los átomos, moléculas y Radix, también en las páginas públicas. Sostiene el punto de Lighthouse.
- **Animaciones ambientales de `HeroBanner` en CSS.** Los bucles infinitos de `@vueuse/motion` corrían en JS en cada fotograma. Sostiene el punto de Lighthouse y respeta `prefers-reduced-motion` (regla global en `globals.css`).
- **`isPublicPath()` en `src/router/guards.ts`.** Una sola regla de «ruta pública» para la guarda y para `App.vue`, que antes se podían desincronizar. Hace posible la 404 pública.
- **`PublicPage.vue` y `SiteFooterLinks.vue`.** Marco común para la 404 y las páginas legales, y los mismos enlaces legales en todas las páginas públicas.
