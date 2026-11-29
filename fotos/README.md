# Carpeta de Fotografías (`fotos/`)

Aquí se almacenan todas las fotografías del matrimonio de **Aurora y Juan** (La Serena, 24 de Junio de 2016).

> **Nota:** Las imágenes actuales son fotografías de demostración para previsualizar el diseño. Puedes eliminarlas y reemplazarlas por las fotos reales del matrimonio cuando quieras.

## Cómo subir las fotografías

1. **Sube tus fotos aquí** en formato `.jpg`, `.jpeg`, `.png`, `.webp` o `.avif`.
2. **Organízalas como prefieras:**
   - **Opción A (con filtros por momento):** crea subcarpetas numeradas como `01-ceremonia/`, `02-sesion/`, `03-celebracion/`. Cada subcarpeta se convierte automáticamente en una pestaña de filtro en la web.
   - **Opción B (todas juntas):** sube las fotos directamente dentro de `fotos/` sin subcarpetas.
3. **Actualización automática:** al subir o borrar fotos en GitHub, el flujo automático (`.github/workflows/sync-fotos.yml`) regenera `data/fotos.json` con las dimensiones exactas de cada fotografía.
   - Si trabajas localmente en tu computador, también puedes ejecutar `node scripts/sync-fotos.mjs`.

## Consejos para mantener la web liviana y rapidísima

- Se recomienda exportar las fotos con un lado máximo de **1600px a 2000px** y calidad **80–85%** (JPG o WebP). Así se ven impecables en pantallas Retina/4K pero cargan en milisegundos desde celulares.
- Para personalizar el orden, puedes anteponer números a los nombres de archivo (por ejemplo: `01-llegada.jpg`, `02-entrada.jpg`).
