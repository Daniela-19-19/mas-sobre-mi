# Guía de edición — paso a paso

Todo el contenido de tu página vive en **un solo archivo: `config.js`**.
No necesitas tocar `index.html`, ni la carpeta `assets/css`, ni `assets/js`.

---

## Antes de empezar

1. **Abre `config.js` con un editor de texto sencillo.**
   - En Windows: clic derecho → *Abrir con* → **Bloc de notas**.
   - En Mac: clic derecho → *Abrir con* → **TextEdit**. (En TextEdit, ve a *Formato → Convertir a texto sin formato* si aparece la opción).
   - Recomendado (gratis): **Visual Studio Code**, que colorea el texto y te avisa si falta una coma.
   - ❌ No uses Word ni Google Docs: cambian las comillas y rompen el archivo.

2. **Para ver la página**, haz doble clic en `index.html`. Se abrirá en tu navegador.
   Después de cada cambio: **guarda `config.js`** y **recarga la página** (tecla F5, o Cmd+R en Mac).

3. **Las 3 reglas de oro**
   - Cambia solo lo que está **entre comillas** `"así"`, o los valores `true` / `false`.
   - **No borres las comas** al final de cada línea.
   - Si tu texto necesita comillas, usa comillas simples: `"El taller 'La Loma'"`.

> 💡 Si después de un cambio la página muestra el aviso **"No se pudo leer config.js"**, no pasa nada: revisa la línea que acabas de editar. Casi siempre es una coma o una comilla que falta.

---

## 1. Cambiar la fotografía de portada

1. Copia tu foto dentro de la carpeta **`assets/img/mis-fotos/`**.
   Ponle un nombre simple, sin espacios ni tildes. Ejemplo: `portada.jpg`
2. En `config.js`, busca esta línea:
   ```js
   fotoPortada: "assets/img/ejemplos/portada.svg",
   ```
3. Cámbiala por la ruta de tu foto:
   ```js
   fotoPortada: "assets/img/mis-fotos/portada.jpg",
   ```
4. Guarda y recarga.

**Tamaños recomendados**

| Imagen | Forma | Tamaño ideal |
|---|---|---|
| Portada | Vertical | 1200 × 1500 px |
| Última publicación | Horizontal | 1600 × 1000 px |
| Tarjetas de "Explora" | Cuadrada o vertical | 1000 × 1000 px |
| Logotipo | Cuadrado | 400 × 400 px |

Para que la página cargue rápido, intenta que cada foto pese **menos de 300 KB**. Puedes reducirlas gratis en **squoosh.app** o **tinypng.com**.

> Las mayúsculas importan: `Portada.JPG` y `portada.jpg` son nombres distintos cuando la página está publicada.

---

## 2. Actualizar tu video más reciente (cada vez que publiques algo)

Busca el bloque `ultimaPublicacion` en `config.js` y cambia:

```js
ultimaPublicacion: {
  imagen: "assets/img/mis-fotos/ultima-publicacion.jpg",
  titulo: "Cover: nombre de la alabanza",
  descripcion: "Una o dos frases sobre el video (dónde se grabó, en qué evento).",
  fecha: "2026-12-05",          // AÑO-MES-DÍA
  plataforma: "youtube",        // dónde lo publicaste: youtube, instagram, tiktok, facebook…
  esVideo: true,                // true muestra un botón de play sobre la imagen
  enlace: "https://www.youtube.com/watch?v=XXXXXXX",
  textoBoton: "Ver ahora",
},
```

- **¿Cómo consigo el enlace directo?** Abre tu publicación en la app → botón **Compartir** → **Copiar enlace**. Pégalo entre las comillas de `enlace`.
- **La miniatura:** guarda una captura del video (o su portada) en `assets/img/mis-fotos/` y escribe su ruta en `imagen`.
- La fecha se muestra sola en formato bonito ("5 de diciembre de 2026 · Hace 2 días").

> La página **no se actualiza sola** desde tus redes. Tú eliges qué publicación destacar, así siempre muestras lo que quieres.

---

## 3. Cambiar un enlace de red social

Busca la red en la lista `redes` y cambia `usuario` y `enlace`:

```js
{
  visible: true,
  red: "instagram",
  nombre: "Instagram",
  usuario: "@tunombre",
  descripcion: "El día a día y detrás de cámara",
  enlace: "https://www.instagram.com/tunombre",
  color: "salmon",
},
```

El mismo enlace se usa automáticamente en los iconos de la portada y del pie de página.

### Agregar una red nueva
1. Copia un bloque completo, desde `{` hasta `},`
2. Pégalo justo debajo del último bloque de la lista.
3. Cambia sus datos. En `red` escribe una de estas opciones para tener su icono:
   - Música: `spotify`, `applemusic`, `youtubemusic`, `deezer`, `amazonmusic`
   - Redes: `youtube`, `instagram`, `facebook`, `tiktok`, `threads`, `x`, `pinterest`, `linkedin`, `whatsapp`, `correo`, `web`

El orden de la lista es el orden en que aparecen en la página. La cuadrícula se acomoda sola para no dejar espacios vacíos, tengas 3 redes o 10.

Spotify y Apple Music ya están en la lista pero **ocultos** (`visible: false`). Si algún día publicas allí, cambia a `visible: true` y pega tu enlace de artista (en la app: tu perfil → ⋯ → **Compartir → Copiar enlace**).
4. Elige un `color`: `terracota`, `ocre`, `salmon`, `arena`, `oliva`, `salvia` o `cafe`.

### Ocultar una red sin borrarla
Cambia `visible: true` por `visible: false`.

### Cambiar la red destacada (la tarjeta grande)
Pon `destacada: true` en la red que quieras resaltar y quítalo (o ponlo en `false`) en las demás.

---

## 4. Editar las tarjetas de "Explora nuestro contenido"

Cada tarjeta de la lista `explora` tiene: `titulo`, `descripcion`, `imagen`, `enlace` y `tamano`.

`tamano` define la forma de la tarjeta:
- `"grande"` — cuadrada grande (2×2)
- `"ancha"` — horizontal (en computador ocupa toda la fila)
- `"alta"` — vertical (1×2)
- `"normal"` — pequeña (1×1)

Para agregar una categoría, copia un bloque `{ ... },` completo y cambia los datos. Para ocultarla, `visible: false`.

> Consejo de diseño: usa una sola tarjeta `"grande"`, y combina `"alta"` con dos `"normal"` para que la cuadrícula quede completa.

---

## 5. Cambiar WhatsApp y correo

```js
whatsapp: {
  visible: true,
  numero: "573001234567",
  mensaje: "Hola, vi su página y quisiera más información.",
},
correo: {
  visible: true,
  direccion: "hola@tumarca.com",
},
```

- El número va **con código de país**, **solo números**: sin `+`, sin espacios, sin guiones.
  Colombia: `57` + `3001234567` → `"573001234567"`. México: `52` + número. España: `34` + número.
- `mensaje` es el texto que aparece ya escrito cuando alguien abre el chat.

---

## 6. Ocultar o reordenar secciones

Al principio de `config.js` está el bloque `secciones`:

```js
secciones: {
  ultimaPublicacion: true,
  redes: true,
  explora: false,   // ← esta sección ya no se mostrará
  contacto: true,
},
```

El menú superior se ajusta solo: la sección oculta desaparece también del menú.

Para **cambiar el orden**, mueve las palabras en la línea `orden`:

```js
orden: ["redes", "ultimaPublicacion", "explora", "contacto"],
```

Por ejemplo, para mostrar primero tu video más reciente: `["ultimaPublicacion", "redes", "explora", "contacto"]`. Los números 01, 02… y el menú se reordenan solos.

---

## 7. Cambiar nombre, frase, descripción o logo

En el bloque `marca`:
- `nombre` — tu nombre artístico o ministerio; aparece en la portada, el pie y la pestaña del navegador.
- `eslogan` — temas pequeños sobre el nombre, separados por `·`
- `frase` — tu frase o versículo, en cursiva.
- `descripcion` — dos o tres líneas sobre quiénes son.
- `logo` — ruta a tu logo. Si lo dejas vacío (`logo: ""`), se muestran tus iniciales.
- `textoCircular` — el texto que gira alrededor del logo en la portada.

---

## Lista rápida antes de publicar

- [ ] Reemplacé todos los datos marcados con **✏️ EJEMPLO**.
- [ ] Ningún enlace dice todavía `TU_USUARIO`, `TU_PAGINA`, `TU_ID`, `TU_LISTA` o `TU-SITIO-WEB`.
- [ ] Puse mi número real de WhatsApp y lo probé.
- [ ] Reemplacé las imágenes de ejemplo (las que dicen "IMAGEN DE EJEMPLO").
- [ ] Abrí la página en mi celular y toqué cada botón.
