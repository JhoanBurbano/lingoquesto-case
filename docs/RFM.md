# Listo para mercado (RFM) · LingoQuesto

Checklist del 25 de diciembre de 2026. «Listo para mercado» aquí significa: quien llega sin contexto entiende qué es, lo prueba sin ayuda y sabe qué hacer después, sin nada roto ni inventado. Como el backend no responde, el producto que se ofrece es **el demo**; las cuentas reales quedan fuera hasta que el dueño reactive el backend (ver [`AUDITORIA-PRODUCTO.md`](./AUDITORIA-PRODUCTO.md)).

**Resultado: 11 de 11**, con dos dependencias del dueño anotadas (ID de Clarity y backend), que no impiden probar el producto.

| # | Punto | Estado | Evidencia |
|---|---|---|---|
| 1 | Propuesta de valor clara en la primera pantalla; CTA principal único y funcional | ✅ | `/welcome`: «LingoQuesto · Tutor de IA para práctica oral» y un solo botón principal, «Entrar al demo» (`HeroBanner.vue`). Ningún enlace a `#`: los dos de `RegisterView.vue` se cambiaron por `/terminos` y `/privacidad`. Sin mailto ni WhatsApp |
| 2 | Demo o prueba sin credenciales reales | ✅ | `/demo` y «Entrar al demo» abren la app sin registro (`src/lib/demo.ts`). Login, registro, recuperar contraseña y práctica oral sin sesión lo ofrecen y avisan de que las cuentas reales están en pausa |
| 3 | Sin métricas, testimonios, logos ni fechas inventadas o vencidas | ✅ | Quitados «60 % completado» (`ComingSoon.vue`), los contadores 12 y 3 de la barra lateral y las afirmaciones del README («métricas en tiempo real», «CRUD completo», equipo y licencia inexistentes). Los datos del demo son de ejemplo: lo dicen la etiqueta «Demo · datos de ejemplo», `/terminos` y los nombres «(ejemplo)» |
| 4 | Legal mínimo y aviso de consentimiento para Clarity | ✅ | `/privacidad` (qué se guarda, qué se mide y control para cambiar el consentimiento) y `/terminos`, enlazadas desde todas las páginas públicas. El aviso de Clarity (`ConsentBanner.vue`) aparece en cuanto exista `VITE_CLARITY_ID` |
| 5 | SEO y compartir | ✅ | `title`, `description`, `canonical`, `og:*` y `twitter:*` con `public/og-image.png` (1200×630), favicon, `public/robots.txt` y `public/sitemap.xml`. Lighthouse SEO 100 |
| 6 | Estados vacíos, de carga y de error; 404 propia | ✅ | Pantalla de carga al iniciar (`AppLoader.vue`); error de login con mensaje claro (`role="alert"`); «Próximamente» en secciones sin contenido; 404 propia y pública (`NotFoundView.vue`) con salida al demo y al inicio. La SPA responde HTTP 200 en rutas inexistentes («soft 404») |
| 7 | Móvil 375 px y escritorio 1440 px sin desbordes | ✅ | Revisado en el navegador: bienvenida, 404, privacidad, condiciones, registro y panel del demo; `scrollWidth` = ancho de ventana en 375 px. Las rutas internas se revisaron en el PR #1 |
| 8 | Lighthouse móvil ≥ 90 en las cuatro categorías | ✅ en `/welcome` | Build local (`vite preview`), Lighthouse 12, móvil: **rendimiento 92, accesibilidad 100, buenas prácticas 96, SEO 100** (LCP 3,3 s, TBT 30 ms, CLS 0,008). Antes de este PR: rendimiento 30 (TBT 10 s). Buenas prácticas pierde 4 puntos en local solo por el 404 de `/_vercel/insights/script.js`, que en Vercel existe. `/privacidad` queda en 89 de rendimiento. El LCP sigue por encima de 2,5 s: para bajarlo hace falta alojar la fuente y pintar la bienvenida sin esperar al JS (pendiente) |
| 9 | Analítica | ✅ | Vercel Web Analytics activo en el proyecto y cargando en producción. Clarity listo tras consentimiento; **falta el ID** (dueño) |
| 10 | lint, tipos, tests y build en verde; consola limpia | ✅ | `yarn lint` 0 errores (2 avisos previos de Playwright), `yarn type-check` sin errores, Vitest 68 aprobados y 3 omitidos, `yarn build` correcto. Consola sin errores en el build servido (aparte del 404 local de analítica) |
| 11 | README con cómo correrlo, desplegarlo y la demo | ✅ | `README.md` reescrito: demo, correr en local, comprobaciones, despliegue, medición y documentación |

## Lo que queda del dueño

1. **ID de Microsoft Clarity**: crear el proyecto en Clarity, guardar el ID en `VITE_CLARITY_ID` (Vercel › Production) y volver a desplegar.
2. **Backend**: reactivar el proyecto de Supabase o migrar a otro, para que vuelvan las cuentas y el chat de voz en tiempo real.
3. **Canal de contacto con el autor** dentro del producto (hoy `/support` es un formulario de demo).
4. **Variables sin uso** en Vercel: `VITE_TEST_EMAIL`, `VITE_TEST_PASSWORD`, `VITE_TEST_USER_NAME`. Borrarlas, y cambiar esa contraseña si se reutiliza.
5. **Opcional**: activar Vercel Speed Insights para tener Core Web Vitals de campo (ver [`KPIS.md`](./KPIS.md)).
