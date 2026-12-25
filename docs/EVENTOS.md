# Eventos y medición

## Herramientas

| Herramienta | Qué mide | Cookies | Cuándo carga |
|---|---|---|---|
| Vercel Web Analytics (`@vercel/analytics`) | Páginas vistas y los eventos de abajo | No | Siempre, en producción en Vercel |
| Microsoft Clarity | Mapas de calor y grabaciones de sesión | Sí | Solo si existe `VITE_CLARITY_ID` **y** la persona acepta el aviso |

### Microsoft Clarity

- El ID se lee de la variable de entorno `VITE_CLARITY_ID` (Vercel › Settings › Environment Variables, entorno *Production*). Después hay que volver a desplegar, porque Vite la incrusta al compilar.
- **Sin ID no carga nada** y el aviso de medición no aparece.
- Con ID, el aviso pregunta una sola vez («Aceptar» / «No, gracias»). La decisión se guarda en `localStorage` (`lingoquesto_consent`). Con `?demo` en la URL el aviso no se muestra (para grabar).
- El código está en `src/lib/analytics.ts` y `src/components/ConsentBanner.vue`.
- **Falta:** crear el proyecto en Clarity y cargar su ID. No se creó ninguna cuenta ni proyecto desde este repo.

## Eventos

Se envían con `trackEvent()` (`src/lib/analytics.ts`). Las propiedades no incluyen datos personales: nada de correos, nombres ni contenido de mensajes.

| Evento | Cuándo se dispara | Propiedades | Para qué sirve |
|---|---|---|---|
| `demo_start` | Alguien entra al demo | `from`: `welcome` \| `login` \| `register` \| `link` (enlace directo a `/demo`, también desde la 404 y las páginas legales) | Activación (KPI 2) |
| `case_study_open` | Abre el caso de estudio desde la bienvenida | `from` | Interés en el proceso vs. en el producto |
| `login_submit` | Envía el formulario de login | — | Uso del login real |
| `login_error` | El login falla | — | Detectar fallos del backend |
| `signup_submit` | Envía el registro | `role` | Uso del registro real |
| `student_open` | Abre la ficha de un estudiante en el panel | — | Profundidad del recorrido |
| `oral_room_join` | Se une a una sala de práctica oral | `demo` | Uso de la práctica oral |
| `oral_message_send` | Envía un mensaje de voz | `demo` | Feature clave del producto |
| `support_contact` | Envía el formulario de soporte | `demo` | Necesidad de ayuda |
| `logout` | Cierra sesión | `demo` | Fin del recorrido |
| `consent_set` | Responde al aviso de Clarity o cambia su elección en `/privacidad` | `value`: `granted` \| `denied` | Tasa de aceptación |
| `page_not_found` | Se abre una ruta que no existe (404) | `path`: la ruta, sin parámetros, hasta 120 caracteres | Detectar enlaces rotos (guardarraíl) |

## Embudo y KPIs

`/welcome` (vista) → `demo_start` → `oral_room_join` o `student_open` → `oral_message_send`.

La North Star, las fórmulas de cada KPI y los guardarraíles están en [`docs/KPIS.md`](./KPIS.md).

Los eventos personalizados de Vercel Analytics requieren el plan Pro o superior, que es el del equipo actual.
