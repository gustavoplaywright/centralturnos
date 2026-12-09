# Plan técnico frontend — Central de Turnos Odontología Olivello

## 1. Arquitectura general

La aplicación será una SPA frontend creada con HTML5, CSS3 moderno y JavaScript ES6+ modular. No tendrá backend propio ni API privada.

- `sessionStorage` conservará los datos temporales de la sesión.
- Cal.com será el motor real de disponibilidad y selección horaria.
- El flujo de reserva tendrá tres pasos: Tratamiento, Quién y Cuándo.
- La dirección y el sitio institucional serán datos constantes de configuración.
- Los datos personales de E-mail, Celular y Fecha de nacimiento se validarán y guardarán localmente antes de cualquier acción de confirmación.

## 2. Estructura exacta de archivos

```text
/
├── index.html
├── assets/
│   └── images/
│       ├── logo-odontologia-olivello.svg
│       └── landing-odontologica.jpg
├── css/
│   ├── variables.css
│   └── styles.css
├── js/
│   ├── app.js
│   ├── config.js
│   ├── router.js
│   ├── storage.js
│   ├── utils.js
│   ├── components/
│   │   ├── sidebar.js
│   │   ├── progress.js
│   │   ├── treatment-card.js
│   │   └── contact-form.js
│   └── views/
│       ├── login.js
│       ├── home.js
│       ├── reserva.js
│       ├── perfil.js
│       └── contacto.js
└── docs/
    ├── 01-requerimientos.md
    ├── 02-plan-tecnico.md
    └── 03-sistema-diseno.md
```

### Responsabilidades

- `index.html`: estructura base, contenedor principal y carga de módulos.
- `css/variables.css`: tokens visuales y variables reutilizables.
- `css/styles.css`: layout global y estilos de componentes.
- `config.js`: URL de Cal.com, dirección, sitio institucional y canales pendientes.
- `storage.js`: lectura, escritura y limpieza de `sessionStorage`.
- `router.js`: navegación frontend por vistas y protección de acceso.
- `utils.js`: validaciones, iniciales, formato de fechas y construcción de textos.
- `app.js`: inicialización, estado global y montaje de vistas.
- `components/`: componentes visuales reutilizables.
- `views/`: implementación funcional de cada pantalla.

## 3. Configuración

`js/config.js` exportará configuración editable sin modificar la lógica de integración:

```javascript
export const config = {
  calUrl: "[PENDIENTE DE DEFINIR POR EL CLIENTE]",
  locale: "es",
  direccion: "Martín Irigoyen 1009, B1712 Castelar",
  sitioInstitucional: "https://www.odontologiaolivetti.com.ar",
  whatsapp: null,
  whatsappCancelaciones: "https://wa.me/5491100000000",
  telefonoUrgencias: null
};
```

Los canales reales se deberán asignar cuando el cliente los confirme. El enlace ficticio de cancelaciones se limita a la pantalla Contacto y debe reemplazarse antes de publicar; los demás canales permanecen pendientes.

## 4. Estado JavaScript

El estado se mantendrá en memoria y tendrá una representación persistible en `sessionStorage`.

```javascript
const estadoInicial = {
  sesionActiva: false,
  titular: null,
  familiares: [],
  reserva: {
    pasoActual: 1,
    tratamientos: [],
    pacienteSeleccionadoId: null,
    fechaSeleccionada: null,
    horaSeleccionada: null,
    contacto: {
      email: "",
      celular: "",
      fechaNacimiento: ""
    }
  },
  turnos: []
};
```

### Objeto de titular y familiar

```javascript
{
  id: "titular",
  nombreCompleto: "Nombre y apellido",
  dni: "12345678",
  iniciales: "NI",
  tipo: "titular"
}
```

Los familiares tendrán el mismo esquema, con identificadores únicos generados frontend y `tipo: "familiar"`.

### Objeto de turno

```javascript
{
  id: "identificador-local",
  paciente: {
    id: "titular",
    nombreCompleto: "Nombre y apellido",
    dni: "12345678",
    tipo: "titular"
  },
  tratamientos: ["Ortodoncia", "Consulta general"],
  fecha: "2026-12-08",
  hora: "10:30",
  direccion: "Martín Irigoyen 1009, B1712 Castelar",
  contacto: {
    email: "paciente@example.com",
    celular: "+549...",
    fechaNacimiento: "1990-01-01"
  },
  estado: "confirmado"
}
```

## 5. Persistencia en sessionStorage

Se usará una única clave estable:

```text
odontologia_olivello_state
```

La clave almacenará el estado serializable completo salvo campos derivados, como iniciales.

### Operaciones

- `leerEstado()`:
  - Obtiene el JSON.
  - Devuelve el estado inicial si no existe o si el formato no es válido.
- `guardarEstado(estado)`:
  - Valida que el objeto tenga estructura básica.
  - Serializa y guarda en `sessionStorage`.
- `limpiarSesion()`:
  - Elimina la clave completa.

No se usará `localStorage`.

## 6. Navegación

El sistema utilizará navegación frontend basada en hash o en `History API`. El hash permite recarga y ejecución directa sin servidor.

Rutas:

```text
#/login
#/inicio
#/reservar/tratamiento
#/reservar/quien
#/reservar/cuando
#/perfil
#/contacto
```

### Protección

- Las rutas privadas exigirán `sesionActiva === true`.
- Sin sesión activa se redirige a `#/login`.
- Cerrar sesión limpia `sessionStorage` y redirige a `#/login`.

## 7. Flujo de reserva

### Paso 1 — Tratamiento

- Carga seis tarjetas fijas.
- Permite selección múltiple.
- Mantiene las opciones seleccionadas en `estado.reserva.tratamientos`.
- Bloquea `Continuar` si la lista está vacía.
- Conservará el estado al volver desde otros pasos.

### Paso 2 — Quién

- Construye la lista con el titular y los familiares.
- Selecciona exactamente un paciente por `pacienteSeleccionadoId`.
- Permite agregar un familiar válido.
- Mantiene el tratamiento seleccionado como chip superior.
- Bloquea `Continuar` hasta seleccionar un paciente.

### Paso 3 — Cuándo

- El usuario carga y valida E-mail, Celular y Fecha de nacimiento antes de abrir el calendario.
- Después de validar, se construye y monta el embed de Cal.com.
- El usuario elige fecha y horario y confirma una sola vez dentro de Cal.com.
- El evento de reserva exitosa de Cal.com registra el turno en `estado.turnos` y devuelve al usuario a Inicio.
- Si Cal.com informa estado pendiente, el turno se guarda como pendiente y Inicio lo muestra claramente.

## 8. Integración con Cal.com

### URL base configurable

La integración leerá `config.calUrl`. Mientras no esté definida, no se realizará una navegación ni se mostrará un iframe engañosamente activo.

La vista mostrará un contenedor preparado y el estado:

```text
[PENDIENTE DE DEFINIR POR EL CLIENTE]
```

La URL real podrá ser configurada por el cliente sin modificar los módulos.

### Construcción dinámica

La función `construirUrlCal(reserva, titular)` seguirá estos pasos:

1. Usar `config.calUrl` como URL base.
2. Si no existe, retornar `null`.
3. Crear una instancia de `URL`.
4. Agregar `locale=es`.
5. Agregar el nombre completo del paciente seleccionado.
6. Agregar el DNI del paciente seleccionado.
7. Agregar los tratamientos como una lista separada por comas.
8. Agregar la dirección fija como contexto.
9. Conservar cualquier parámetro existente en la URL base.
10. Evitar sobrescribir accidentalmente parámetros ya configurados por el evento.

La tabla de parámetros deberá adaptarse a los nombres admitidos por Cal.com:

```text
name       -> nombre completo del paciente
email      -> e-mail validado del paciente, autorizado para prellenar el campo
dni        -> DNI del paciente
metadata   -> dirección, tratamientos o identificadores admitidos
notes      -> resumen textual de reserva
locale     -> es
```

Los nombres exactos solo podrán cerrarse después de validar la configuración real de Cal.com.

### Pre-carga admitida

Se podrán pre-cargar, según la configuración admitida por Cal.com:

- Nombre del paciente.
- E-mail de contacto validado en el parámetro `email`.
- DNI.
- Lista de tratamientos.
- Dirección fija.
- Resumen en notas o metadatos.

El E-mail de contacto validado se incluirá en el parámetro `email` para prellenar el campo correspondiente de Cal.com, según la decisión explícita del negocio. Celular y fecha de nacimiento no se incluirán.

### Embebido

La implementación deberá permitir cambiar entre iframe, embed o enlace sin duplicar lógica:

```javascript
function renderizarCal(componenteContenedor, reserva) {
  const url = construirUrlCal(reserva);
  // Montar iframe o mostrar enlace preparado según la configuración disponible.
}
```

Para iframe se aplicará:

- `title` descriptivo.
- ancho 100%.
- alto responsive definido por CSS.
- carga diferida opcional.
- recarga controlada al cambiar la reserva.

## 9. Selección de fecha y hora

Como Cal.com administra disponibilidad, la app no debe calcular horarios propios ni inventar turnos disponibles.

La integración escuchará el mensaje `bookingSuccessfulV2` enviado por el iframe de Cal.com. El mensaje solo se aceptará desde el iframe activo y desde los orígenes oficiales de Cal.com. Cuando se reciba una reserva válida:

- Validar que incluya identificador único y fecha de inicio.
- Convertir la fecha y hora a la zona horaria `America/Argentina/Buenos_Aires`.
- Guardar el turno y su estado en `sessionStorage`.
- Evitar duplicados usando el identificador de Cal.com.
- Redirigir a Inicio sin pedir una segunda confirmación.

Los datos de contacto se validarán y guardarán antes de mostrar el calendario. El E-mail validado se enviará en el parámetro `email` para prellenar el campo de Cal.com. Celular y fecha de nacimiento no se enviarán.

## 10. Validaciones

### Nombre y apellido

- Campo obligatorio.
- Debe tener al menos dos caracteres.
- Se normalizarán espacios extremos y dobles espacios.
- Se almacenará para visualización.

### DNI

- Solo dígitos.
- Entre 7 y 8 caracteres.
- Mismo formato para titular y familiares.

### E-mail

- Campo obligatorio.
- Debe cumplir una expresión regular conservadora de dirección simple.
- Se guardará sin espacios extremos.

### Celular

- Campo obligatorio.
- Longitud y caracteres definidos por la interfaz:
  - permitir dígitos;
  - permitir prefijo `+`;
  - permitir espacios;
  - permitir `()` y `-` solamente dentro de un formato celular razonable.
- Se normalizarán espacios al guardar.

### Fecha de nacimiento

- Campo obligatorio.
- Fecha válida.
- Debe ser anterior a la fecha actual.

### Selección

- Debe existir al menos un tratamiento.
- Debe existir exactamente un paciente seleccionado.
- Debe existir fecha y hora.
- Debe existir dirección fija válida.

Los errores se mostrarán junto al campo y mediante `aria-describedby`.

## 11. Componentes reutilizables

### Barra lateral

- Recibe la vista activa.
- Contiene navegación, cierre de sesión y enlace institucional.
- Se transforma en navegación superior o menú accesible en mobile.

### Barra de progreso

- Renderiza exactamente tres pasos:
  - 1. Tratamiento;
  - 2. Quién;
  - 3. Cuándo.
- Marca el paso activo y los completados.
- Bloquea navegación hacia etapas cuyo prerrequisito no esté resuelto.

### Tarjeta de tratamiento

- Propiedades: nombre, identificador, seleccionado.
- Actualiza el estado al hacer clic.
- Expone `aria-pressed`.
- Incluye estado visual claro de selección.

### Formulario de contacto de la reserva

- Contiene E-mail, Celular y Fecha de nacimiento.
- Valida y guarda los datos antes de habilitar Cal.com.
- Permite corregir los datos antes de reservar.
- No agrega una segunda confirmación después de completar la reserva en Cal.com.

## 12. Seguridad y privacidad

- Los datos sensibles permanecerán en `sessionStorage` y desaparecerán al cerrarse la pestaña o sesión según el navegador.
- No se enviará información a servicios propios.
- Cualquier dato enviado a Cal.com dependerá de su URL y configuración.
- No se registrarán contraseñas.
- No se almacenarán claves privadas ni secretos de servicio en frontend.
- Los enlaces externos se abrirán con protección adecuada.

## 13. Accesibilidad

- HTML semántico para main, aside, nav, section y formularios.
- Etiquetas visibles asociadas a cada campo.
- Mensajes con `role="alert"` o asociados por `aria-describedby`.
- Navegación completa mediante teclado.
- Contraste mínimo WCAG AA.
- Estado seleccionado visible además del color.
- Modal con foco inicial y retorno de foco.

## 14. Lista secuencial de implementación

1. Crear `index.html` y la estructura base de archivos.
2. Crear `js/config.js` con valores confirmados y pendientes claramente marcados.
3. Implementar `js/storage.js` y el estado inicial.
4. Implementar las validaciones de DNI y Nombre y apellido en `js/utils.js`.
5. Implementar `js/router.js` y la protección de rutas privadas.
6. Implementar la vista de login y persistencia del titular.
7. Implementar la barra lateral y la vista Inicio.
8. Implementar el cierre de sesión y la limpieza de estado.
9. Implementar el listado y selección múltiple de tratamientos.
10. Implementar el componente de barra de progreso.
11. Implementar el paso Quién con titular y familiares.
12. Implementar el alta de familiares en Mi perfil.
13. Implementar la vista Contacto y el acordeón FAQ.
14. Implementar las constantes visuales pendientes sin datos ficticios.
15. Implementar `construirUrlCal()` y la carga configurada del embed.
16. Integrar el contenedor Cal.com en el paso Cuándo.
17. Validar y guardar los datos de contacto antes de habilitar Cal.com.
18. Recibir y validar el evento de reserva exitosa enviado por Cal.com.
19. Guardar el turno local una sola vez y conservar su estado.
20. Mostrar el turno próximo en Inicio.
22. Validar que no existan rutas a Palermo, Clínica o Elegir profesional.
23. Verificar responsividad y navegación móvil.
24. Realizar pruebas manuales del flujo completo y recarga de sesión.
25. Sustituir únicamente los pendientes reales cuando el cliente los proporcione.
