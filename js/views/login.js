import { actualizarEstado } from "../app.js";
import { navegar } from "../router.js";
import { iniciales, normalizarTexto, validarDni, validarNombre } from "../utils.js";

export function renderLogin() {
  return `
    <section class="login-layout" aria-labelledby="titulo-login">
      <div class="login-imagen">
        <img
          src="./assets/images/portada-clinica.png"
          alt="Fachada de Odontología Olivello en Castelar."
          width="977"
          height="768"
          fetchpriority="high">
      </div>
      <div class="login-panel">
        <div class="logo-clinica" aria-label="Odontología Olivello">Odontología Olivello</div>
        <div>
          <h1 id="titulo-login">Bienvenidos a nuestro portal de turnos</h1>
          <p>Gestioná tu turno de manera simple y fácil</p>
        </div>
        <form class="formulario" id="form-login" novalidate>
          <div class="campo">
            <label for="nombre-completo">Nombre y apellido</label>
            <input id="nombre-completo" name="nombreCompleto" autocomplete="name" required>
            <span class="mensaje-error" id="error-nombre" role="alert"></span>
          </div>
          <div class="campo">
            <label for="dni">DNI</label>
            <input id="dni" name="dni" inputmode="numeric" autocomplete="off" maxlength="8" required>
            <span class="mensaje-error" id="error-dni" role="alert"></span>
          </div>
          <button class="boton boton-principal" type="submit">OBTENÉ TU TURNO</button>
        </form>
      </div>
    </section>
  `;
}

export function bindLogin() {
  const formulario = document.querySelector("#form-login");
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nombre = normalizarTexto(formulario.elements.nombreCompleto.value);
    const dni = String(formulario.elements.dni.value).trim();
    const errorNombre = validarNombre(nombre);
    const errorDni = validarDni(dni);

    const nombreInput = formulario.elements.nombreCompleto;
    const dniInput = formulario.elements.dni;
    nombreInput.setAttribute("aria-describedby", "error-nombre");
    dniInput.setAttribute("aria-describedby", "error-dni");
    nombreInput.setAttribute("aria-invalid", errorNombre ? "true" : "false");
    dniInput.setAttribute("aria-invalid", errorDni ? "true" : "false");
    document.querySelector("#error-nombre").textContent = errorNombre;
    document.querySelector("#error-dni").textContent = errorDni;

    if (errorNombre || errorDni) return;

    actualizarEstado((estado) => ({
      ...estado,
      sesionActiva: true,
      titular: {
        id: "titular",
        nombreCompleto: nombre,
        dni,
        iniciales: iniciales(nombre),
        tipo: "titular"
      },
      reserva: {
        ...estado.reserva,
        pacienteSeleccionadoId: "titular"
      }
    }));
    navegar("/inicio");
  });
}
