# Gustavo Savelli · Fotografía de Autor

Sitio web de 5 páginas para un fotógrafo de casamientos de Mendoza.
Entrega final de **Programación 1**.

Hecho con **HTML, CSS y JavaScript puros**, sin librerías ni frameworks.

---

## Cómo verlo

Abrir `index.html` en el navegador (doble clic). No hace falta instalar nada.

---

## Estructura de archivos

```
index.html          Inicio
servicios.html      Servicios (catálogo con filtro y detalle)
sobre-mi.html       Sobre mí (historia, galería y acordeón)
galeria.html        Galería (carga progresiva y visor de fotos)
contacto.html       Contacto (formulario con validación y mapa)

css/styles.css      Estilos (código fuente)
css/styles.min.css  Estilos minimizados (los que usa el sitio)
js/script.js        JavaScript (código fuente)
js/script.min.js    JavaScript minimizado (el que usa el sitio)
img/                Favicon e ícono para celulares
```

**Un solo CSS y un solo JS para todo el sitio.** Así no se repite código: el
menú, el footer, los botones y los colores se escriben una sola vez y se
comparten entre las 5 páginas.

---

## Cómo se conectan las partes

1. **HTML** define el contenido y la estructura. Usa etiquetas semánticas:
   `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
2. **CSS** define el diseño. Los colores, tipografías y espacios están en
   variables (`:root`), así se cambian en un solo lugar.
3. **JavaScript** agrega la interactividad. Busca elementos del HTML por su
   `id` o su clase y les agrega eventos (`click`, `input`, `submit`, `keydown`).

**La idea clave:** JavaScript casi nunca cambia estilos directamente. Lo que
hace es **agregar o quitar clases** (`abierto`, `activo`, `oculto`, `valido`,
`invalido`, `oscuro`), y el CSS define cómo se ve cada una. Por ejemplo, el
menú hamburguesa solo hace `menu.classList.toggle('abierto')`, y el CSS dice
que `.nav-menu.abierto` entra en la pantalla con una transición.

Todas las páginas cargan el mismo `script.js`. Por eso cada función empieza
buscando sus elementos, y si no los encuentra termina con `return`. Por
ejemplo, en `contacto.html` no existe `#galeria`, así que `iniciarGaleria()`
no hace nada.

---

## Funciones de JavaScript

| Función | Página | Qué hace |
|---|---|---|
| `iniciarMenu()` | Todas | Abre y cierra el menú hamburguesa en celulares (clase `abierto`). |
| `iniciarModoOscuro()` | Todas | Alterna la clase `oscuro` en el `body` y guarda la elección en `localStorage`. |
| `iniciarFiltro()` | Servicios | Compara el `data-categoria` del botón con el de cada tarjeta y oculta las que no coinciden. |
| `iniciarModal()` | Servicios | Copia la imagen, el título y el texto de la tarjeta al modal y lo muestra. Se cierra con la X, con un clic en el fondo o con Escape. |
| `urlFoto(archivo, ancho)` | Galería | Arma la dirección de una foto de Cloudinary con el ancho pedido y la optimización automática. |
| `iniciarGaleria()` | Galería | Muestra las fotos de a 12 con el botón "Ver más" y abre el visor con flechas, teclado y contador. |
| `iniciarAcordeon()` | Sobre mí | Abre y cierra cada ítem del acordeón (clase `abierto`). |
| `validarCampo(campo)` | Contacto | Revisa un campo, muestra el mensaje de error y pinta el borde de verde o rojo. Devuelve `true` o `false`. |
| `iniciarFormulario()` | Contacto | Valida en tiempo real (evento `input`) y frena el envío si algún campo es inválido (`preventDefault`). |

### Detalle de las funcionalidades principales

**Filtro de servicios.** Cada botón y cada tarjeta tienen un atributo
`data-categoria`. Al hacer clic se lee la categoría del botón
(`boton.dataset.categoria`) y se recorren las tarjetas: si la categoría
coincide (o es "todos") se quita la clase `oculto`, y si no, se agrega.

**Carga progresiva de la galería.** Las 44 fotos están en el array `fotos`.
La variable `cantidadMostrada` guarda cuántas hay en pantalla. Cada clic en
"Ver más" crea 12 elementos `<img>` nuevos con `document.createElement` y los
agrega con `appendChild`. Cuando se muestran todas, el botón se oculta.

**Visor.** `fotoActual` guarda la posición de la foto abierta. "Siguiente"
suma 1 y, si se pasa del final, vuelve a 0. "Anterior" resta 1 y, si queda
en menos de 0, va a la última.

**Validación del formulario.** Las reglas son:

- **Nombre:** mínimo 3 caracteres.
- **Email:** tiene que coincidir con la expresión regular `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`,
  que significa "texto sin espacios + @ + texto + punto + texto".
- **Asunto:** hay que elegir una opción.
- **Mensaje:** mínimo 10 caracteres.

El formulario tiene `novalidate` para que el navegador no muestre sus propios
mensajes y toda la validación la haga nuestro JavaScript. Como el sitio no
tiene servidor, el envío se simula con un mensaje de éxito.

---

## Tecnologías y recursos externos (y por qué)

| Recurso | Para qué | Por qué |
|---|---|---|
| HTML5, CSS3 y JavaScript | Todo el sitio | Es lo que pide la materia. No hacen falta librerías para algo de este tamaño. |
| Google Fonts | Tipografías Cormorant Garamond y Montserrat | Son las fuentes de la marca del cliente. |
| Cloudinary | Alojar las fotos | Ya era donde el cliente tenía sus fotos. Con `f_auto,q_auto,w_600` en la dirección, Cloudinary entrega cada foto comprimida, en el mejor formato y al tamaño justo. |
| Vimeo | Video de la galería | El video del cliente ya estaba en Vimeo. |
| Google Maps (iframe) | Mapa en contacto | Se inserta con un iframe, sin API key ni código extra. |

---

## Cumplimiento de requisitos

- **5 páginas conectadas:** el menú y el footer son iguales en todas.
- **Indicador de página actual:** cada página tiene `class="activo"` en su enlace del menú.
- **Responsive:** grillas con `grid`, breakpoints en **900px** (tablet) y **600px** (celular), y menú hamburguesa en pantallas chicas.
- **Elementos táctiles:** botones y campos de 44 a 48px de alto como mínimo.
- **Feedback visual:** `:hover` en botones, tarjetas, fotos y enlaces, `:focus` en los campos y bordes verdes o rojos al validar.
- **Transiciones y animaciones CSS:**
  - marquee del inicio
  - apertura del modal, del visor y del acordeón
  - menú lateral
- **Accesibilidad:**
  - atributo `alt` en todas las imágenes
  - etiquetas `<label for>` en el formulario
  - contraste de texto de 4.5:1 o más
  - `aria-label` y `aria-expanded` en los botones
- **Imágenes optimizadas:** con la transformación automática de Cloudinary, `loading="lazy"` y `width`/`height` para que la página no salte al cargar.
- **Código minimizado:** las páginas usan `styles.min.css` y `script.min.js`.
- **Extras opcionales:**
  - modo oscuro
  - favicon e ícono para celulares
  - metaetiquetas para redes sociales (`og:`)
  - mapa

---

## Cómo regenerar los archivos minimizados

Después de modificar `styles.css` o `script.js`, hay que volver a generar las
versiones `.min` (requiere Node.js):

```
npx csso-cli css/styles.css -o css/styles.min.css
npx terser js/script.js -c -m -o js/script.min.js
```
