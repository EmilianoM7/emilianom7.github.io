// GENERACION PAGINA
const nav = document.createElement("nav");
const tabs = insertarElemento(nav, "div", "", { class: "tabs", role: "tablist" });
const main = document.createElement("main");

document.body.append(nav, main);

// TABS
const buttons = [];
const sections = [];


// Aplica atributos a un elemento a partir de un objeto.
// - "class" acepta un string o un array de strings.
// - "dataset" acepta un objeto y crea atributos data-*.
// - Cualquier otro nombre (id, role, aria-label, title, etc.) usa setAttribute.
export function aplicarAtributos(el, atributos = {}) {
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
export function generarSection(titulo, atributos = {}, padre = document.body) {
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
export function insertarElemento(section, etiqueta = "p", texto = "", atributos = {}) {
  const el = document.createElement(etiqueta);
  el.textContent = texto;
  aplicarAtributos(el, atributos);
  if (section) {
    section.appendChild(el);
  }
  return el;
}

// Inserta código HTML (string) al final del section recibido.
export function insertarHTML(section, html) {
  section.insertAdjacentHTML("beforeend", html);
  return section.lastElementChild; // el último elemento insertado
}


// activar una section y ocultar el resto
export function activar(btn, section) {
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
export function agregarTab(texto, id) {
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

export function insertarSubtitulo(padre = document.body, texto){
  const h2 = document.createElement("h2");
  h2.textContent = texto;
  padre.appendChild(h2);
}

// agregar entrada 
export function insertarEntrada(section, titulo, subtitulo, parrafo, link, logo, imagenes) {
  const entrada = insertarElemento(section.section,"div", "", {class:"project"});
  insertarElemento(entrada, "img","",{src:logo});
  const divTexto = insertarElemento(entrada,"div", "", {class:"project-body"});
  insertarElemento(divTexto, "h3",titulo,"");
  insertarElemento(divTexto, "lbl",subtitulo,"");
  insertarElemento(divTexto, "p",parrafo,"");
  if(imagenes){
    const dov = insertarElemento(divTexto, "div", "", {style:"overflow:scroll"});
    const tab = insertarElemento(dov, "table");
    const tr = insertarElemento(tab, "tr");
    for (let i = 0; i < imagenes.length; i++) {
      const td = insertarElemento(tr, "td", "");
      insertarElemento(td, "img", "", {class:"sin-estilo", src:"images/" + imagenes[i], height:"300px"});
    }
  }
  if(link){
    //const li = insertarElemento(divTexto,"li", "", "");
    insertarLink(divTexto, "Link al repositorio", link);
    //insertarItemContacto(divTexto, "", "Link al repositorio", link);
  }
}

// agregar intem contacto
export function insertarItemContacto(section, titulo, texto, enlace, imagen) {
  const li = insertarElemento(section,"li", "", "");
  insertarElemento(li,"span", titulo, "");
  insertarLink(li, texto, enlace);
  //insertarElemento(a,"img", "", {src:imagen, class:"icon"})
}

export function insertarLink(section, texto, enlace) {
  insertarElemento(section,"a", "-> " + texto, {href:enlace, target:"_blank", rel:"noopener noreferrer"});
}

export function insertarLinkCV(section) {
  insertarItemContacto(section,
    "Curriculum Vitae",
    "CV_Gustavo_Maldonado_Desarrollo.pdf",
    "files/CV_Gustavo_Maldonado_Desarrollo.pdf",
    ""
  );
}