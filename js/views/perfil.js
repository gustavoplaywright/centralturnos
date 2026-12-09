import { getEstado, actualizarEstado } from "../app.js";
import { crearId, iniciales, normalizarTexto, validarDni, validarNombre } from "../utils.js";

export function renderPerfil() {
  const estado = getEstado();
  const familiares = estado.familiares;

  const familiaresHtml = familiares.length
    ? familiares.map((familiar) => `
        <article class="tarjeta-paciente">
          <span class="avatar-paciente">${familiar.iniciales}</span>
          <div>
            <strong>${familiar.nombreCompleto}</strong>
            <div>DNI ${familiar.dni}</div>
          </div>
        </article>
      `).join("")
    : `<p class="estado-vacio-texto">Todavía no agregaste familiares.</p>`;

  return `
    <div class="contenedor contenido-vista">
      <header class="cabecera-vista">
        <div>
          <p class="etiqueta-seccion">Configuración de cuenta</p>
          <h1>Mi perfil</h1>
        </div>
      </header>

      <section class="panel bloque-perfil" aria-labelledby="titulo-titular">
        <h2 id="titulo-titular">Titular de la cuenta</h2>
        <div class="tarjeta-paciente">
          <span class="avatar-paciente">${estado.titular.iniciales}</span>
          <div>
            <strong>${estado.titular.nombreCompleto}</strong>
            <div>DNI ${estado.titular.dni}</div>
          </div>
          <span class="chip">Titular de la cuenta</span>
        </div>
      </section>

      <!-- Gestión de familiares desactivada en la versión light; conservar para la futura integración de usuarios.
      <section class="panel bloque-perfil" aria-labelledby="titulo-familiares">
        <div class="encabezado-seccion">
          <h2 id="titulo-familiares">Familiares</h2>
          <button class="boton boton-secundario" type="button" id="abrir-familiar">+ Agregar nuevo familiar</button>
        </div>
        <div class="lista-perfil">${familiaresHtml}</div>

        <form class="formulario formulario-familiar" id="form-familiar" hidden novalidate>
          <div class="campo">
            <label for="nombre-familiar">Nombre y apellido</label>
            <input id="nombre-familiar" name="nombre" autocomplete="off" required>
            <span class="mensaje-error" id="error-nombre-familiar" role="alert"></span>
          </div>
          <div class="campo">
            <label for="dni-familiar">DNI</label>
            <input id="dni-familiar" name="dni" inputmode="numeric" maxlength="8" required>
            <span class="mensaje-error" id="error-dni-familiar" role="alert"></span>
          </div>
          <button class="boton boton-principal" type="submit">Agregar familiar</button>
        </form>
      </section>
      -->
    </div>
  `;
}

export function bindPerfil() {
  const abrir = document.querySelector("#abrir-familiar");
  const formulario = document.querySelector("#form-familiar");
  if (!abrir || !formulario) return;

  abrir.addEventListener("click", () => {
    formulario.hidden = false;
    abrir.hidden = true;
    formulario.elements.nombre.focus();
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nombre = normalizarTexto(formulario.elements.nombre.value);
    const dni = formulario.elements.dni.value.trim();
    const errorNombre = validarNombre(nombre);
    const errorDni = validarDni(dni);

    document.querySelector("#error-nombre-familiar").textContent = errorNombre;
    document.querySelector("#error-dni-familiar").textContent = errorDni;
    formulario.elements.nombre.setAttribute("aria-invalid", errorNombre ? "true" : "false");
    formulario.elements.dni.setAttribute("aria-invalid", errorDni ? "true" : "false");
    if (errorNombre || errorDni) return;

    actualizarEstado((estado) => ({
      ...estado,
      familiares: [
        ...estado.familiares,
        {
          id: crearId(),
          nombreCompleto: nombre,
          dni,
          iniciales: iniciales(nombre),
          tipo: "familiar"
        }
      ]
    }));
    formulario.hidden = true;
    abrir.hidden = false;
    window.location.reload();
  });
}
