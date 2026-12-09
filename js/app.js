import { leerEstado, guardarEstado, limpiarSesion, estadoInicial } from "./storage.js";
import { navegar, rutaActual } from "./router.js";
import { bindLogin, renderLogin } from "./views/login.js";
import { renderHome } from "./views/home.js";
import { bindReserva, renderReserva } from "./views/reserva.js";
import { bindPerfil, renderPerfil } from "./views/perfil.js";
import { bindContacto, renderContacto } from "./views/contacto.js";

const app = document.querySelector("#app");
let estado = leerEstado();

export function getEstado() {
  return estado;
}

export function setEstado(nuevoEstado) {
  estado = nuevoEstado;
  guardarEstado(estado);
  return estado;
}

export function actualizarEstado(parcial) {
  const nuevoEstado = typeof parcial === "function"
    ? parcial(estado)
    : { ...estado, ...parcial };
  return setEstado(nuevoEstado);
}

export function cerrarSesion() {
  limpiarSesion();
  estado = estadoInicial();
  navegar("/login");
  render();
}

function sidebar(vistaActiva) {
  const item = (ruta, texto) => `
    <a href="#${ruta}" ${vistaActiva === ruta ? 'aria-current="page"' : ""}>${texto}</a>
  `;
  return `
    <aside class="sidebar">
      <div class="sidebar-contenido">
        <div class="logo-clinica" aria-label="Odontología Olivello">Olivello</div>
        <nav aria-label="Navegación principal">
          ${item("/inicio", "Inicio")}
          ${item("/reservar/tratamiento", "Reservar")}
          ${item("/perfil", "Mi perfil")}
          ${item("/contacto", "Contacto")}
        </nav>
        <button class="boton boton-secundario boton-cerrar" type="button" data-cerrar-sesion>Cerrar sesión</button>
      </div>
    </aside>
  `;
}

export function layoutPrincipal(contenido, vistaActiva) {
  return `
    ${sidebar(vistaActiva)}
    <main class="contenido-principal">
      ${contenido}
    </main>
  `;
}

function rutaPrivada(ruta) {
  if (!estado.sesionActiva) {
    navegar("/login");
    return false;
  }
  if (ruta.startsWith("/reservar")) return true;
  return true;
}

export function render() {
  estado = leerEstado();
  const ruta = rutaActual();

  if (ruta === "/login" || ruta === "/") {
    app.className = "app-shell app-shell-login";
    app.innerHTML = renderLogin();
    bindLogin();
  } else if (!rutaPrivada(ruta)) {
    return;
  } else if (ruta === "/inicio") {
    app.className = "app-shell";
    app.innerHTML = layoutPrincipal(renderHome(), "/inicio");
  } else if (ruta.startsWith("/reservar")) {
    app.className = "app-shell";
    app.innerHTML = layoutPrincipal(renderReserva(ruta), "/reservar/tratamiento");
    bindReserva();
  } else if (ruta === "/perfil") {
    app.className = "app-shell";
    app.innerHTML = layoutPrincipal(renderPerfil(), "/perfil");
    bindPerfil();
  } else if (ruta === "/contacto") {
    app.className = "app-shell";
    app.innerHTML = layoutPrincipal(renderContacto(), "/contacto");
    bindContacto();
  } else {
    navegar("/inicio");
  }

  app.querySelectorAll("[data-cerrar-sesion]").forEach((boton) => {
    boton.addEventListener("click", cerrarSesion);
  });
}

window.addEventListener("hashchange", render);
render();
