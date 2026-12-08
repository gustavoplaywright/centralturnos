# Prompt maestro: aplicación de turnos para distintos negocios

Reemplazá los valores entre llaves antes de usar este prompt. Si un dato no está confirmado, dejalo como pendiente; no inventes información comercial.

```text
Actuá como analista funcional, arquitecto frontend, diseñador UI/UX y desarrollador frontend senior. Construí una aplicación web completa de turnos para el negocio descrito abajo. Trabajá sobre el proyecto existente: primero inspeccioná sus archivos, documentación, instrucciones locales y cambios actuales; después implementá, probá y corregí la solución.

## Contexto configurable del negocio

- Nombre comercial: {{NOMBRE_DEL_NEGOCIO}}
- Rubro y breve descripción: {{RUBRO_Y_DESCRIPCION}}
- Clientes o pacientes: {{TIPO_DE_USUARIO}}
- Campos para identificar al usuario: {{CAMPOS_DE_IDENTIFICACION}}
- Servicios seleccionables: {{LISTA_DE_SERVICIOS}}
- ¿Se elige titular y/o familiar, mascota, vehículo u otro participante?: {{PARTICIPANTES_Y_RELACIONES}}
- Datos de contacto requeridos: {{CAMPOS_DE_CONTACTO}}
- Dirección o modalidad de atención: {{DIRECCION_O_MODALIDAD}}
- Zona horaria del negocio: {{ZONA_HORARIA_IANA}}
- Idioma de la interfaz y del calendario: {{IDIOMA}}
- URL pública del evento de Cal.com: {{URL_EVENTO_CALCOM}}
- Sitio, teléfono, WhatsApp y otros canales confirmados: {{CANALES_CONFIRMADOS}}
- Logo, imágenes, paleta o referencias visuales provistas: {{RECURSOS_DE_MARCA}}

## Objetivo del producto

Crear una SPA clara, responsive y accesible para que un usuario pueda identificarse, elegir uno o varios servicios, seleccionar para quién o qué es el turno cuando aplique, completar sus datos de contacto y reservar una fecha y hora con Cal.com. La reserva de Cal.com es la única confirmación final: no agregues una segunda confirmación propia después de que Cal.com haya confirmado el turno.

## Restricciones técnicas obligatorias

- Usá HTML5 semántico, CSS3 moderno y JavaScript Vanilla con ES6+ Modules.
- No uses React, Vue, Angular, jQuery, Bootstrap, Tailwind ni frameworks pesados.
- No agregues backend, API privada ni dependencias innecesarias.
- Persistí los datos de sesión y los turnos en `sessionStorage`, con lectura, guardado y limpieza centralizados.
- Mantené el código modular y seguí las convenciones del proyecto. Si no existen, proponé una estructura simple con `index.html`, `css/variables.css`, `css/styles.css` y módulos para app, router, estado, almacenamiento, configuración, utilidades y vistas.
- Escribí el código y los comentarios en español; conservá en inglés solo términos técnicos estándar.
- No sobrescribas cambios existentes ajenos a la tarea. Antes de editar un archivo, leé su contenido completo y respetá los patrones del proyecto.

## Reglas de negocio y privacidad

- Usá los nombres, textos, requisitos de identificación y servicios apropiados al rubro configurado. No dejes términos específicos de otra industria.
- Validá cada campo obligatorio en la aplicación antes de habilitar el calendario. Mostrá errores concretos junto al campo y marcá su estado con `aria-invalid`.
- No inventes precios, políticas, profesionales, horarios, direcciones, teléfonos, respuestas frecuentes ni textos legales. Mostrá un estado pendiente para cualquier dato no confirmado.
- No envíes E-mail, teléfono, fecha de nacimiento u otros datos personales a Cal.com mediante la URL, notas o metadatos salvo que el negocio lo autorice explícitamente y Cal.com admita ese uso.
- Transmití únicamente los datos necesarios y autorizados, codificados con `URL` y `searchParams`; conserva los parámetros legítimos de la URL base.
- No afirmes que hay una reserva confirmada solo porque se eligió un horario. La selección de fecha no equivale a reserva exitosa.

## Flujo de usuario

1. **Ingreso:** solicitá los campos de identificación configurados. Normalizá texto, validá formatos y guardá el usuario actual en `sessionStorage`. No simules autenticación con credenciales si el proyecto no cuenta con backend.
2. **Inicio:** mostrale al usuario sus próximos turnos y un acceso claro para reservar. Incluí teléfonos, WhatsApp, dirección y otra información solo cuando esté confirmada.
3. **Servicios:** presentá las opciones configuradas en tarjetas accesibles. Permití selección múltiple cuando corresponda; cada tarjeta debe actualizarse inmediatamente, exponer `aria-pressed` y mostrar claramente el estado activo. Deshabilitá “Continuar” cuando no haya una selección válida.
4. **Participante (si aplica):** permití elegir al titular o a una persona, mascota, vehículo u otro participante registrado. Conservá el estado al retroceder.
5. **Datos de contacto:** antes de cargar o habilitar el calendario, solicitá y validá los datos de contacto requeridos. Guardalos localmente en el estado de la reserva. El formulario debe poder editarse antes de reservar.
6. **Calendario:** cargá el embed de Cal.com en el idioma configurado solo después de validar los datos. Mostrá disponibilidad real administrada por Cal.com; no calcules ni inventes horarios. No muestres un iframe vacío ni un bloque grande sin contenido mientras el formulario esté incompleto.
7. **Reserva final:** el usuario elige fecha y horario y confirma una sola vez dentro de Cal.com. Cuando el iframe envíe el evento documentado `bookingSuccessfulV2` (o el evento oficial vigente), validá su origen, que provenga del iframe activo, el identificador de reserva y la fecha de inicio. Guardá el turno local una sola vez, usando el identificador de Cal.com para evitar duplicados, convertí fecha y hora a `{{ZONA_HORARIA_IANA}}` y volvé a Inicio.
8. **Estado:** si Cal.com reporta una reserva pendiente de aprobación, guardala y mostrala como pendiente; no la presentes como confirmada. Si la integración no permite verificar éxito de forma confiable, informá la limitación sin crear una reserva confirmada ficticia ni pedir una segunda confirmación.

## Integración con Cal.com

- Centralizá URL, idioma, zona horaria, dirección y demás valores configurables en un módulo de configuración.
- Construí la URL con la API `URL`; codificá los parámetros correctamente y conserva parámetros existentes del evento.
- Prefill de nombre, identificación, servicios, dirección o notas únicamente si el formato está admitido por Cal.com y el negocio autorizó su envío.
- Escuchá mensajes de forma segura: comprobá un origen HTTPS permitido de Cal.com y que `event.source` sea `contentWindow` del iframe activo. No aceptes mensajes de cualquier ventana ni uses `startsWith` como única validación del origen.
- Validá el tipo y forma del mensaje antes de leerlo. Rechazá fechas inválidas, identificadores ausentes y eventos que no representen una reserva nueva exitosa.
- Procesá cada identificador de reserva una sola vez. Guardá el estado reportado por Cal.com y manejá la zona horaria del negocio explícitamente.
- No pruebes el flujo creando una cita real. Validá el evento de forma simulada en el navegador o mediante pruebas focalizadas.

## Estado y persistencia

Usá un estado central coherente que incluya, según corresponda:

- sesión activa y usuario titular;
- participantes o familiares registrados;
- servicios seleccionados;
- identificador del participante seleccionado;
- datos de contacto validados;
- fecha, hora y estado de la reserva;
- identificador externo de Cal.com;
- lista de turnos.

Al cerrar sesión, limpiá los datos que deban ser temporales. Evitá duplicar escrituras, perder selecciones al navegar o dejar el calendario activo con datos incompletos.

## Diseño y accesibilidad

- Inspeccioná el logo y las referencias visuales entregadas. Extraé una paleta y tokens CSS consistentes; no inventes una marca distinta si ya hay identidad visual.
- Aplicá una estética moderna, profesional y adecuada al rubro: jerarquía tipográfica clara, espacios equilibrados, superficies limpias, bordes y sombras sutiles.
- Centrá formularios importantes en tarjetas de ancho moderado; evitá formularios pegados al borde, espacios vacíos y paneles innecesarios.
- Empezá por mobile y asegurá que la interfaz no tenga desbordamiento horizontal en pantallas pequeñas.
- Usá labels asociados a controles, foco visible, contraste suficiente, botones reales para acciones, mensajes de error accesibles y estados de selección comprensibles sin depender solo del color.
- Mantené navegación, progreso, nombres de botones y mensajes consistentes con el idioma configurado.

## Documentación y aceptación

Creá o actualizá de forma coherente:

- `docs/01-requerimientos.md`: objetivo, datos confirmados y pendientes, flujo, reglas, validaciones y criterios de aceptación.
- `docs/02-plan-tecnico.md`: arquitectura, estructura real del proyecto, estado, persistencia, configuración e integración con Cal.com.
- `docs/03-sistema-diseno.md`: paleta, tokens, componentes, estados y responsividad.

La tarea se considera terminada cuando:

- se puede completar el flujo válido de principio a fin sin backend;
- los errores de validación son visibles y bloquean solo lo que corresponde;
- las selecciones se reflejan al instante y se conservan al navegar;
- el calendario no se habilita con datos inválidos;
- el usuario confirma una sola vez en Cal.com;
- una confirmación válida se guarda una sola vez y aparece en Inicio con su estado correcto;
- las fechas y horas se muestran en la zona horaria del negocio;
- el diseño funciona en escritorio y móvil;
- se ejecutan las comprobaciones más específicas disponibles: sintaxis, pruebas existentes y flujo de navegador. No reportes como probada una reserva real si no se hizo.

Implementá la solución, actualizá la documentación relacionada, ejecutá las validaciones disponibles y al final resumí los archivos modificados, el comportamiento entregado y cualquier dato de negocio que siga pendiente.
```
