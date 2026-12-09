# Sistema de diseño — Odontología Olivello

## 1. Base visual

La identidad se apoya en la imagen actual del logo:

- marrón chocolate para títulos, navegación y acciones principales;
- dorado cálido como detalle decorativo y señal de foco;
- fondo crema claro para mantener una estética cálida y sanitaria;
- blanco para tarjetas y superficies principales.

El sistema usa una interfaz limpia, sin saturar con degradados ni texturas. La fotografía o ilustración principal solo debe ocupar el área decorativa del landing.

## 2. Colores

### Marca

| Token | Valor | Uso |
|---|---|---|
| `--color-marca` | `#542A20` | encabezados, acciones principales, elementos seleccionados |
| `--color-marca-oscuro` | `#351812` | texto de máxima jerarquía y estados profundos |
| `--color-marca-suave` | `#754936` | bordes interactivos y hover |
| `--color-dorado` | `#B68A52` | foco visible y detalle de marca |
| `--color-dorado-claro` | `#E7C18B` | fondos decorativos suaves |

### Superficies

| Token | Valor | Uso |
|---|---|---|
| `--color-fondo` | `#F8F6F2` | fondo general |
| `--color-superficie` | `#FFFFFF` | tarjetas y controles |
| `--color-superficie-calida` | `#FBF7F1` | bloques internos y resúmenes |
| `--color-texto` | `#2D2522` | texto principal |
| `--color-texto-suave` | `#675B56` | texto secundario |
| `--color-borde` | `#DDD5CF` | divisores y bordes normales |
| `--color-borde-fuerte` | `#BCAEA5` | contorno de campos |

### Estados

| Token | Valor | Uso |
|---|---|---|
| `--color-enfasis` | `#542A20` | selección y acción primaria |
| `--color-exito` | `#26704D` | confirmación exitosa |
| `--color-error` | `#A12D2D` | validaciones y errores |
| `--color-info` | `#365C72` | ayuda contextual |

El marrón principal sobre blanco cumple un contraste alto. El dorado se reserva para foco y decoración; no se usa como texto pequeño sobre fondo claro.

## 3. Tipografía

- Familia principal: `Segoe UI`, Arial, sans-serif.
- Títulos principales: 2rem en mobile y hasta 2.5rem en desktop.
- Títulos de tarjetas: 1.125rem.
- Texto base: 1rem.
- Texto secundario: 0.875rem.
- Botones y etiquetas: peso 600 o 700.

Se evita una tipografía decorativa en interfaz. El estilo del logo no debe reproducirse en textos largos.

## 4. Espaciado y radios

- Escala: 4, 8, 12, 16, 20, 24, 32, 40 y 48 px.
- Controles: altura mínima de 48 px.
- Bordes de tarjetas: radio 20 px.
- Controles y campos: radio 12 px.
- Chips: radio 999 px.
- Sombras suaves y acotadas para elevación sin apariencia flotante excesiva.

## 5. Landing de acceso

- Mobile: una columna, imagen decorativa por debajo del formulario.
- Desktop: dos columnas.
- Columna izquierda: 43% y panel derecho: 57%.
- Logo arriba del formulario.
- Título principal en marrón.
- Subtítulo en gris cálido.
- Campos con borde marrón suave al foco.
- Botón principal ancho en mobile y ajustado en desktop.
- La imagen odontológica ocupa una altura completa en desktop.

## 6. Barra lateral

- Desktop: fija a la izquierda, 248 px de ancho.
- Fondo blanco.
- Separador derecho neutro.
- Logo superior.
- Ítem activo con fondo marrón y texto blanco.
- Cierre de sesión al final.
- Mobile: navegación secundaria accesible arriba o en barra compacta.
- El sitio institucional permanece visible con el enlace configurado.

## 7. Barra de progreso

Los tres pasos se muestran exactamente como:

1. Tratamiento
2. Quién
3. Cuándo

Estados:

- pendiente: número con borde gris y texto gris;
- activo: número marrón con texto blanco;
- completado: número marrón con texto blanco y línea marrón;
- no completados no podrán navegarse hasta cumplir sus prerrequisitos.

No se representa el paso Clínica ni cualquier sede.

## 8. Tarjetas de tratamiento

- Layout mobile: una columna.
- 36rem a 48rem: dos columnas.
- Desde 48rem: tres columnas.
- Altura mínima: 132 px.
- Fondo blanco.
- Borde gris por defecto.
- En hover: borde marrón suave y sombra liviana.
- Seleccionada:
  - fondo crema selección;
  - borde marrón de 2 px;
  - marca visible `✓` en círculo marrón;
  - el estado no depende solo del color.
- `aria-pressed="true"` debe reflejar la selección.

## 9. Chips y pacientes

- Los tratamientos seleccionados se muestran como chips redondeados con fondo cálido.
- El chip incluye el nombre completo del tratamiento.
- La tarjeta del titular/familiar usa un avatar con iniciales.
- La tarjeta seleccionada usa fondo crema, borde marrón y sombra activa.
- Solo un paciente puede mostrar el estado seleccionado.

## 10. Formulario de contacto y confirmación

- Labels visibles y siempre asociadas a sus controles.
- Inputs de 48 px de altura.
- Bordes claros al estado normal.
- Foco marrón con halo suave.
- Error con borde rojo y fondo rojo muy claro.
- Fecha de nacimiento usa `input[type="date"]`.
- Mensajes de error asociados mediante `aria-describedby`.

## 11. Modal de confirmación

- Fondo oscuro semitransparente.
- Contenido blanco centrado.
- Ancho máximo 608 px.
- Altura limitada al viewport.
- Resumen con:
  - fecha;
  - hora;
  - paciente;
  - tratamientos;
  - dirección fija.
- El formulario queda debajo o después del resumen según viewport.
- Cierra con Escape.
- Al abrir, el foco va al primer elemento accesible del modal.
- Al cerrar, el foco vuelve al elemento que abrió el modal.

## 12. Contenedor Cal.com

- Mobile: mínimo 608 px de alto.
- Desktop: mínimo 704 px de alto.
- Ancho 100%.
- Iframe sin bordes.
- Contenedor con borde gris y radio 20 px.
- Fondo cálido mientras Cal.com carga o mientras falta la URL.
- Si falta configuración:
  - mostrar `[PENDIENTE DE DEFINIR POR EL CLIENTE]`;
  - no mostrar una dirección falsa ni un calendario de ejemplo.
- Si la URL está definida:
  - cargar con `locale=es`;
  - mantener el contenedor responsive.

## 13. Home

- Cabecera: saludo personalizado en la esquina superior izquierda.
- Indicador de usuario activo a la derecha.
- Tarjeta central para turnos próximos o estado vacío.
- Estado vacío: ilustración o icono neutro, título y botón principal.
- Banner de urgencia al final:
  - fondo marrón;
  - texto blanco;
  - canales mostrados solo cuando estén confirmados.

## 14. Perfil

- Datos del titular en una tarjeta.
- Botones de familia con borde marrón.
- El listado de familiares usa tarjetas consistentes con las del paso Quién.
- Estados vacíos deben indicar claramente que aún no hay familiares.

## 15. Contacto y FAQ

- Tarjeta destacada para cancelar turnos por WhatsApp. Mientras no haya número confirmado, usar solo el enlace ficticio marcado claramente como prueba y reemplazarlo antes de publicar.
- FAQ como acordeón accesible con `aria-expanded`.
- Cada respuesta pendiente debe mostrar `[PENDIENTE DE DEFINIR POR EL CLIENTE]`.
- Botón principal para reservar.
- Enlace institucional visible con la URL completa o dominio.

## 16. Responsividad mobile-first

### Base

- una columna;
- padding horizontal de 16 px;
- controles de ancho completo;
- sidebar transformada en navegación superior;
- grillas de una columna.

### Desde 576 px

- grilla de tratamientos en dos columnas;
- panel de urgencias en dos columnas si hay canales disponibles.

### Desde 768 px

- landing dividido en dos columnas;
- grilla de tratamientos en tres columnas;
- contenedor Cal.com de 704 px;
- modal con mayor espacio interno.

### Desde 1024 px

- sidebar fija de 248 px;
- contenido principal desplazado a la derecha;
- tarjetas de paciente en dos columnas;
- ancho máximo de contenido de 1280 px.

## 17. Accesibilidad

- Contraste mínimo WCAG AA.
- Foco visible con dorado y halo marrón.
- Estados seleccionados con marca además del color.
- Navegación completa con teclado.
- Labels visibles y persistentes.
- `aria-current="page"` en navegación activa.
- `aria-pressed` en tarjetas de tratamientos.
- `aria-expanded` en FAQ.
- Modal con foco controlado y Escape.
- `prefers-reduced-motion` reduce animaciones y transiciones.

## 18. Criterios visuales de aceptación

1. Los colores principales siguen el marrón, dorado y crema del logo proporcionado.
2. No aparecen Palermo, Dental Total, Clínicas o Elegir profesional.
3. La selección de tratamientos incluye borde marrón y check visible.
4. Los campos, botones y navegación mantienen al menos 48 px de altura interactiva.
5. El contenido funciona en una sola columna en mobile y con sidebar en desktop.
6. El iframe Cal.com conserva proporción y ancho disponible.
7. Los textos pendientes no se sustituyen por datos ficticios.
