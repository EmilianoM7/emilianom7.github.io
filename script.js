import * as g from "./graficos.js";

// SECCION Sobre mí
const sobreMi = g.agregarTab("Sobre mí", "sobre-mi");
g.insertarElemento(sobreMi.section, "img","",{src:"images/profile.jpg", class:"avatar"});
g.insertarElemento(sobreMi.section, "h1", "Hola, soy Emiliano Maldonado");
g.insertarElemento(sobreMi.section, "lbl", 
  "— Desarrollo de software · Arquitectura de Software · Análisis de Sistemas —");
g.insertarElemento(sobreMi.section, "p", 
  `
  Soy estudiante avanzado de Ingeniería en Sistemas de Información en la Universidad Tecnológica Nacional, Facultad Regional Córdoba (UTN FRC), cursando 4to año.

  Me interesa la ingeniería de software, el desarrollo backend y las arquitecturas. Disfruto entender cómo funcionan los sistemas de principio a fin: desde el dominio, las API, la persistencia, hasta la implementacion, despliegue e integracion.

  Entre mis proyectos académicos y personales, destaco una aplicación para la planificación académica con validación automática de correlatividades (Android nativa en Java) y un sistema de Gestión de Stock y Punto de Venta (POS) de escritorio desarrollado con Java, Swing y SQLite bajo arquitectura MVC y transacciones ACID. También tengo experiencia práctica en Gestion de Configuracion y control de versiones con Git, framework ágiles y lean (como Scrum y KANBAN), Arquitectura de Software y entornos Linux (Bash, administración de procesos y permisos).

  Actualmente busco mi primera experiencia profesional o pasantía en un equipo de desarrollo donde pueda contribuir, aprender buenas prácticas y seguir creciendo en equipo.
  ` ,"");
g.insertarElemento(sobreMi.section, "lbl", 
  "Java | Maven | SQL | Linux | Git | Python | Android | Node.JS | React | Spring");
g.insertarElemento(sobreMi.section, "div", "", {class:"sep"})
const linkCV = g.insertarElemento(sobreMi.section,"ul", "", {class:"contact-list"});
g.insertarLinkCV(linkCV);

// SECCION Proyectos
const proyectos = g.agregarTab("Proyectos", "proyectos");
g.insertarEntrada(proyectos,
  "UTN_EZ - Seguimiento de Carrera simplificado",
  "Java | Android",
  "• Problema: la complejidad que tiene un sistema de materias correlativas de una carrera" + "\n" +
  "• Solucion: Una apicacion que permita visualizar las materias aprobadas y las disponibles para cursar, " +
  "junto con informacion extra (notas, promedios, puntos de electiva, etc)",
  "https://github.com/EmilianoM7/UTN_EZ",
  "images/android.png",
  ["EZ_0.jpg","EZ_1.jpg","EZ_2.jpg","EZ_3.jpg","EZ_4.jpg"]
);
g.insertarEntrada(proyectos,
  "pos26 - Sistema de punto de venta",
  "Java/Swing | SQLite",
  "Sistema de punto de venta, gestion de inventario y cuantas corrientes",
  "https://github.com/EmilianoM7/pos26",
  "https://placehold.co/200x200/2a2822/9c968a?text=P"
);
g.insertarEntrada(proyectos,
  "ParkingTime",
  "Java | Android",
  "Calculadora rapida de tarifas por hora y fraccion.",
  "https://github.com/EmilianoM7/ParkingTime",
  "https://placehold.co/200x200/2a2822/9c968a?text=P"
);


// SECCION Formacion
const formacion = g.agregarTab("Formación", "formacion");
g.insertarEntrada(formacion,
  "Ingeniería en Sistemas de Información",
  "Universidad Tecnológica Nacional | En curso (4º año)",
  `Formación orientada al análisis, diseño, desarrollo, implementación y control de sistemas de información, arquitectura de software y redes de comunicación de datos.
  En el tramo avanzado de la carrera, el foco está puesto en la ingeniería y calidad de software, el diseño de arquitecturas escalables, bases de datos, sistemas operativos, seguridad informática y la gestión integral de proyectos tecnológicos.
  `,
  "",
  "images/utn-logo.png"
);
/*
g.insertarEntrada(formacion,
  "Licenciatura en Ciencias de Datos",
  "Universidad Tecnológica Nacional | En curso (3º – 4º año)",
  `Formación especializada en la gestión del ciclo completo de vida de los datos: adquisición, almacenamiento, transformación, modelización estadística y aprendizaje automático (Machine Learning) para la toma de decisiones basadas en evidencia.
  Cursando el tramo superior enfocado en estadística avanzada, inteligencia artificial, infraestructura de procesamiento distribuido, visualización de datos y gobernanza/ética algorítmica.
  `,
  "",
  "images/utn-logo.png"
);
*/
g.insertarEntrada(formacion,
  "Instructor de Analista del Conocimiento (Java - SQL)",
  "Plan 111 mil - Complejo de Capacitación Laboral Com.Ca.L | Completado",
  `Capacitación intensiva certificada en desarrollo de software con Java, Programación Orientada a Objetos (POO) y diseño/consulta de bases de datos relacionales (SQL). Punto de partida formal en la construcción de aplicaciones con persistencia de datos.
  • Tecnologías: Java, SQL, MySQL, Programación Orientada a Objetos (POO), Modelado Entidad-Relación (DER).
  • Enfoque: Resolución de problemas algorítmicos, diseño de bases de datos relacionales, conexión a datos y desarrollo de aplicaciones estructuradas.
  `,
  "",
  "images/java.jpg"
);
g.insertarEntrada(formacion,
  "Desarrollo de Apps Móviles (Android - iOS)",
  "Google y Universidad Complutense de Madrid | Completado",
  "Curso intensivo de desarrollo de aplicaciones mobile con AndroidStudio.",
  "",
  "images/android.png"
);

// SECCION Contacto
const contacto = g.agregarTab("Contacto", "contacto");
const link = g.insertarElemento(contacto.section,"ul", "", {class:"contact-list"});
g.insertarItemContacto(link,
  "LinkedIn",
  "Emiliano Maldonado",
  "https://linkedin.com/in/emiliano-maldonado-16b246211",
  "images/mailW.png"
);
g.insertarItemContacto(link,
  "GitHub",
  "github.com/EmilianoM7",
  "https://github.com/EmilianoM7",
  "images/Git.png"
);
g.insertarItemContacto(link,
  "Correo",
  "m7.gustavo@gmail.com",
  "mailto:m7.gustavo@gmail.com",
  "images/mailW.png"
);
g.insertarLinkCV(link);
