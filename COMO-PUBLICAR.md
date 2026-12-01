# Cómo publicar tu página en internet

Abrir `index.html` en tu computador es solo una **vista previa**: nadie más puede verla.
Para tener un enlace público que puedas poner en tus biografías, necesitas subir la carpeta a un servicio de alojamiento. Estas opciones son **gratuitas**.

---

## Opción recomendada: Netlify Drop (la más fácil, sin programar)

### Publicar por primera vez
1. Termina de editar `config.js` y revisa la página en tu computador.
2. Entra a **https://app.netlify.com/drop**
3. **Crea una cuenta gratuita o inicia sesión primero** (puedes usar tu correo o Google). Así tu página queda guardada en tu cuenta y podrás actualizarla después.
4. **Arrastra la carpeta completa `mi-link-in-bio`** (la carpeta que contiene `index.html`) al recuadro de la página.
5. En unos segundos verás tu enlace público, algo como `https://nombre-aleatorio-123.netlify.app`.

### Ponerle un nombre bonito al enlace
1. En el panel de Netlify, entra a tu sitio → **Project configuration** (o *Site settings*) → **Change project name**.
2. Escribe, por ejemplo, tu nombre artístico sin espacios (`tunombre`) → tu enlace será `https://tunombre.netlify.app`.

### Actualizar la página después de un cambio
1. Edita `config.js` (o cambia tus fotos) en tu computador.
2. En Netlify, abre tu sitio → pestaña **Deploys**.
3. Arrastra otra vez **la carpeta completa** al recuadro de esa pestaña.
4. En segundos, el mismo enlace mostrará la versión nueva. (Si no ves el cambio en tu celular, recarga la página).

> ⚠️ Arrastra siempre la carpeta **en el panel de tu sitio** (pestaña Deploys). Si la arrastras en app.netlify.com/drop otra vez, se crea un sitio nuevo con otro enlace.

---

## Alternativa: GitHub Pages

Útil si quieres un historial de cambios. Requiere una cuenta en github.com.

1. Crea un repositorio nuevo **público** (por ejemplo `mi-link-in-bio`).
2. Botón **Add file → Upload files** y arrastra **el contenido** de la carpeta (el archivo `index.html` debe quedar en la raíz, no dentro de otra carpeta).
3. Ve a **Settings → Pages**, en *Branch* elige `main` y carpeta `/ (root)`, y guarda.
4. En uno o dos minutos tu página estará en `https://TU-USUARIO.github.io/mi-link-in-bio/`.
5. Para actualizar: abre `config.js` en GitHub, toca el lápiz ✏️, edita y pulsa **Commit changes**.

---

## Usar un dominio propio (opcional)

Si compras un dominio (por ejemplo `tunombre.com`), tanto Netlify como GitHub Pages permiten conectarlo desde su configuración (*Domain management* / *Custom domain*). Tiene costo anual con el proveedor del dominio.

---

## Poner el enlace en tus redes

| Red | Dónde va |
|---|---|
| **Instagram** | Editar perfil → **Enlaces** → Agregar enlace externo |
| **TikTok** | Editar perfil → **Sitio web** (TikTok puede pedir cuenta de empresa o un mínimo de seguidores para mostrarlo) |
| **Facebook** | Página → Editar detalles → **Sitio web** |
| **YouTube** | YouTube Studio → Personalización → Información básica → **Vínculos** |

Los nombres de los menús cambian de vez en cuando en cada app; si no encuentras la opción, busca "enlace" o "sitio web" en la edición del perfil.

---

## Comprobación final (desde tu celular, con el enlace público)

- [ ] La página abre desde el enlace de tu biografía.
- [ ] Cada tarjeta de red abre el perfil correcto.
- [ ] "Ver ahora" lleva a tu video más reciente.
- [ ] El botón de WhatsApp abre el chat con tu número.
- [ ] Todas las fotos se ven (si alguna aparece como un bloque de color, revisa que el nombre del archivo en `config.js` coincida exactamente, incluidas mayúsculas).
