import { config } from "../config.js";

export function renderContacto() {
  const faq = [
    ["¿Qué tratamientos realizan?", "[PENDIENTE DE DEFINIR POR EL CLIENTE]"],
    ["¿Qué recomendaciones debo seguir después de un tratamiento?", "[PENDIENTE DE DEFINIR POR EL CLIENTE]"],
    ["¿Cuál es el valor de la consulta?", "[PENDIENTE DE DEFINIR POR EL CLIENTE]"],
    ["¿Qué obras sociales atienden?", "[PENDIENTE DE DEFINIR POR EL CLIENTE]"],
    ["¿Realizan radiografías panorámicas?", "[PENDIENTE DE DEFINIR POR EL CLIENTE]"],
    ["¿Cuáles son las formas de pago?", "[PENDIENTE DE DEFINIR POR EL CLIENTE]"]
  ];

  return `
    <div class="contenedor contenido-vista">
      <header class="cabecera-vista">
        <div>
          <p class="etiqueta-seccion">Atención y consultas</p>
          <h1>Contacto</h1>
        </div>
      </header>

      <section class="tarjeta tarjeta-whatsapp" aria-labelledby="titulo-whatsapp">
        <div>
          <h2 id="titulo-whatsapp">WhatsApp</h2>
          ${config.whatsapp
            ? `<a class="boton boton-principal" href="${config.whatsapp}">Escribir por WhatsApp</a>`
            : `<p>[PENDIENTE DE DEFINIR POR EL CLIENTE]</p>`}
        </div>
        <a class="boton boton-secundario" href="#/reservar/tratamiento">+ RESERVAR UN TURNO</a>
      </section>

      <section class="panel faq" aria-labelledby="titulo-faq">
        <h2 id="titulo-faq">Preguntas frecuentes</h2>
        ${faq.map(([pregunta, respuesta], indice) => `
          <article class="accordion-item">
            <button type="button" aria-expanded="false" aria-controls="faq-${indice}" id="faq-boton-${indice}">
              <span>${pregunta}</span><span aria-hidden="true">+</span>
            </button>
            <div id="faq-${indice}" role="region" aria-labelledby="faq-boton-${indice}" hidden>
              <p>${respuesta}</p>
            </div>
          </article>
        `).join("")}
      </section>

      <section class="panel sitio-institucional">
        <h2>Sitio institucional</h2>
        <a href="${config.sitioInstitucional}" target="_blank" rel="noopener noreferrer">www.odontologiaolivetti.com.ar</a>
      </section>
    </div>
  `;
}

export function bindContacto() {
  document.querySelectorAll(".accordion-item button").forEach((boton) => {
    boton.addEventListener("click", () => {
      const expandido = boton.getAttribute("aria-expanded") === "true";
      boton.setAttribute("aria-expanded", String(!expandido));
      boton.querySelector("span:last-child").textContent = expandido ? "+" : "−";
      document.getElementById(boton.getAttribute("aria-controls")).hidden = expandido;
    });
  });
}
