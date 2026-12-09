# Requerimientos funcionales — Central de Turnos Odontología Olivello

## 1. Objetivo

Crear una aplicación frontend para que pacientes identifiquen su cuenta, seleccionen uno o varios tratamientos, elijan al titular o un familiar y programen un turno mediante Cal.com.

La aplicación se ejecutará sin backend propio. Los datos temporales se conservarán en `sessionStorage` y la integración de Cal.com se configurará mediante parámetros de URL.

## 2. Datos institucionales confirmados

- Nombre de la clínica: Odontología Olivello.
- Dirección única: Martín Irigoyen 1009, B1712 Castelar.
- Sitio institucional: `www.odontologiaolivetti.com.ar`.
- Idioma de Cal.com: español (`locale=es`).
- Persistencia temporal: `sessionStorage`.
- El flujo tendrá exactamente 3 pasos: Tratamiento, Quién y Cuándo.

## 3. Datos pendientes del cliente

Los siguientes datos deben permanecer como `[PENDIENTE DE DEFINIR POR EL CLIENTE]` hasta recibir una confirmación real:

- URL exacta del evento de Cal.com.
- Número real de WhatsApp.
- El número ficticio temporal para cancelaciones debe estar marcado como prueba y reemplazarse antes de publicar.
- Número real de teléfono de urgencias.
- Respuestas reales de las seis FAQ:
  - tratamientos;
  - recomendaciones post-tratamiento;
  - valor de consulta;
  - obras sociales;
  - radiografías panorámicas;
  - formas de pago.

No deben mostrarse números, textos legales ni precios inventados.

## 4. Configuración de Cal.com

- Mientras no exista una URL real, la aplicación deberá utilizar una URL configurable en `config.js`.
- El contenedor deberá estar preparado para incrustar el widget o iframe de Cal.com.
- El widget deberá cargarse en español.
- La URL podrá construirse dinámicamente con el nombre del paciente, el DNI y la selección de tratamientos.
- Los datos personales de confirmación deberán validarse y guardarse dentro de una pantalla propia antes de abrir o confirmar el flujo de Cal.com.
- El E-mail validado se enviará a Cal.com para prellenar el campo correspondiente, según la decisión explícita del negocio. Celular y fecha de nacimiento no se enviarán.

## 5. Flujo principal

1. El usuario abre la pantalla de ingreso.
2. Completa Nombre y apellido y DNI.
3. La aplicación valida los datos y guarda el titular en `sessionStorage`.
4. La aplicación redirige al panel principal.
5. Desde Inicio o Reservar, el usuario inicia el flujo de reserva.
6. En Paso 1 selecciona uno o varios tratamientos.
7. En Paso 2 elige el titular o un familiar registrado.
8. En Paso 3 completa y valida E-mail, Celular y Fecha de nacimiento.
9. La aplicación habilita Cal.com para seleccionar día y horario.
10. El usuario confirma la reserva una sola vez dentro de Cal.com.
11. Al recibir la confirmación de Cal.com, la aplicación guarda el turno localmente.
12. El usuario vuelve a Inicio y visualiza el turno próximo y su estado.

## 6. Pantalla 1 — Landing de acceso

### Contenido

- Logo de Odontología Olivello.
- Título: `BIENVENIDOS A NUESTRO PORTAL DE TURNOS`.
- Subtítulo: `Gestioná tu turno de manera simple y fácil`.
- Campo obligatorio: Nombre y apellido.
- Campo obligatorio: DNI.
- Botón: `OBTENÉ TU TURNO`.
- Imagen odontológica decorativa en una columna.

### Validaciones

- Los dos campos son obligatorios.
- Nombre y apellido deben contener al menos 2 caracteres.
- DNI debe aceptar solamente dígitos.
- DNI debe contener entre 7 y 8 dígitos.
- No se deben aceptar espacios vacíos, letras ni signos en el DNI.
- Si falta algún dato o el formato no es válido, se muestra un mensaje específico y no se realiza la redirección.

### Persistencia

Al enviar correctamente, se guarda en `sessionStorage` un objeto equivalente al siguiente:

```javascript
{
  titular: {
    nombreCompleto: "Nombre y apellido",
    dni: "12345678",
    iniciales: "NI"
  },
  familiares: []
}
```

## 7. Pantalla 2 — Home

### Contenido

- Barra lateral fija con logo.
- Navegación: Inicio, Reservar, Mi perfil, Contacto.
- Botón inferior: Cerrar sesión.
- Enlace institucional a `www.odontologiaolivetti.com.ar`.
- Cabecera: `¡HOLA, [NOMBRE]!`.
- Indicador o selector del usuario activo.
- Tarjeta central de próximos turnos.
- Estado vacío: `No tenés turnos próximos`.
- Botón principal: `OBTENÉ TU TURNO`.
- Banner: `¿TENÉS UNA URGENCIA?`.
- Canal de WhatsApp y canal telefónico de urgencias.

### Comportamiento

- El nombre de la bienvenida se toma del titular almacenado en `sessionStorage`.
- Si existen turnos próximos válidos, se muestran localmente.
- Si no existen, se muestra el estado vacío y el botón de reserva.
- Cerrar sesión elimina la información de sesión de la aplicación y redirige al ingreso.
- Los enlaces de urgencia no deben mostrar números reales hasta que sean proporcionados.

## 8. Alta de turno — Paso 1: Tratamiento

### Contenido

- Indicadores clickeables exactos:
  1. `Tratamiento`;
  2. `Quién`;
  3. `Cuándo`.
- El paso Clínica no existe.
- Cartel: `¿No sabés qué elegir? Seleccioná Consulta general y el profesional te va a orientar.`
- Tratamientos disponibles:
  - Ortodoncia;
  - Conductos;
  - Odontopediatría;
  - Implante y cirugía;
  - Consulta general;
  - Urgencias.

### Regla de selección

- El usuario puede seleccionar uno o varios tratamientos.
- Cada tarjeta tendrá estado visual seleccionado y una marca de selección.
- Pulsar nuevamente una tarjeta deselecciona esa opción.
- Debe existir al menos un tratamiento seleccionado para continuar.
- No se incluye la tarjeta Elegir profesional.
- El usuario puede navegar hacia los pasos anteriores o siguientes solo según el progreso válido del flujo.

## 9. Alta de turno — Paso 2: Quién

### Contenido

- Chip superior con el tratamiento o tratamientos elegidos.
- Botón: `Volver atrás`.
- Tarjeta del titular con iniciales, Nombre y apellido, DNI y etiqueta `Titular de la cuenta`.
- Opción para seleccionar o agregar un familiar.

### Reglas

- El titular está disponible por defecto.
- El usuario puede registrar familiares desde Mi perfil y desde el flujo de alta.
- Un familiar requiere al menos Nombre y apellido y DNI.
- Se debe poder seleccionar exactamente un paciente para el turno.
- La elección se guarda temporalmente junto con el tratamiento seleccionado.
- Volver atrás conserva las selecciones realizadas.

## 10. Alta de turno — Paso 3: Cuándo

### Contenido

- Barra de progreso sin el paso Clínica.
- Sin chip de sede.
- Embebido de Cal.com en español.
- Formulario propio de contacto antes de abrir el calendario.
- Día y horario disponibles administrados por Cal.com.
- Confirmación final realizada una sola vez dentro de Cal.com.

Antes de abrir el calendario, el usuario deberá completar:

- E-mail;
- Celular;
- Fecha de nacimiento mediante selector de fecha.

### Validaciones

- El E-mail debe tener formato válido.
- El celular debe contener únicamente dígitos y símbolos internacionales válidos, si se permite el prefijo `+`.
- La Fecha de nacimiento debe ser una fecha válida y anterior a hoy.
- No se habilita Cal.com si falta alguno de los tres datos de contacto o si es inválido.
- Al recibir el evento de reserva exitosa de Cal.com, la aplicación guarda el turno localmente sin pedir una segunda confirmación.
- Si Cal.com informa que la reserva está pendiente de aprobación, Inicio muestra ese estado.

## 11. Persistencia local

Se utilizará `sessionStorage` para conservar:

- Datos del titular.
- Familiares registrados.
- Tratamiento o tratamientos seleccionados.
- Paciente seleccionado.
- Fecha y hora elegidas.
- Datos de contacto validados.
- Turnos próximos.

No se utilizará `localStorage` como requisito obligatorio. Tampoco se implementará backend propio.

## 12. Mi perfil

### Contenido

- Datos del titular: Nombre completo y DNI.
- Botón: `+ Agregar nuevo familiar`.
- Listado de familiares registrados.

### Alta de familiar

- Campos mínimos: Nombre y apellido y DNI.
- DNI con las mismas reglas que el titular.
- El nombre y el DNI deben ser obligatorios.
- Un familiar agregado debe quedar disponible en el Paso 2.

## 13. Contacto

### Contenido

- Tarjeta destacada de WhatsApp.
- Preguntas frecuentes desplegables.
- Botón: `+ RESERVAR UN TURNO`.
- Enlace visible: `www.odontologiaolivetti.com.ar`.
- Las respuestas FAQ deben mostrarse solo cuando estén definidas por el cliente.

### FAQ pendientes

- Tratamientos.
- Recomendaciones post-tratamiento.
- Valor de consulta.
- Obras sociales.
- Radiografías panorámicas.
- Formas de pago.

Cada entrada pendiente debe usar `[PENDIENTE DE DEFINIR POR EL CLIENTE]` hasta recibir su respuesta.

## 14. Datos que deben viajar a Cal.com

Cuando exista el evento, la integración deberá incluir como mínimo:

- Nombre del paciente seleccionado.
- DNI del titular o del familiar, cuando Cal.com admita ese dato.
- Tratamientos seleccionados como una lista.
- Dirección fija de la clínica como texto de contexto.
- E-mail de contacto validado, únicamente para prellenar el campo de Cal.com.

Los datos se podrán enviar por parámetros URL o por la configuración admitida por el embed. El campo exacto de cada parámetro dependerá de la documentación y configuración del evento real.

## 15. Exclusiones obligatorias

- No mostrar ni crear el paso Clínica.
- No mostrar el chip o etiqueta Palermo.
- No sustituir la dirección por Palermo ni por otra sucursal.
- No usar referencias a Dental Total como contenido visible.
- No mostrar precios, obras sociales, teléfonos o respuestas FAQ no confirmados.
- No incluir Elegir profesional.
- No usar React, Vue, Angular, jQuery ni frameworks CSS.

## 16. Criterios de aceptación

### CA-01 — Landing

- El ingreso rechaza DNI vacío, alfabético o con formato fuera de 7 a 8 dígitos.
- El ingreso rechaza Nombre y apellido vacío o demasiado corto.
- Un envío válido guarda el titular en `sessionStorage` y redirige al Home.

### CA-02 — Sesión

- El Home muestra el nombre del titular guardado.
- Cerrar sesión elimina los datos temporales y vuelve al ingreso.

### CA-03 — Tratamientos

- Se pueden seleccionar varios tratamientos.
- Se puede deseleccionar una opción ya elegida.
- Continuar está bloqueado cuando no existe selección.
- No se muestra Elegir profesional.

### CA-04 — Quién

- El titular aparece seleccionado o seleccionable.
- Los familiares registrados aparecen como opciones.
- Solo puede quedar seleccionado un paciente.
- El botón Volver atrás conserva los tratamientos elegidos.

### CA-05 — Cuándo

- La barra de progreso contiene exactamente tres pasos.
- El contenedor de Cal.com se carga con `locale=es`.
- No existe chip ni opción de Clínica o sede Palermo.
- No se habilita Cal.com hasta validar los datos de contacto.
- El turno se registra localmente al recibir la confirmación de Cal.com.

### CA-06 — Reserva confirmada

- E-mail, Celular y Fecha de nacimiento son obligatorios.
- Datos inválidos bloquean el acceso al calendario.
- Cal.com es la única confirmación final del turno.
- La aplicación no solicita una segunda confirmación después de reservar.

### CA-07 — Perfil

- El titular muestra Nombre completo y DNI.
- Puede agregarse un familiar válido.
- El nuevo familiar aparece disponible al reservar un turno.

### CA-08 — Contacto

- El WhatsApp y el teléfono muestran datos reales solamente si fueron confirmados.
- Las FAQ pueden expandirse y contraerse.
- El botón reservar inicia el flujo desde Tratamiento.
- El enlace institucional dirige al sitio configurado.

### CA-09 — Persistencia

- Recargar dentro de la sesión conserva el estado almacenado en `sessionStorage`.
- Los datos no persisten entre sesiones que hayan cerrado sesión.

### CA-10 — Responsive y accesibilidad

- El ingreso, reserva y perfil funcionan sin pérdida de contenido en escritorio y móvil.
- Los elementos interactivos tienen estado visible de foco y selección.
- Los mensajes de validación son asociados a sus campos.
- El contenido mantiene una estructura semántica HTML5.
