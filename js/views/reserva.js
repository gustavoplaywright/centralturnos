import { getEstado, actualizarEstado, render } from "../app.js";
import { config } from "../config.js";
import { navegar } from "../router.js";
import {
  validarCelular,
  validarEmail,
  validarFechaNacimiento
} from "../utils.js";

const tratamientos = [
  "Ortodoncia",
  "Conductos",
  "Odontopediatría",
  "Implante y cirugía",
  "Consulta general",
  "Urgencias"
];

function progreso(paso) {
  const nombres = ["Tratamiento", "Quién", "Cuándo"];
  return `
    <ol class="barra-progreso" aria-label="Progreso de la reserva">
      ${nombres.map((nombre, indice) => {
        const numero = indice + 1;
        const clase = numero === paso ? "activo" : numero < paso ? "completado" : "";
        return `
          <li class="paso-progreso ${clase}" ${numero === paso ? 'aria-current="step"' : ""}>
            <span class="numero-paso">${numero}</span>
            <span>${nombre}</span>
          </li>
        `;
      }).join("")}
    </ol>
  `;
}

function pacientesDisponibles(estado) {
  return [estado.titular, ...estado.familiares].filter(Boolean);
}

function construirUrlCal(reserva, paciente, email) {
  if (!config.calUrl) return null;
  const url = new URL(config.calUrl);
  url.searchParams.set("locale", config.locale);
  url.searchParams.set("name", paciente?.nombreCompleto || "");
  if (email) {
    url.searchParams.set("email", email);
  } else {
    url.searchParams.delete("email");
  }
  url.searchParams.set("dni", paciente?.dni || "");
  url.searchParams.set("metadata", JSON.stringify({
    direccion: config.direccion,
    tratamientos: reserva.tratamientos,
    paciente: paciente?.nombreCompleto || ""
  }));
  url.searchParams.set("notes", [
    `Paciente: ${paciente?.nombreCompleto || ""}`,
    `DNI: ${paciente?.dni || ""}`,
    `Tratamientos: ${reserva.tratamientos.join(", ")}`,
    `Dirección: ${config.direccion}`
  ].join(" | "));
  return url.toString();
}

function renderTratamiento(estado) {
  const seleccionados = estado.reserva.tratamientos;
  return `
    <div class="contenedor reserva-contenido">
      ${progreso(1)}
      <div class="cartel-ayuda">
        ¿No sabés qué elegir? Seleccioná Consulta general y el profesional te va a orientar.
      </div>
      <header class="encabezado-reserva">
        <div>
          <p class="etiqueta-seccion">Paso 1 de 3</p>
          <h1>Elegí el tratamiento</h1>
        </div>
      </header>
      <div class="grilla-tratamientos" id="grilla-tratamientos">
        ${tratamientos.map((tratamiento) => `
          <button class="tarjeta-tratamiento" type="button"
            data-tratamiento="${tratamiento}"
            aria-pressed="${seleccionados.includes(tratamiento) ? "true" : "false"}">
            <h3>${tratamiento}</h3>
          </button>
        `).join("")}
      </div>
      <div class="acciones-reserva">
        <a class="boton boton-secundario" href="#/inicio">Cancelar</a>
        <button class="boton boton-principal" type="button" id="continuar-quien"
          ${seleccionados.length ? "" : "disabled"}>Continuar</button>
      </div>
    </div>
  `;
}

function renderQuien(estado) {
  const pacientes = pacientesDisponibles(estado);
  const seleccionado = estado.reserva.pacienteSeleccionadoId;
  return `
    <div class="contenedor reserva-contenido">
      ${progreso(2)}
      <div class="chips-seleccionados">
        ${estado.reserva.tratamientos.map((tratamiento) => `<span class="chip">${tratamiento}</span>`).join("")}
      </div>
      <header class="encabezado-reserva">
        <div>
          <p class="etiqueta-seccion">Paso 2 de 3</p>
          <h1>¿Para quién es el turno?</h1>
        </div>
      </header>
      <div class="lista-pacientes" id="lista-pacientes">
        ${pacientes.map((paciente) => `
          <button class="tarjeta-paciente ${seleccionado === paciente.id ? "seleccionada" : ""}"
            type="button" data-paciente="${paciente.id}"
            aria-pressed="${seleccionado === paciente.id ? "true" : "false"}">
            <span class="avatar-paciente">${paciente.iniciales}</span>
            <span>
              <strong>${paciente.nombreCompleto}</strong>
              <small>DNI ${paciente.dni}</small>
            </span>
            <span class="chip">${paciente.tipo === "titular" ? "Titular de la cuenta" : "Familiar"}</span>
          </button>
        `).join("")}
      </div>
      <div class="acciones-reserva">
        <a class="boton boton-secundario" href="#/reservar/tratamiento">Volver atrás</a>
        <!-- Se reactiva cuando vuelva a habilitarse la gestión de familiares.
        <a class="boton boton-secundario" href="#/perfil">+ Agregar familiar</a>
        -->
        <button class="boton boton-principal" type="button" id="continuar-cuando"
          ${seleccionado ? "" : "disabled"}>Continuar</button>
      </div>
    </div>
  `;
}

function renderCuanto(estado) {
  const paciente = pacientesDisponibles(estado).find(
    (item) => item.id === estado.reserva.pacienteSeleccionadoId
  );
  const contacto = estado.reserva.contacto;
  const urlCal = construirUrlCal(estado.reserva, paciente, contacto.email);
  const contactoValido = Boolean(
    config.calUrl &&
    !validarEmail(contacto.email) &&
    !validarCelular(contacto.celular) &&
    !validarFechaNacimiento(contacto.fechaNacimiento)
  );

  return `
    <div class="contenedor reserva-contenido reserva-cuando">
      ${progreso(3)}
      <header class="encabezado-reserva">
        <div>
          <p class="etiqueta-seccion">Paso 3 de 3</p>
          <h1>Elegí cuándo</h1>
        </div>
      </header>

      <section class="panel datos-contacto-turno" aria-labelledby="titulo-datos-contacto">
        <h2 id="titulo-datos-contacto">Tus datos de contacto</h2>
        <p class="descripcion-datos-contacto">
          Completá tus datos para continuar con la reserva del turno
        </p>
        <div class="datos-contacto-guardados" id="datos-contacto-guardados"
          ${contactoValido ? "" : "hidden"}>
          Los datos están guardados para esta reserva.
          <button class="boton boton-secundario" type="button" id="editar-datos-contacto">Editar datos</button>
        </div>
        <form class="formulario" id="form-datos-contacto" novalidate
          ${contactoValido ? "hidden" : ""}>
          <div class="campo">
            <label for="email-contacto">E-mail</label>
            <input id="email-contacto" name="email" type="email" autocomplete="email">
            <span class="mensaje-error" id="error-email-contacto" role="alert"></span>
          </div>
          <div class="campo">
            <label for="celular-contacto">Celular</label>
            <input id="celular-contacto" name="celular" type="tel" autocomplete="tel">
            <span class="mensaje-error" id="error-celular-contacto" role="alert"></span>
          </div>
          <div class="campo">
            <label for="nacimiento-contacto">Fecha de nacimiento</label>
            <input id="nacimiento-contacto" name="fechaNacimiento" type="date">
            <span class="mensaje-error" id="error-nacimiento-contacto" role="alert"></span>
          </div>
          <div class="acciones-reserva">
            <button class="boton boton-principal" type="submit">Continuar al calendario</button>
          </div>
        </form>
      </section>

      ${urlCal && contactoValido ? `
        <section class="calendario-panel" id="calendario-panel" aria-label="Calendario de disponibilidad">
          <iframe class="calendario-iframe" id="calendario-iframe"
            title="Calendario de disponibilidad de Cal.com"
            src="${urlCal}"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="camera; microphone; autoplay">
          </iframe>
        </section>
      ` : !urlCal ? `
        <p class="cal-pendiente-mensaje">
          [PENDIENTE DE DEFINIR POR EL CLIENTE]
        </p>
      ` : ""}

      <p class="aviso-confirmacion-cal" id="aviso-confirmacion-cal"
        ${contactoValido ? "" : "hidden"}>
        Una vez que confirmes el turno te llegará una copia al correo mencionado
      </p>

      <div class="acciones-reserva">
        <a class="boton boton-secundario" href="#/reservar/quien">Volver atrás</a>
      </div>
    </div>
  `;
}

export function renderReserva(ruta) {
  const estado = getEstado();
  if (ruta.endsWith("/quien")) return renderQuien(estado);
  if (ruta.endsWith("/cuando")) return renderCuanto(estado);
  return renderTratamiento(estado);
}

export function bindReserva() {
  const grilla = document.querySelector("#grilla-tratamientos");
  if (grilla) {
    grilla.querySelectorAll("[data-tratamiento]").forEach((tarjeta) => {
      tarjeta.addEventListener("click", () => {
        const seleccionado = tarjeta.dataset.tratamiento;
        const nuevoEstado = actualizarEstado((estado) => {
          const existe = estado.reserva.tratamientos.includes(seleccionado);
          return {
            ...estado,
            reserva: {
              ...estado.reserva,
              pasoActual: 1,
              tratamientos: existe
                ? estado.reserva.tratamientos.filter((item) => item !== seleccionado)
                : [...estado.reserva.tratamientos, seleccionado]
            }
          };
        });
        tarjeta.setAttribute(
          "aria-pressed",
          nuevoEstado.reserva.tratamientos.includes(seleccionado) ? "true" : "false"
        );
        document.querySelector("#continuar-quien").disabled =
          nuevoEstado.reserva.tratamientos.length === 0;
      });
    });
    document.querySelector("#continuar-quien")?.addEventListener("click", () => navegar("/reservar/quien"));
  }

  const listaPacientes = document.querySelector("#lista-pacientes");
  if (listaPacientes) {
    listaPacientes.querySelectorAll("[data-paciente]").forEach((tarjeta) => {
      tarjeta.addEventListener("click", () => {
        actualizarEstado((estado) => ({
          ...estado,
          reserva: {
            ...estado.reserva,
            pasoActual: 2,
            pacienteSeleccionadoId: tarjeta.dataset.paciente
          }
        }));
        window.location.hash = "#/reservar/quien";
      });
    });
    document.querySelector("#continuar-cuando")?.addEventListener("click", () => navegar("/reservar/cuando"));
  }

  const formularioContacto = document.querySelector("#form-datos-contacto");
  if (formularioContacto) {
    const contacto = getEstado().reserva.contacto;
    formularioContacto.elements.email.value = contacto.email || "";
    formularioContacto.elements.celular.value = contacto.celular || "";
    formularioContacto.elements.fechaNacimiento.value = contacto.fechaNacimiento || "";

    formularioContacto.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const formulario = evento.currentTarget;
      const email = formulario.elements.email.value.trim();
      const celular = formulario.elements.celular.value.trim();
      const fechaNacimiento = formulario.elements.fechaNacimiento.value;
      const errores = {
        email: validarEmail(email),
        celular: validarCelular(celular),
        nacimiento: validarFechaNacimiento(fechaNacimiento)
      };

      document.querySelector("#error-email-contacto").textContent = errores.email;
      document.querySelector("#error-celular-contacto").textContent = errores.celular;
      document.querySelector("#error-nacimiento-contacto").textContent = errores.nacimiento;
      formulario.elements.email.setAttribute("aria-invalid", errores.email ? "true" : "false");
      formulario.elements.celular.setAttribute("aria-invalid", errores.celular ? "true" : "false");
      formulario.elements.fechaNacimiento.setAttribute("aria-invalid", errores.nacimiento ? "true" : "false");
      if (errores.email || errores.celular || errores.nacimiento) return;

      actualizarEstado((estado) => ({
        ...estado,
        reserva: {
          ...estado.reserva,
          contacto: { email, celular, fechaNacimiento }
        }
      }));
      render();
    });

    document.querySelector("#editar-datos-contacto")?.addEventListener("click", () => {
      formularioContacto.hidden = false;
      document.querySelector("#datos-contacto-guardados").hidden = true;
      document.querySelector("#calendario-panel")?.remove();
      document.querySelector("#aviso-confirmacion-cal").hidden = true;
      formularioContacto.elements.email.focus();
    });
  }
}

function obtenerFechaHoraCal(inicio) {
  const fecha = new Date(inicio);
  if (Number.isNaN(fecha.getTime())) return null;

  const partes = new Intl.DateTimeFormat("es-AR", {
    timeZone: "America/Argentina/Buenos_Aires",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(fecha);
  const valores = Object.fromEntries(partes.map((parte) => [parte.type, parte.value]));

  return {
    fecha: `${valores.year}-${valores.month}-${valores.day}`,
    hora: `${valores.hour}:${valores.minute}`
  };
}

function registrarTurnoCal(evento) {
  const iframe = document.querySelector("#calendario-iframe");
  if (!iframe || evento.source !== iframe.contentWindow) return;
  if (evento.origin !== "https://cal.com" && evento.origin !== "https://app.cal.com") return;

  const mensaje = evento.data;
  if (
    !mensaje ||
    typeof mensaje !== "object" ||
    mensaje.originator !== "CAL" ||
    mensaje.type !== "bookingSuccessfulV2" ||
    !mensaje.data ||
    typeof mensaje.data !== "object"
  ) return;

  const reservaCal = mensaje.data;
  if (typeof reservaCal.uid !== "string" || !reservaCal.uid || typeof reservaCal.startTime !== "string") return;
  const horario = obtenerFechaHoraCal(reservaCal.startTime);
  if (!horario) return;

  const estadoActual = getEstado();
  const paciente = pacientesDisponibles(estadoActual).find(
    (item) => item.id === estadoActual.reserva.pacienteSeleccionadoId
  );
  const contacto = estadoActual.reserva.contacto;
  if (
    !paciente ||
    !estadoActual.reserva.tratamientos.length ||
    validarEmail(contacto.email) ||
    validarCelular(contacto.celular) ||
    validarFechaNacimiento(contacto.fechaNacimiento)
  ) return;

  const id = `cal-${reservaCal.uid}`;
  if (estadoActual.turnos.some((turno) => turno.id === id)) return;
  const estadoCal = String(reservaCal.status || reservaCal.booking_status || "").toUpperCase();
  const turno = {
    id,
    paciente,
    tratamientos: [...estadoActual.reserva.tratamientos],
    fecha: horario.fecha,
    hora: horario.hora,
    direccion: config.direccion,
    contacto: { ...contacto },
    estado: estadoCal === "PENDING" ? "pendiente" : "confirmado"
  };

  actualizarEstado((estado) => {
    if (estado.turnos.some((turnoGuardado) => turnoGuardado.id === id)) return estado;
    return {
      ...estado,
      reserva: {
        ...estado.reserva,
        fechaSeleccionada: horario.fecha,
        horaSeleccionada: horario.hora
      },
      turnos: [...estado.turnos, turno]
    };
  });
  navegar("/inicio");
}

window.addEventListener("message", registrarTurnoCal);
