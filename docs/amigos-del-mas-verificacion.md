# Verificación — Amigos del Mas, fase 1

Fecha: 8 de diciembre de 2026. Alcance: demostración local, sin altas reales,
escrituras en Supabase ni despliegue.

## Recorrido comprobado

La extensión local también se revisó con la entrada de invitado, la vista de
administradora de prueba, la asignación local de un rol, el panel de mejoras con
porcentajes económicos y las oportunidades agrupadas por proyecto. La sesión y los
roles son datos de `localStorage` de la demo, no identidad ni autorización real.

La persona navega por los equipos y proyectos, elige intereses y participación
ficticia, y vuelve a encontrar sus selecciones en Mi espacio. El estado pasa de
los controles React a `localStorage` y se vuelve a leer al navegar o recargar.
No hay API de inscripciones ni identidad real en esta fase.

| Comprobación | Resultado |
| --- | --- |
| Equipos y proyectos | Directorios y detalles navegables con relaciones válidas |
| Filtros combinados | Mantenimiento + En proceso muestra Sala Karuna |
| Sin coincidencias | Archivado muestra el estado vacío y permite restablecer filtros |
| Participación | Proyecto y tarea aparecen en Mi espacio sin pertenecer a un equipo |
| Persistencia | La participación se conserva tras recargar |
| Retirada | Se pide confirmación; al aceptar desaparece la tarea de Mi espacio |
| Intereses | Jardinería muestra la tarea de los bancales; «todas» recupera las cinco |
| Equipo con aprobación | Economía guarda una solicitud local pendiente |
| Propuesta | Campos vacíos impiden guardar; una idea válida aparece como borrador no enviado |
| Calendario | Diciembre y enero, vista mensual/lista y asistencia de ejemplo |
| Horas | Un evento a las 17:00 UTC se presenta a las 18:00 en Madrid en diciembre |
| Enlaces a eventos | Incluyen el mes para abrir encuentros de enero desde otra sección |
| Biblioteca | Filtro de equipo y expansión del texto de ejemplo |
| Descargas | Archivo `.txt` servido por HTTP y contenido verificado contra los fixtures |
| Reinicio | Se puede restablecer la demo; se limpiaron las selecciones creadas durante la prueba |
| Teclado | Escape cierra el menú; el enlace de salto sitúa el foco en `#contenido` |
| Responsive | Revisados inicio a 390, 768 y 1440 px; calendario móvil sin desbordamiento horizontal |
| Imágenes | Recursos locales; las imágenes de proyectos se cargan al desplazarse |
| Navegador | Sin errores de consola en la revisión de las pantallas comunitarias |
| Vista compilada | 19 rutas y recursos de demostración responden correctamente por HTTP |

## Comprobaciones automáticas

- `npm run test`: ocho pruebas correctas sobre hitos, progreso económico, relaciones, fechas y textos descargables.
- `npm run lint`: sin errores ni advertencias de ESLint.
- `npm run typecheck`: sin errores de TypeScript.
- `npm run build`: compilación de Next.js completada.
- `git diff --check`: sin errores de espacios.

El ejecutor nativo de Node puede advertir que detecta módulos ES en los archivos
TypeScript: no es un fallo de las pruebas.

## Límites de la revisión

No se ha realizado una auditoría exhaustiva de WCAG 2.2 ni de seguridad. Las
pruebas de roles, invitaciones, RLS, plazas concurrentes y archivos privados
pertenecen a las siguientes fases. La reducción de movimiento se implementa
mediante la media query correspondiente; no se modificaron los ajustes del sistema.

El navegador integrado no informó de la finalización del evento de descarga
durante la prueba. Se verificaron la lectura, el enlace HTTP al texto y la
correspondencia exacta del archivo servido con el documento de ejemplo.

Al mover `proxy.ts` junto a `src/app`, el servidor de desarrollo conservó
brevemente una referencia a la ruta anterior. Se detuvo para arrancar una vista
local desde la compilación, sin esa caché de desarrollo. Las rutas inexistentes
utilizan la pantalla «No encontramos este rincón»; Next.js puede responder 200
cuando esa pantalla se entrega mediante streaming.

Las fotografías son recursos provisionales y los nombres, fechas y avances son
ficticios. La demo no debe utilizarse como espacio privado de la comunidad.
