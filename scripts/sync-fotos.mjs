#!/usr/bin/env node
/**
 * Sincroniza todas las fotografías dentro de la carpeta `fotos/` hacia `data/fotos.json`.
 * - Sin dependencias externas (Node.js puro >= 18).
 * - Detecta subcarpetas opcionales (ej: `fotos/01-ceremonia/`) y las convierte en álbumes.
 * - Extrae el ancho y alto real desde las cabeceras binarias (JPEG, PNG, WebP, GIF) para evitar CLS.
 * - Preserva subtítulos (`caption`) o textos alternativos (`alt`) editados manualmente en `data/fotos.json`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const PHOTOS_DIR = path.join(ROOT_DIR, 'fotos');
const OUTPUT_FILE = path.join(ROOT_DIR, 'data', 'fotos.json');

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

/**
 * Formatea el nombre de una carpeta o archivo en una etiqueta legible en español.
 * Ejemplo: "01-ceremonia" -> "Ceremonia", "02-sesion-faro" -> "Sesión Faro"
 */
function formatLabel(rawName) {
  const withoutPrefix = rawName.replace(/^\d+[-_\s]*/, '');
  const clean = withoutPrefix.replace(/[-_]+/g, ' ').trim();
  if (!clean) return 'General';

  const spanishAccents = {
    ceremonia: 'Ceremonia',
    sesion: 'Sesión',
    celebracion: 'Celebración',
    recepcion: 'Recepción',
    preparativos: 'Preparativos',
    detalles: 'Detalles',
    familia: 'Familia',
    amigos: 'Amigos',
    fiesta: 'Fiesta',
    retratos: 'Retratos',
    iglesia: 'Iglesia',
    civil: 'Civil',
    coctel: 'Cóctel',
  };

  return clean
    .split(/\s+/)
    .map((word) => {
      const lower = word.toLowerCase();
      if (spanishAccents[lower]) return spanishAccents[lower];
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

function formatCaption(filename) {
  const base = path.basename(filename, path.extname(filename));

  // Formatea nombres de cámara con fecha y hora (ej: WP_20160624_19_21_25_Pro, IMG_20160624_192125)
  const timestampMatch = base.match(
    /(?:^|[_-])(\d{4})(\d{2})(\d{2})[_-](\d{2})[_-]?(\d{2})(?:[_-]?\d{2})?/
  );
  if (timestampMatch) {
    const [, year, month, day, hour, minute] = timestampMatch;
    const months = [
      'Enero',
      'Febrero',
      'Marzo',
      'Abril',
      'Mayo',
      'Junio',
      'Julio',
      'Agosto',
      'Septiembre',
      'Octubre',
      'Noviembre',
      'Diciembre',
    ];
    const mName = months[Number(month) - 1];
    if (mName) {
      return `${Number(day)} de ${mName} de ${year} · ${hour}:${minute} hrs`;
    }
  }

  // Oculta códigos genéricos de cámara (IMG_1234, DSC0042, P1010023)
  if (/^(img|dsc|dscn|dscf|pxl|mvimg|p\d{3})[-_\s]?\d+/i.test(base)) {
    return '';
  }

  const withoutPrefix = base.replace(/^\d+[-_\s]*/, '');
  const clean = withoutPrefix.replace(/[-_]+/g, ' ').trim();
  if (!clean) return '';
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

/**
 * Extrae dimensiones (width, height) leyendo la cabecera binaria sin dependencias.
 */
function getImageDimensions(filePath) {
  try {
    const fd = fs.openSync(filePath, 'r');
    const stat = fs.fstatSync(fd);
    const maxRead = Math.min(stat.size, 262144); // 256 KB es suficiente para cabeceras + EXIF
    const buf = Buffer.alloc(maxRead);
    fs.readSync(fd, buf, 0, maxRead, 0);
    fs.closeSync(fd);

    // PNG
    if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }

    // GIF
    if (buf.length >= 10 && buf.toString('ascii', 0, 3) === 'GIF') {
      return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
    }

    // WebP
    if (buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X' && buf.length >= 30) {
        const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        return { width, height };
      }
      if (chunk === 'VP8 ' && buf.length >= 30) {
        const width = buf.readUInt16LE(26) & 0x3fff;
        const height = buf.readUInt16LE(28) & 0x3fff;
        return { width, height };
      }
      if (chunk === 'VP8L' && buf.length >= 25) {
        const bits = buf.readUInt32LE(21);
        const width = (bits & 0x3fff) + 1;
        const height = ((bits >> 14) & 0x3fff) + 1;
        return { width, height };
      }
    }

    // JPEG
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 4 < buf.length) {
        if (buf[offset] !== 0xff) {
          offset++;
          continue;
        }
        const marker = buf[offset + 1];
        // SOF0, SOF1, SOF2, SOF3, SOF5..7, SOF9..11, SOF13..15
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          if (offset + 9 <= buf.length) {
            const height = buf.readUInt16BE(offset + 5);
            const width = buf.readUInt16BE(offset + 7);
            return { width, height };
          }
          break;
        }
        if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
          offset += 2;
        } else {
          const segmentLen = buf.readUInt16BE(offset + 2);
          if (segmentLen < 2) break;
          offset += 2 + segmentLen;
        }
      }
    }
  } catch {
    // Fallback silencioso
  }
  return { width: 1200, height: 900 };
}

function collectPhotos(dir, relativeDir = '') {
  if (!fs.existsSync(dir)) return [];

  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name, 'es', { numeric: true, sensitivity: 'base' })
  );

  const results = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name.toLowerCase() === 'readme.md') continue;

    const fullPath = path.join(dir, entry.name);
    const relPath = relativeDir ? `${relativeDir}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      results.push(...collectPhotos(fullPath, relPath));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!IMAGE_EXTENSIONS.has(ext)) continue;

      const src = `fotos/${relPath}`;
      const topFolder = relativeDir ? relativeDir.split('/')[0] : '';
      const albumSlug = topFolder ? topFolder.toLowerCase() : 'general';
      const albumName = topFolder ? formatLabel(topFolder) : 'Recuerdos';
      const { width, height } = getImageDimensions(fullPath);

      results.push({
        src,
        albumSlug,
        album: albumName,
        width,
        height,
        caption: formatCaption(entry.name),
        alt: `Fotografía del matrimonio de Aurora y Juan — ${albumName}`,
      });
    }
  }

  return results;
}

function main() {
  let existingBySrc = new Map();
  if (fs.existsSync(OUTPUT_FILE)) {
    try {
      const existing = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf8'));
      for (const item of existing.photos || []) {
        existingBySrc.set(item.src, item);
      }
    } catch {
      // Ignorar archivo existente si está mal formado
    }
  }

  const discovered = collectPhotos(PHOTOS_DIR);
  const merged = discovered.map((photo) => {
    const prev = existingBySrc.get(photo.src);
    if (!prev) return photo;
    return {
      ...photo,
      caption: prev.caption !== undefined ? prev.caption : photo.caption,
      alt: prev.alt !== undefined ? prev.alt : photo.alt,
    };
  });

  const payload = {
    generatedAt: new Date().toISOString(),
    folder: 'fotos',
    count: merged.length,
    photos: merged,
  };

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`✓ data/fotos.json actualizado con ${merged.length} fotografía(s).`);
}

main();
