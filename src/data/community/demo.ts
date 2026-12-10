import type {
  CommunityDocument,
  CommunityEvent,
  CommunityImprovement,
  CommunityProject,
  CommunityTask,
  Team,
} from "@/domain/community/types";
const physicalParticipation = (summary: string, tools: { name: string; availability: "mas" | "needed" | "optional"; note?: string }[], requiresStay = true) => ({
  requiresStay,
  summary,
  stayOptions: [
    { id: "individual-completa", title: "Habitación individual · aportación completa", roomType: "private" as const, pricePerNightCents: 15000, nights: 3, totalCents: 45000, description: "150 € por noche, 450 € por tres noches." },
    { id: "individual-reducida", title: "Habitación individual · aportación reducida", roomType: "private" as const, pricePerNightCents: 11000, nights: 3, totalCents: 33000, description: "110 € por noche, 330 € por tres noches." },
    { id: "compartida-completa", title: "Habitación compartida · aportación completa", roomType: "shared" as const, pricePerNightCents: 13500, nights: 3, totalCents: 40500, description: "135 € por noche, 405 € por tres noches." },
    { id: "compartida-reducida", title: "Habitación compartida · aportación reducida", roomType: "shared" as const, pricePerNightCents: 9000, nights: 3, totalCents: 27000, description: "90 € por noche, 270 € por tres noches." },
  ],
  financingOptions: [
    { percent: 70 as const, label: "Financiación orientativa del 70 %", description: "Para que puedas participar cuando el coste sea una barrera." },
    { percent: 50 as const, label: "Financiación orientativa del 50 %", description: "Una ayuda parcial para repartir el coste de la estancia." },
  ],
  ownLaundryOption: true,
  tools,
  materialsNote: "El proyecto debe poder realizarse con los recursos que el Mas ya tiene. Si puedes traer material propio, se puede acordar una compensación o ajuste de la estancia con coordinación; no es automático.",
});

// Every person, initiative, date and milestone below is fictional demo content.
export const teams: Team[] = [
  {
    slug: "filosofia",
    name: "Filosofía",
    summary: "Identidad, valores y transmisión de la enseñanza.",
    icon: "book",
    image: "/images/community/mountains.jpg",
    tone: "peach",
    projectPalette: ["#637b59", "#81986d", "#a5b88f"],
    purpose:
      "Hacer del Mas un espacio de compromiso y comprensión con el presente.",
    objectives: [
      "Preservar y compartir las enseñanzas.",
      "Abrir espacios de reflexión y lectura.",
      "Acercar la filosofía a nuevas generaciones.",
    ],
    coordinator: "Clara · perfil de ejemplo",
    members: ["Clara", "Joan", "Lucía"],
    approval: false,
  },
  {
    slug: "economia",
    name: "Economía",
    summary: "Sostenibilidad, recursos e iniciativas.",
    icon: "sprout",
    image: "/images/community/quiet.jpg",
    tone: "sage",
    projectPalette: ["#9b7846", "#b7945c", "#cfb37b"],
    purpose:
      "Pensar juntos cómo sostener la vida del Mas con responsabilidad, sencillez y una mirada a largo plazo.",
    objectives: [
      "Explorar iniciativas sostenibles.",
      "Cuidar y optimizar los recursos disponibles.",
      "Acompañar la planificación de los proyectos.",
    ],
    limits:
      "Este espacio no publica contabilidad interna ni recoge aportaciones económicas.",
    coordinator: "Pau · perfil de ejemplo",
    members: ["Pau", "Marta"],
    approval: true,
  },
  {
    slug: "eventos",
    name: "Eventos y proyectos",
    summary: "Encuentros y nuevas formas de habitar el Mas.",
    icon: "calendar",
    image: "/images/community/flowers.jpg",
    tone: "lavender",
    projectPalette: ["#8d698a", "#ab86a6", "#c6a9c1"],
    purpose:
      "Dar forma a encuentros que nos permitan conocernos, aprender y compartir la vida del lugar.",
    objectives: [
      "Preparar encuentros abiertos a la comunidad.",
      "Acompañar las nuevas propuestas.",
      "Facilitar la participación de todas las edades.",
    ],
    limits:
      "Las fechas y actividades necesitan coordinación y aprobación antes de anunciarse como definitivas.",
    coordinator: "Marta · perfil de ejemplo",
    members: ["Marta", "Clara", "Leo"],
    approval: false,
  },
  {
    slug: "apoyo-fisico",
    name: "Apoyo físico",
    summary: "Reparaciones y trabajos especializados.",
    icon: "hammer",
    image: "/images/mas-borras-home.png",
    tone: "sand",
    projectPalette: ["#95633f", "#b17f58", "#c99e78"],
    purpose:
      "Poner habilidades prácticas al servicio del cuidado de la casa y sus espacios compartidos.",
    objectives: [
      "Detectar necesidades de reparación.",
      "Organizar trabajos con personas capacitadas.",
      "Mejorar el confort y la accesibilidad.",
    ],
    limits:
      "Las intervenciones técnicas se revisarán con profesionales. No se asignarán tareas de riesgo sin la formación adecuada.",
    coordinator: "Joan · perfil de ejemplo",
    members: ["Joan", "Pau"],
    approval: true,
  },
  {
    slug: "mantenimiento",
    name: "Mantenimiento",
    summary: "Jardinería, pintura y cuidado de espacios.",
    icon: "leaf",
    image: "/images/community/garden.jpg",
    tone: "cream",
    projectPalette: ["#6f875b", "#8da376", "#aec196"],
    purpose:
      "Cuidar el jardín y los pequeños gestos cotidianos que hacen del Mas un hogar compartido.",
    objectives: [
      "Acompañar los ritmos del jardín.",
      "Mantener acogedores los espacios comunes.",
      "Compartir saberes y prácticas de cuidado.",
    ],
    limits:
      "Participar es voluntario. Adaptamos las tareas a las posibilidades y al tiempo de cada persona.",
    coordinator: "Lucía · perfil de ejemplo",
    members: ["Lucía", "Leo", "Marta"],
    approval: false,
  },
];

const milestones = (titles: string[], completed: number) =>
  titles.map((title, i) => ({
    id: `hito-${i + 1}`,
    title,
    completed: i < completed,
  }));
export const projects: CommunityProject[] = [
  {
    slug: "encuentro-jovenes",
    title: "Encuentro de jóvenes en el Mas",
    summary:
      "Acercar la filosofía a nuevas generaciones a través de una experiencia compartida.",
    objective:
      "Crear un fin de semana de escucha, naturaleza y reflexión para jóvenes, construido junto a ellos.",
    image: "/images/community/gathering.jpg",
    visualColor: "#8d698a",
    teams: ["eventos"],
    status: "Propuesta",
    date: "Fecha por definir",
    responsible: "Marta · perfil de ejemplo",
    resources:
      "Ideas para el programa, acompañamiento y espacios de encuentro.",
    milestones: milestones(
      [
        "Imaginar un encuentro para jóvenes",
        "Proponer las lecturas para el encuentro",
        "Organizar la comida compartida",
        "Confirmar la fecha y celebrar el encuentro",
      ],
      0,
    ),
    open: true,
    physical: physicalParticipation(
      "El encuentro combina preparación a distancia con un fin de semana presencial cuando la fecha quede confirmada.",
      [
        { name: "Material de lectura", availability: "mas", note: "La coordinación prepara una selección." },
        { name: "Sábanas y toallas", availability: "optional", note: "Puedes traer las tuyas para reducir lavandería." },
      ],
    ),
  },
  {
    slug: "sala-karuna",
    title: "Barnizado y lijado de cabañas",
    summary:
      "Cuidar la madera de las cabañas con arreglos sencillos y hechos a mano.",
    objective:
      "Lijar y barnizar algunas superficies de las cabañas para conservarlas y hacer más acogedor el espacio.",
    image: "/images/community/quiet.jpg",
    visualColor: "#95633f",
    teams: ["apoyo-fisico", "mantenimiento"],
    status: "En marcha",
    date: "Planificación abierta",
    responsible: "Joan · perfil de ejemplo",
    resources: "Lijadora, barniz, brochas, protección personal y manos para preparar las superficies.",
    milestones: milestones(
      [
        "Revisar las superficies de madera",
        "Lijar las cabañas",
        "Aplicar el barniz",
        "Revisar el acabado",
      ],
      2,
    ),
    open: true,
    physical: physicalParticipation(
      "La intervención requiere estar en el Mas para revisar, preparar y acondicionar la sala.",
      [
        { name: "Pulidora", availability: "mas", note: "Disponible en el Mas." },
        { name: "Lijadora", availability: "needed", note: "Se puede conseguir o traer si alguien dispone de una." },
        { name: "Guantes y protección", availability: "optional", note: "Trae tu equipo si lo prefieres." },
      ],
    ),
  },
  {
    slug: "jardin-compartido",
    title: "Cuidado del jardín",
    summary:
      "Mantener los espacios exteriores agradables y vivos durante todo el año.",
    objective:
      "Organizar un cuidado sencillo y sostenible de los caminos, plantas y zonas exteriores del Mas.",
    image: "/images/community/garden.jpg",
    visualColor: "#6f875b",
    teams: ["mantenimiento"],
    status: "En marcha",
    date: "Primavera · fecha de ejemplo",
    responsible: "Lucía · perfil de ejemplo",
    resources:
      "Herramientas de mano, guantes y ganas de compartir una mañana al aire libre.",
    milestones: milestones(
      [
        "Recorrer el jardín",
        "Cuidar los caminos y las plantas",
        "Realizar las tareas de temporada",
        "Compartir una guía de cuidados",
      ],
      1,
    ),
    open: true,
    physical: physicalParticipation(
      "Las tareas se realizan presencialmente; la planificación y la guía de cuidados también se pueden hacer a distancia.",
      [
        { name: "Herramientas de mano", availability: "mas", note: "El Mas cuenta con herramientas básicas." },
        { name: "Guantes de jardinería", availability: "optional" },
        { name: "Material de temporada", availability: "needed", note: "Se acuerda según las necesidades del jardín." },
      ],
    ),
  },
  {
    slug: "mapa-vivo-del-mas",
    title: "Mapa Gita",
    summary:
      "Crear caminos de lectura y escucha que conecten el paisaje del Mas con la Ashtavakra Gita.",
    objective:
      "Diseñar tres recorridos sencillos con mapas descargables, códigos QR y materiales autorizados de la Ashtavakra Gita que inviten a leer, escuchar y contemplar.",
    image: "/images/community/mountains.jpg",
    visualColor: "#637b59",
    teams: ["filosofia"],
    status: "Propuesta",
    date: "Primera ruta · por acordar",
    responsible: "Clara · perfil de ejemplo",
    resources:
      "Historias del Mas, selección de pasajes autorizados, mapas, QR y pequeñas señales para los caminos.",
    milestones: milestones(
      [
        "Elegir historias y pasajes autorizados",
        "Recorrer y documentar los caminos",
        "Preparar mapas, textos y recursos QR",
        "Colocar las señales y probar la ruta",
      ],
      1,
    ),
    open: true,
    physical: physicalParticipation(
      "La ruta se puede diseñar a distancia, pero recorrerla, marcarla y probar los códigos QR requiere ir al Mas.",
      [
        { name: "Móvil para probar los códigos QR", availability: "optional" },
        { name: "Señales, adhesivos o pequeñas piezas", availability: "needed", note: "Material sencillo por concretar." },
        { name: "Mapas y textos autorizados", availability: "mas", note: "Se preparan con el equipo de Filosofía." },
      ],
    ),
  },
  {
    slug: "recursos-conscientes-mas",
    title: "Recursos conscientes para el Mas",
    summary:
      "Observar cómo usamos agua, energía y materiales para sostener el espacio con sencillez.",
    objective:
      "Crear un plan práctico de sostenibilidad que reduzca consumos y compras innecesarias sin perder la calma ni la acogida del Mas.",
    image: "/images/community/quiet.jpg",
    visualColor: "#b7945c",
    teams: ["economia"],
    status: "Propuesta",
    date: "Primera revisión · por acordar",
    responsible: "Pau · perfil de ejemplo",
    resources:
      "Observaciones de consumo, hábitos cotidianos y propuestas sencillas que la comunidad pueda probar.",
    milestones: milestones(
      [
        "Observar consumos y necesidades reales",
        "Proponer medidas sencillas y sostenibles",
        "Probar una mejora durante una temporada",
        "Compartir una guía de recursos conscientes",
      ],
      0,
    ),
    open: true,
  },
];

export const skills = [
  "Reflexionar y escribir",
  "Jardinería",
  "Reparaciones y construcción",
  "Organización de encuentros",
  "Cocina",
  "Apoyo a distancia",
  "Compartir ideas",
  "Otras habilidades",
];
export const improvements: CommunityImprovement[] = [
  {
    slug: "aire-sala-karuna",
    title: "Climatización de la Sala Karuna",
    location: "Sala Karuna",
    description: "Preparar una sala más amable para los encuentros durante todo el año.",
    targetCents: 180000,
    coveredCents: 117000,
    status: "En marcha",
    icon: "thermometer",
  },
  {
    slug: "frigorifico-cocina",
    title: "Frigorífico para la cocina de voluntarios",
    location: "Cocina de voluntarios",
    description: "Contar con un frigorífico sencillo para cuidar las comidas compartidas.",
    targetCents: 30000,
    coveredCents: 30000,
    status: "Completada",
    icon: "fridge",
  },
  {
    slug: "estores-sala-karuna",
    title: "Estores para la Sala Karuna",
    location: "Sala Karuna",
    description: "Mejorar la luz y el confort de la sala con una solución sencilla.",
    targetCents: null,
    coveredCents: 0,
    status: "Por definir",
    icon: "blinds",
  },
  {
    slug: "agua-del-pueblo",
    title: "Traer agua del pueblo",
    location: "Espacios comunes",
    description: "Estudiar una forma práctica de acercar agua a los espacios de uso compartido.",
    targetCents: null,
    coveredCents: 0,
    status: "En preparación",
    icon: "water",
  },
];
export const tasks: CommunityTask[] = [
  {
    id: "ideas-jovenes",
    title: "Compartir una actividad o una pregunta",
    description:
      "Compartir una actividad, una lectura o una pregunta que pueda abrir una conversación.",
    project: "encuentro-jovenes",
    milestoneId: "hito-1",
    skills: [
      "Compartir ideas",
      "Organización de encuentros",
      "Apoyo a distancia",
    ],
    date: "Sin fecha límite en la demo",
    responsible: "Marta",
  },
  {
    id: "historias-gita",
    title: "Seleccionar historias y pasajes del Gita",
    description:
      "Una persona con conocimiento de Advaita puede ayudarnos a elegir historias y referencias autorizadas para cada parada.",
    project: "mapa-vivo-del-mas",
    milestoneId: "hito-1",
    skills: ["Reflexionar y escribir", "Compartir ideas"],
    date: "A tu ritmo",
    responsible: "Clara",
  },
  {
    id: "recorrer-caminos",
    title: "Recorrer y documentar los caminos",
    description:
      "Registrar recorridos, puntos de interés y pequeñas historias del paisaje para preparar los mapas.",
    project: "mapa-vivo-del-mas",
    milestoneId: "hito-2",
    skills: ["Apoyo a distancia", "Compartir ideas"],
    date: "Fecha por acordar",
    responsible: "Por definir",
    physical: physicalParticipation(
      "Esta tarea consiste en ir al Mas para recorrer y documentar los caminos.",
      [
        { name: "Móvil o cámara", availability: "optional" },
        { name: "Calzado cómodo", availability: "needed" },
      ],
    ),
  },
  {
    id: "recursos-qr",
    title: "Preparar mapas y recursos QR",
    description:
      "Reunir textos, audios, vídeos y enlaces autorizados en un PDF claro y fácil de descargar.",
    project: "mapa-vivo-del-mas",
    milestoneId: "hito-3",
    skills: ["Reflexionar y escribir", "Apoyo a distancia"],
    date: "A tu ritmo",
    responsible: "Por definir",
  },
  {
    id: "marcar-rutas",
    title: "Marcar y probar las rutas",
    description:
      "Conseguir materiales sencillos, colocar las señales y probar que cada QR lleva al lugar correcto.",
    project: "mapa-vivo-del-mas",
    milestoneId: "hito-4",
    skills: ["Reparaciones y construcción", "Otras habilidades"],
    date: "Fecha por acordar",
    responsible: "Por definir",
    physical: physicalParticipation(
      "La colocación y prueba de las señales se hace en el Mas.",
      [
        { name: "Herramientas básicas", availability: "mas" },
        { name: "Señalética y adhesivos", availability: "needed" },
        { name: "Móvil para probar cada QR", availability: "optional" },
      ],
    ),
  },
  {
    id: "bancales",
    title: "Cuidar los caminos y las plantas",
    description:
      "Una mañana tranquila para cuidar los caminos y las plantas. No necesitas experiencia previa.",
    project: "jardin-compartido",
    milestoneId: "hito-2",
    skills: ["Jardinería", "Otras habilidades"],
    date: "Fecha por acordar",
    responsible: "Lucía",
    physical: physicalParticipation(
      "Cuidar el jardín es una mañana presencial en el Mas.",
      [
        { name: "Azadas y herramientas de mano", availability: "mas" },
        { name: "Guantes", availability: "optional" },
      ],
    ),
  },
  {
    id: "sala",
    title: "Preparar el barnizado de las cabañas",
    description:
      "Ayudar a revisar las superficies, ordenar los materiales y preparar el trabajo de lijado y barnizado.",
    project: "sala-karuna",
    milestoneId: "hito-3",
    skills: ["Reparaciones y construcción", "Compartir ideas"],
    date: "Fecha por acordar",
    responsible: "Joan",
    physical: physicalParticipation(
      "Revisar las superficies y preparar el barnizado requiere una visita presencial.",
      [
        { name: "Herramientas de medición", availability: "mas" },
        { name: "Pulidora", availability: "mas" },
        { name: "Protección personal", availability: "optional" },
      ],
    ),
  },
  {
    id: "lecturas",
    title: "Seleccionar textos breves",
    description: "Elegir textos breves que inviten a reflexionar y compartir.",
    project: "encuentro-jovenes",
    milestoneId: "hito-2",
    skills: ["Reflexionar y escribir", "Apoyo a distancia"],
    date: "A tu ritmo",
    responsible: "Clara",
  },
  {
    id: "cocina",
    title: "Aportar ideas para el menú",
    description:
      "Aportar ideas para un menú sencillo, de temporada y fácil de preparar juntos.",
    project: "encuentro-jovenes",
    milestoneId: "hito-3",
    skills: ["Cocina", "Organización de encuentros"],
    date: "Fecha por acordar",
    responsible: "Marta",
  },
];

// ISO instants stored in UTC; display and calendar placement always use Madrid.
export const events: CommunityEvent[] = [
  {
    id: "coordinacion",
    title: "Nos encontramos: coordinación de equipos",
    description:
      "Un espacio de escucha para compartir cómo van las propuestas y qué necesitamos.",
    team: "eventos",
    start: "2026-12-12T17:00:00Z",
    end: "2026-12-12T18:00:00Z",
    location: "Encuentro online · enlace pendiente",
  },
  {
    id: "lectura",
    title: "Una tarde de lectura y conversación",
    description:
      "Trae una pregunta o un texto breve. Leeremos y conversaremos sin prisa.",
    team: "filosofia",
    project: "encuentro-jovenes",
    start: "2026-12-19T15:30:00Z",
    end: "2026-12-19T17:00:00Z",
    location: "Biblioteca · ubicación de ejemplo",
  },
  {
    id: "jardin-cuidados",
    title: "Una mañana de cuidado del jardín",
    description:
      "Recorremos los espacios exteriores y preparamos juntos las tareas de temporada.",
    team: "mantenimiento",
    project: "jardin-compartido",
    start: "2027-01-09T09:00:00Z",
    end: "2027-01-09T12:00:00Z",
    location: "Jardín · ubicación de ejemplo",
  },
];
export function upcomingEvents(now: number = Date.now()) {
  return events
    .filter((event) => Date.parse(event.end) >= now)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}
export const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/Madrid",
});
export const timeFormatter = new Intl.DateTimeFormat("es-ES", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Madrid",
});
export const eventDate = (event: CommunityEvent) =>
  `${dateFormatter.format(new Date(event.start))} · ${timeFormatter.format(new Date(event.start))} (Madrid)`;
export const documents: CommunityDocument[] = [
  {
    id: "bienvenida",
    title: "Una bienvenida a los Amigos del Mas",
    description:
      "El sentido de este espacio y algunas formas de empezar a participar.",
    team: "filosofia",
    category: "Guías",
    date: "2026-12-01",
    author: "Clara · perfil de ejemplo",
    content:
      "Este es un documento ficticio de demostración.\n\nAmigos del Mas es un lugar para conocernos, escuchar y colaborar libremente. Puedes acercarte a un equipo, compartir una idea o dedicar un rato a una tarea. No hay un ritmo que cumplir: cada forma de participación es bienvenida.\n\nPara empezar, recorre los equipos y descubre qué despierta tu interés.",
  },
  {
    id: "acta",
    title: "Notas del encuentro de equipos",
    description: "Una muestra de cómo compartiremos acuerdos y próximos pasos.",
    team: "eventos",
    category: "Actas",
    date: "2026-12-03",
    author: "Marta · perfil de ejemplo",
    content:
      "Acta ficticia de demostración.\n\nHablamos de cuidar la escucha, recoger nuevas propuestas y preparar una reunión de coordinación.\n\nPróximos pasos: revisar las ideas del encuentro de jóvenes y compartir las necesidades del jardín. No se ha aprobado ninguna intervención real.",
  },
  {
    id: "jardin",
    title: "Pequeña guía de cuidados del jardín",
    description: "Ideas sencillas para acompañar los ritmos de la tierra.",
    team: "mantenimiento",
    project: "jardin-compartido",
    category: "Materiales de trabajo",
    date: "2026-12-04",
    author: "Lucía · perfil de ejemplo",
    content:
      "Guía ficticia de demostración.\n\nObservar antes de actuar. Revisar la humedad de la tierra, cuidar las herramientas y acordar con el equipo las tareas de cada jornada.\n\nCada persona participa según sus posibilidades. Consulta a quien coordina antes de realizar una tarea que no conozcas.",
  },
];
export const announcements = [
  {
    id: "bienvenida",
    title: "Un espacio que empezamos a construir juntos",
    text: "La comunidad crece con pequeños gestos. Recorre los equipos, conoce las propuestas y encuentra tu manera de participar.",
    date: "Bienvenida · comunicado de ejemplo",
  },
  {
    id: "ideas",
    title: "Todas las ideas tienen un lugar",
    text: "Ya puedes explorar cómo sería compartir una propuesta con los equipos. Escucharla es el primer paso.",
    date: "Participación · comunicado de ejemplo",
  },
];
