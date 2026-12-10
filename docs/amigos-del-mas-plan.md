# Amigos del Mas — propuesta de implementación local

Estado: fase 1 aprobada por el usuario el 8 de diciembre de 2026; implementación local realizada.
Fecha: 7 de diciembre de 2026.

## Punto de partida

El repositorio ya contiene Next.js 16.2.12 con App Router, React 19,
TypeScript, Tailwind CSS 4, Lucide y clientes Supabase SSR y navegador.
Dispone de páginas públicas, de participante y de administración.
El modelo actual corresponde a estancias, modalidades, solicitudes y
alojamiento; no representa todavía la comunidad descrita en el nuevo documento.

Se propone aprovechar las dependencias y utilidades existentes e incorporar
el dominio comunitario por separado. La primera fase no ejecutará migraciones
ni utilizará datos de una instancia remota de Supabase. Se conservarán las
migraciones anteriores para estudiar la transición antes de conectar datos reales.

## Arquitectura

- Next.js App Router para páginas y layouts compartidos.
- Componentes de servidor por defecto; componentes de cliente para filtros,
  menú móvil, selección de intereses y participación simulada.
- TypeScript para las entidades comunitarias y Zod para validaciones.
- Tailwind y variables CSS para colores, tipografía, espaciado y estados.
- Capa de datos comunitarios independiente: fixtures locales en fase 1 y
  consultas a Supabase con sesión del usuario a partir de fase 2.
- Supabase PostgreSQL, Auth y Storage privado en las fases correspondientes.
- Autorización en el servidor y RLS; la navegación no constituye una barrera
  de seguridad. Las páginas privadas requerirán sesión cuando se conecte Auth.
- Git para versionar cambios locales. GitHub y Vercel quedan para una fase
  posterior, sin publicación en esta primera entrega.

La demo mostrará de forma visible que sus personas, fechas, propuestas y
avances son ficticios. Las interacciones locales se identificarán como
simuladas; nunca mostrarán una inscripción real o un correo enviado.

## Mapa de páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Bienvenida, equipos, proyectos, avances, encuentros y novedades |
| `/equipos` | Los cinco equipos |
| `/equipos/[slug]` | Propósito, objetivos, límites, integrantes, proyectos y documentos |
| `/proyectos` | Proyectos con filtros por equipo y estado |
| `/proyectos/[slug]` | Objetivo, equipos, hitos, tareas y participación |
| `/propuestas/nueva` | Formulario breve para presentar una idea |
| `/calendario` | Vista mensual y lista, con filtro por equipo |
| `/colaborar` | Intereses, habilidades y oportunidades abiertas |
| `/biblioteca` | Documentos con filtros y permisos |
| `/mi-espacio` | Equipos, proyectos, tareas, encuentros, propuestas y perfil |
| `/acceso` | Acceso privado |
| `/invitacion/[token]` | Alta mediante invitación válida |
| `/recuperar-contrasena` | Recuperación de acceso |
| `/admin` | Administración de personas, equipos, propuestas y contenidos |

La fase 1 implementará una versión navegable de las siete secciones
principales y de los detalles de equipo y proyecto. Las pantallas de gestión,
autenticación y propuestas se completarán en sus fases; no se anunciarán como
funciones reales mientras no estén implementadas.

## Diseño

- Cabecera panorámica y navegación lateral en escritorio, como la referencia.
- Menú móvil con etiquetas y acceso visible a las secciones principales.
- Verde oliva y salvia, blanco cálido, beige y acentos de lavanda.
- Títulos con Cormorant Garamond y textos con Inter, ya presentes en el proyecto.
- Texto general mínimo de 18 px, controles grandes, foco visible y contraste AA.
- Fotografías provisionales identificadas y sustituibles desde un catálogo de
  recursos. No se presentarán imágenes generadas como fotografías reales del Mas.
- `LevitationProgress` con SVG original, porcentaje textual y altura calculada
  a partir de hitos completados. Un proyecto sin hitos mostrará «Sin hitos definidos».
- El monje seguirá la segunda captura: figura sencilla en tonos tierra,
  sombra en el suelo y elevación vertical. Movimiento suave y respeto por
  `prefers-reduced-motion`.
- Sin barras económicas, donaciones, pagos, clasificaciones ni métricas personales.

## Esquema relacional propuesto para fases 2–4

Todas las entidades tendrán UUID, restricciones e índices según sus consultas.
Las tablas mutables incluirán `created_at` y `updated_at`.

| Tabla | Relaciones y datos principales |
| --- | --- |
| `profiles` | Identidad de `auth.users`, nombre y preferencias mínimas |
| `user_roles` | Perfil y rol global; asignación exclusivamente administrativa |
| `teams` | Nombre, slug único, propósito, objetivos, límites y modo de inscripción |
| `team_members` | Equipo y perfil únicos; rol dentro del equipo y estado de aprobación |
| `projects` | Título, slug, descripción, objetivo, responsable, estado y fechas opcionales |
| `project_teams` | Proyecto y equipo únicos; responsabilidad o colaboración |
| `project_members` | Proyecto y perfil únicos, con estado de participación |
| `milestones` | Proyecto, título, orden y fecha de finalización |
| `tasks` | Proyecto, responsable, descripción, fecha, capacidad opcional y estado |
| `task_members` | Tarea y perfil únicos, con estado de inscripción |
| `events` | Equipo, proyecto opcional, inicio y fin `timestamptz`, lugar o enlace |
| `event_attendees` | Evento y perfil únicos, con confirmación de asistencia |
| `documents` | Metadatos, autor, categoría, equipo/proyecto y ruta privada de Storage |
| `announcements` | Comunicado, autor y estado de publicación |
| `skills` | Catálogo de intereses y habilidades |
| `user_skills` | Perfil y habilidad únicos |
| `task_skills` | Tarea y habilidad únicas |
| `invitations` | Correo restringido, hash del token, caducidad y canje |
| `project_budgets` | Presupuesto opcional separado y con visibilidad restringida |

Los coordinadores se asignarán por equipo; no tendrán permisos globales de
administración. Una restricción garantizará un único equipo responsable por
proyecto. Las propuestas utilizarán `projects` y sus estados, sin duplicarlas
en otra tabla. Los hitos serán la única fuente del porcentaje de avance.

Las inscripciones con plazas se resolverán en transacciones de base de datos
con bloqueo del registro de tarea y comprobación de capacidad, evitando
duplicados y sobreocupación. Las invitaciones se validarán y canjearán en el
servidor, sin permitir asignación de roles desde formularios.

Las políticas RLS limitarán lectura y escritura a miembros autorizados,
coordinadores de los equipos correspondientes y administradores. Storage
mantendrá los documentos privados. Las cuentas nuevas no tendrán acceso
comunitario hasta completar una invitación válida. La eliminación de cuentas
incluirá una política explícita para los documentos y contenidos compartidos.

El esquema es una propuesta para revisar frente a las migraciones existentes;
no se aplicará como sustitución directa del esquema actual.

## Organización de carpetas

```text
src/
  app/
    (comunidad)/          # Inicio y secciones comunitarias con layout común
    (auth)/               # Acceso, invitación y recuperación
    admin/                # Gestión protegida en fases posteriores
  components/
    community/            # Equipos, proyectos, encuentros y navegación
    progress/             # LevitationProgress y figura SVG
    ui/                   # Controles accesibles compartidos
  domain/
    community/            # Tipos, estados, validaciones y cálculo por hitos
  data/
    community/            # Fixtures y acceso a datos
  lib/
    supabase/             # Clientes existentes y autorización
public/
  images/community/       # Recursos visuales sustituibles
supabase/
  migrations/             # Evolución versionada, sin reescribir el historial
docs/
  amigos-del-mas-plan.md
```

Antes de mover las rutas actuales se resolverán sus conflictos, especialmente
`/` y `/proyectos`. Las páginas de estancias que sigan siendo útiles se
conservarán bajo rutas explícitas del programa anterior durante la transición.
Se documentará el mapa definitivo y los enlaces de compatibilidad.

## Plan y criterios de entrega

1. **Fase 1 — demo local.** Layout, inicio fiel a las capturas, siete secciones,
   detalles de equipos y proyectos, filtros, datos ficticios y componente de
   levitación. Verificar navegación, móvil, teclado, estados vacíos y el cálculo
   con 0 %, 50 %, 100 % y sin hitos. Actualizar README y dejar un servidor local.
2. **Fase 2 — acceso privado.** Revisar evolución SQL, Auth por invitación,
   recuperación, roles y RLS. Verificar accesos cruzados y escalada de privilegios.
3. **Fase 3 — participación real.** Equipos, propuestas, aprobación administrativa,
   proyectos, hitos, tareas e inscripciones. Verificar unicidad y concurrencia.
4. **Fase 4 — recursos personales.** Calendario conectado con zona Europe/Madrid,
   biblioteca privada y Mi espacio. Verificar permisos y asistencia.
5. **Fase 5 — cierre operativo.** Administración, revisión de accesibilidad y
   seguridad, eliminación de cuentas, documentación y preparación del despliegue.

Cada fase incluirá pruebas proporcionales a su funcionalidad, lint,
comprobación de tipos y compilación antes de darse por terminada.
Solo se ampliarán fases cuando la anterior esté revisada.

## Alcance aprobado

El usuario aprobó la fase 1 local y la transición de la portada actual de estancias a
«Amigos del Mas», conservando el programa anterior durante la transición.
No hace falta elegir servicios ni proporcionar credenciales para esa fase.
Las fotos oficiales y las reglas definitivas de inscripción de cada equipo
pueden decidirse después, antes de conectar contenido real.

## Extensión local acordada · diciembre de 2026

Se añadió una maqueta navegable del acceso con tres caminos: invitado, inscripción
local y entrada de una persona ya inscrita. También existe una vista de
administradora de demostración para probar la separación entre administradoras de
proyectos y jefas de equipo. Ninguno de estos controles concede permisos reales.

La portada separa los proyectos de las **Cuidados y mejoras del Mas**. Estas últimas
pueden mostrar un importe orientativo, la cantidad cubierta y el porcentaje con la
figura de levitación; los datos son ficticios y no hay pagos. El primer proyecto
editorial de ejemplo pasa a ser **Mapa vivo del Mas**, con hitos y tareas para
historias, recorridos, mapas, QR y señalización. Las oportunidades de colaboración
se agrupan por proyecto en tarjetas desplegables y los intereses sirven como filtro
opcional.
