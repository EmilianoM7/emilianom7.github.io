
export const perfil = {
  foto: "images/profile.jpg",
  nombre: "Hola, soy Emiliano Maldonado",
  rol: "— Desarrollo de software · Arquitectura de Software · Análisis de Sistemas —",
  parrafos: [
    "Soy estudiante avanzado de Ingeniería en Sistemas de Información en la Universidad Tecnológica Nacional, Facultad Regional Córdoba (UTN FRC), cursando 4to año.",
    "Me interesa la ingeniería de software, el desarrollo backend y las arquitecturas. Disfruto entender cómo funcionan los sistemas de principio a fin: desde el dominio, las API, la persistencia, hasta la implementación, despliegue e integración.",
    "Entre mis proyectos académicos y personales, destaco una aplicación para la planificación académica con validación automática de correlatividades (Android nativa en Java) y un sistema de Gestión de Stock y Punto de Venta (POS) de escritorio desarrollado con Java, Swing y SQLite bajo arquitectura MVC y transacciones ACID.",
    "También tengo experiencia práctica en Gestión de Configuración y control de versiones con Git, frameworks ágiles y lean (como Scrum y KANBAN), Arquitectura de Software y entornos Linux (Bash, administración de procesos y permisos).",
    "Actualmente busco mi primera experiencia profesional o pasantía en un equipo de desarrollo donde pueda contribuir, aprender buenas prácticas y seguir creciendo en equipo.",
  ],
  tecnologias: "Java | Maven | SQL | Spring | Linux | Git | Python | Android",
};

export const proyectos = [
  {
    titulo: "UTN_EZ - Seguimiento de Carrera simplificado",
    //subtitulo: "Java | Android",
    lista: [
      "Problema: la complejidad que tiene un sistema de materias correlativas de una carrera",
      "Solución: una aplicación que permite visualizar las materias aprobadas y las disponibles para cursar, junto con información extra (notas, promedios, puntos de electiva, etc.)",
    ],
    repo: "https://github.com/EmilianoM7/UTN_EZ",
    logo: "images/android.png",
    carpeta: "UTN_EZ",
    stack: ["java", "androidstudio", "git"],
  },
  {
    titulo: "ParkingTime",
    //subtitulo: "Java | Android",
    texto: "Calculadora rápida de tarifas por hora y fracción.",
    repo: "https://github.com/EmilianoM7/ParkingTime",
    logo: "images/android.png",
    carpeta: "ParkingTime",
    stack: ["java", "androidstudio", "git"],
  },
  {
    titulo: "pos26 - Sistema de punto de venta",
    //subtitulo: "Java/Swing | SQLite",
    texto: "Sistema de punto de venta, gestión de inventario y cuentas corrientes",
    repo: "https://github.com/EmilianoM7/pos26",
    logo: "images/java.jpg",
    stack: ["java", "sqlite", "git"],
  },
];

export const stack = {
  iconos: [
  "java", "python", "cpp", "cs", "mysql", "sqlite", "js", "ts", "html", "css",
  "spring", "hibernate", "maven", "postgres",
  "docker", "git", "github", "linux", "bash"
],
  tabla: [
    ["Lenguajes", ["Java", "Python", "JavaScript", "TypeScript", "SQL", "C#"]],
    ["Backend & Frameworks", ["Spring Boot", "Java SE/EE", "APIs RESTful", "JPA / Hibernate", "JDBC", "Swing"]],
    ["Bases de Datos", ["MySQL", "SQLite"]],
    ["DevOps & Entorno", ["Docker", "Git / GitHub", "Linux (Bash)"]],
    ["IA & Productividad", ["Prompt Engineering", "Claude Code (Anthropic)","Gemini (Google)","OpenAI"]],
    ["Arquitectura", [ "MVC", "POO", "Arquitectura Limpia"]],
    ["Frameworks de trabajo", ["Agile", "Lean", "Scrum", "KANBAN", "PUD"]],
  ],
};

export const formacion = [
  {
    titulo: "Ingeniería en Sistemas de Información",
    subtitulo: "Universidad Tecnológica Nacional | En curso (4º año)",
    texto: "Formación orientada al análisis, diseño, desarrollo, implementación y control de sistemas de información, arquitectura de software y redes de comunicación de datos. En el tramo avanzado de la carrera, el foco está puesto en la ingeniería y calidad de software, el diseño de arquitecturas escalables, bases de datos, sistemas operativos, seguridad informática y la gestión integral de proyectos tecnológicos.",
    logo: "images/utn-logo.png",
  },
  {
    titulo: "Instructor de Analista del Conocimiento (Java - SQL)",
    subtitulo: "Plan 111 mil - Complejo de Capacitación Laboral Com.Ca.L | Completado",
    texto: "Capacitación intensiva certificada en desarrollo de software con Java, Programación Orientada a Objetos (POO) y diseño/consulta de bases de datos relacionales (SQL). Punto de partida formal en la construcción de aplicaciones con persistencia de datos.",
    lista: [
      "Tecnologías: Java, SQL, MySQL, Programación Orientada a Objetos (POO), Modelado Entidad-Relación (DER).",
      "Enfoque: resolución de problemas algorítmicos, diseño de bases de datos relacionales, conexión a datos y desarrollo de aplicaciones estructuradas.",
    ],
    logo: "images/plan111mil.png",
  },
  {
    titulo: "Desarrollo de Apps Móviles (Android - iOS)",
    subtitulo: "Google y Universidad Complutense de Madrid | Completado",
    texto: "Curso intensivo de desarrollo de aplicaciones mobile con Android Studio.",
    logo: "images/appsMoviles.png",
  },
];

export const cv = {
  titulo: "Curriculum Vitae",
  texto: "CV_Emiliano_Maldonado.pdf",
  enlace: "files/CV_Emiliano_Maldonado.pdf",
};

export const contactos = [
  { titulo: "LinkedIn", texto: "Emiliano Maldonado", enlace: "https://linkedin.com/in/emiliano-maldonado-16b246211" },
  { titulo: "GitHub", texto: "github.com/EmilianoM7", enlace: "https://github.com/EmilianoM7" },
  { titulo: "Correo", texto: "m7.gustavo@gmail.com", enlace: "mailto:m7.gustavo@gmail.com" },
  cv,
];

