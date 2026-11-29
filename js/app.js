/**
 * Aurora & Juan — Álbum de Matrimonio (La Serena, 24 de Junio de 2016)
 * Arquitectura 100% vanilla ES module: liviana, bilingüe (ES/EN), tema claro/oscuro y accesible.
 */

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const COLOR_SCHEME_KEY = 'color-scheme';
const LANG_STORAGE_KEY = 'album-lang';
const THEME_COLORS = { light: '#faf7f2', dark: '#141210' };

const I18N = {
  es: {
    skipToPhotos: 'Ir a las fotografías',
    brandAria: 'Aurora y Juan — Inicio',
    mainNavAria: 'Navegación principal',
    navPhotos: 'Fotografías',
    navVideos: 'Videos',
    switchToDark: 'Activar tema oscuro',
    switchToLight: 'Activar tema claro',
    heroAria: 'Portada del álbum',
    heroCtaPhotos: 'Explorar fotografías',
    heroCtaVideos: 'Ver videos',
    heroScrollAria: 'Desplazar hacia el contenido',
    storyHeading: 'Detalles de la celebración',
    factDateLabel: 'Fecha',
    factLocationLabel: 'Lugar',
    factArchiveLabel: 'Archivo',
    photosEyebrow: 'Colección fotográfica',
    photosTitle: 'Fotografías',
    albumFiltersAria: 'Filtrar fotografías por momento',
    densityAria: 'Densidad de la galería',
    densityComfortable: 'Vista amplia',
    densityCompact: 'Vista compacta',
    photosEmptyTitle: 'Aún no hay fotografías en la carpeta fotos/',
    photosEmptyDesc:
      'Sube tus imágenes en formato JPG, PNG o WebP dentro de fotos/ en GitHub para que aparezcan automáticamente aquí.',
    videosEyebrow: 'Archivo audiovisual',
    videosTitle: 'Videos del Matrimonio',
    videosLead:
      'Revive en orden cronológico los momentos grabados de nuestro matrimonio en La Serena. Toca cualquier video para verlo en pantalla completa.',
    playFullPlaylist: 'Reproducir playlist completa',
    viewOnYoutube: 'Ver en YouTube ↗',
    videoFiltersAria: 'Filtrar videos por momento',
    videosEmptyTitle: 'Aún no se han agregado videos',
    videosEmptyDesc: 'Agrega los enlaces no listados de YouTube en data/videos.json.',
    footerChurchPrefix: 'Ceremonia realizada en',
    footerChurchName: 'La Iglesia de Jesucristo de los Santos de los Últimos Días',
    footerChurchUrl: 'https://www.churchofjesuschrist.org/?lang=spa',
    footerCreditStart: 'Esta web se hizo con el',
    footerCreditMid: 'y',
    footerCreditBy: 'de',
    loveLabel: 'amor',
    energyLabel: 'energía',
    backToTop: 'Volver arriba',
    allPhotos: 'Todas',
    allVideos: 'Todos',
    photoSingular: 'fotografía',
    photoPlural: 'fotografías',
    videoSingular: 'video',
    videoPlural: 'videos',
    totalRuntimeSuffix: 'en total',
    minUnit: 'min',
    secUnit: 's',
    hourUnit: 'h',
    videoPrefix: 'Video',
    photoLabel: 'Fotografía',
    defaultAlbum: 'Recuerdos',
    defaultPhotoAlt: 'Fotografía del matrimonio de Aurora y Juan',
    expandPhotoAria: (i, total, label) => `Ampliar fotografía ${i} de ${total}: ${label}`,
    playVideoAria: (i, title) => `Reproducir video ${i}: ${title}`,
    videoThumbAlt: (title) => `Miniatura de ${title}`,
    downloadOriginalAria: 'Descargar fotografía original',
    downloadOriginalTitle: 'Descargar original',
    closeLightboxAria: 'Cerrar visor',
    closeEscTitle: 'Cerrar (Esc)',
    prevPhotoAria: 'Fotografía anterior',
    nextPhotoAria: 'Fotografía siguiente',
    closeVideoAria: 'Cerrar reproductor',
    videoPrev: '← Anterior',
    videoNext: 'Siguiente →',
    videoPrevAria: 'Video anterior',
    videoNextAria: 'Video siguiente',
    openOnYoutube: 'Abrir en YouTube ↗',
    openPlaylistOnYoutube: 'Abrir playlist en YouTube ↗',
    continuousPlayback: 'Reproducción continua',
    playlistDesc:
      'Todos los videos del matrimonio de Aurora y Juan en reproducción continua desde YouTube.',
    pendingYoutubeCard: 'Pendiente de enlazar con YouTube en data/videos.json',
    pendingYoutubeTitle: 'Enlace de YouTube pendiente',
    pendingYoutubeDesc:
      'Abre el archivo <code>data/videos.json</code> y reemplaza el valor de <code>"youtube"</code> por el enlace o ID de tu video no listado en YouTube.',
  },
  en: {
    skipToPhotos: 'Skip to photographs',
    brandAria: 'Aurora & Juan — Home',
    mainNavAria: 'Main navigation',
    navPhotos: 'Photos',
    navVideos: 'Videos',
    switchToDark: 'Switch to dark theme',
    switchToLight: 'Switch to light theme',
    heroAria: 'Album cover',
    heroCtaPhotos: 'Explore photographs',
    heroCtaVideos: 'Watch videos',
    heroScrollAria: 'Scroll to content',
    storyHeading: 'Celebration details',
    factDateLabel: 'Date',
    factLocationLabel: 'Location',
    factArchiveLabel: 'Archive',
    photosEyebrow: 'Photo collection',
    photosTitle: 'Photographs',
    albumFiltersAria: 'Filter photographs by moment',
    densityAria: 'Gallery layout density',
    densityComfortable: 'Spacious view',
    densityCompact: 'Compact view',
    photosEmptyTitle: 'No photographs in the fotos/ folder yet',
    photosEmptyDesc:
      'Upload JPG, PNG, or WebP images into the fotos/ folder on GitHub to display them here automatically.',
    videosEyebrow: 'Film archive',
    videosTitle: 'Wedding Videos',
    videosLead:
      'Relive the filmed moments of our wedding in La Serena in chronological order. Tap any clip to watch in full screen.',
    playFullPlaylist: 'Play full playlist',
    viewOnYoutube: 'Watch on YouTube ↗',
    videoFiltersAria: 'Filter videos by chapter',
    videosEmptyTitle: 'No videos added yet',
    videosEmptyDesc: 'Add your unlisted YouTube links to data/videos.json.',
    footerChurchPrefix: 'Ceremony held at',
    footerChurchName: 'The Church of Jesus Christ of Latter-day Saints',
    footerChurchUrl: 'https://www.churchofjesuschrist.org/?lang=eng',
    footerCreditStart: 'Made with',
    footerCreditMid: 'and',
    footerCreditBy: 'by',
    loveLabel: 'love',
    energyLabel: 'energy',
    backToTop: 'Back to top',
    allPhotos: 'All',
    allVideos: 'All',
    photoSingular: 'photograph',
    photoPlural: 'photographs',
    videoSingular: 'video',
    videoPlural: 'videos',
    totalRuntimeSuffix: 'total',
    minUnit: 'min',
    secUnit: 'sec',
    hourUnit: 'hr',
    videoPrefix: 'Film',
    photoLabel: 'Photograph',
    defaultAlbum: 'Memories',
    defaultPhotoAlt: 'Wedding photograph of Aurora and Juan',
    expandPhotoAria: (i, total, label) => `Enlarge photograph ${i} of ${total}: ${label}`,
    playVideoAria: (i, title) => `Play video ${i}: ${title}`,
    videoThumbAlt: (title) => `Thumbnail for ${title}`,
    downloadOriginalAria: 'Download original photograph',
    downloadOriginalTitle: 'Download original',
    closeLightboxAria: 'Close viewer',
    closeEscTitle: 'Close (Esc)',
    prevPhotoAria: 'Previous photograph',
    nextPhotoAria: 'Next photograph',
    closeVideoAria: 'Close video player',
    videoPrev: '← Previous',
    videoNext: 'Next →',
    videoPrevAria: 'Previous video',
    videoNextAria: 'Next video',
    openOnYoutube: 'Open on YouTube ↗',
    openPlaylistOnYoutube: 'Open playlist on YouTube ↗',
    continuousPlayback: 'Continuous playback',
    playlistDesc:
      'All wedding clips from Aurora & Juan playing continuously from YouTube.',
    pendingYoutubeCard: 'Pending YouTube link in data/videos.json',
    pendingYoutubeTitle: 'YouTube link pending',
    pendingYoutubeDesc:
      'Open <code>data/videos.json</code> and replace <code>"youtube"</code> with your unlisted YouTube link or video ID.',
  },
};

const ALBUM_TRANSLATIONS_EN = {
  recuerdos: 'Memories',
  ceremonia: 'Ceremony',
  recepción: 'Reception',
  recepcion: 'Reception',
  celebración: 'Celebration',
  celebracion: 'Celebration',
  detalles: 'Details',
  sesión: 'Portrait Session',
  sesion: 'Portrait Session',
  preparativos: 'Getting Ready',
  familia: 'Family',
  amigos: 'Friends',
  fiesta: 'Party',
  retratos: 'Portraits',
  iglesia: 'Church',
  civil: 'Civil Ceremony',
  cóctel: 'Cocktail',
  coctel: 'Cocktail',
};

const MONTHS_ES_TO_EN = {
  enero: 'January',
  febrero: 'February',
  marzo: 'March',
  abril: 'April',
  mayo: 'May',
  junio: 'June',
  julio: 'July',
  agosto: 'August',
  septiembre: 'September',
  octubre: 'October',
  noviembre: 'November',
  diciembre: 'December',
};

const state = {
  lang: 'es',
  config: null,
  photos: [],
  filteredPhotos: [],
  videos: [],
  filteredVideos: [],
  playlistId: null,
  playlistUrl: null,
  playlistTitle: 'Matrimonio Aurora y Juan',
  playlistTitleEn: "Aurora & Juan's Wedding",
  activeAlbum: 'todas',
  activeVideoChapter: 'todos',
  density: 'comfortable',
  currentPhotoIndex: 0,
  currentVideoIndex: 0,
  isPlaylistMode: false,
  columnsCount: 0,
};

const dom = {
  metaColorScheme: document.querySelector('meta[name="color-scheme"]'),
  metaThemeColor: document.getElementById('meta-theme-color'),
  header: document.getElementById('site-header'),
  brandLink: document.getElementById('brand-link'),
  mainNav: document.getElementById('main-nav'),
  langButtons: [...document.querySelectorAll('.lang-btn')],
  themeToggle: document.getElementById('theme-toggle'),
  navPhotoCount: document.getElementById('nav-photo-count'),
  navVideoCount: document.getElementById('nav-video-count'),
  heroSection: document.getElementById('hero-section'),
  heroImage: document.getElementById('hero-image'),
  heroEyebrow: document.getElementById('hero-eyebrow'),
  heroTitle: document.getElementById('hero-title'),
  heroSubtitle: document.getElementById('hero-subtitle'),
  heroScrollLink: document.getElementById('hero-scroll-link'),
  storyDedication: document.getElementById('story-dedication'),
  factDate: document.getElementById('fact-date'),
  factLocation: document.getElementById('fact-location'),
  factCounts: document.getElementById('fact-counts'),
  albumFilters: document.getElementById('album-filters'),
  densityToggle: document.getElementById('density-toggle'),
  photoGrid: document.getElementById('photo-grid'),
  photosEmpty: document.getElementById('photos-empty'),
  videoSummary: document.getElementById('video-summary'),
  videoPlaylistActions: document.getElementById('video-playlist-actions'),
  playAllVideos: document.getElementById('play-all-videos'),
  openPlaylistYoutube: document.getElementById('open-playlist-youtube'),
  videoFilters: document.getElementById('video-filters'),
  videoGrid: document.getElementById('video-grid'),
  videosEmpty: document.getElementById('videos-empty'),
  footerMeta: document.getElementById('footer-meta'),
  footerChurchLink: document.getElementById('footer-church-link'),
  emojiLove: document.getElementById('emoji-love'),
  emojiEnergy: document.getElementById('emoji-energy'),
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

function t() {
  return I18N[state.lang] || I18N.es;
}

/* ==========================================================================
   Tema Claro / Oscuro (<meta name="color-scheme"> + localStorage + sistema)
   ========================================================================== */

const darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Modo privado o almacenamiento bloqueado: el tema sigue aplicándose en memoria
  }
}

function safeRemoveStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignorar
  }
}

function getSystemScheme() {
  return darkMediaQuery.matches ? 'dark' : 'light';
}

function getStoredScheme() {
  const saved = safeGetStorage(COLOR_SCHEME_KEY);
  return saved === 'light' || saved === 'dark' ? saved : null;
}

function getEffectiveScheme() {
  return getStoredScheme() || getSystemScheme();
}

function syncThemeChrome() {
  const stored = getStoredScheme();
  if (dom.metaColorScheme) {
    dom.metaColorScheme.content = stored ?? 'light dark';
  }
  const effective = stored || getSystemScheme();
  if (dom.metaThemeColor) {
    dom.metaThemeColor.content = THEME_COLORS[effective];
  }
  if (dom.themeToggle) {
    const dict = t();
    dom.themeToggle.title = effective === 'dark' ? dict.switchToLight : dict.switchToDark;
  }
}

function toggleColorScheme() {
  const system = getSystemScheme();
  const rendered = getEffectiveScheme();
  const target = rendered === 'dark' ? 'light' : 'dark';

  // Si el usuario vuelve al esquema del sistema, eliminamos el override en vez de fijarlo
  if (target === system) {
    safeRemoveStorage(COLOR_SCHEME_KEY);
  } else {
    safeSetStorage(COLOR_SCHEME_KEY, target);
  }
  syncThemeChrome();
}

/* ==========================================================================
   Internacionalización (ES / EN)
   ========================================================================== */

function getInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (param === 'es' || param === 'en') return param;
  } catch {
    // Ignorar
  }
  const saved = safeGetStorage(LANG_STORAGE_KEY);
  if (saved === 'es' || saved === 'en') return saved;
  return 'es';
}

function format12Hour(hourStr, minStr) {
  const h24 = Number(hourStr);
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${minStr} ${period}`;
}

function localizeAlbumLabel(album) {
  const raw = album || 'Recuerdos';
  if (state.lang === 'es') return raw;
  return ALBUM_TRANSLATIONS_EN[raw.toLowerCase()] || raw;
}

function localizePhotoCaption(caption) {
  if (!caption) return '';
  if (state.lang === 'es') return caption;
  const match = caption.match(/^(\d{1,2})\s+de\s+([A-Za-zÁÉÍÓÚáéíóú]+)\s+de\s+(\d{4})\s*·\s*(\d{2}):(\d{2})\s*hrs$/i);
  if (!match) return caption;
  const [, day, monthEs, year, hh, mm] = match;
  const monthEn = MONTHS_ES_TO_EN[monthEs.toLowerCase()] || monthEs;
  return `${monthEn} ${Number(day)}, ${year} · ${format12Hour(hh, mm)}`;
}

function localizePhotoAlt(photo) {
  if (state.lang === 'es') {
    return photo.alt || photo.caption || t().defaultPhotoAlt;
  }
  const albumEn = localizeAlbumLabel(photo.album);
  const capEn = localizePhotoCaption(photo.caption);
  return capEn
    ? `${t().defaultPhotoAlt} — ${albumEn} (${capEn})`
    : `${t().defaultPhotoAlt} — ${albumEn}`;
}

function getVideoField(video, field) {
  if (state.lang === 'en') {
    const enVal = video[`${field}_en`];
    if (enVal) return enVal;
  }
  return video[field] || '';
}

function applyStaticTranslations() {
  const dict = t();
  document.documentElement.lang = state.lang;

  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.dataset.i18n;
    if (typeof dict[key] === 'string') {
      el.textContent = dict[key];
    }
  }

  for (const btn of dom.langButtons) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
  }

  dom.brandLink?.setAttribute('aria-label', dict.brandAria);
  dom.mainNav?.setAttribute('aria-label', dict.mainNavAria);
  dom.heroSection?.setAttribute('aria-label', dict.heroAria);
  dom.heroScrollLink?.setAttribute('aria-label', dict.heroScrollAria);
  dom.albumFilters?.setAttribute('aria-label', dict.albumFiltersAria);
  dom.densityToggle?.setAttribute('aria-label', dict.densityAria);
  dom.videoFilters?.setAttribute('aria-label', dict.videoFiltersAria);

  for (const btn of dom.densityButtons) {
    const isCompact = btn.dataset.density === 'compact';
    btn.title = isCompact ? dict.densityCompact : dict.densityComfortable;
  }

  dom.lightboxDownload?.setAttribute('aria-label', dict.downloadOriginalAria);
  dom.lightboxDownload?.setAttribute('title', dict.downloadOriginalTitle);
  dom.lightboxClose?.setAttribute('aria-label', dict.closeLightboxAria);
  dom.lightboxClose?.setAttribute('title', dict.closeEscTitle);
  dom.lightboxPrev?.setAttribute('aria-label', dict.prevPhotoAria);
  dom.lightboxNext?.setAttribute('aria-label', dict.nextPhotoAria);

  dom.videoModalClose?.setAttribute('aria-label', dict.closeVideoAria);
  dom.videoModalClose?.setAttribute('title', dict.closeEscTitle);
  dom.videoPrev?.setAttribute('aria-label', dict.videoPrevAria);
  dom.videoNext?.setAttribute('aria-label', dict.videoNextAria);

  if (dom.footerChurchLink) {
    dom.footerChurchLink.href = dict.footerChurchUrl;
  }
  dom.emojiLove?.setAttribute('aria-label', dict.loveLabel);
  dom.emojiEnergy?.setAttribute('aria-label', dict.energyLabel);

  syncThemeChrome();
}

function setLanguage(lang, { persist = true } = {}) {
  const normalized = lang === 'en' ? 'en' : 'es';
  state.lang = normalized;
  if (persist) {
    safeSetStorage(LANG_STORAGE_KEY, normalized);
  }

  applyStaticTranslations();
  applyConfig(state.config);
  updateCounts();
  renderAlbumFilters();
  renderPhotoGrid();
  renderVideoFilters();
  renderVideos();

  if (dom.photoLightbox.open) {
    updateLightboxSlide(state.currentPhotoIndex);
  }
  if (dom.videoModal.open) {
    if (state.isPlaylistMode) {
      updatePlaylistModalText();
    } else {
      updateVideoModalText();
    }
  }
}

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
  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(dialog);
    }
  });

  dialog.addEventListener('close', () => {
    dialog.removeAttribute('data-closing');
    dialog.returnValue = '';
  });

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
  const localized = config.i18n?.[state.lang] || config;

  if (localized.title || config.title) {
    document.title = localized.title || config.title;
  }
  const location = localized.location || config.location;
  const date = localized.date || config.date;
  if (location && date) {
    dom.heroEyebrow.textContent = `${location} · ${date}`;
  }
  if (localized.subtitle || config.subtitle) {
    dom.heroSubtitle.textContent = localized.subtitle || config.subtitle;
  }
  if (localized.dedication || config.dedication) {
    dom.storyDedication.textContent = localized.dedication || config.dedication;
  }
  if (date) dom.factDate.textContent = date;
  if (location) dom.factLocation.textContent = location;
  if (dom.footerMeta && localized.footerLocation) {
    dom.footerMeta.textContent = localized.footerLocation;
  }

  if (config.hero?.src) {
    const targetHeroSrc = encodeAssetPath(config.hero.src);
    if (dom.heroImage.getAttribute('src') !== targetHeroSrc) {
      dom.heroImage.src = targetHeroSrc;
    }
    dom.heroImage.alt = localized.heroAlt || config.hero.alt || '';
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
  const dict = t();
  const totalSec = videos.reduce((acc, v) => acc + parseDurationSeconds(v.duration), 0);
  if (!totalSec) return '';
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hrs} ${dict.hourUnit} ${remMins} ${dict.minUnit}`;
  }
  return secs > 0
    ? `${mins} ${dict.minUnit} ${secs} ${dict.secUnit}`
    : `${mins} ${dict.minUnit}`;
}

function updateCounts() {
  const dict = t();
  const pCount = state.photos.length;
  const vCount = state.videos.length;
  dom.navPhotoCount.textContent = pCount ? `(${pCount})` : '';
  dom.navVideoCount.textContent = vCount ? `(${vCount})` : '';
  const pLabel = pCount === 1 ? dict.photoSingular : dict.photoPlural;
  const vLabel = vCount === 1 ? dict.videoSingular : dict.videoPlural;
  dom.factCounts.textContent = `${pCount} ${pLabel} · ${vCount} ${vLabel}`;

  if (dom.videoSummary) {
    const runtime = formatTotalRuntime(state.videos);
    dom.videoSummary.textContent = vCount
      ? `${vCount} ${vLabel}${runtime ? ` · ${runtime} ${dict.totalRuntimeSuffix}` : ''}`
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
    const label = localizeAlbumLabel(photo.album);
    const entry = albumMap.get(slug) || { slug, label, count: 0 };
    entry.count += 1;
    albumMap.set(slug, entry);
  }

  dom.albumFilters.innerHTML = '';

  if (albumMap.size <= 1) {
    dom.albumFilters.hidden = true;
    return;
  }

  dom.albumFilters.hidden = false;
  const albums = [
    { slug: 'todas', label: t().allPhotos, count: state.photos.length },
    ...albumMap.values(),
  ];

  const fragment = document.createDocumentFragment();
  for (const album of albums) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.setAttribute('aria-pressed', String(state.activeAlbum === album.slug));
    btn.innerHTML = `<span>${escapeHtml(album.label)}</span><span class="filter-pill__count">${album.count}</span>`;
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
  const dict = t();
  const albumLabel = localizeAlbumLabel(photo.album);
  const captionLabel = localizePhotoCaption(photo.caption);

  const figure = document.createElement('figure');
  figure.className = 'photo-card';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'photo-card__trigger';
  button.setAttribute(
    'aria-label',
    dict.expandPhotoAria(index + 1, state.filteredPhotos.length, captionLabel || albumLabel)
  );
  button.addEventListener('click', () => openPhotoLightbox(index));

  const frame = document.createElement('div');
  frame.className = 'photo-card__frame';
  if (photo.width && photo.height) {
    frame.style.aspectRatio = `${photo.width} / ${photo.height}`;
  }

  const img = document.createElement('img');
  img.src = encodeAssetPath(photo.src);
  img.alt = localizePhotoAlt(photo);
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
    <span class="photo-card__album">${escapeHtml(albumLabel)}</span>
    ${captionLabel ? `<span class="photo-card__caption">${escapeHtml(captionLabel)}</span>` : ''}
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

  dom.lightboxAlbum.textContent = localizeAlbumLabel(photo.album);
  dom.lightboxCounter.textContent = `${safeIndex + 1} / ${total}`;
  dom.lightboxImg.src = safeSrc;
  dom.lightboxImg.alt = localizePhotoAlt(photo);
  dom.lightboxCaption.textContent = localizePhotoCaption(photo.caption);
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
    const slug = (video.chapter || 'momentos').toLowerCase();
    const label = getVideoField(video, 'chapter') || t().defaultAlbum;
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
    { slug: 'todos', label: t().allVideos, count: state.videos.length },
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
      : state.videos.filter((v) => (v.chapter || 'momentos').toLowerCase() === state.activeVideoChapter);
  renderVideos();
}

function renderVideos() {
  const dict = t();
  dom.videoGrid.innerHTML = '';
  if (!state.filteredVideos.length) {
    dom.videosEmpty.hidden = false;
    return;
  }
  dom.videosEmpty.hidden = true;

  const fragment = document.createDocumentFragment();

  state.filteredVideos.forEach((video, index) => {
    const ytId = extractYouTubeId(video.youtube);
    const title = getVideoField(video, 'title');
    const chapter = getVideoField(video, 'chapter');
    const time = getVideoField(video, 'time');
    const description = getVideoField(video, 'description');

    const card = document.createElement('article');
    card.className = 'video-card';

    const posterBtn = document.createElement('button');
    posterBtn.type = 'button';
    posterBtn.className = 'video-card__poster-btn';
    posterBtn.setAttribute('aria-label', dict.playVideoAria(index + 1, title));
    posterBtn.addEventListener('click', () => openVideoAtIndex(index));

    const img = document.createElement('img');
    img.src = getPosterForVideo(video, ytId);
    img.alt = dict.videoThumbAlt(title);
    img.width = 640;
    img.height = 360;
    img.loading = 'lazy';
    img.decoding = 'async';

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
      ${chapter ? `<span class="video-card__chapter">${escapeHtml(chapter)}</span>` : '<span></span>'}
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
        <span>${escapeHtml(dict.videoPrefix)} ${numLabel}</span>
        ${time ? `<span>${escapeHtml(time)}</span>` : ''}
      </div>
      <h3 class="video-card__title">${escapeHtml(title)}</h3>
      ${description ? `<p class="video-card__desc">${escapeHtml(description)}</p>` : ''}
      ${!ytId ? `<p class="video-card__pending">${escapeHtml(dict.pendingYoutubeCard)}</p>` : ''}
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

function updateVideoModalText() {
  const dict = t();
  const total = state.filteredVideos.length;
  const video = state.filteredVideos[state.currentVideoIndex];
  if (!video) return;

  const chapter = getVideoField(video, 'chapter');
  const time = getVideoField(video, 'time');
  dom.videoModalChapter.textContent = [chapter, time].filter(Boolean).join(' · ') || dict.videoPrefix;
  dom.videoModalTitle.textContent = getVideoField(video, 'title') || dict.videosTitle;
  dom.videoModalCounter.textContent = `${state.currentVideoIndex + 1} / ${total}`;
  dom.videoModalDesc.textContent = getVideoField(video, 'description');
  dom.videoModalExternal.textContent = dict.openOnYoutube;
}

function updatePlaylistModalText() {
  const dict = t();
  const vCount = state.videos.length;
  const vLabel = vCount === 1 ? dict.videoSingular : dict.videoPlural;
  dom.videoModalChapter.textContent = dict.continuousPlayback;
  dom.videoModalTitle.textContent =
    state.lang === 'en' ? state.playlistTitleEn : state.playlistTitle;
  dom.videoModalCounter.textContent = `${vCount} ${vLabel}`;
  dom.videoModalDesc.textContent = dict.playlistDesc;
  dom.videoModalExternal.textContent = dict.openPlaylistOnYoutube;
}

function openVideoAtIndex(index) {
  const dict = t();
  const total = state.filteredVideos.length;
  if (!total) return;

  const safeIndex = ((index % total) + total) % total;
  state.currentVideoIndex = safeIndex;
  state.isPlaylistMode = false;

  const video = state.filteredVideos[safeIndex];
  const ytId = extractYouTubeId(video.youtube);

  updateVideoModalText();
  dom.videoModalNav.hidden = total <= 1;
  dom.videoPlayerHost.innerHTML = '';

  if (ytId) {
    const embedSrc = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0&modestbranding=1`;
    dom.videoPlayerHost.appendChild(
      createYouTubeIframe(embedSrc, getVideoField(video, 'title') || 'YouTube')
    );
    dom.videoModalExternal.href = `https://youtu.be/${encodeURIComponent(ytId)}`;
    dom.videoModalExternal.hidden = false;
  } else {
    dom.videoPlayerHost.innerHTML = `
      <div class="video-placeholder">
        <p class="video-placeholder__title">${escapeHtml(dict.pendingYoutubeTitle)}</p>
        <p class="video-placeholder__text">${dict.pendingYoutubeDesc}</p>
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

  updatePlaylistModalText();
  dom.videoModalNav.hidden = true;
  dom.videoPlayerHost.innerHTML = '';

  const embedSrc = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(state.playlistId)}&autoplay=1&rel=0&modestbranding=1`;
  const title = state.lang === 'en' ? state.playlistTitleEn : state.playlistTitle;
  dom.videoPlayerHost.appendChild(createYouTubeIframe(embedSrc, title));

  dom.videoModalExternal.href =
    state.playlistUrl || `https://www.youtube.com/playlist?list=${encodeURIComponent(state.playlistId)}`;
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
   Eventos de Interacción (Tema, Idioma, Scroll, Densidad, Teclado y Swipe)
   ========================================================================== */

function setupInteractions() {
  // Sincronización de tema (botón, cambio de preferencia del SO y otras pestañas)
  syncThemeChrome();
  dom.themeToggle?.addEventListener('click', toggleColorScheme);
  darkMediaQuery.addEventListener('change', () => {
    // Nunca borra un override guardado; solo actualiza chrome/theme-color cuando sigue al sistema
    syncThemeChrome();
  });

  // Selector de idioma ES / EN
  for (const btn of dom.langButtons) {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== state.lang) {
        setLanguage(nextLang);
      }
    });
  }

  // Mantener tema e idioma sincronizados entre pestañas
  window.addEventListener('storage', (event) => {
    if (event.key === COLOR_SCHEME_KEY || event.key === null) {
      syncThemeChrome();
    }
    if (event.key === LANG_STORAGE_KEY || event.key === null) {
      const next = safeGetStorage(LANG_STORAGE_KEY);
      if ((next === 'es' || next === 'en') && next !== state.lang) {
        setLanguage(next, { persist: false });
      }
    }
  });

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
  state.lang = getInitialLang();
  applyStaticTranslations();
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

  if (state.photos.length === 0 && state.config?.github?.autoDiscoverFallback) {
    state.photos = await discoverPhotosFromGitHub(state.config.github);
  }

  if (videosResult.status === 'fulfilled') {
    const vData = videosResult.value;
    if (Array.isArray(vData.videos)) state.videos = vData.videos;
    if (vData.playlistId) state.playlistId = vData.playlistId;
    if (vData.playlistUrl) state.playlistUrl = vData.playlistUrl;
    if (vData.playlistTitle) state.playlistTitle = vData.playlistTitle;
    if (vData.playlistTitle_en) state.playlistTitleEn = vData.playlistTitle_en;
  }

  updateCounts();
  renderAlbumFilters();
  filterAndRenderPhotos();
  renderVideoFilters();
  filterAndRenderVideos();
}

init();
