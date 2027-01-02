import * as g from "./graficos.js";
import { perfil, proyectos, formacion, cv, contactos, stack } from "./datos.js";

// Sobre mí
const sobreMi = g.agregarTab("Sobre mí", "sobre-mi");
g.crear(sobreMi, "img", "", { class: "avatar", src: perfil.foto, alt: "Foto de Emiliano Maldonado" });
g.crear(sobreMi, "h1", perfil.nombre);
g.crear(sobreMi, "span", perfil.rol, { class: "label" });
//g.crear(sobreMi, "p", "", { class: "text" });
g.crear(sobreMi, "div", "", { class: "divider" });
perfil.parrafos.forEach((p) => g.crear(sobreMi, "p", p, { class: "text" }));
g.crear(sobreMi, "div", "", { class: "divider" });
g.crear(sobreMi, "span", perfil.tecnologias, { class: "label" });
g.insertarIconos(sobreMi, stack.iconos, "icons icons-sm");
g.crear(sobreMi, "div", "", { class: "divider" });
g.insertarContactos(sobreMi, [cv]);

// Proyectos
const seccionProyectos = g.agregarTab("Proyectos", "proyectos");
proyectos.forEach((p) => g.insertarEntrada(seccionProyectos, p));

// Stack
g.insertarStack(g.agregarTab("Stack", "stack"), stack);

// Formación
const seccionFormacion = g.agregarTab("Formación", "formacion");
formacion.forEach((f) => g.insertarEntrada(seccionFormacion, f));

// Contacto
g.insertarContactos(g.agregarTab("Contacto", "contacto"), contactos);

g.iniciar();
