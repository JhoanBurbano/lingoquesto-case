# Demo de LingoQuesto

LingoQuesto se muestra como caso de portafolio. Para recorrerlo no hace falta registrarse: el **modo demo** abre la app por dentro con datos inventados, guardados solo en el navegador.

## Por qué hay un modo demo

El backend original (Supabase) ya no responde: su dominio no resuelve. Por eso el login y el registro reales no funcionan, y el caso no puede depender de ellos. El modo demo:

- crea una sesión local de «Profesora Demo» (rol profesor), sin llamadas a la red;
- se recuerda al recargar (clave `lingoquesto_demo` en `localStorage`);
- se cierra con «Cerrar sesión», que vuelve a la bienvenida;
- se marca siempre en la cabecera con la etiqueta **«Demo · datos de ejemplo»**.

Todos los datos son ficticios: los 12 estudiantes del panel (`src/data/students.ts`) y las salas, participantes y mensajes de la práctica oral (`src/lib/demo.ts`, nombres terminados en «(ejemplo)»). No representan usuarios ni métricas reales.

## Rutas

Producción: https://lingoquesto-case.vercel.app

| Ruta | Qué muestra | Sesión |
|---|---|---|
| `/` | Redirige a `/welcome` | pública |
| `/welcome` | Bienvenida: marca, propuesta y «Entrar al demo» | pública |
| `/demo` | Activa el demo y abre `/dashboard` | pública |
| `/demo?to=/oral-practice` | Activa el demo y abre la ruta indicada | pública |
| `/auth/login` | Login, con el atajo «¿Vienes a ver el demo?» | pública |
| `/auth/register` | Registro: avisa antes del formulario de que las cuentas reales están en pausa y ofrece el demo | pública |
| `/privacidad` | Qué se guarda y qué se mide; permite cambiar el consentimiento de Clarity | pública |
| `/terminos` | Condiciones de uso del demo | pública |
| cualquier otra ruta | Página 404 propia con salida al demo y al inicio | pública |
| `/support` | Soporte (en el demo el formulario no envía mensajes y lo dice) | pública |
| `/dashboard` | Panel del profesor: métricas, filtros y 12 estudiantes | demo |
| `/dashboard` → clic en un estudiante | Ficha del estudiante: sesiones, pronunciación y grabaciones | demo |
| `/oral-practice` | Práctica oral: entra solo a la sala «Conversación B1 · Viajes» con mensajes de ejemplo; se puede grabar un mensaje (queda en el navegador) | demo |
| `/achievements` | Logros y gamificación | demo |
| `/slides` | Caso de estudio en diapositivas | demo |
| `/students`, `/activities`, `/reports`, `/progress`, `/calendar`, `/notifications`, `/settings` | Estado «Próximamente» de cada sección | demo |

## Para grabar el video de portada

Abrir en una ventana de 1440 × 900 (o 390 px de ancho para teléfono), en este orden:

1. https://lingoquesto-case.vercel.app/welcome?demo → pulsar «Entrar al demo».
2. https://lingoquesto-case.vercel.app/demo?to=/dashboard&demo → bajar hasta las tarjetas de estudiantes y abrir una ficha.
3. https://lingoquesto-case.vercel.app/demo?to=/oral-practice&demo → conversación de ejemplo.
4. https://lingoquesto-case.vercel.app/demo?to=/achievements&demo
5. https://lingoquesto-case.vercel.app/auth/login?demo → el login con el atajo del demo.

El parámetro `?demo` oculta el aviso de medición (solo aparece si hay ID de Clarity). Esperar ~1 s tras cada carga para que terminen las entradas animadas.

## Pendientes

- **Backend:** reactivar o reemplazar el proyecto de Supabase para que vuelvan el login, el registro y el chat de voz en tiempo real (`/voice-chat`).
- **Fuente:** Satoshi se sirve desde Fontshare (su distribuidor oficial). Falta alojarla en el propio sitio con los archivos `.woff2`.
- **Tests:** tres pruebas del composable antiguo `useVoiceChat` quedaron desfasadas de la implementación y están omitidas (`it.skip`).
- **Isotipo:** se usa el isotipo existente del proyecto; un isotipo propio sigue pendiente de diseño.
- **Variables sin uso:** `VITE_TEST_EMAIL`, `VITE_TEST_PASSWORD` y `VITE_TEST_USER_NAME` ya no se usan (antes quedaban dentro del JavaScript público). Conviene borrarlas en Vercel y cambiar esa contraseña si se reutiliza.
