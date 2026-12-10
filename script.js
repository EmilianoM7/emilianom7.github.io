// Aplica atributos a un elemento a partir de un objeto.
// - "class" acepta un string o un array de strings.
// - "dataset" acepta un objeto y crea atributos data-*.
// - Cualquier otro nombre (id, role, aria-label, title, etc.) usa setAttribute.
function aplicarAtributos(el, atributos = {}) {
  for (const [nombre, valor] of Object.entries(atributos)) {
    if (nombre === "class") {
      el.className = Array.isArray(valor) ? valor.join(" ") : valor;
    } else if (nombre === "dataset") {
      Object.assign(el.dataset, valor);
    } else {
      el.setAttribute(nombre, valor);
    }
  }
}

// Crea un <section> y lo inserta en "padre" (por defecto el body). Lo devuelve.
function generarSection(titulo, atributos = {}, padre = document.body) {
  const section = document.createElement("section");
  aplicarAtributos(section, atributos);
  if (titulo) {
    const h2 = document.createElement("h2");
    h2.textContent = titulo;
    section.appendChild(h2);
  }
  padre.appendChild(section);
  return section;
}

// Crea un elemento (etiqueta + texto + atributos) y lo inserta dentro del section recibido.
function insertarElemento(section, etiqueta = "p", texto = "", atributos = {}) {
  const el = document.createElement(etiqueta);
  el.textContent = texto;
  aplicarAtributos(el, atributos);
  if (section) {
    section.appendChild(el);
  }
  return el;
}

// Inserta código HTML (string) al final del section recibido.
function insertarHTML(section, html) {
  section.insertAdjacentHTML("beforeend", html);
  return section.lastElementChild; // el último elemento insertado
}


// activar una section y ocultar el resto
function activar(btn, section) {
  buttons.forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });
  sections.forEach(s => s.classList.remove("active"));

  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  section.classList.add("active");
}

// Agrega un botón (y su section) uno a uno.
function agregarTab(texto, id) {
  const section = generarSection(texto, { id, role: "tabpanel" }, main);
  const btn = insertarElemento(tabs, "button", texto, {
    class: "tab-btn",
    type: "button",
    role: "tab",
    "aria-selected": "false",
    "aria-controls": id
  });

  btn.addEventListener("click", () => activar(btn, section));

  buttons.push(btn);
  sections.push(section);

  // El primero que se agrega queda activo.
  if (buttons.length === 1) activar(btn, section);

  return { btn, section };
}

function insertarSubtitulo(padre = document.body, texto){
  const h2 = document.createElement("h2");
  h2.textContent = texto;
  padre.appendChild(h2);
}

// agregar entrada 
function insertarEntrada(section, titulo, subtitulo, parrafo, link, imagen ) {
  const entrada = insertarElemento(section.section,"div", "", {class:"project"});
  insertarElemento(entrada, "img","",{src:imagen});
  const divTexto = insertarElemento(entrada,"div", "", {class:"project-body"});
  insertarElemento(divTexto, "h3",titulo,"");
  insertarElemento(divTexto, "lbl",subtitulo,"");
  insertarElemento(divTexto, "p",parrafo,"");
  if(link){
    //const li = insertarElemento(divTexto,"li", "", "");
    insertarLink(divTexto, "Link al repositorio", link);
    //insertarItemContacto(divTexto, "", "Link al repositorio", link);
  }
}

// agregar intem contacto
function insertarItemContacto(section, titulo, texto, enlace, imagen) {
  const li = insertarElemento(section,"li", "", "");
  insertarElemento(li,"span", titulo, "");
  insertarLink(li, texto, enlace);
  //insertarElemento(a,"img", "", {src:imagen, class:"icon"})
}

function insertarLink(section, texto, enlace) {
  insertarElemento(section,"a", "-> " + texto, {href:enlace, target:"_blank", rel:"noopener noreferrer"});
}

function insertarLinkCV(section) {
  insertarItemContacto(section,
    "Curriculum Vitae",
    "CV_Gustavo_Maldonado_Desarrollo.pdf",
    "files/CV_Gustavo_Maldonado_Desarrollo.pdf",
    ""
  );
}


// GENERACION PAGINA
const nav = document.createElement("nav");
const tabs = insertarElemento(nav, "div", "", { class: "tabs", role: "tablist" });
const main = document.createElement("main");

document.body.append(nav, main);

// TABS
const buttons = [];
const sections = [];

// SECCION Sobre mí
const sobreMi = agregarTab("Sobre mí", "sobre-mi");
insertarElemento(sobreMi.section, "img","",{src:"images/profile.jpg", class:"avatar"});
insertarElemento(sobreMi.section, "h1", "Emiliano Maldonado");
insertarElemento(sobreMi.section, "p", 
  `Estudiante de 3-4º año de Ingeniería en Sistemas de Información en UTN FRC,
   con experiencia académica y práctica trabajando con Java-Maven, SQL, Git, Python, Android Studio,
    Node.JS, React y Spring.
` ,"");
insertarElemento(sobreMi.section, "lbl", 
  "Java-Maven | SQL | Git | Python | Android | Node.JS | React | Spring");
insertarElemento(sobreMi.section, "div", "", {class:"sep"})
const linkCV = insertarElemento(sobreMi.section,"ul", "", {class:"contact-list"});
insertarLinkCV(linkCV);

// SECCION Formacion
const formacion = agregarTab("Formacion", "formacion");
insertarEntrada(formacion,
  "Ingeniería en Sistemas de Información",
  "Universidad Tecnológica Nacional | 2023-Actualidad",
  "Actualmente cursando 3-4º de la carrera." + "\n" + 
  "Materias relevantes: Ingeniería de Software, Sistemas Operativos, Algoritmos y Estructuras de Datos, Bases de Datos.",
  "",
  "images/utn-logo.png"
);
/*
insertarEntrada(formacion,
  "Licenciatura en Ciencias de Datos",
  "Actualmente cursando 3-4º de la carrera.",
  "Universidad Tecnológica Nacional | 2027-Actualidad",
  "",
  "images/utn-logo.png"
);
*/
insertarEntrada(formacion,
  "Instructor de Analista del Conocimiento (Java - SQL)",
  "Plan 111 mil - Complejo de Capacitación Laboral Com.Ca.L | 2018",
  "Curso intensivo de desarrollo de aplicaciones de escritorio en java y con bases de datos mySQL.",
  "",
  "images/java.jpg"
);
insertarEntrada(formacion,
  "Desarrollo de Apps Móviles (Android - iOS)",
  "Google y Universidad Complutense de Madrid",
  "Curso intensivo de desarrollo de aplicaciones mobile con AndroidStudio.",
  "",
  "images/android.png"
);

const proyectos = agregarTab("Proyectos", "proyectos");
insertarEntrada(proyectos,
  "UTN_EZ - Seguimiento de Carrera simplificado",
  "Java | Android",
  "* Problema: la complejidad que tiene un sistema de materias correlativas de una carrera" + "\n" +
  "* Solucion: Una apicacion que permita visualizar las materias aprobadas y las disponibles para cursar, " +
  "junto con informacion extra (notas, promedios, puntos de electiva, etc)",
  "https://github.com/EmilianoM7/UTN_EZ",
  "https://placehold.co/200x200/2a2822/9c968a?text=P"
);
insertarEntrada(proyectos,
  "pos26 - Sistema de punto de venta",
  "Java/Swing | SQLite",
  "Sistema de punto de venta, gestion de inventario y cuantas corrientes",
  "https://github.com/EmilianoM7/pos26",
  "https://placehold.co/200x200/2a2822/9c968a?text=P"
);
insertarEntrada(proyectos,
  "ParkingTime",
  "Java | Android",
  "Calculadora rapida de tarifas por hora y fraccion.",
  "https://github.com/EmilianoM7/ParkingTime",
  "https://placehold.co/200x200/2a2822/9c968a?text=P"
);

const contacto = agregarTab("Contacto", "contacto");
const link = insertarElemento(contacto.section,"ul", "", {class:"contact-list"});
insertarItemContacto(link,
  "Correo",
  "m7.gustavo@gmail.com",
  "mailto:m7.gustavo@gmail.com",
  "images/mailW.png"
);
insertarItemContacto(link,
  "GitHub",
  "github.com/EmilianoM7",
  "https://github.com/EmilianoM7",
  "images/Git.png"
);
insertarLinkCV(link);
