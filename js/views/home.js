import { getEstado } from "../app.js";
import { config } from "../config.js";
import { formatearFecha } from "../utils.js";

export function renderHome() {
  const estado = getEstado();
  const nombre = estado.titular?.nombreCompleto?.split(" ")[0] || "";
  const turnos = estado.turnos || [];
  const proximos = turnos.filter((turno) => turno.fecha && new Date(`${turno.fecha}T23:59:59`) >= new Date());

  const turnosHtml = proximos.length
    ? proximos.map((turno) => `
        <article class="panel turno-proximo">
          <span class="chip">${formatearFecha(turno.fecha)} · ${turno.hora}</span>
          <h3>${turno.paciente.nombreCompleto}</h3>
          <p>${turno.tratamientos.join(", ")}</p>
          ${turno.estado === "pendiente"
            ? '<p class="estado-turno">Pendiente de confirmación en Cal.com</p>'
            : ""}
          <p>${config.direccion}</p>
        </article>
      `).join("")
    : `
        <div class="estado-vacio">
          <h2>No tenés turnos próximos</h2>
          <a class="boton boton-principal" href="#/reservar/tratamiento">OBTENÉ TU TURNO</a>
        </div>
      `;

  const whatsapp = config.whatsapp
    ? `<a class="boton boton-secundario" href="${config.whatsapp}">WhatsApp</a>`
    : `<span class="dato-pendiente">WhatsApp: [PENDIENTE DE DEFINIR POR EL CLIENTE]</span>`;
  const telefono = config.telefonoUrgencias
    ? `<a href="tel:${config.telefonoUrgencias}">Teléfono: ${config.telefonoUrgencias}</a>`
    : `<span>Teléfono: [PENDIENTE DE DEFINIR POR EL CLIENTE]</span>`;

  return `
    <div class="contenedor contenido-vista">
      <header class="cabecera-vista">
        <h1>¡HOLA, ${nombre.toUpperCase()}!</h1>
        <div class="usuario-activo">
          <span class="avatar-paciente">${estado.titular?.iniciales || ""}</span>
          <span>${estado.titular?.nombreCompleto || ""}</span>
        </div>
      </header>
      <section class="tarjeta turnos-panel" aria-label="Tus turnos próximos">
        ${turnosHtml}
      </section>
      <section class="banner-urgencia" aria-labelledby="titulo-urgencia">
        <h2 id="titulo-urgencia">¿TENÉS UNA URGENCIA?</h2>
        <div class="canales-urgencia">${whatsapp}${telefono}</div>
      </section>
    </div>
  `;
}
