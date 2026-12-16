# Proyecto 2

Sitio web independiente de estética espacial, construido con HTML, CSS y JavaScript puro.
No necesita instalar paquetes ni ejecutar un compilador.

## Cómo editarlo

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Todos los textos, secciones, enlaces, proyectos y eventos. Busca los comentarios en español. |
| `style.css` | Colores, fuentes, distribución, espaciado y diseño móvil. Las variables de personalización están al inicio. |
| `script.js` | Menú móvil, filtros de proyectos, navegación activa y año del pie de página. |
| `assets/tierra.webp` | Imagen de portada generada para el proyecto. Puedes sustituirla por cualquier imagen. |

### Cambiar nombre, textos e imágenes

- Cambia "Proyecto 2" y "PROYECTO 2" en el título, encabezado, aria-label y pie de `index.html`.
- Cambia el contenido de los elementos HTML sin modificar las etiquetas. Las secciones están separadas mediante comentarios.
- En `style.css`, modifica `--imagen-inicio` para elegir otra portada. Si subes un archivo `assets/portada.jpg`, escribe `url('assets/portada.jpg')`.
- Sube tu logo oficial a `assets/logo.png` y sigue el comentario que aparece en la cabecera de `index.html`. El símbolo temporal se puede reemplazar.
- La fuente general es Montserrat. Se usa Space Grotesk como alternativa a Astro porque no se ha suministrado el archivo de la fuente. Puedes añadir un archivo Astro autorizado en `assets/`, declararlo con `@font-face` y cambiar `--fuente-titulos`. Sin conexión, se usa Arial como respaldo.
- Los cuatro colores principales corresponden a la guía visual: #0F1E30, #0D1F36, #547CAA, #FFFFFF. Los cuatro tonos complementarios son aproximaciones visuales de la segunda referencia.

### Agregar proyectos

Duplica un bloque `<article class="project-card"...>`. Conserva un valor de `data-category` que coincida con el filtro correspondiente: investigacion, educacion o divulgacion. Cambia el título, descripción y detalles. Si agregas una categoría, crea también un botón con su valor en `data-filter`.

### Agregar eventos y contacto

Duplica un bloque `event-item` y escribe la fecha, el título y la descripción reales. Cambia la información de contacto por enlaces válidos; los datos actuales son provisionales y no existe un formulario que envíe información.

## Ver en tu computadora

Descarga o clona el repositorio. Puedes abrir `index.html` directamente en tu navegador. Para iniciar un servidor local, ejecuta desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

Abre http://localhost:8000.

## Publicar con Cloudflare Pages

Crea un proyecto nuevo en Workers & Pages y conecta **este repositorio**, no el de otro sitio. Selecciona la rama `main`, sin framework ni comando de compilación, y usa la raíz del repositorio como directorio de salida. Guarda y despliega. Cada cambio que guardes en GitHub disparará una nueva publicación si la integración está habilitada.

Los textos, proyectos y eventos actuales son ejemplos y deben reemplazarse con los contenidos oficiales antes de compartir el sitio.
