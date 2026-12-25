# KPIs · LingoQuesto

Definidos el 25 de diciembre de 2026. **No hay metas ni cifras todavía**: la línea base se mide con datos de producción y se fija en la primera lectura. Los eventos están en [`docs/EVENTOS.md`](./EVENTOS.md) y se ven en Vercel › proyecto `lingoquesto-case` › Analytics › Events.

Vercel Web Analytics cuenta **visitantes únicos** por página y por evento, pero no une eventos en un embudo por persona. Las tasas de abajo son cocientes de visitantes únicos en la misma ventana: una aproximación. Cuando haya ID de Clarity (y consentimiento), los embudos por sesión se pueden contrastar allí.

## North Star

**Personas que practican en el demo por semana**: visitantes únicos con el evento `oral_room_join` y `demo = true`, de lunes a domingo.

Por qué: la propuesta es «tutor de IA para práctica oral». Llegar a la sala de práctica es el momento en que se entiende el producto; el panel del profesor es el apoyo. Se mide la práctica, no las visitas.

## KPIs de entrada

| # | KPI | Definición exacta | Fórmula | Fuente | Frecuencia |
|---|---|---|---|---|---|
| 1 | **Adquisición** | Visitantes únicos que ven la bienvenida | visitantes(`/welcome`) | Vercel Analytics › Pages | Semanal |
| 2 | **Activación** | Parte de quienes llegan que entra al demo | visitantes(`demo_start`) ÷ visitantes(`/welcome`) | Evento `demo_start` (propiedad `from`: `welcome`, `login`, `register`, `link`) | Semanal |
| 3 | **Momento de valor** | Parte de quienes entran al demo que llega a la práctica oral o abre una ficha de estudiante | visitantes(`oral_room_join` o `student_open`) ÷ visitantes(`demo_start`) | Eventos `oral_room_join`, `student_open` | Semanal |
| 4 | **Uso profundo** | Parte de quienes llegan a la sala que graban y envían un mensaje de voz | visitantes(`oral_message_send`) ÷ visitantes(`oral_room_join`) | Eventos `oral_message_send`, `oral_room_join` | Semanal |
| 5 | **Conversión (caso)** | Parte de quienes llegan que piden más: abren el caso de estudio o escriben a soporte | visitantes(`case_study_open` o `support_contact`) ÷ visitantes(`/welcome`) | Eventos `case_study_open`, `support_contact` | Semanal |

Retención: no aplica mientras no haya cuentas. Con backend real, el KPI sería «profesores con al menos un estudiante que practicó esta semana».

### Señales de demanda y de fricción

No son KPIs; se vigilan.

| Señal | Evento | Qué indica |
|---|---|---|
| Intentos de cuenta real | `login_submit`, `signup_submit` | Gente que quiere usar el producto de verdad: argumento para reactivar el backend |
| Fallos de login | `login_error` | Hoy, siempre: el backend no responde |
| Rutas rotas | `page_not_found` (propiedad `path`) | Enlaces mal escritos o antiguos que conviene redirigir |
| Aceptación de medición | `consent_set` (`value`) | Solo con Clarity activo |

## Guardarraíles

| Guardarraíl | Umbral | Cómo se mide |
|---|---|---|
| LCP | < 2,5 s (p75) | Lighthouse móvil en cada PR; datos de campo si el dueño activa Vercel Speed Insights |
| INP | < 200 ms (p75) | Igual que LCP |
| CLS | < 0,1 | Igual que LCP |
| Errores de consola | 0 en producción | Revisión tras cada despliegue |
| Accesibilidad | Lighthouse 100 en `/welcome`; sin regresiones WCAG 2.2 AA | Lighthouse y [`docs/USABILIDAD.md`](./USABILIDAD.md) |
| Honestidad | Ninguna cifra, testimonio o logo fuera de los datos de ejemplo marcados | Revisión en cada PR |

## Línea base

| KPI | Valor | Fecha de medición |
|---|---|---|
| Todos | **Por medir** | Primera lectura el **8 de enero de 2027**, con dos semanas completas de datos tras el despliegue de este PR |

Al fijar la línea base, anotar aquí el valor y la ventana usada. Las metas se ponen después, con esos datos.
