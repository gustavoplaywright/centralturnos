export function rutaActual() {
  return window.location.hash.replace(/^#/, "") || "/login";
}

export function navegar(ruta) {
  window.location.hash = ruta;
}

export function estaEnRuta(ruta) {
  return rutaActual() === ruta;
}
