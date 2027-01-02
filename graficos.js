// Construcción de elementos. Acá no hay estilos: solo clases definidas en style.css.

import { galerias } from "./galerias.js";


// Crea un elemento, le aplica atributos y lo agrega a "padre".
export function crear(padre, etiqueta, texto = "", atributos = {}) {
  const el = document.createElement(etiqueta);
  el.textContent = texto;
  for (const [nombre, valor] of Object.entries(atributos)) {
    el.setAttribute(nombre, valor);
  }
  padre?.appendChild(el);
  return el;
}

const nav = crear(document.body, "nav", "", { class: "nav" });
const tabs = crear(nav, "div", "", { class: "tabs", role: "tablist" });
const main = crear(document.body, "main", "", { class: "main" });
const paginas = new Map(); // id -> { boton, panel }

function activar(id) {
  for (const [clave, { boton, panel }] of paginas) {
    boton.setAttribute("aria-selected", String(clave === id));
    panel.hidden = clave !== id;
  }
}

// Agrega un botón y su sección. Cada sección tiene su propia URL (#id).
export function agregarTab(titulo, id) {
  const boton = crear(tabs, "button", titulo, {
    class: "tab", type: "button", role: "tab",
    id: `tab-${id}`, "aria-controls": id,
  });
  const panel = crear(main, "section", "", {
    id, role: "tabpanel", "aria-labelledby": `tab-${id}`,
  });
  crear(panel, "h2", titulo, { class: "panel-title" });

  boton.addEventListener("click", () => {
    activar(id);
    history.replaceState(null, "", `#${id}`);
  });
  paginas.set(id, { boton, panel });
  return panel;
}

// Muestra la sección indicada en la URL, o la primera.
export function iniciar() {
  const mostrar = () => {
    const id = location.hash.slice(1);
    activar(paginas.has(id) ? id : paginas.keys().next().value);
  };
  window.addEventListener("hashchange", mostrar);
  mostrar();
}
export function insertarEntrada(padre, { titulo, subtitulo, texto, lista, logo, repo, carpeta, stack }) {
  const entrada = crear(padre, "article", "", { class: "entry" });
  crear(entrada, "img", "", { class: "entry-logo", src: logo, alt: "" });
  const cuerpo = crear(entrada, "div", "", { class: "entry-body" });
  crear(cuerpo, "h3", titulo, { class: "entry-title" });
  if (subtitulo) crear(cuerpo, "span", subtitulo, { class: "label" });
  if (stack) insertarIconos(cuerpo, stack, "icons icons-sm");
  if (texto) crear(cuerpo, "p", texto, { class: "text" });
  if (lista) {
    const ul = crear(cuerpo, "ul", "", { class: "entry-list" });
    lista.forEach((item) => crear(ul, "li", item));
  }
  if (carpeta) {
  const galeria = crear(cuerpo, "div", "", { class: "gallery" });
  for (const archivo of galerias[carpeta] ?? []) {
    const descripcion = archivo.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ");
    crear(galeria, "img", "", {
      src: `images/${carpeta}/${encodeURIComponent(archivo)}`,
      alt: `${titulo}: ${descripcion}`,
      title: descripcion,
      loading: "lazy",
    });
  }
}
  if (repo) insertarLink(cuerpo, "Link al repositorio", repo);
}

export function insertarLink(padre, texto, enlace) {
  return crear(padre, "a", `-> ${texto}`, {
    class: "link", href: enlace, target: "_blank", rel: "noopener noreferrer",
  });
}

export function insertarContactos(padre, contactos) {
  const ul = crear(padre, "ul", "", { class: "contact-list" });
  for (const { titulo, texto, enlace } of contactos) {
    const li = crear(ul, "li", "", { class: "contact-item" });
    crear(li, "span", titulo, { class: "contact-label" });
    insertarLink(li, texto, enlace);
  }
}

export function insertarStack(padre, { iconos, tabla }) {

  insertarIconos(padre, iconos);
  
  const table = crear(padre, "table", "", { class: "stack-table" });
  const encabezado = crear(crear(table, "thead"), "tr");
  crear(encabezado, "th", "Área", { scope: "col" });
  crear(encabezado, "th", "Tecnologías y herramientas", { scope: "col" });
  const cuerpo = crear(table, "tbody");
  for (const [area, items] of tabla) {
    const fila = crear(cuerpo, "tr");
    crear(fila, "th", area, { scope: "row" });
    const celda = crear(fila, "td");
    items.forEach((item) => crear(celda, "span", item, { class: "chip" }));
  }
}

const nombres = {
  cpp: "C++", cs: "C#", js: "JavaScript", ts: "TypeScript",
  html: "HTML", css: "CSS", mysql: "MySQL", sqlite: "SQLite",
  postgres: "PostgreSQL", github: "GitHub", androidstudio: "Android Studio",
};

export function insertarIconos(padre, ids, clase = "icons") {
  const contenedor = crear(padre, "div", "", { class: clase });
  for (const id of ids) {
    const nombre = nombres[id] ?? id[0].toUpperCase() + id.slice(1);
    crear(contenedor, "img", "", {
      src: `https://skillicons.dev/icons?i=${id}&theme=dark`,
      alt: nombre,
      title: nombre,
    });
  }
}
