/**
 * Aurora & Juan — Álbum de Matrimonio (La Serena, 24 de Junio de 2016)
 * Arquitectura 100% vanilla ES module: liviana, sin dependencias y accesible.
 */

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

const state = {
  config: null,
  photos: [],
  filteredPhotos: [],
  videos: [],
  filteredVideos: [],
  playlistId: null,
  playlistUrl: null,
  playlistTitle: 'Matrimonio Aurora y Juan',
  activeAlbum: 'todas',
  activeVideoChapter: 'todos',
  density: 'comfortable',
  currentPhotoIndex: 0,
  currentVideoIndex: 0,
  isPlaylistMode: false,
  columnsCount: 0,
};

const dom = {
  header: document.getElementById('site-header'),
  navPhotoCount: document.getElementById('nav-photo-count'),
  navVideoCount: document.getElementById('nav-video-count'),
  heroImage: document.getElementById('hero-image'),
  heroEyebrow: document.getElementById('hero-eyebrow'),
  heroTitle: document.getElementById('hero-title'),
  heroSubtitle: document.getElementById('hero-subtitle'),
  storyDedication: document.getElementById('story-dedication'),
  factDate: document.getElementById('fact-date'),
  factLocation: document.getElementById('fact-location'),
  factCounts: document.getElementById('fact-counts'),
  albumFilters: document.getElementById('album-filters'),
  photoGrid: document.getElementById('photo-grid'),
  photosEmpty: document.getElementById('photos-empty'),
  videoSummary: document.getElementById('video-summary'),
  videoPlaylistActions: document.getElementById('video-playlist-actions'),
  playAllVideos: document.getElementById('play-all-videos'),
  openPlaylistYoutube: document.getElementById('open-playlist-youtube'),
  videoFilters: document.getElementById('video-filters'),
  videoGrid: document.getElementById('video-grid'),
  videosEmpty: document.getElementById('videos-empty'),
  densityButtons: [...document.querySelectorAll('.density-btn')],

  // Lightbox de fotos
  photoLightbox: document.getElementById('photo-lightbox'),
  lightboxAlbum: document.getElementById('lightbox-heading'),
  lightboxCounter: document.getElementById('lightbox-counter'),
  lightboxDownload: document.getElementById('lightbox-download'),
  lightboxClose: document.getElementById('lightbox-close'),
  lightboxStage: document.getElementById('lightbox-stage'),
  lightboxImg: document.getElementById('lightbox-img'),
  lightboxCaption: document.getElementById('lightbox-caption'),
  lightboxPrev: document.getElementById('lightbox-prev'),
  lightboxNext: document.getElementById('lightbox-next'),

  // Modal de videos
  videoModal: document.getElementById('video-modal'),
  videoModalChapter: document.getElementById('video-modal-chapter'),
  videoModalTitle: document.getElementById('video-modal-title'),
  videoModalCounter: document.getElementById('video-modal-counter'),
  videoModalClose: document.getElementById('video-modal-close'),
  videoPlayerHost: document.getElementById('video-player-host'),
  videoModalDesc: document.getElementById('video-modal-desc'),
  videoModalNav: document.getElementById('video-modal-nav'),
  videoPrev: document.getElementById('video-prev'),
  videoNext: document.getElementById('video-next'),
  videoModalExternal: document.getElementById('video-modal-external'),
};

/* ==========================================================================
   Utilidades de Top-Layer Dialog (Fallback Safari/Firefox y closedby)
   ========================================================================== */

let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog.open || dialog.hasAttribute('data-closing')) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }

  dialog.close();
}

function enhanceDialog(dialog) {
  // Enruta cierres nativos (Esc / light-dismiss) para animar salida donde falta overlay/allow-discrete
  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(dialog);
    }
  });

  // Reinicia returnValue al cerrar para evitar valores obsoletos
  dialog.addEventListener('close', () => {
    dialog.removeAttribute('data-closing');
    dialog.returnValue = '';
  });

  // Fallback obligatorio de light-dismiss para navegadores sin <dialog closedby="any"> (ej. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) {
        closeTopLayer(dialog);
      }
      pressedOutside = false;
    });
  }
}

/* ==========================================================================
   Carga de Datos y Fallback Opcional a GitHub API
   ========================================================================== */

async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status} al cargar ${url}`);
  return res.json();
}

function formatAlbumName(folder) {
  const clean = folder.replace(/^\d+[-_\s]*/, '').replace(/[-_]+/g, ' ').trim();
  if (!clean) return 'Recuerdos';
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function hasImageExt(name) {
  const dot = name.lastIndexOf('.');
  if (dot < 0) return false;
  return IMAGE_EXTENSIONS.has(name.slice(dot).toLowerCase());
}

/**
 * Si data/fotos.json está vacío y el repositorio en GitHub es público,
 * descubre automáticamente las fotos dentro de la carpeta configurada (`fotos/`).
 */
async function discoverPhotosFromGitHub(githubCfg) {
  if (!githubCfg?.owner || !githubCfg?.repo) return [];
  const folder = githubCfg.photosFolder || 'fotos';
  const branch = githubCfg.branch || 'main';
  const apiBase = `https://api.github.com/repos/${githubCfg.owner}/${githubCfg.repo}/contents`;

  async function readFolder(relPath, albumSlug = 'general', albumName = 'Recuerdos') {
    const res = await fetch(`${apiBase}/${relPath}?ref=${encodeURIComponent(branch)}`);
    if (!res.ok) return [];
    const items = await res.json();
    if (!Array.isArray(items)) return [];

    const out = [];
    for (const item of items) {
      if (item.name.startsWith('.') || item.name.toLowerCase() === 'readme.md') continue;
      if (item.type === 'dir') {
        const sub = await readFolder(item.path, item.name.toLowerCase(), formatAlbumName(item.name));
        out.push(...sub);
      } else if (item.type === 'file' && hasImageExt(item.name)) {
        out.push({
          src: item.path,
          albumSlug,
          album: albumName,
          width: 1200,
          height: 900,
          caption: item.name.replace(/\.[^.]+$/, '').replace(/^\d+[-_\s]*/, '').replace(/[-_]+/g, ' '),
          alt: `Fotografía del matrimonio de Aurora y Juan — ${albumName}`,
        });
      }
    }
    return out;
  }

  try {
    return await readFolder(folder);
  } catch {
    return [];
  }
}

/* ==========================================================================
   YouTube URL / ID Parser
   ========================================================================== */

function extractYouTubeId(input) {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed || trimmed.startsWith('REEMPLAZAR')) return null;

  // ID puro de 11 caracteres
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;
      const parts = url.pathname.split('/').filter(Boolean);
      const markerIdx = parts.findIndex((p) => ['embed', 'shorts', 'live', 'v'].includes(p));
      if (markerIdx >= 0 && parts[markerIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[markerIdx + 1])) {
        return parts[markerIdx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

/* ==========================================================================
   Renderizado de Configuración y Galería Masonry
   ========================================================================== */

function applyConfig(config) {
  if (!config) return;
  if (config.title) document.title = config.title;
  if (config.location && config.date) {
    dom.heroEyebrow.textContent = `${config.location} · ${config.date}`;
  }
  if (config.subtitle) dom.heroSubtitle.textContent = config.subtitle;
  if (config.dedication) dom.storyDedication.textContent = config.dedication;
  if (config.date) dom.factDate.textContent = config.date;
  if (config.location) dom.factLocation.textContent = config.location;

  if (config.hero?.src) {
    dom.heroImage.src = config.hero.src;
    if (config.hero.alt) dom.heroImage.alt = config.hero.alt;
    if (config.hero.width) dom.heroImage.width = config.hero.width;
    if (config.hero.height) dom.heroImage.height = config.hero.height;
  }
}

function parseDurationSeconds(dur) {
  if (!dur || typeof dur !== 'string') return 0;
  const parts = dur.trim().split(':').map(Number);
  if (parts.some(Number.isNaN)) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

function formatTotalRuntime(videos) {
  const totalSec = videos.reduce((acc, v) => acc + parseDurationSeconds(v.duration), 0);
  if (!totalSec) return '';
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hrs} h ${remMins} min`;
  }
  return secs > 0 ? `${mins} min ${secs} s` : `${mins} min`;
}

function updateCounts() {
  const pCount = state.photos.length;
  const vCount = state.videos.length;
  dom.navPhotoCount.textContent = pCount ? `(${pCount})` : '';
  dom.navVideoCount.textContent = vCount ? `(${vCount})` : '';
  const pLabel = pCount === 1 ? 'fotografía' : 'fotografías';
  const vLabel = vCount === 1 ? 'video' : 'videos';
  dom.factCounts.textContent = `${pCount} ${pLabel} · ${vCount} ${vLabel}`;

  if (dom.videoSummary) {
    const runtime = formatTotalRuntime(state.videos);
    dom.videoSummary.textContent = vCount
      ? `${vCount} ${vLabel}${runtime ? ` · ${runtime} en total` : ''}`
      : '';
  }

  if (dom.videoPlaylistActions && state.playlistId) {
    dom.videoPlaylistActions.hidden = false;
    dom.openPlaylistYoutube.href =
      state.playlistUrl || `https://www.youtube.com/playlist?list=${encodeURIComponent(state.playlistId)}`;
  }
}

function getTargetColumns() {
  const width = window.innerWidth;
  if (state.density === 'compact') {
    if (width >= 1120) return 4;
    if (width >= 760) return 3;
    return 2;
  }
  if (width >= 1040) return 3;
  if (width >= 600) return 2;
  return 1;
}

function renderAlbumFilters() {
  const albumMap = new Map();
  for (const photo of state.photos) {
    const slug = photo.albumSlug || 'general';
    const label = photo.album || 'Recuerdos';
    const entry = albumMap.get(slug) || { slug, label, count: 0 };
    entry.count += 1;
    albumMap.set(slug, entry);
  }

  dom.albumFilters.innerHTML = '';

  // Si todas las fotos están en un único álbum, ocultamos los filtros redundantes
  if (albumMap.size <= 1) {
    dom.albumFilters.hidden = true;
    return;
  }

  dom.albumFilters.hidden = false;
  const albums = [
    { slug: 'todas', label: 'Todas', count: state.photos.length },
    ...albumMap.values(),
  ];

  const fragment = document.createDocumentFragment();
  for (const album of albums) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.setAttribute('aria-pressed', String(state.activeAlbum === album.slug));
    btn.innerHTML = `<span>${album.label}</span><span class="filter-pill__count">${album.count}</span>`;
    btn.addEventListener('click', () => {
      if (state.activeAlbum === album.slug) return;
      state.activeAlbum = album.slug;
      filterAndRenderPhotos();
      renderAlbumFilters();
    });
    fragment.appendChild(btn);
  }
  dom.albumFilters.appendChild(fragment);
}

function createPhotoCard(photo, index) {
  const figure = document.createElement('figure');
  figure.className = 'photo-card';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'photo-card__trigger';
  button.setAttribute(
    'aria-label',
    `Ampliar fotografía ${index + 1} de ${state.filteredPhotos.length}: ${photo.caption || photo.album}`
  );
  button.addEventListener('click', () => openPhotoLightbox(index));

  const frame = document.createElement('div');
  frame.className = 'photo-card__frame';
  if (photo.width && photo.height) {
    frame.style.aspectRatio = `${photo.width} / ${photo.height}`;
  }

  const img = document.createElement('img');
  img.src = encodeAssetPath(photo.src);
  img.alt = photo.alt || photo.caption || 'Fotografía del matrimonio de Aurora y Juan';
  if (photo.width) img.width = photo.width;
  if (photo.height) img.height = photo.height;
  // Imágenes bajo el pliegue: solo loading="lazy" (sin fetchpriority="low")
  img.loading = 'lazy';
  img.decoding = 'async';

  const markLoaded = () => img.classList.add('is-loaded');
  img.addEventListener('load', markLoaded, { once: true });
  if (img.complete && img.naturalWidth > 0) markLoaded();

  frame.appendChild(img);

  const overlay = document.createElement('figcaption');
  overlay.className = 'photo-card__overlay';
  overlay.innerHTML = `
    <span class="photo-card__album">${escapeHtml(photo.album || 'Recuerdos')}</span>
    ${photo.caption ? `<span class="photo-card__caption">${escapeHtml(photo.caption)}</span>` : ''}
  `;

  button.append(frame, overlay);
  figure.appendChild(button);
  return figure;
}

function renderPhotoGrid() {
  const photos = state.filteredPhotos;
  dom.photoGrid.innerHTML = '';

  if (photos.length === 0) {
    dom.photosEmpty.hidden = false;
    return;
  }
  dom.photosEmpty.hidden = true;

  const numCols = getTargetColumns();
  state.columnsCount = numCols;
  dom.photoGrid.dataset.density = state.density;

  const columns = Array.from({ length: numCols }, () => {
    const col = document.createElement('div');
    col.className = 'gallery-col';
    return col;
  });

  // Distribución equilibrada por altura estimada preservando orden cronológico superior->inferior
  const colHeights = new Array(numCols).fill(0);

  photos.forEach((photo, index) => {
    let targetCol = 0;
    for (let i = 1; i < numCols; i++) {
      if (colHeights[i] < colHeights[targetCol]) targetCol = i;
    }
    const aspect = photo.width && photo.height ? photo.height / photo.width : 0.75;
    colHeights[targetCol] += aspect;
    columns[targetCol].appendChild(createPhotoCard(photo, index));
  });

  const fragment = document.createDocumentFragment();
  columns.forEach((col) => fragment.appendChild(col));
  dom.photoGrid.appendChild(fragment);
}

function filterAndRenderPhotos() {
  state.filteredPhotos =
    state.activeAlbum === 'todas'
      ? [...state.photos]
      : state.photos.filter((p) => (p.albumSlug || 'general') === state.activeAlbum);
  renderPhotoGrid();
}

/* ==========================================================================
   Lightbox de Fotografías
   ========================================================================== */

function preloadAdjacent(index) {
  const total = state.filteredPhotos.length;
  if (total <= 1) return;
  const next = state.filteredPhotos[(index + 1) % total];
  const prev = state.filteredPhotos[(index - 1 + total) % total];
  [next, prev].forEach((photo) => {
    if (photo?.src) {
      const preload = new Image();
      preload.src = encodeAssetPath(photo.src);
    }
  });
}

function updateLightboxSlide(index) {
  const total = state.filteredPhotos.length;
  if (!total) return;

  const safeIndex = ((index % total) + total) % total;
  state.currentPhotoIndex = safeIndex;
  const photo = state.filteredPhotos[safeIndex];
  const safeSrc = encodeAssetPath(photo.src);

  dom.lightboxAlbum.textContent = photo.album || 'Fotografía';
  dom.lightboxCounter.textContent = `${safeIndex + 1} / ${total}`;
  dom.lightboxImg.src = safeSrc;
  dom.lightboxImg.alt = photo.alt || photo.caption || 'Fotografía del matrimonio de Aurora y Juan';
  dom.lightboxCaption.textContent = photo.caption || '';
  dom.lightboxDownload.href = safeSrc;

  const multiple = total > 1;
  dom.lightboxPrev.hidden = !multiple;
  dom.lightboxNext.hidden = !multiple;

  preloadAdjacent(safeIndex);
}

function openPhotoLightbox(index) {
  updateLightboxSlide(index);
  if (!dom.photoLightbox.open) {
    dom.photoLightbox.showModal();
  }
}

/* ==========================================================================
   Renderizado de Videos (Facade ultra-liviana + Modal YouTube No Listado)
   ========================================================================== */

function getPosterForVideo(video, ytId) {
  if (video.poster) return encodeAssetPath(video.poster);
  if (ytId) return `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`;
  return encodeAssetPath(state.config?.hero?.src || state.photos[0]?.src || '');
}

function renderVideoFilters() {
  const chapterMap = new Map();
  for (const video of state.videos) {
    const label = video.chapter || 'Momentos';
    const slug = label.toLowerCase();
    const entry = chapterMap.get(slug) || { slug, label, count: 0 };
    entry.count += 1;
    chapterMap.set(slug, entry);
  }

  dom.videoFilters.innerHTML = '';
  if (chapterMap.size <= 1) {
    dom.videoFilters.hidden = true;
    return;
  }

  dom.videoFilters.hidden = false;
  const chapters = [
    { slug: 'todos', label: 'Todos', count: state.videos.length },
    ...chapterMap.values(),
  ];

  const fragment = document.createDocumentFragment();
  for (const ch of chapters) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.setAttribute('aria-pressed', String(state.activeVideoChapter === ch.slug));
    btn.innerHTML = `<span>${escapeHtml(ch.label)}</span><span class="filter-pill__count">${ch.count}</span>`;
    btn.addEventListener('click', () => {
      if (state.activeVideoChapter === ch.slug) return;
      state.activeVideoChapter = ch.slug;
      filterAndRenderVideos();
      renderVideoFilters();
    });
    fragment.appendChild(btn);
  }
  dom.videoFilters.appendChild(fragment);
}

function filterAndRenderVideos() {
  state.filteredVideos =
    state.activeVideoChapter === 'todos'
      ? [...state.videos]
      : state.videos.filter((v) => (v.chapter || 'Momentos').toLowerCase() === state.activeVideoChapter);
  renderVideos();
}

function renderVideos() {
  dom.videoGrid.innerHTML = '';
  if (!state.filteredVideos.length) {
    dom.videosEmpty.hidden = false;
    return;
  }
  dom.videosEmpty.hidden = true;

  const fragment = document.createDocumentFragment();

  state.filteredVideos.forEach((video, index) => {
    const ytId = extractYouTubeId(video.youtube);
    const card = document.createElement('article');
    card.className = 'video-card';

    const posterBtn = document.createElement('button');
    posterBtn.type = 'button';
    posterBtn.className = 'video-card__poster-btn';
    posterBtn.setAttribute('aria-label', `Reproducir video ${index + 1}: ${video.title}`);
    posterBtn.addEventListener('click', () => openVideoAtIndex(index));

    const img = document.createElement('img');
    img.src = getPosterForVideo(video, ytId);
    img.alt = `Miniatura de ${video.title}`;
    img.width = 640;
    img.height = 360;
    img.loading = 'lazy';
    img.decoding = 'async';

    // Si maxresdefault no existe en YouTube (120x90 gris), cambia a mqdefault (16:9 sin barras)
    if (ytId && !video.poster) {
      img.addEventListener('load', () => {
        if (img.naturalWidth <= 120 && img.src.includes('maxresdefault')) {
          img.src = `https://i.ytimg.com/vi/${ytId}/mqdefault.jpg`;
        }
      });
    }

    const scrim = document.createElement('span');
    scrim.className = 'video-card__scrim';
    scrim.setAttribute('aria-hidden', 'true');

    const badges = document.createElement('span');
    badges.className = 'video-card__badge-row';
    badges.innerHTML = `
      ${video.chapter ? `<span class="video-card__chapter">${escapeHtml(video.chapter)}</span>` : '<span></span>'}
      ${video.duration ? `<span class="video-card__duration">${escapeHtml(video.duration)}</span>` : ''}
    `;

    const play = document.createElement('span');
    play.className = 'video-card__play';
    play.setAttribute('aria-hidden', 'true');
    play.innerHTML = `
      <svg viewBox="0 0 24 24" width="24" height="24">
        <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />
      </svg>
    `;

    posterBtn.append(img, scrim, badges, play);

    const body = document.createElement('div');
    body.className = 'video-card__body';
    const numLabel = String(index + 1).padStart(2, '0');
    body.innerHTML = `
      <div class="video-card__meta">
        <span>Video ${numLabel}</span>
        ${video.time ? `<span>${escapeHtml(video.time)}</span>` : ''}
      </div>
      <h3 class="video-card__title">${escapeHtml(video.title)}</h3>
      ${video.description ? `<p class="video-card__desc">${escapeHtml(video.description)}</p>` : ''}
      ${!ytId ? '<p class="video-card__pending">Pendiente de enlazar con YouTube en data/videos.json</p>' : ''}
    `;

    card.append(posterBtn, body);
    fragment.appendChild(card);
  });

  dom.videoGrid.appendChild(fragment);
}

function createYouTubeIframe(src, title) {
  const iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.title = title;
  iframe.allow =
    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  return iframe;
}

function openVideoAtIndex(index) {
  const total = state.filteredVideos.length;
  if (!total) return;

  const safeIndex = ((index % total) + total) % total;
  state.currentVideoIndex = safeIndex;
  state.isPlaylistMode = false;

  const video = state.filteredVideos[safeIndex];
  const ytId = extractYouTubeId(video.youtube);

  dom.videoModalChapter.textContent = [video.chapter, video.time].filter(Boolean).join(' · ') || 'Video';
  dom.videoModalTitle.textContent = video.title || 'Video del matrimonio';
  dom.videoModalCounter.textContent = `${safeIndex + 1} / ${total}`;
  dom.videoModalDesc.textContent = video.description || '';
  dom.videoModalNav.hidden = total <= 1;
  dom.videoPlayerHost.innerHTML = '';

  if (ytId) {
    const embedSrc = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0&modestbranding=1`;
    dom.videoPlayerHost.appendChild(createYouTubeIframe(embedSrc, video.title || 'Video de YouTube'));
    dom.videoModalExternal.href = `https://youtu.be/${encodeURIComponent(ytId)}`;
    dom.videoModalExternal.textContent = 'Abrir en YouTube ↗';
    dom.videoModalExternal.hidden = false;
  } else {
    dom.videoPlayerHost.innerHTML = `
      <div class="video-placeholder">
        <p class="video-placeholder__title">Enlace de YouTube pendiente</p>
        <p class="video-placeholder__text">
          Abre el archivo <code>data/videos.json</code> y reemplaza el valor de <code>"youtube"</code>
          por el enlace o ID de tu video no listado en YouTube.
        </p>
      </div>
    `;
    dom.videoModalExternal.hidden = true;
  }

  if (!dom.videoModal.open) {
    dom.videoModal.showModal();
  }
}

function openFullPlaylistModal() {
  if (!state.playlistId) return;
  state.isPlaylistMode = true;

  dom.videoModalChapter.textContent = 'Reproducción continua';
  dom.videoModalTitle.textContent = state.playlistTitle || 'Matrimonio Aurora y Juan';
  dom.videoModalCounter.textContent = `${state.videos.length} videos`;
  dom.videoModalDesc.textContent =
    'Todos los videos del matrimonio de Aurora y Juan en reproducción continua desde YouTube.';
  dom.videoModalNav.hidden = true;
  dom.videoPlayerHost.innerHTML = '';

  const embedSrc = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(state.playlistId)}&autoplay=1&rel=0&modestbranding=1`;
  dom.videoPlayerHost.appendChild(createYouTubeIframe(embedSrc, state.playlistTitle));

  dom.videoModalExternal.href =
    state.playlistUrl || `https://www.youtube.com/playlist?list=${encodeURIComponent(state.playlistId)}`;
  dom.videoModalExternal.textContent = 'Abrir playlist en YouTube ↗';
  dom.videoModalExternal.hidden = false;

  if (!dom.videoModal.open) {
    dom.videoModal.showModal();
  }
}

function encodeAssetPath(src) {
  if (!src || /^https?:\/\//i.test(src) || src.startsWith('data:')) return src;
  return src
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ==========================================================================
   Eventos de Interacción (Scroll Header, Densidad, Teclado y Swipe Móvil)
   ========================================================================== */

function setupInteractions() {
  // Header translúcido al salir del hero
  const updateHeader = () => {
    dom.header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Toggle de densidad de grilla
  for (const btn of dom.densityButtons) {
    btn.addEventListener('click', () => {
      const nextDensity = btn.dataset.density;
      if (state.density === nextDensity) return;
      state.density = nextDensity;
      for (const b of dom.densityButtons) {
        b.setAttribute('aria-pressed', String(b.dataset.density === nextDensity));
      }
      renderPhotoGrid();
    });
  }

  // Recalcular columnas solo cuando cambia el número real de columnas
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (getTargetColumns() !== state.columnsCount) {
        renderPhotoGrid();
      }
    }, 140);
  });

  // Mejoras de diálogos nativos
  enhanceDialog(dom.photoLightbox);
  enhanceDialog(dom.videoModal);

  // Botones de cierre explícitos
  dom.lightboxClose.addEventListener('click', () => closeTopLayer(dom.photoLightbox));
  dom.videoModalClose.addEventListener('click', () => closeTopLayer(dom.videoModal));

  // Detener reproducción de YouTube al cerrar el modal de video
  dom.videoModal.addEventListener('close', () => {
    dom.videoPlayerHost.innerHTML = '';
    state.isPlaylistMode = false;
  });

  // Reproducir playlist completa y navegación Anterior / Siguiente entre videos
  dom.playAllVideos?.addEventListener('click', openFullPlaylistModal);
  dom.videoPrev?.addEventListener('click', () => openVideoAtIndex(state.currentVideoIndex - 1));
  dom.videoNext?.addEventListener('click', () => openVideoAtIndex(state.currentVideoIndex + 1));
  dom.videoModal.addEventListener('keydown', (event) => {
    if (state.isPlaylistMode) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      openVideoAtIndex(state.currentVideoIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      openVideoAtIndex(state.currentVideoIndex + 1);
    }
  });

  // Navegación del lightbox (clics)
  dom.lightboxPrev.addEventListener('click', () => updateLightboxSlide(state.currentPhotoIndex - 1));
  dom.lightboxNext.addEventListener('click', () => updateLightboxSlide(state.currentPhotoIndex + 1));

  // Navegación del lightbox (teclado: solo flechas; Esc lo gestiona el <dialog> nativo)
  dom.photoLightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      updateLightboxSlide(state.currentPhotoIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      updateLightboxSlide(state.currentPhotoIndex + 1);
    }
  });

  // Gestos táctiles (swipe izquierda/derecha) en celulares dentro del lightbox
  let touchStartX = 0;
  let touchStartY = 0;
  dom.lightboxStage.addEventListener(
    'touchstart',
    (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  dom.lightboxStage.addEventListener(
    'touchend',
    (event) => {
      if (event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        updateLightboxSlide(state.currentPhotoIndex + (dx < 0 ? 1 : -1));
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   Inicialización
   ========================================================================== */

async function init() {
  setupInteractions();

  const [configResult, photosResult, videosResult] = await Promise.allSettled([
    fetchJson('data/config.json'),
    fetchJson('data/fotos.json'),
    fetchJson('data/videos.json'),
  ]);

  if (configResult.status === 'fulfilled') {
    state.config = configResult.value;
    applyConfig(state.config);
  }

  if (photosResult.status === 'fulfilled' && Array.isArray(photosResult.value.photos)) {
    state.photos = photosResult.value.photos;
  }

  // Fallback opcional vía GitHub Contents API si aún no se ha generado data/fotos.json
  if (state.photos.length === 0 && state.config?.github?.autoDiscoverFallback) {
    state.photos = await discoverPhotosFromGitHub(state.config.github);
  }

  if (videosResult.status === 'fulfilled') {
    const vData = videosResult.value;
    if (Array.isArray(vData.videos)) state.videos = vData.videos;
    if (vData.playlistId) state.playlistId = vData.playlistId;
    if (vData.playlistUrl) state.playlistUrl = vData.playlistUrl;
    if (vData.playlistTitle) state.playlistTitle = vData.playlistTitle;
  }

  updateCounts();
  renderAlbumFilters();
  filterAndRenderPhotos();
  renderVideoFilters();
  filterAndRenderVideos();
}

init();
