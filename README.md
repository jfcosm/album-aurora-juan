# Aurora & Juan — Álbum de Matrimonio

Sitio web elegante, liviano y responsivo para preservar y compartir las fotografías y videos del matrimonio de **Aurora y Juan**, celebrado en **La Serena, Chile**, el **24 de Junio de 2016**.

Construido con HTML5 semántico, CSS moderno y JavaScript nativo sin dependencias pesadas — pensado para publicarse directamente en **GitHub Pages** y verse impecable tanto en celulares como en pantallas de escritorio.

---

## Estructura del repositorio

```text
album-aurora-juan/
├── index.html                        # Página principal
├── css/styles.css                    # Diseño editorial responsivo y visor modal nativo
├── js/app.js                         # Galería masonry, lightbox táctil y reproductor YouTube
├── assets/
│   └── hero.webp                     # Fotografía de portada principal (reemplazable)
├── fotos/                            # <-- AQUÍ SE ALMACENAN TODAS LAS FOTOGRAFÍAS
│   ├── 01-ceremonia/                 # Subcarpetas opcionales (crean filtros automáticos)
│   ├── 02-detalles/
│   └── 03-celebracion/
├── data/
│   ├── config.json                   # Textos de portada, fecha, dedicatoria y repo GitHub
│   ├── fotos.json                    # Índice generado automáticamente desde /fotos
│   └── videos.json                   # Enlaces a videos no listados de YouTube
├── scripts/
│   └── sync-fotos.mjs                # Script Node.js (sin dependencias) para indexar /fotos
└── .github/workflows/
    └── sync-fotos.yml                # GitHub Action que actualiza data/fotos.json al subir fotos
```

---

## 1. Dónde guardar las fotografías

Todas las fotografías deben guardarse dentro de la carpeta **[`fotos/`](fotos/)**.

- Puedes subirlas directamente desde la interfaz web de GitHub o mediante `git push`.
- Si creas subcarpetas (por ejemplo `fotos/01-ceremonia/`, `fotos/02-sesion-faro/`, `fotos/03-fiesta/`), la web genera automáticamente botones de filtro por momento. Si subes todas las fotos sueltas dentro de `fotos/`, los filtros se ocultan automáticamente.
- **Actualización automática:** cada vez que subas, renombres o borres imágenes en `fotos/`, el GitHub Action `.github/workflows/sync-fotos.yml` actualizará `data/fotos.json` automáticamente (incluyendo ancho y alto real de cada foto para evitar saltos de diseño).
- Si trabajas en local, ejecuta:
  ```bash
  node scripts/sync-fotos.mjs
  ```
- **Foto de portada:** reemplaza `assets/hero.webp` por tu foto favorita del matrimonio (o cambia la ruta `hero.src` en `data/config.json`).

> Las imágenes iniciales incluidas en `fotos/` y `assets/hero.webp` son fotografías de demostración para previsualizar el álbum. Puedes borrarlas y subir las fotos reales del matrimonio.

---

## 2. Cómo agregar los videos no listados de YouTube

Edita el archivo **[`data/videos.json`](data/videos.json)** y reemplaza el campo `"youtube"` con el enlace completo o el ID de cada video no listado de YouTube:

```json
{
  "id": "video-resumen",
  "title": "Resumen del Matrimonio",
  "chapter": "Película Principal",
  "duration": "05:30",
  "description": "Los momentos más emotivos de nuestro 24 de junio en La Serena.",
  "youtube": "https://youtu.be/TU_ID_AQUI",
  "poster": ""
}
```

- Acepta cualquier formato de enlace de YouTube (`https://youtu.be/...`, `https://www.youtube.com/watch?v=...`, `https://youtube.com/shorts/...` o directamente el ID de 11 caracteres).
- Si dejas `"poster": ""` (o eliminas esa línea), la web carga automáticamente la miniatura oficial del video desde YouTube. Si prefieres una foto específica como portada del video, indica su ruta local (ej. `"fotos/01-ceremonia/mi-foto.jpg"`).
- **Ultra liviano:** los reproductores de YouTube no se cargan al abrir la página; solo se incrustan (vía `youtube-nocookie.com`) en el momento exacto en que alguien hace clic en reproducir.
- Asegúrate de que en **YouTube Studio → Detalles del video → Mostrar más** esté marcada la casilla **"Permitir inserción"** (viene activada por defecto en videos no listados).

---

## 3. Publicar gratis en GitHub Pages

1. Sube este repositorio a GitHub (`git push -u origin main`).
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **Deploy from a branch**.
4. Selecciona la rama **`main`** y la carpeta **`/ (root)`**, luego haz clic en **Save**.
5. En **Settings → Actions → General → Workflow permissions**, asegúrate de tener habilitado **Read and write permissions** para que el flujo automático pueda actualizar `data/fotos.json` al subir fotos desde la web de GitHub.

En menos de un minuto el álbum quedará publicado en `https://jfcosm.github.io/album-aurora-juan/`.
