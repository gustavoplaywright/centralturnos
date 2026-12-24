# Central de Turnos Odontológicos

Propuesta de una central de turnos para un estudio odontológico. Ofrece un recorrido simple para que los pacientes seleccionen un tratamiento y reserven un horario a través de Cal.com.

El proyecto funciona como una aplicación web independiente: puede publicarse junto a un sitio existente o enlazarse desde cualquier página web. La identidad visual, los datos de contacto y el calendario se pueden adaptar a cada estudio.

**Sitio online:** [Visitar la central de turnos](https://gustavoplaywright.github.io/centralturnos/)

## Funcionalidades

- Ingreso con nombre y DNI, con validación en el navegador.
- Reserva en tres pasos: tratamiento, paciente y horario.
- Formulario de contacto previo al calendario y selección de fecha y hora en Cal.com.
- Visualización de los próximos turnos registrados durante la sesión.
- Pantallas de perfil y contacto, con preguntas frecuentes y enlace para solicitar cancelaciones.
- Diseño adaptable a dispositivos móviles y de escritorio.

La gestión de familiares está desactivada en esta versión.

## Tecnologías y funcionamiento

- HTML5, CSS3 con variables y JavaScript vanilla con módulos ES6, sin frameworks ni proceso de compilación.
- Aplicación de una sola página (SPA), con navegación mediante rutas hash.
- Estado temporal en `sessionStorage`: se conserva al recargar la pestaña y se elimina al cerrar sesión o finalizar la sesión de la pestaña, según el navegador.
- Calendario de Cal.com embebido en un `iframe`, configurado en español. La aplicación envía nombre, DNI, correo y contexto de la reserva mediante parámetros de URL; el celular y la fecha de nacimiento no se incluyen en esa URL.
- Al recibir un evento válido de reserva desde Cal.com, se guarda una copia del turno en la sesión local. La fecha y hora se muestran en la zona `America/Argentina/Buenos_Aires`.

> **Alcance del prototipo:** no hay backend, autenticación real ni almacenamiento permanente. El ingreso con nombre y DNI no verifica la identidad. Los turnos mostrados localmente no sustituyen el registro de Cal.com y no se sincronizan entre dispositivos o sesiones. Antes de usar datos reales o publicar en producción, es necesario revisar seguridad, privacidad y tratamiento de datos personales.

## Ejecutar localmente

### Requisitos

- Git.
- Un navegador moderno con JavaScript habilitado.
- Python 3 para ejecutar el servidor local del ejemplo. No es necesario instalar paquetes ni ejecutar `npm install`.
- Conexión a Internet para cargar Cal.com y completar una reserva.

### Pasos

1. Cloná el repositorio y entrá a la carpeta:

   ```bash
   git clone https://github.com/gustavoplaywright/centralturnos.git
   cd centralturnos
   ```

2. Desde la raíz del proyecto, iniciá un servidor HTTP:

   ```bash
   python -m http.server 8000
   ```

   En Windows, si `python` no está disponible, probá `py -m http.server 8000`. En otros sistemas, puede ser necesario usar `python3` en lugar de `python`.

3. Abrí [http://localhost:8000](http://localhost:8000) en el navegador. Para detener el servidor, presioná `Ctrl+C` en la terminal.

Usá un servidor HTTP en lugar de abrir `index.html` directamente, ya que el navegador debe cargar módulos JavaScript.

**Atención:** el repositorio incluye una URL de Cal.com configurada. Confirmar una reserva durante las pruebas puede crear un turno real en ese calendario; configurá antes un evento de prueba propio.

## Configuración e integración

Editá [`js/config.js`](js/config.js) para adaptar el proyecto:

| Propiedad | Uso |
| --- | --- |
| `calUrl` | URL del evento de Cal.com que se mostrará en el calendario. Conservá los parámetros adicionales que necesite el evento. |
| `locale` | Idioma enviado a Cal.com; el valor inicial es `es`. |
| `direccion` | Dirección mostrada en la aplicación y enviada como contexto a Cal.com. |
| `sitioInstitucional` | Enlace al sitio del estudio. |
| `whatsapp` y `telefonoUrgencias` | Canales de urgencias; están pendientes de definición. |
| `whatsappCancelaciones` | Enlace para solicitar una cancelación; contiene un número ficticio que debe reemplazarse. |

Para integrarla con otra web, publicá estos archivos en un servidor estático y agregá desde el sitio principal un enlace a la URL publicada. Adaptá también los textos, la imagen de portada, los estilos y las respuestas pendientes de contacto. Comprobá con el evento de Cal.com elegido la carga del calendario, los campos precompletados y la confirmación: su comportamiento depende de la configuración del servicio. La recepción de confirmaciones está limitada a los orígenes oficiales `cal.com` y `app.cal.com`.

## Estructura del proyecto

```text
centralturnos/
├── index.html           # Punto de entrada
├── assets/images/       # Imágenes
├── css/
│   ├── styles.css       # Estilos de la aplicación
│   └── variables.css    # Variables visuales
├── js/
│   ├── app.js           # Inicio, estado y montaje de vistas
│   ├── config.js        # Calendario y datos del estudio
│   ├── router.js        # Navegación por hash
│   ├── storage.js       # Persistencia de sesión
│   ├── utils.js         # Validaciones y utilidades
│   └── views/           # Pantallas de la aplicación
└── docs/                # Requerimientos y documentación de diseño
```

Los documentos de [`docs/`](docs/) describen el planteo y el diseño del proyecto; algunas decisiones pueden corresponder a etapas anteriores.
