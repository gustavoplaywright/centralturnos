const CLAVE_ESTADO = "odontologia_olivello_state";

export function estadoInicial() {
  return {
    sesionActiva: false,
    titular: null,
    familiares: [],
    reserva: {
      pasoActual: 1,
      tratamientos: [],
      pacienteSeleccionadoId: null,
      fechaSeleccionada: null,
      horaSeleccionada: null,
      contacto: { email: "", celular: "", fechaNacimiento: "" }
    },
    turnos: []
  };
}

export function leerEstado() {
  try {
    const guardado = sessionStorage.getItem(CLAVE_ESTADO);
    if (!guardado) return estadoInicial();
    const estado = JSON.parse(guardado);
    return {
      ...estadoInicial(),
      ...estado,
      reserva: { ...estadoInicial().reserva, ...(estado.reserva || {}) },
      familiares: Array.isArray(estado.familiares) ? estado.familiares : [],
      turnos: Array.isArray(estado.turnos) ? estado.turnos : []
    };
  } catch {
    return estadoInicial();
  }
}

export function guardarEstado(estado) {
  sessionStorage.setItem(CLAVE_ESTADO, JSON.stringify(estado));
  return estado;
}

export function limpiarSesion() {
  sessionStorage.removeItem(CLAVE_ESTADO);
}
