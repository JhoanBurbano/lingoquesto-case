# LingoQuesto

Tutor de IA para practicar idiomas hablando, con un panel para que el profesor vea quién avanza y quién necesita ayuda. Caso de estudio de UX/UI y frontend de Jhoan Burbano.

**Demo:** https://lingoquesto-case.vercel.app · sin registro, con datos de ejemplo.

## Probar el demo

1. Abre https://lingoquesto-case.vercel.app y pulsa **Entrar al demo**.
2. Estarás dentro como «Profesora Demo». La cabecera lo marca con **Demo · datos de ejemplo**.
3. Recorre el panel del profesor, abre la ficha de un estudiante, entra a **Práctica oral** y graba un mensaje de voz (se queda en tu navegador).

Para entrar directo a una pantalla: `/demo?to=/oral-practice`, `/demo?to=/achievements`, etc. Todas las rutas y las URL para grabar están en [`docs/DEMO.md`](docs/DEMO.md).

> **Estado del backend.** El proyecto de Supabase original ya no responde, así que el inicio de sesión, el registro y el chat de voz en tiempo real (`/voice-chat`) no funcionan. La app lo avisa en esas pantallas y ofrece el demo. Las personas, salas y cifras del demo son inventadas.

## Qué incluye

- **Panel del profesor:** métricas del grupo, búsqueda y filtros por nivel y estado, vistas de tarjetas, tabla y detalle, ficha de cada estudiante.
- **Práctica oral:** sala de conversación con mensajes de voz, reproducción y reacciones.
- **Logros:** insignias por rareza y podio.
- **Caso de estudio:** el proceso de diseño en diapositivas (`/slides`).
- **Páginas públicas:** bienvenida, privacidad, condiciones de uso y 404 propia.

## Correrlo en local

Requisitos: Node.js 20.19+ o 22.12+ y Yarn 1.

```bash
yarn install
yarn dev
```

Abre http://localhost:5173 y entra al demo. No hace falta ninguna variable de entorno: sin las de Supabase la app arranca igual y el demo funciona.

Variables opcionales (en `.env.local`):

| Variable | Para qué |
|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Backend real (login, registro, chat de voz) |
| `VITE_CLARITY_ID` | Microsoft Clarity, solo tras el consentimiento de la persona. Ver [`docs/EVENTOS.md`](docs/EVENTOS.md) |

## Comprobaciones

```bash
yarn lint          # oxlint + eslint
yarn type-check    # vue-tsc
npx vitest run     # tests unitarios
yarn build         # tipos + build de producción
yarn preview       # sirve el build en http://localhost:4173
```

Antes de fusionar, abre el build con `yarn preview`: hay errores que solo aparecen compilados (ver la nota sobre `import.meta.env` en `src/lib/analytics.ts`).

## Despliegue

El proyecto `lingoquesto-case` de Vercel está conectado a este repositorio: cada fusión en `main` despliega producción en https://lingoquesto-case.vercel.app, y cada PR genera una preview. `vercel.json` reescribe todas las rutas a `index.html` (SPA). Las variables de entorno se configuran en Vercel › Settings › Environment Variables; las `VITE_*` se incrustan al compilar, así que tras cambiarlas hay que volver a desplegar.

## Medición y privacidad

- **Vercel Web Analytics** (sin cookies): páginas vistas y eventos de producto. Lista en [`docs/EVENTOS.md`](docs/EVENTOS.md).
- **Microsoft Clarity:** solo con `VITE_CLARITY_ID` y si la persona acepta el aviso. Hoy no hay ID configurado.
- Qué se guarda y qué se mide, para quien visita: `/privacidad`.

## Documentación de producto

| Documento | Contenido |
|---|---|
| [`docs/AUDITORIA-PRODUCTO.md`](docs/AUDITORIA-PRODUCTO.md) | Propuesta de valor, recorrido de punta a punta, fricciones y brechas |
| [`docs/KPIS.md`](docs/KPIS.md) | North Star, KPIs, fórmulas y guardarraíles |
| [`docs/USABILIDAD.md`](docs/USABILIDAD.md) | Heurísticas de Nielsen, WCAG 2.2 AA y guion de prueba con usuarios |
| [`docs/RFM.md`](docs/RFM.md) | Checklist de «listo para mercado» con evidencia |
| [`docs/DEMO.md`](docs/DEMO.md) | Rutas del demo y URL para grabar |
| [`docs/EVENTOS.md`](docs/EVENTOS.md) | Eventos de analítica y configuración de Clarity |

## Stack

Vue 3 + TypeScript, Vite (rolldown-vite), Pinia, Vue Router, Tailwind CSS v4, `@vueuse/motion`, vue-sonner, Supabase JS, Vitest y Playwright.
