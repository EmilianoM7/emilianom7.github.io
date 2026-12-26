import * as g from "./graficos.js";

// SECCION Sobre mí
const sobreMi = g.agregarTab("Sobre mí", "sobre-mi");
g.insertarElemento(sobreMi.section, "img","",{src:"images/profile.jpg", class:"avatar"});
g.insertarElemento(sobreMi.section, "h1", "Hola, soy Emiliano Maldonado");
g.insertarElemento(sobreMi.section, "p", 
  `Estudiante de 4º año de Ingeniería en Sistemas de Información (UTN FRC), en búsqueda de sumarme a un equipo de desarrollo donde aportar mis conocimientos y seguir creciendo profesionalmente. Cuento con 4 años de experiencia construyendo software funcional —desde sistemas de Punto de Venta (POS) de escritorio hasta gestores académicos con lógica compleja desarrollados 100% en Java—, además de experiencia con Spring, Maven, SQL, Python, Node.js y React. Trabajo diariamente en Nobara Linux utilizando Git como eje de control de versiones, valorando el código limpio, la modularidad, las buenas prácticas y el intercambio técnico constante con el equipo.
` ,"");
g.insertarElemento(sobreMi.section, "lbl", 
  "Java | Maven | SQL | Linux | Git | Python | Android | Node.JS | React | Spring");
g.insertarElemento(sobreMi.section, "div", "", {class:"sep"})
const linkCV = g.insertarElemento(sobreMi.section,"ul", "", {class:"contact-list"});
g.insertarLinkCV(linkCV);

// SECCION Formacion
const formacion = g.agregarTab("Formacion", "formacion");
g.insertarEntrada(formacion,
  "Ingeniería en Sistemas de Información",
  "Universidad Tecnológica Nacional | En curso (3º – 4º año)",
  `Formación orientada al análisis, diseño, desarrollo, implementación y control de sistemas de información, arquitectura de software y redes de comunicación de datos.
  En el tramo avanzado de la carrera, el foco está puesto en la ingeniería y calidad de software, el diseño de arquitecturas escalables, bases de datos, sistemas operativos, seguridad informática y la gestión integral de proyectos tecnológicos.
  `,
  "",
  "images/utn-logo.png"
);
g.insertarEntrada(formacion,
  "Licenciatura en Ciencias de Datos",
  "Universidad Tecnológica Nacional | En curso (3º – 4º año)",
  `Formación especializada en la gestión del ciclo completo de vida de los datos: adquisición, almacenamiento, transformación, modelización estadística y aprendizaje automático (Machine Learning) para la toma de decisiones basadas en evidencia.
  Cursando el tramo superior enfocado en estadística avanzada, inteligencia artificial, infraestructura de procesamiento distribuido, visualización de datos y gobernanza/ética algorítmica.
  `,
  "",
  "images/utn-logo.png"
);
g.insertarEntrada(formacion,
  "Instructor de Analista del Conocimiento (Java - SQL)",
  "Plan 111 mil - Complejo de Capacitación Laboral Com.Ca.L | 2018",
  "Curso intensivo de desarrollo de aplicaciones de escritorio en java y con bases de datos mySQL.",
  "",
  "images/java.jpg"
);
g.insertarEntrada(formacion,
  "Desarrollo de Apps Móviles (Android - iOS)",
  "Google y Universidad Complutense de Madrid",
  "Curso intensivo de desarrollo de aplicaciones mobile con AndroidStudio.",
  "",
  "images/android.png"
);

const proyectos = g.agregarTab("Proyectos", "proyectos");
g.insertarEntrada(proyectos,
  "UTN_EZ - Seguimiento de Carrera simplificado",
  "Java | Android",
  "* Problema: la complejidad que tiene un sistema de materias correlativas de una carrera" + "\n" +
  "* Solucion: Una apicacion que permita visualizar las materias aprobadas y las disponibles para cursar, " +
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

const contacto = g.agregarTab("Contacto", "contacto");
const link = g.insertarElemento(contacto.section,"ul", "", {class:"contact-list"});
g.insertarItemContacto(link,
  "Correo",
  "m7.gustavo@gmail.com",
  "mailto:m7.gustavo@gmail.com",
  "images/mailW.png"
);
g.insertarItemContacto(link,
  "LinkedIn",
  "Emiliano_Maldonado",
  "https://linkedin.com/in/emiliano-maldonado-16b246211",
  "images/mailW.png"
);
g.insertarItemContacto(link,
  "GitHub",
  "github.com/EmilianoM7",
  "https://github.com/EmilianoM7",
  "images/Git.png"
);
g.insertarLinkCV(link);
