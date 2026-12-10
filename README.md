# Amigos del Mas

Primera fase local de la comunidad de Amigos del Mas de Borràs. Interfaz en
español con Next.js App Router, TypeScript, Tailwind CSS y Lucide.

## Ejecutar en local

Verificado con Node.js 24.11.1. Instalar las dependencias y arrancar:

```bash
npm install
npm run dev -- --hostname 127.0.0.1
```

Abrir <http://127.0.0.1:3000>. Para probar la compilación:

```bash
npm run build
npm run start -- --hostname 127.0.0.1
```

Detener el servidor anterior antes de arrancar otro en el mismo puerto.

## Qué incluye esta fase

- Inicio con cabecera panorámica, cinco equipos, proyectos, cuidados y mejoras,
  próximos encuentros y comunicados.
- Navegación lateral en escritorio y menú móvil con etiquetas.
- Directorio y detalle de los cinco equipos, con inscripción directa o
  solicitud de incorporación simulada según el equipo.
- Proyectos con búsqueda y filtros combinables por equipo y estado.
- Detalles de proyecto con hitos, tareas, recursos, documentos y encuentros.
- `LevitationProgress`: SVG original de un monje cuya altura se calcula con hitos
  de proyecto o con el porcentaje económico explícito de una mejora. Un dato por
  definir no inventa un porcentaje.
- `/ingreso` con invitado, inscripción y acceso simulado; Mi espacio incluye una
  vista local de administradora para probar administradoras de proyectos y jefas
  de equipo. No son permisos reales.
- `/mejoras` y sus detalles para cuidados cotidianos, cantidades cubiertas y
  cantidades orientativas. No hay pagos en esta fase.
- Oportunidades agrupadas por proyecto en tarjetas desplegables; los intereses
  son un filtro opcional.
- Calendario mensual y de lista, filtros de equipo y confirmación de asistencia
  ficticia. Fechas ISO en UTC y presentación en `Europe/Madrid`.
- Biblioteca de textos ficticios, lectura y enlaces de descarga `.txt`.
- Mi espacio con equipos, proyectos, tareas, encuentros, intereses, guardados
  y borradores locales de propuestas. Confirmación al retirarse y opción de
  restablecer la demo.
- Texto principal de 18 px, foco visible, enlace para saltar al contenido,
  controles con nombre accesible y respeto por `prefers-reduced-motion`.

La aplicación muestra que es una **demo con datos ficticios**. Las selecciones,
la sesión local y los roles de prueba se guardan en la clave
`amigos-del-mas-demo-v1` de `localStorage`, solo en el
navegador actual. No representan inscripciones, aprobaciones ni solicitudes
reales. La demo no tiene identidad verificada ni control de acceso privado;
no debe usarse con datos de personas reales.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio de Amigos del Mas |
| `/equipos`, `/equipos/[slug]` | Equipos y detalle |
| `/proyectos`, `/proyectos/[slug]` | Proyectos y detalle |
| `/mejoras`, `/mejoras/[slug]` | Cuidados y mejoras del Mas |
| `/colaborar` | Intereses y oportunidades |
| `/calendario` | Mes y lista; `?mes=2027-01` abre un mes concreto |
| `/biblioteca` | Documentos ficticios |
| `/mi-espacio` | Participación y borradores del navegador |
| `/ingreso` | Entrar, inscribirse o seguir como invitado |
| `/propuestas/nueva` | Guardar una propuesta de ejemplo |
| `/novedades` | Comunicados de ejemplo |

## Programa de estancias anterior

Se conserva por separado:

- `/estancias`: antiguo listado de proyectos de estancias.
- `/estancias/[slug]`: antiguo detalle de estancia.
- `/estancias/inicio`: portada anterior.
- `/programa`: explicación del programa anterior.
- `/acceso`, `/crear-cuenta`, `/cuenta` y `/admin`: pantallas anteriores.

Los enlaces internos del programa anterior se han actualizado a `/estancias`.
Las páginas comunitarias usan su propio dominio y datos locales, sin reutilizar
el modelo de precios y solicitudes de estancia.

## Datos e imágenes

- `src/data/community/demo.ts`: equipos, proyectos, hitos, tareas, eventos,
  documentos y comunicados ficticios. Incluye personas y fechas de ejemplo.
- `src/domain/community`: tipos y cálculo del avance.
- `src/components/community`: navegación y componentes de la comunidad.
- `src/components/progress/levitation-progress.tsx`: monje y progreso accesible.
- `src/app/(comunidad)/community.css`: estilos aislados del programa anterior.
- `public/images/community`: fotografías de ambientación provisionales; sus
  fuentes están en el README de esa carpeta. No son fotografías oficiales del Mas.
- `public/demo-documents`: descargas de ejemplo en texto plano, sin archivos privados.

La cabecera reutiliza `public/images/mas-borras-home.png`, que ya estaba en el
repositorio y se identifica como provisional. No se han generado fotografías.
Para sustituir los recursos visuales, cambiar las rutas de imágenes en el
catálogo de datos y la cabecera; conservar texto alternativo cuando aporte información.
Si cambian los textos de biblioteca, actualizar también las descargas: las
pruebas comprueban que coinciden.

## Comprobaciones

```bash
npm run test
npm run lint
npm run typecheck
npm run build
```

Las pruebas usan el ejecutor de Node y su soporte para TypeScript, sin instalar
un framework adicional. Comprueban el cálculo por hitos, integridad de las
relaciones de ejemplo, próximos eventos, horas de Madrid y descargas de texto.

La revisión de esta entrega está documentada en `docs/amigos-del-mas-verificacion.md`.
La revisión manual del navegador cubre los recorridos de participación,
persistencia, filtros, formularios y diseño responsive; no sustituye una auditoría
completa de accesibilidad ni pruebas de seguridad de las fases posteriores.

## Supabase y fases posteriores

La comunidad de fase 1 no necesita credenciales y sus rutas no consultan la
instancia Supabase aunque exista `.env.local` del programa anterior. El proxy
mantiene el comportamiento anterior para las rutas de ese programa.

`.env.example` contiene únicamente nombres de variables sin claves reales.
Los clientes SSR/browser y las migraciones existentes pertenecen al programa
anterior; no son todavía el esquema de Amigos del Mas. No se han ejecutado
migraciones en esta fase.

Para las siguientes fases se revisará el esquema antes de conectar Supabase:
Auth por invitación, roles por equipo, RLS en todas las tablas privadas,
inscripciones seguras, Storage privado y administración. La propuesta está en
`docs/amigos-del-mas-plan.md`. La clave `SUPABASE_SERVICE_ROLE_KEY` debe
permanecer exclusivamente en el servidor.

Esta entrega no configura ni publica Vercel o GitHub. La preparación del
despliegue corresponde a una fase posterior, una vez implementado el acceso privado.
