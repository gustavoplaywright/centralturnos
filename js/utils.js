export function normalizarTexto(texto) {
  return String(texto || "").trim().replace(/\s+/g, " ");
}

export function iniciales(nombreCompleto) {
  const partes = normalizarTexto(nombreCompleto).split(" ").filter(Boolean);
  return partes.slice(0, 2).map((parte) => parte[0].toUpperCase()).join("");
}

export function validarNombre(nombre) {
  const nombreNormalizado = normalizarTexto(nombre);
  return nombreNormalizado.length >= 2 ? "" : "Ingresá nombre y apellido.";
}

export function validarDni(dni) {
  const valor = String(dni || "").trim();
  if (!/^\d+$/.test(valor)) return "El DNI debe contener solo números.";
  if (valor.length < 7 || valor.length > 8) return "El DNI debe tener entre 7 y 8 dígitos.";
  return "";
}

export function validarEmail(email) {
  const valor = normalizarTexto(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)
    ? ""
    : "Ingresá un E-mail válido.";
}

export function validarCelular(celular) {
  const valor = normalizarTexto(celular);
  if (!/^\+?[0-9 ()-]+$/.test(valor)) return "Ingresá un celular válido.";
  if (valor.replace(/\D/g, "").length < 8) return "El celular debe tener al menos 8 dígitos.";
  return "";
}

export function validarFechaNacimiento(fecha) {
  if (!fecha) return "Ingresá una fecha de nacimiento.";
  const nacimiento = new Date(`${fecha}T00:00:00`);
  if (Number.isNaN(nacimiento.getTime())) return "Ingresá una fecha válida.";
  if (nacimiento >= new Date()) return "La fecha de nacimiento debe ser anterior a hoy.";
  return "";
}

export function crearId(prefijo = "familiar") {
  return `${prefijo}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function formatearFecha(fecha) {
  if (!fecha) return "";
  const valor = new Date(`${fecha}T12:00:00`);
  return Number.isNaN(valor.getTime())
    ? fecha
    : new Intl.DateTimeFormat("es-AR", { dateStyle: "long" }).format(valor);
}
