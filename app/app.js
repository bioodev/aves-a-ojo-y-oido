/* Aves: a ojo y oído · PWA local-first (sin build; datos locales) */

const ICON = {
  eye: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.4-6.2 9.5-6.2S21.5 12 21.5 12s-3.4 6.2-9.5 6.2S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>',
  wave: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 12h1.6"/><path d="M7 8.5v7"/><path d="M10.5 5v14"/><path d="M14 8v8"/><path d="M17.5 6.5v11"/><path d="M21 12h-1.6"/></svg>',
  binoc: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="15" r="4"/><circle cx="17" cy="15" r="4"/><path d="M10.5 13.2c.4-.5 2.6-.5 3 0"/><path d="M4 15l2-9h3l1 6.2"/><path d="M20 15l-2-9h-3l-1 6.2"/></svg>',
  book: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 1 5 17.5v-13Z"/><path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H19"/><path d="M9 7h6"/></svg>',
  home: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 11.5 12 4l8.5 7.5"/><path d="M5.5 10v9.5h13V10"/></svg>',
  sun: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>',
  moon: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>',
  check: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
  x: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  play: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6L19 12 8 5.2Z"/></svg>',
  pause: '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>',
  plus: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  arrowLeft: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>',
  chevron: '<svg class="ic chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  external: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 13v5.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H11"/></svg>',
  users: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-3.2 2.7-5.2 6-5.2s6 2 6 5.2"/><circle cx="17" cy="9.2" r="2.5"/><path d="M16.5 14.5c2.7.3 4.5 2 4.5 4.4"/></svg>',
  copy: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>',
  share: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.7l7.6-4.1M8.2 13.3l7.6 4.1"/></svg>',
};

const GAMES = {
  ojo: {
    name: 'Ojo avizor',
    sub: 'Reconoce por su foto',
    prompt: '¿Quién es?',
    icon: 'eye',
  },
  oido: {
    name: 'Oído fino',
    sub: 'Reconoce por su canto',
    prompt: '¿Quién canta?',
    icon: 'wave',
  },
  pistas: {
    name: 'Pistas de campo',
    sub: 'Deduce por sus rasgos',
    prompt: '¿De quién son estas pistas?',
    icon: 'binoc',
  },
};

const GAME_KEYS = ['ojo', 'oido', 'pistas'];
const SW_VERSION = '1.0.2';
const DUEL_Q = 5;
const DUEL_MAX = 4;
const DUEL_APP_ID = 'aves-a-ojo-y-oido.bioodev.work';
const FEATURED = ['carpintero-negro', 'jilguero-peruano', 'chirihue-comun', 'pilpilen-austral', 'yal-comun', 'picaflor-azul', 'chucao'];
const FAMILY_FIX = { Trhaupidae: 'Thraupidae', Furnadiidae: 'Furnariidae' };
const STATUS = {
  LC: 'Preocupación menor',
  NT: 'Casi amenazada',
  VU: 'Vulnerable',
  EN: 'En peligro',
  CR: 'En peligro crítico',
  DD: 'Datos insuficientes',
  NE: 'No evaluada',
};

let birds = [];
let bySlug = {};
let META = {};
let mastery = { ojo: {}, oido: {}, pistas: {} };
let ronda = null;
let route = { name: 'inicio' };
let filtro = 'todas';

let DUEL = null;
let pendingJoin = null;
let duelSeq = 0;
let onlineMod = null;

let audio = null;
let audioKey = null;
let audioStart = 0;
let audioEnd = 0;
let speed = 1;

/* ---------- utilidades ---------- */

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function rich(text) {
  return esc(text).replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function familyOf(b) {
  return FAMILY_FIX[b.family] || b.family || 'Sin familia';
}

function fmtKhz(n) {
  if (n == null) return '';
  const v = Number(n);
  return (Number.isInteger(v) ? String(v) : String(v).replace('.', ','));
}

function statusText(code) {
  return STATUS[code] || '';
}

function statusClass(code) {
  if (code === 'EN' || code === 'CR') return 'badge badge-danger';
  if (code === 'NT' || code === 'VU') return 'badge badge-warn';
  return 'badge';
}

function freqText(b) {
  if (b.frequency_min == null || b.frequency_max == null) return '';
  return fmtKhz(b.frequency_min) + ' a ' + fmtKhz(b.frequency_max) + ' kHz';
}

function imgAlt(b) {
  return 'Foto de ' + b.common_name + ' (' + b.scientific_name + ')';
}

function creditText(b) {
  const img = b.image || {};
  const parts = ['Foto: ' + (img.author || 'autor desconocido')];
  if (img.license) parts.push(img.license);
  if (img.platform) parts.push(img.platform);
  return parts.join(' · ');
}

function photoCreditHTML(b) {
  const img = b.image || {};
  const author = esc(img.author || 'autor desconocido');
  const authorHtml = img.source_page
    ? '<a href="' + esc(img.source_page) + '" target="_blank" rel="noopener">' + author + '</a>'
    : author;
  let lic = esc(img.license || '');
  if (lic && img.license_url) lic = '<a href="' + esc(img.license_url) + '" target="_blank" rel="noopener">' + lic + '</a>';
  const srcName = esc(img.source_name || img.platform || '');
  const srcHtml = srcName
    ? (img.source_page ? '<a href="' + esc(img.source_page) + '" target="_blank" rel="noopener">' + srcName + '</a>' : srcName)
    : '';
  return 'Foto: ' + authorHtml + (lic ? ' · ' + lic : '') + (srcHtml ? ' · ' + srcHtml : '');
}

function currentCreditFor(b, idx) {
  const img = b.image || {};
  return 'Foto ' + (idx + 1) + ': ' + (img.author || 'autor desconocido') + ' · ' + (img.license || 'sin licencia') + ' · ' + (img.source_name || img.platform || '');
}

function loadMastery() {
  try {
    const raw = JSON.parse(localStorage.getItem('cac:mastery') || '{}');
    for (const g of GAME_KEYS) {
      if (raw && raw[g] && typeof raw[g] === 'object') mastery[g] = raw[g];
    }
  } catch (e) {
    mastery = { ojo: {}, oido: {}, pistas: {} };
  }
}

function saveMastery() {
  try {
    localStorage.setItem('cac:mastery', JSON.stringify(mastery));
  } catch (e) {
    /* sin persistencia: la app sigue funcionando */
  }
}

function gameCount(g) {
  return Object.keys(mastery[g] || {}).filter((slug) => (mastery[g][slug] || 0) > 0).length;
}

function totalMastery(slug) {
  return GAME_KEYS.reduce((n, g) => n + ((mastery[g][slug] || 0) > 0 ? 1 : 0), 0);
}

function anyMastery(slug) {
  return totalMastery(slug) > 0;
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('cac:theme', theme);
  } catch (e) {
    /* nada */
  }
}

/* ---------- audio ---------- */

function stopAudio() {
  if (audio) {
    try {
      audio.pause();
    } catch (e) {
      /* nada */
    }
  }
  audio = null;
  audioKey = null;
}

function updateAudioUI(playing) {
  document.querySelectorAll('[data-action="play-audio"]').forEach((btn) => {
    const isCurrent = audioKey && btn.dataset.audioKey === audioKey;
    const on = Boolean(isCurrent && playing);
    btn.innerHTML = on ? ICON.pause : ICON.play;
    const base = btn.dataset.label || 'Escuchar';
    btn.setAttribute('aria-label', on ? 'Pausar' : base);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function setProgress(pct) {
  const bar = document.querySelector('.listen-progress i');
  if (bar) bar.style.width = pct + '%';
}

function toggleAudio(btn) {
  const slug = btn.dataset.slug;
  const ctx = btn.dataset.ctx || 'app';
  const key = ctx + ':' + slug;
  const b = bySlug[slug];
  if (!b) return;
  const dur = Number(b.audio.duration) || 20;
  const start = Math.max(0, Math.min(dur * 0.3, dur - 8));
  const end = Math.min(dur, start + 8);

  if (audio && audioKey === key) {
    if (audio.paused) {
      const wasEnd = audio.currentTime >= end - 0.1;
      if (wasEnd) audio.currentTime = start;
      if (wasEnd && ctx === 'ronda' && ronda) ronda.escuchas++;
      if (wasEnd && ctx === 'duelo' && DUEL && DUEL.round) DUEL.round.escuchas++;
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      audio.pause();
    }
    return;
  }

  stopAudio();
  audio = new Audio(b.audio.url);
  audioKey = key;
  audioStart = start;
  audioEnd = end;
  audio.currentTime = start;
  audio.playbackRate = speed;
  if (ctx === 'ronda' && ronda) ronda.escuchas++;
  if (ctx === 'duelo' && DUEL && DUEL.round) DUEL.round.escuchas++;
  audio.addEventListener('timeupdate', () => {
    if (!audio) return;
    if (audio.currentTime >= audioEnd) {
      audio.pause();
      audio.currentTime = audioStart;
      setProgress(0);
      return;
    }
    setProgress(Math.max(0, Math.min(100, ((audio.currentTime - audioStart) / (audioEnd - audioStart)) * 100)));
  });
  audio.addEventListener('play', () => updateAudioUI(true));
  audio.addEventListener('pause', () => updateAudioUI(false));
  audio.addEventListener('ended', () => updateAudioUI(false));
  const p = audio.play();
  if (p && p.catch) p.catch(() => {});
}

function speedLabel() {
  return speed === 1 ? '1×' : '0.5×';
}

function toggleSpeed() {
  speed = speed === 1 ? 0.5 : 1;
  if (audio) audio.playbackRate = speed;
  document.querySelectorAll('[data-action="speed"]').forEach((el) => {
    el.textContent = speedLabel();
  });
}

/* ---------- ronda ---------- */

function pickDistractors(correctSlug) {
  const correct = bySlug[correctSlug];
  const others = birds.filter((x) => x.slug !== correctSlug);
  const same = shuffle(others.filter((x) => familyOf(x) === familyOf(correct)));
  const rest = shuffle(others.filter((x) => familyOf(x) !== familyOf(correct)));
  const picked = [];
  if (same.length) picked.push(same[0]);
  for (const x of rest) {
    if (picked.length >= 3) break;
    picked.push(x);
  }
  for (const x of same.slice(1)) {
    if (picked.length >= 3) break;
    picked.push(x);
  }
  return picked.slice(0, 3);
}

function prepQuestion() {
  const correcta = ronda.cola[ronda.idx];
  ronda.respondida = null;
  ronda.pistas = 2;
  ronda.escuchas = 0;
  ronda.hint = false;
  ronda.opciones = shuffle([correcta, ...pickDistractors(correcta).map((x) => x.slug)]);
}

function startRound(game) {
  stopAudio();
  ronda = {
    game,
    cola: shuffle(birds.map((b) => b.slug)).slice(0, 8),
    idx: 0,
    aciertos: 0,
    puntos: 0,
    errores: [],
    resultados: [],
    respondida: null,
    opciones: [],
    pistas: 2,
    escuchas: 0,
    hint: false,
    ultimosPuntos: 0,
    fin: false,
  };
  prepQuestion();
  return ronda;
}

function answer(slug) {
  if (!ronda || ronda.respondida !== null) return;
  const correcta = ronda.cola[ronda.idx];
  const ok = slug === correcta;
  ronda.respondida = slug;
  ronda.resultados.push(ok);
  if (ok) {
    let pts = 10;
    if (ronda.game === 'pistas') pts = ronda.pistas >= 4 ? 8 : ronda.pistas === 3 ? 10 : 12;
    if (ronda.game === 'oido') pts = ronda.escuchas <= 1 && !ronda.hint ? 12 : 10;
    ronda.ultimosPuntos = pts;
    ronda.puntos += pts;
    ronda.aciertos += 1;
    mastery[ronda.game][correcta] = (mastery[ronda.game][correcta] || 0) + 1;
    saveMastery();
  } else {
    ronda.ultimosPuntos = 0;
    ronda.errores.push(correcta);
  }
  stopAudio();
  render(false);
}

function nextQuestion() {
  if (!ronda || ronda.respondida === null) return;
  if (ronda.idx >= 7) {
    ronda.fin = true;
    render(true);
    return;
  }
  ronda.idx += 1;
  prepQuestion();
  render(true);
}

function revealClue() {
  if (!ronda || ronda.game !== 'pistas' || ronda.pistas >= 4 || ronda.respondida !== null) return;
  ronda.pistas += 1;
  render(false);
}

/* ---------- rutas ---------- */

function getRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/');
  const a = parts[0];
  const b = parts[1] || '';
  if (!a || a === 'inicio') return { name: 'inicio' };
  if (a === 'libreta') return { name: 'libreta' };
  if (a === 'jugar' && GAMES[b]) return { name: 'jugar', game: b };
  if (a === 'ficha' && b) return { name: 'ficha', slug: decodeURIComponent(b) };
  if (a === 'fuentes') return { name: 'fuentes', donar: b === 'donar' };
  if (a === 'en-linea') {
    const code = b.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    return { name: 'online', code };
  }
  return { name: 'inicio' };
}

function onRoute() {
  stopAudio();
  const r = getRoute();
  if (DUEL && (r.name !== 'online' || !r.code || r.code !== DUEL.code)) leaveDuel();
  if (r.name === 'online' && r.code && pendingJoin && pendingJoin.code === r.code) {
    const p = pendingJoin;
    pendingJoin = null;
    route = r;
    startDuel(r.code, p.alias, p.host);
    return;
  }
  if (r.name === 'jugar') {
    if (!ronda || ronda.game !== r.game || ronda.fin) {
      ronda = startRound(r.game);
    }
  }
  route = r;
  render(true);
}

/* ---------- vistas ---------- */

function tabbar() {
  const onHome = route.name === 'inicio';
  const onLib = route.name === 'libreta';
  return (
    '<nav class="tabbar" aria-label="Principal">' +
    '<a href="#/inicio" class="' + (onHome ? 'is-active' : '') + '"' + (onHome ? ' aria-current="page"' : '') + '>' + ICON.home + '<span>Inicio</span></a>' +
    '<a href="#/libreta" class="' + (onLib ? 'is-active' : '') + '"' + (onLib ? ' aria-current="page"' : '') + '>' + ICON.book + '<span>Libreta</span></a>' +
    '</nav>'
  );
}

function birdOfDay() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const doy = Math.floor((now - start) / 86400000);
  return bySlug[FEATURED[doy % FEATURED.length]] || birds[0];
}

function notebookBirds() {
  const scored = birds
    .map((b) => ({ b, n: GAME_KEYS.reduce((sum, g) => sum + (mastery[g][b.slug] || 0), 0) }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .map((x) => x.b);
  const list = scored.slice(0, 3);
  for (const slug of ['chucao', 'carpintero-negro', 'picaflor-azul']) {
    if (list.length >= 3) break;
    const b = bySlug[slug];
    if (b && !list.find((x) => x.slug === slug)) list.push(b);
  }
  return list;
}

function viewInicio() {
  const b = birdOfDay();
  const theme = document.documentElement.dataset.theme;
  const themeBtn =
    '<button class="icon-btn" data-action="theme" aria-label="' +
    (theme === 'dark' ? 'Cambiar a modo día' : 'Cambiar a modo noche') + '">' +
    (theme === 'dark' ? ICON.sun : ICON.moon) + '</button>';

  let games = '';
  for (const g of GAME_KEYS) {
    const meta = GAMES[g];
    const n = gameCount(g);
    const pct = Math.round((n / birds.length) * 100);
    games +=
      '<a class="game g-' + g + '" href="#/jugar/' + g + '" aria-label="Jugar ' + meta.name + ': ' + n + ' de ' + birds.length + ' aves reconocidas">' +
      '<span class="game-icon">' + ICON[meta.icon] + '</span>' +
      '<span class="game-main">' +
      '<span class="game-name">' + meta.name + '</span>' +
      '<span class="game-sub">' + meta.sub + '</span>' +
      '<span class="game-meta"><span class="game-bar"><i style="width:' + pct + '%"></i></span><span class="game-count">' + n + ' de ' + birds.length + '</span></span>' +
      '</span>' +
      ICON.chevron +
      '</a>';
  }

  const nb = notebookBirds();
  const totalLib = birds.filter((x) => anyMastery(x.slug)).length;
  const thumbs = nb.map((x, i) => '<img class="' + (i === 2 ? 'thumb-3' : '') + '" src="' + x.image.url + '" alt="">').join('');
  const nbText = totalLib > 0
    ? totalLib + ' de ' + birds.length + ' aves en tu libreta'
    : 'Aquí se guardan las aves que vas reconociendo';

  const feature =
    '<section class="feature" aria-label="Ave de hoy">' +
    '<a class="feature-card" href="#/ficha/' + b.slug + '">' +
    '<img src="' + b.image.url + '" alt="' + esc(imgAlt(b)) + '">' +
    '<span class="pill">Ave de hoy</span>' +
    '<span class="feature-body">' +
    '<h2>' + esc(b.common_name) + '</h2>' +
    '<p><span class="sci">' + esc(b.scientific_name) + '</span></p>' +
    '</span>' +
    '</a>' +
    '<button class="feature-play" data-action="play-audio" data-slug="' + b.slug + '" data-ctx="inicio" data-audio-key="inicio:' + b.slug + '" data-label="Escuchar el canto de ' + esc(b.common_name) + '" aria-label="Escuchar el canto de ' + esc(b.common_name) + '" aria-pressed="false">' + ICON.play + '</button>' +
    '</section>';

  const notebook =
    '<a class="notebook" href="#/libreta">' +
    '<span class="thumbs">' + thumbs + '</span>' +
    '<span class="notebook-body"><strong>23 aves por descubrir</strong><span>' + nbText + '</span></span>' +
    ICON.chevron +
    '</a>';

  const onlineCard =
    '<a class="online-card" href="#/en-linea" aria-label="Duelo a oído en línea: 5 cantos para todas, hasta 4 personas">' +
    '<span class="online-icon">' + ICON.users + '</span>' +
    '<span class="online-body"><strong>Duelo a oído</strong><small>En línea · 5 cantos para todas · hasta 4 personas</small></span>' +
    '<span class="online-chev" aria-hidden="true">' + ICON.chevron + '</span>' +
    '</a>';

  return (
    '<header class="topbar">' +
    '<a class="brand" href="#/inicio" aria-label="Aves: a ojo y oído, inicio"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="brand-stack"><span class="brand-kicker">Aves</span><span class="brand-name">a ojo y oído</span></span></a>' +
    '<span class="spacer"></span>' + themeBtn +
    '</header>' +
    '<div class="home-grid">' +
    '<div class="home-main">' +
    '<section class="hero">' +
    '<p class="eyebrow">Aves de Chile</p>' +
    '<h1 class="hero-title">A ojo y oído.</h1>' +
    '<p class="lede">Aprende las 23 aves del Museo Bioacústico por su foto, sus rasgos y su canto. Sin reloj, sin vidas.</p>' +
    '</section>' +
    '<div class="section-head"><h2 class="section-title">Elige un juego</h2><span class="section-note">8 preguntas por ronda</span></div>' +
    '<div class="games">' + games + '</div>' +
    '<div class="section-head"><h2 class="section-title">Juega con otros</h2></div>' +
    onlineCard +
    '</div>' +
    '<div class="home-side">' +
    feature +
    '<div class="section-head"><h2 class="section-title">Tu libreta</h2></div>' +
    notebook +
    '</div>' +
    '</div>' +
    '<footer class="home-footer">' +
    '<p>Datos, audios y fotos del Museo Bioacústico. Cada foto lleva su licencia y crédito.</p>' +
    '<p class="footer-links"><a href="#/fuentes">Fuentes y créditos</a><a class="footer-donate" href="#/fuentes/donar">Apoyar al museo</a></p>' +
    '<p>Hecho por <a href="https://github.com/bioodev" target="_blank" rel="noopener">Enrique Fernández Mora (@bioodev)</a> · <a href="https://github.com/bioodev/aves-a-ojo-y-oido" target="_blank" rel="noopener">Código en GitHub</a></p>' +
    '</footer>'
  );
}

function topbarGame(title, right) {
  return (
    '<header class="topbar game-top">' +
    '<button class="icon-btn" data-action="back" aria-label="Volver">' + ICON.arrowLeft + '</button>' +
    '<div class="game-top-title">' + title + '</div>' +
    (right || '<span></span>') +
    '</header>'
  );
}

function listenerHTML(b, ctx, label) {
  const key = ctx + ':' + b.slug;
  return (
    '<div class="listener">' +
    '<img class="spec" src="' + b.spectrogram.url + '" alt="Espectrograma del canto de ' + esc(b.common_name) + '">' +
    '<div class="listener-top"><span class="label">' + label + '</span>' +
    '<button class="speed" data-action="speed" aria-label="Velocidad de reproducción">' + speedLabel() + '</button></div>' +
    '<button class="play-big" data-action="play-audio" data-slug="' + b.slug + '" data-ctx="' + ctx + '" data-audio-key="' + key + '" data-label="Escuchar el canto de ' + esc(b.common_name) + '" aria-label="Escuchar el canto de ' + esc(b.common_name) + '" aria-pressed="false">' + ICON.play + '</button>' +
    '<div class="listener-bottom"><span>Fragmento de 8 s</span><span>Grabación: ' + esc(b.recordist || 'Museo Bioacústico') + '</span></div>' +
    '<div class="listen-progress" aria-hidden="true"><i></i></div>' +
    '</div>'
  );
}

function cluesFor(b) {
  const list = [['Familia', familyOf(b)]];
  if (b.habitat) list.push(['Hábitat', b.habitat]);
  if (b.frequency_max != null) list.push(['Frecuencia', freqText(b)]);
  else list.push(['Conservación', (b.conservation_status || 'NE') + ' · ' + statusText(b.conservation_status)]);
  list.push(['Localidad', b.recording_location || 'Chile']);
  return list.slice(0, 4);
}

function optionsHTML(b, answered) {
  const correcta = ronda.cola[ronda.idx];
  const showThumb = ronda.game === 'oido';
  const letters = ['A', 'B', 'C', 'D'];
  return (
    '<div class="options" role="group" aria-label="Alternativas">' +
    ronda.opciones.map((slug, i) => {
      const o = bySlug[slug];
      let cls = 'opt';
      if (answered) {
        if (slug === correcta) cls += ' is-correct';
        else if (slug === ronda.respondida) cls += ' is-wrong';
        else cls += ' is-dim';
      }
      const left = showThumb
        ? '<img class="opt-thumb" src="' + o.image.url + '" alt="">'
        : '<span class="opt-key" aria-hidden="true">' + letters[i] + '</span>';
      const mark = answered
        ? '<span class="opt-mark">' + (slug === correcta ? ICON.check : slug === ronda.respondida ? ICON.x : '') + '</span>'
        : '';
      return (
        '<button class="' + cls + '" data-action="answer" data-slug="' + slug + '"' +
        (slug === correcta ? ' data-correct="1"' : '') +
        (answered ? ' disabled' : '') + '>' +
        left + '<span class="opt-name">' + esc(o.common_name) + '</span>' + mark +
        '</button>'
      );
    }).join('') +
    '</div>'
  );
}

function firstSentence(text) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (!t) return '';
  const m = t.match(/^.*?[.!?](?:\s|$)/);
  let s = m ? m[0].trim() : t;
  if (s.length > 220) s = s.slice(0, 217).replace(/\s+\S*$/, '') + '…';
  return s;
}

function sheetHTML(b, ok) {
  const g = ronda.game;
  let sub = '';
  let meta = '';
  if (ok) {
    sub = esc(b.common_name);
    if (g === 'oido') {
      const why = ronda.escuchas <= 1 && !ronda.hint ? 'a la primera escucha' : ronda.hint ? 'con pista' : 'con el canto repetido';
      meta = '+' + ronda.ultimosPuntos + ' puntos · ' + why;
    } else if (g === 'pistas') {
      meta = '+' + ronda.ultimosPuntos + ' puntos · con ' + ronda.pistas + ' pistas';
    } else {
      meta = '+' + ronda.ultimosPuntos + ' puntos';
    }
  } else {
    sub = 'Era ' + esc(b.common_name);
  }
  // En Pistas la pista ya mostró el hábitat: la explicación usa la descripción general.
  const rawFact = (g === 'oido' ? b.sound_description : b.description) || b.description || b.sound_description || b.habitat || '';
  let fact = firstSentence(rawFact);
  if (!fact) fact = 'Familia ' + familyOf(b) + '. Grabada en ' + (b.recording_location || 'Chile') + '.';
  const last = ronda.idx >= 7;
  return (
    '<section class="sheet' + (ok ? '' : ' is-fail') + '" role="status" aria-live="polite">' +
    '<div class="sheet-head">' +
    '<span class="sheet-mark">' + (ok ? ICON.check : ICON.x) + '</span>' +
    '<div><h2>' + (ok ? '¡Bien!' : 'Casi.') + '</h2><p class="sub">' + sub + '</p>' +
    (meta ? '<p class="sheet-meta">' + meta + '</p>' : '') +
    '</div>' +
    '</div>' +
    '<p class="sheet-fact">' + rich(fact) + '</p>' +
    '<div class="sheet-actions">' +
    '<button class="btn btn-primary" data-action="next">' + (last ? 'Ver resultado' : 'Siguiente') + '</button>' +
    '<a class="btn btn-ghost" href="#/ficha/' + b.slug + '">Ver ficha</a>' +
    '</div>' +
    '</section>'
  );
}

function viewJuego() {
  const g = GAMES[ronda.game];
  const b = bySlug[ronda.cola[ronda.idx]];
  const answered = ronda.respondida !== null;
  const num = ronda.idx + 1;

  let media = '';
  let hintArea = '';

  if (ronda.game === 'ojo') {
    media = '<img class="photo" src="' + b.image.url + '" alt="' + esc(imgAlt(b)) + '"><p class="credit">' + esc(creditText(b)) + '</p>';
  } else if (ronda.game === 'oido') {
    media = listenerHTML(b, 'ronda', 'Canto');
    hintArea =
      '<p class="hintline">Puedes repetirlo las veces que quieras. <strong>La primera escucha vale más puntos.</strong></p>';
    if (ronda.hint) {
      hintArea += '<p class="hintline"><strong>Pista:</strong> ' + rich(b.habitat || 'Sin pista disponible.') + '</p>';
    } else if (!answered) {
      hintArea += '<button class="clue-btn" data-action="hint">' + ICON.plus + ' Pedir pista: dónde vive <small>−2 pts</small></button>';
    }
    if (answered) hintArea = '';
  } else {
    const clues = cluesFor(b).slice(0, ronda.pistas);
    media =
      '<ul class="clues">' +
      clues.map((c, i) => '<li' + (i === clues.length - 1 && ronda.pistas > 2 ? ' class="is-new"' : '') + '><span class="cl">' + esc(c[0]) + '</span><p>' + rich(c[1]) + '</p></li>').join('') +
      '</ul>';
    if (!answered) {
      hintArea = ronda.pistas < 4
        ? '<button class="clue-btn" data-action="reveal">' + ICON.plus + ' Revelar otra pista <small>−2 pts</small></button>'
        : '';
    }
  }

  return (
    '<div class="view-game" data-game="' + ronda.game + '">' +
    topbarGame(esc(g.name), '<span class="round-count" aria-label="Pregunta ' + num + ' de 8">' + num + '/8</span>') +
    '<div class="rail" aria-hidden="true"><i style="width:' + (num / 8) * 100 + '%"></i></div>' +
    '<h1 class="prompt">' + esc(g.prompt) + '</h1>' +
    media + hintArea +
    (answered ? sheetHTML(b, ronda.respondida === ronda.cola[ronda.idx]) : optionsHTML(b, answered)) +
    '</div>'
  );
}

function viewResumen() {
  const g = GAMES[ronda.game];
  const dots = ronda.resultados
    .map((ok) => '<i class="' + (ok ? 'on' : 'off') + '"></i>')
    .join('');
  const lede =
    ronda.aciertos === 8
      ? 'Las ocho, sin fallar.'
      : ronda.aciertos >= 6
      ? 'Buen trabajo: casi todas quedaron en tu libreta.'
      : ronda.aciertos >= 4
      ? 'Buen avance. Repasa las que fallaste y vuelve a probar.'
      : 'Partimos de a poco. Mira las fichas de abajo y vuelve a intentarlo.';

  const errors = ronda.errores
    .map((slug) => {
      const b = bySlug[slug];
      if (!b) return '';
      return (
        '<a class="review-row" href="#/ficha/' + b.slug + '">' +
        '<img src="' + b.image.url + '" alt="">' +
        '<span><strong>' + esc(b.common_name) + '</strong><span>' + esc(b.scientific_name) + '</span></span>' +
        '</a>'
      );
    })
    .join('');

  const review = ronda.errores.length
    ? '<div class="review"><h2 class="review-title">Para repasar</h2><div class="review-list">' + errors + '</div></div>'
    : '<div class="review"><h2 class="review-title">Ronda limpia</h2><p class="prose">Reconociste las ocho aves. Prueba otro juego o repite esta ronda.</p></div>';

  return (
    '<div class="view-game" data-game="' + ronda.game + '">' +
    topbarGame('Ronda terminada', '<span></span>') +
    '<div class="summary">' +
    '<p class="eyebrow">' + esc(g.name) + '</p>' +
    '<h1 class="summary-title">' + ronda.aciertos + ' de 8</h1>' +
    '<p class="summary-lede">' + lede + '</p>' +
    '<div class="round-dots" role="img" aria-label="' + ronda.aciertos + ' aciertos de 8">' + dots + '</div>' +
    review +
    '<div class="summary-actions">' +
    '<button class="btn btn-primary" data-action="start-game" data-game="' + ronda.game + '">Repetir ronda</button>' +
    '<a class="btn btn-ghost" href="#/inicio">Elegir otro juego</a>' +
    '</div>' +
    '</div></div>'
  );
}

function viewFicha(slug) {
  const b = bySlug[slug];
  if (!b) {
    return (
      '<div>' +
      topbarGame('Ficha', '<span></span>') +
      '<p class="prose">No encontramos esa ave. <a href="#/libreta">Volver a la libreta</a>.</p>' +
      '</div>'
    );
  }
  const badges = [];
  if (b.conservation_status) {
    badges.push('<span class="' + statusClass(b.conservation_status) + '"><span class="code">' + esc(b.conservation_status) + '</span>' + esc(statusText(b.conservation_status)) + '</span>');
  }
  if (b.iucn_global_status && b.iucn_global_status !== b.conservation_status) {
    badges.push('<span class="badge"><span class="code">IUCN ' + esc(b.iucn_global_status) + '</span>' + esc(statusText(b.iucn_global_status)) + '</span>');
  }

  let freq = '';
  if (b.frequency_max != null) {
    const lo = Math.max(0, Math.min(20, Number(b.frequency_min) || 0));
    const hi = Math.max(0, Math.min(20, Number(b.frequency_max) || 0));
    const left = (lo / 20) * 100;
    const width = Math.max(0, ((hi - lo) / 20) * 100);
    freq =
      '<div class="freq">' +
      '<div class="freq-head"><span class="cl">Rango de frecuencia</span><strong>' + esc(freqText(b)) + '</strong></div>' +
      '<div class="freq-track"><span class="freq-fill" style="left:' + left + '%;width:' + width + '%"></span></div>' +
      '<div class="freq-ticks" aria-hidden="true"><span>0</span><span>5</span><span>10</span><span>15</span><span>20 kHz</span></div>' +
      '</div>';
  }

  const facts = [];
  facts.push(['Localidad', b.recording_location || 'Sin dato']);
  if (b.recording_date) facts.push(['Fecha', b.recording_date]);
  if (b.recordist) facts.push(['Grabador', b.recordist]);
  const factsHtml = facts
    .map((f) => '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>')
    .join('');

  const hasReg = GAME_KEYS.some((g) => (mastery[g][slug] || 0) > 0);
  const regRows = hasReg
    ? GAME_KEYS.map((g) => {
        const n = mastery[g][slug] || 0;
        return (
          '<div class="reg-row g-' + g + '">' + ICON[GAMES[g].icon] +
          '<span class="reg-name">' + GAMES[g].name + '</span>' +
          '<span class="reg-count">' + (n > 0 ? n + (n === 1 ? ' acierto' : ' aciertos') : 'Aún no') + '</span>' +
          '</div>'
        );
      }).join('')
    : '<p class="reg-empty">Todavía no la reconoces en ningún juego. Juega una ronda y vuelve a mirar aquí.</p>';

  const photoCredit = photoCreditHTML(b);

  const soundBlock = b.sound_description
    ? '<p class="prose" style="margin-top:12px">' + rich(b.sound_description) + '</p>'
    : '<p class="prose" style="margin-top:12px">Sin descripción del canto todavía.</p>';
  const audioCredit =
    '<p class="credit">Audio: Museo Bioacústico · grabado por ' +
    esc(b.recordist || 'grabador sin crédito') +
    '. Licencia de uso no declarada en la fuente; <a href="#/fuentes">más info</a>.</p>';
  const descBlock = b.description ? '<p class="prose ficha-lede">' + rich(b.description) + '</p>' : '';

  return (
    '<div class="view-game" data-game="ficha">' +
    topbarGame('Ficha', '<span></span>') +
    '<img class="ficha-hero" src="' + b.image.url + '" alt="' + esc(imgAlt(b)) + '">' +
    '<p class="credit">' + photoCredit + '</p>' +
    '<div class="ficha-head">' +
    '<p class="eyebrow">Familia ' + esc(familyOf(b)) + (b.order ? ' · Orden ' + esc(b.order) : '') + '</p>' +
    '<h1 class="ficha-name">' + esc(b.common_name) + '</h1>' +
    '<p class="ficha-sci">' + esc(b.scientific_name) + '</p>' +
    (badges.length ? '<div class="badges">' + badges.join('') + '</div>' : '') +
    '</div>' +
    descBlock +
    '<section class="sect"><h2 class="sect-title">Cómo suena</h2>' + listenerHTML(b, 'ficha', 'Canto') + soundBlock + audioCredit + '</section>' +
    freq +
    '<section class="sect"><h2 class="sect-title">La grabación</h2><dl class="facts">' + factsHtml + '</dl></section>' +
    (b.habitat ? '<section class="sect"><h2 class="sect-title">Dónde vive</h2><p class="prose">' + rich(b.habitat) + '</p></section>' : '') +
    '<section class="sect"><h2 class="sect-title">Tu registro</h2><div class="registro">' + regRows + '</div></section>' +
    '<a class="ext" href="https://museobioacustico.org/especie/' + b.id + '" target="_blank" rel="noopener"><span>Abrir en el Museo Bioacústico</span>' + ICON.external + '</a>' +
    '<p class="credit">Datos y grabación: Museo Bioacústico. <a href="#/fuentes">Fuentes y créditos</a> · <a href="#/fuentes/donar">Apoyar al museo</a>.</p>' +
    '</div>'
  );
}

function viewFuentes(donar) {
  const meta = META || {};
  const snap = meta.snapshot || '';
  const donation = meta.donation || {};
  const sources = meta.sources || [];
  const summary = meta.license_summary || {};

  const sourceRows = sources
    .map((s) => (
      '<li class="source-row"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>' +
      '<span>' + esc(s.used_for || '') + '</span></li>'
    ))
    .join('');

  const bankRows = (donation.bank || [])
    .map((r) => (
      '<li class="donate-row">' +
      '<span class="donate-label">' + esc(r.label) + '</span>' +
      '<span class="donate-value">' + esc(r.value) + '</span>' +
      '<button class="icon-btn copy-btn" data-action="copy" data-copy="' + esc(r.value) + '" data-label="Copiar ' + esc(r.label) + '" aria-label="Copiar ' + esc(r.label) + '">' + ICON.copy + '</button>' +
      '</li>'
    ))
    .join('');

  const creditRows = birds
    .map((b) => {
      const img = b.image || {};
      const author = img.source_page
        ? '<a href="' + esc(img.source_page) + '" target="_blank" rel="noopener">' + esc(img.author || 'autor desconocido') + '</a>'
        : esc(img.author || 'autor desconocido');
      const lic = img.license_url
        ? '<a href="' + esc(img.license_url) + '" target="_blank" rel="noopener">' + esc(img.license || '') + '</a>'
        : esc(img.license || 'sin licencia');
      const replaced = img.replaced ? ' <em>(reemplaza a la foto © del museo)</em>' : '';
      return (
        '<li class="credit-row">' +
        '<strong>' + esc(b.common_name) + '</strong>' +
        '<span>' + author + ' · ' + lic + ' · ' + esc(img.source_name || img.platform || '') + replaced + '</span>' +
        '<span>Audio: ' + esc(b.recordist || 'sin crédito') + ' · Museo Bioacústico</span>' +
        '</li>'
      );
    })
    .join('');

  const donateUrl = donation.site || 'https://museobioacustico.org/';
  const donateEmail = donation.email || 'contacto@museobioacustico.org';

  return (
    '<div class="view-game view-fuentes">' +
    topbarGame('Fuentes y créditos', '<span></span>') +
    '<p class="eyebrow">Transparencia</p>' +
    '<h1 class="ficha-name">De dónde sale esto</h1>' +
    '<p class="prose ficha-lede">Aves: a ojo y oído es un juego independiente, gratuito y sin fines de lucro. Usa datos del Museo Bioacústico con crédito y enlaza a sus fichas originales.</p>' +
    '<section class="sect"><h2 class="sect-title">Fuentes</h2>' +
    '<ul class="source-list">' + sourceRows + '</ul>' +
    '<p class="credit">Copia de datos: ' + esc(snap) + '. Cada ave guarda su propia procedencia y licencia, así se pueden sumar nuevas fuentes más adelante.</p>' +
    '</section>' +
    '<section class="sect donation-card" id="donar">' +
    '<p class="eyebrow">Apoya al proyecto</p>' +
    '<h2 class="sect-title">Donar al Museo Bioacústico</h2>' +
    '<p class="prose">' + esc(donation.note || '') + '</p>' +
    '<ul class="donate-list">' + bankRows + '</ul>' +
    '<p class="copy-note" id="copy-note" role="status" aria-live="polite"></p>' +
    '<div class="donate-actions">' +
    '<a class="btn btn-primary" href="' + esc(donateUrl) + '" target="_blank" rel="noopener">Visitar el museo</a>' +
    '<a class="btn btn-ghost" href="mailto:' + esc(donateEmail) + '?subject=Donaci%C3%B3n%20al%20Museo%20Bioac%C3%BAstico">Escribir al museo</a>' +
    '</div>' +
    '<p class="credit">Beneficio tributario: Ley de Donaciones Culturales 18.985. Para el certificado escribe a ' + esc(donateEmail) + ' con tu RUT y nombre.</p>' +
    '</section>' +
    '<section class="sect"><h2 class="sect-title">Licencias</h2>' +
    '<p class="prose">' + esc(summary.photos || '') + '</p>' +
    '<p class="prose" style="margin-top:10px">' + esc(summary.audio || '') + '</p>' +
    '<p class="credit">CC BY-NC significa uso no comercial con crédito; CC BY permite también uso comercial con crédito; CC0 es dominio público. El juego no tiene avisos, venta ni patrocinadores.</p>' +
    '</section>' +
    '<section class="sect"><h2 class="sect-title">Créditos, ave por ave</h2>' +
    '<details class="credits-block"><summary>Ver los 23 créditos de fotos y audios</summary><ul class="credit-list">' + creditRows + '</ul></details>' +
    '</section>' +
    '<section class="sect"><h2 class="sect-title">Jugar sin conexión</h2>' +
    '<p class="prose">En Safari: Compartir → Agregar a pantalla de inicio. En Chrome: menú → Instalar app. Una vez abierta funciona sin internet; el duelo en línea sí necesita conexión.</p>' +
    '</section>' +
    '<section class="sect"><h2 class="sect-title">Acerca de</h2>' +
    '<p class="prose">Hecho por <a href="https://github.com/bioodev" target="_blank" rel="noopener">Enrique Fernández Mora (@bioodev)</a> con agentes de IA, bajo su dirección. <a href="https://github.com/bioodev/aves-a-ojo-y-oido" target="_blank" rel="noopener">Código en GitHub</a>.</p>' +
    '</section>' +
    '<p class="credit">Versión ' + esc(meta.version || '') + ' · datos del ' + esc(snap) + '.</p>' +
    '</div>'
  );
}

function viewLibreta() {
  const counts = {
    todas: birds.length,
    practica: birds.filter((b) => anyMastery(b.slug)).length,
    nuevas: birds.filter((b) => !anyMastery(b.slug)).length,
  };
  const list = birds.filter((b) => {
    if (filtro === 'practica') return anyMastery(b.slug);
    if (filtro === 'nuevas') return !anyMastery(b.slug);
    return true;
  });

  const chips = [
    ['todas', 'Todas'],
    ['practica', 'En práctica'],
    ['nuevas', 'Nuevas'],
  ]
    .map((c) => '<button class="chip' + (filtro === c[0] ? ' is-active' : '') + '" data-action="filter" data-filter="' + c[0] + '">' + c[1] + ' <small>' + counts[c[0]] + '</small></button>')
    .join('');

  const cards = list
    .map((b) => {
      const m = GAME_KEYS.map((g) => ((mastery[g][b.slug] || 0) > 0 ? 'on' : '')).join(' ');
      const dots =
        '<span class="dots" role="img" aria-label="Ojo: ' + ((mastery.ojo[b.slug] || 0) > 0 ? 'sí' : 'no') +
        '; Oído: ' + ((mastery.oido[b.slug] || 0) > 0 ? 'sí' : 'no') +
        '; Pistas: ' + ((mastery.pistas[b.slug] || 0) > 0 ? 'sí' : 'no') + '">' +
        '<i class="ojo ' + m.split(' ')[0] + '"></i>' +
        '<i class="oido ' + m.split(' ')[1] + '"></i>' +
        '<i class="pistas ' + m.split(' ')[2] + '"></i>' +
        '</span>';
      return (
        '<a class="bird" href="#/ficha/' + b.slug + '">' +
        '<span class="bird-img"><img src="' + b.image.url + '" alt="' + esc(imgAlt(b)) + '"></span>' +
        '<strong>' + esc(b.common_name) + '</strong>' +
        '<span class="sci">' + esc(b.scientific_name) + '</span>' +
        dots +
        '</a>'
      );
    })
    .join('');

  return (
    '<div class="view-libreta">' +
    '<div class="lib-head">' +
    '<p class="eyebrow">Aves de Chile · ' + birds.length + ' especies</p>' +
    '<h1 class="lib-title">Mi libreta</h1>' +
    '<p class="lib-sub">Tres marcas por ave: anillo vacío es pendiente, relleno es logrado. Toca una para abrir su ficha.</p>' +
    '<div class="legend"><span><i class="dot ojo"></i>Ojo avizor</span><span><i class="dot oido"></i>Oído fino</span><span><i class="dot pistas"></i>Pistas de campo</span></div>' +
    '</div>' +
    '<div class="chips" role="group" aria-label="Filtrar aves">' + chips + '</div>' +
    (list.length ? '<div class="grid">' + cards + '</div>' : '<p class="empty">No hay aves en este filtro todavía.</p>') +
    '</div>'
  );
}

/* ---------- render ---------- */

function render(resetScroll) {
  stopAudio();
  const app = document.getElementById('app');
  let html = '';
  let hasTab = false;
  let title = 'Aves: a ojo y oído';

  if (route.name === 'inicio') {
    html = viewInicio();
    hasTab = true;
    title = 'Aves: a ojo y oído · Inicio';
  } else if (route.name === 'libreta') {
    html = viewLibreta();
    hasTab = true;
    title = 'Mi libreta · Aves: a ojo y oído';
  } else if (route.name === 'ficha') {
    html = viewFicha(route.slug);
    title = 'Ficha · Aves: a ojo y oído';
  } else if (route.name === 'jugar') {
    if (ronda && ronda.fin) {
      html = viewResumen();
      title = 'Ronda terminada · Aves: a ojo y oído';
    } else if (ronda) {
      html = viewJuego();
      title = GAMES[ronda.game].name + ' · Aves: a ojo y oído';
    }
  } else if (route.name === 'fuentes') {
    html = viewFuentes(route.donar);
    title = 'Fuentes y créditos · Aves: a ojo y oído';
  } else if (route.name === 'online') {
    html = viewOnline();
    title = 'Duelo a oído · Aves: a ojo y oído';
  }

  app.className = 'app' + (hasTab ? ' has-tabbar' : '');
  app.innerHTML = html + (hasTab ? tabbar() : '');
  document.title = title;
  if (resetScroll) window.scrollTo(0, 0);
  if (route.name === 'fuentes' && route.donar) {
    const donar = document.getElementById('donar');
    if (donar) donar.scrollIntoView();
  }
}

/* ---------- eventos ---------- */

function onClick(e) {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'theme') {
    const cur = document.documentElement.dataset.theme;
    setTheme(cur === 'dark' ? 'light' : 'dark');
    render(false);
  } else if (action === 'answer') {
    answer(el.dataset.slug);
  } else if (action === 'next') {
    nextQuestion();
  } else if (action === 'reveal') {
    revealClue();
  } else if (action === 'hint') {
    if (ronda && !ronda.hint) {
      ronda.hint = true;
      render(false);
    }
  } else if (action === 'play-audio') {
    toggleAudio(el);
  } else if (action === 'speed') {
    toggleSpeed();
  } else if (action === 'filter') {
    filtro = el.dataset.filter;
    render(false);
  } else if (action === 'start-game') {
    const g = el.dataset.game;
    ronda = startRound(g);
    if (location.hash !== '#/jugar/' + g) history.replaceState(null, '', '#/jugar/' + g);
    route = { name: 'jugar', game: g };
    render(true);
  } else if (action === 'back') {
    if (history.length > 1) history.back();
    else location.hash = '#/inicio';
  } else if (action === 'copy') {
    copyFromButton(el);
  } else if (action === 'create-room') {
    createRoomFromForm();
  } else if (action === 'join-room') {
    joinRoomFromForm();
  } else if (action === 'join-confirm') {
    joinConfirm();
  } else if (action === 'leave-room') {
    leaveDuel();
    if (location.hash === '#/en-linea') {
      route = { name: 'online', code: '' };
      render(true);
    } else {
      location.hash = '#/en-linea';
    }
  } else if (action === 'share-room') {
    shareDuelLink(el);
  } else if (action === 'start-duel') {
    hostStartDuel();
  } else if (action === 'answer-duel') {
    duelAnswer(el.dataset.slug);
  } else if (action === 'duel-next') {
    duelNext();
  } else if (action === 'duel-hint') {
    duelHint();
  }
}

/* ---------- duelo en línea (P2P con Trystero) ---------- */

function savedAlias() {
  try { return localStorage.getItem('cac:alias') || ''; } catch (e) { return ''; }
}

function saveAlias(name) {
  const clean = String(name == null ? '' : name).trim().slice(0, 14);
  const final = clean || 'Sin nombre';
  try { localStorage.setItem('cac:alias', final); } catch (e) { /* nada */ }
  return final;
}

function aliasFromInput(id) {
  const el = document.getElementById(id || 'duel-alias');
  return saveAlias(el ? el.value : savedAlias());
}

function normalizeCode(v) {
  return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

function makeRoomCode() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const buf = new Uint8Array(5);
  if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
  else for (let i = 0; i < 5; i++) buf[i] = Math.floor(Math.random() * 256);
  let out = '';
  for (let i = 0; i < 5; i++) out += abc[buf[i] % abc.length];
  return out;
}

function formError(msg) {
  const el = document.getElementById('duel-form-error');
  if (!el) return;
  el.textContent = msg || '';
  el.hidden = !msg;
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) { /* sigue el respaldo */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}

async function copyFromButton(btn) {
  const ok = await copyText(btn.dataset.copy || '');
  const prev = btn.innerHTML;
  const label = btn.dataset.label || 'valor';
  btn.innerHTML = ok ? ICON.check : ICON.x;
  btn.setAttribute('aria-label', ok ? 'Copiado: ' + label : 'No se pudo copiar');
  btn.title = ok ? 'Copiado' : 'No se pudo copiar';
  const note = document.getElementById('copy-note');
  if (note) note.textContent = ok ? 'Copiado: ' + label : 'No se pudo copiar. Selecciona el valor manualmente.';
  setTimeout(() => {
    if (btn.isConnected) {
      btn.innerHTML = prev;
      btn.setAttribute('aria-label', label || 'Copiar');
      btn.title = '';
    }
    if (note) note.textContent = '';
  }, 1800);
}

function createRoomFromForm() {
  const alias = aliasFromInput('duel-alias');
  const code = makeRoomCode();
  try { localStorage.setItem('cac:host:' + code, '1'); } catch (e) { /* nada */ }
  pendingJoin = { code, alias, host: true };
  location.hash = '#/en-linea/' + code;
}

function joinRoomFromForm() {
  const alias = aliasFromInput('duel-alias');
  const input = document.getElementById('duel-code');
  const code = normalizeCode(input ? input.value : '');
  if (code.length < 4) {
    formError('Escribe un código de sala de 4 a 6 caracteres.');
    if (input) input.focus();
    return;
  }
  formError('');
  pendingJoin = { code, alias, host: false };
  location.hash = '#/en-linea/' + code;
}

function joinConfirm() {
  if (!route.code) return;
  const alias = aliasFromInput('duel-alias');
  let host = false;
  try { host = localStorage.getItem('cac:host:' + route.code) === '1'; } catch (e) { /* nada */ }
  startDuel(route.code, alias, host);
}

function leaveDuel() {
  duelSeq += 1;
  if (DUEL && DUEL.room) {
    try { DUEL.room.leave(); } catch (e) { /* nada */ }
  }
  DUEL = null;
  stopAudio();
}

function blankPlayer(alias, isHost) {
  return {
    name: alias,
    host: Boolean(isHost),
    score: 0,
    correct: 0,
    qIndex: 0,
    done: false,
    joinedAt: Date.now(),
  };
}

function initialOf(name) {
  const s = String(name || '').trim();
  return s ? s.charAt(0).toUpperCase() : '?';
}

function duelSortedPlayers() {
  const list = Object.entries((DUEL && DUEL.players) || {}).map(([uid, p]) => Object.assign({ uid }, p || {}));
  list.sort((a, b) => {
    if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
    if ((b.host ? 1 : 0) !== (a.host ? 1 : 0)) return (b.host ? 1 : 0) - (a.host ? 1 : 0);
    return (a.joinedAt || 0) - (b.joinedAt || 0);
  });
  return list;
}

function duelChipsInner() {
  return duelSortedPlayers()
    .map((p) => (
      '<span class="duel-chip' + (p.uid === DUEL.userId ? ' is-me' : '') + '">' +
      '<span class="duel-chip-name">' + esc(String(p.name || 'Anon').slice(0, 12)) + '</span>' +
      '<span class="duel-chip-score">' + (p.score || 0) + '</span>' +
      '</span>'
    ))
    .join('');
}

function duelScoresHTML() {
  return '<div class="duel-scores" aria-label="Marcador del duelo">' + duelChipsInner() + '</div>';
}

function updateDuelScores() {
  const box = document.querySelector('.duel-scores');
  if (box) box.innerHTML = duelChipsInner();
}

function onDuelPlayers(all) {
  if (!DUEL) return;
  DUEL.players = all || {};
  if (route.name !== 'online') return;
  if (!DUEL.round) {
    if (DUEL.status === 'online') render(false);
    return;
  }
  if (DUEL.enResumen) {
    render(false);
    return;
  }
  updateDuelScores();
}

function onDuelGame(g) {
  if (!DUEL) return;
  DUEL.gameState = g || {};
  if (DUEL.gameState.phase === 'lobby') {
    if (DUEL.round || DUEL.enResumen || DUEL.localRound) {
      DUEL.round = null;
      DUEL.enResumen = false;
      DUEL.localRound = null;
      stopAudio();
      render(true);
    }
    return;
  }
  if (DUEL.gameState.phase === 'playing') {
    const rn = DUEL.gameState.round || 1;
    if (DUEL.localRound !== rn || !DUEL.round) startDuelRound(rn);
  }
}

async function startDuel(code, alias, isHost) {
  const seq = ++duelSeq;
  stopAudio();
  DUEL = {
    code,
    alias,
    isHost: Boolean(isHost),
    status: 'connecting',
    error: null,
    room: null,
    players: {},
    gameState: null,
    round: null,
    enResumen: false,
    localRound: null,
    userId: null,
    playersRef: null,
    gameRef: null,
  };
  route = { name: 'online', code };
  render(true);

  try {
    if (!onlineMod) onlineMod = await import('./trystero.bundle.js');
    if (seq !== duelSeq) return;

    const room = onlineMod.joinRoom(
      { appId: DUEL_APP_ID, password: 'aves-' + code, maxUsers: DUEL_MAX },
      'sala-' + code
    );
    if (seq !== duelSeq) {
      try { room.leave(); } catch (e) { /* nada */ }
      return;
    }
    DUEL.room = room;

    room.onError((err) => {
      if (seq !== duelSeq || !DUEL) return;
      const txt = String((err && (err.code || err.name)) || '') + ' ' + String((err && err.message) || '');
      if (/full|llena|max/i.test(txt)) {
        DUEL.status = 'error';
        DUEL.error = 'La sala está llena (máximo ' + DUEL_MAX + ' personas).';
      } else if (!DUEL.gameState) {
        DUEL.status = 'error';
        DUEL.error = 'No se pudo conectar con la sala. Revisa tu conexión e inténtalo de nuevo.';
      }
      render(false);
    });

    const self = await room.getSelf();
    if (seq !== duelSeq || !DUEL) return;
    DUEL.userId = self.userId;

    const playersRef = room.makeUserState('player', blankPlayer(alias, isHost));
    const gameRef = room.makeState('game', { phase: 'lobby', round: 0, startedAt: 0 });
    DUEL.playersRef = playersRef;
    DUEL.gameRef = gameRef;

    gameRef.onChange((g) => { if (seq !== duelSeq) return; onDuelGame(g || {}); });
    // makeUserState.onChange emite (valor, meta) por cada usuario; el mapa
    // completo de jugadores se lee con getAll().
    playersRef.onChange(() => { if (seq !== duelSeq) return; onDuelPlayers(playersRef.getAll() || {}); });

    DUEL.players = playersRef.getAll() || {};
    const g0 = gameRef.get ? gameRef.get() : null;
    if (g0) DUEL.gameState = g0;

    await playersRef.set(blankPlayer(alias, isHost));
    if (seq !== duelSeq || !DUEL) return;

    DUEL.status = 'online';
    if (DUEL.gameState && DUEL.gameState.phase === 'playing' && (DUEL.gameState.round || 0) > 0) {
      startDuelRound(DUEL.gameState.round);
      return;
    }
    render(true);
  } catch (err) {
    if (seq !== duelSeq || !DUEL) return;
    DUEL.status = 'error';
    DUEL.error = 'No se pudo conectar. ' + (err && err.message ? err.message : 'Revisa tu conexión.');
    render(false);
  }
}

async function hostStartDuel() {
  if (!DUEL || !DUEL.isHost || !DUEL.gameRef) return;
  if (!DUEL.players || Object.keys(DUEL.players).length < 2) return;
  const cur = DUEL.gameState || {};
  const next = (cur.round || 0) + 1;
  try {
    await DUEL.gameRef.set((prev) => Object.assign({}, prev || {}, { phase: 'playing', round: next, startedAt: Date.now() }));
    if (!DUEL) return;
    const now = DUEL.gameRef.get ? DUEL.gameRef.get() : null;
    if (now && DUEL.localRound !== (now.round || 0)) onDuelGame(now);
  } catch (err) {
    if (DUEL) {
      DUEL.error = 'No se pudo iniciar la ronda. Intenta de nuevo.';
      render(false);
    }
  }
}

function seedFrom(str) {
  let h = 1779033703 ^ String(str).length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ String(str).charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

function rngFrom(str) {
  let a = seedFrom(str)();
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function duelDistractors(correctSlug, rng) {
  const correct = bySlug[correctSlug];
  const others = birds.filter((x) => x.slug !== correctSlug);
  const same = seededShuffle(others.filter((x) => familyOf(x) === familyOf(correct)), rng);
  const rest = seededShuffle(others.filter((x) => familyOf(x) !== familyOf(correct)), rng);
  const picked = [];
  if (same.length) picked.push(same[0]);
  for (const x of rest) {
    if (picked.length >= 3) break;
    picked.push(x);
  }
  for (const x of same.slice(1)) {
    if (picked.length >= 3) break;
    picked.push(x);
  }
  return picked.slice(0, 3);
}

function buildDuelQuestions(code, round) {
  const rng = rngFrom(code + '|' + round + '|v1');
  const cola = seededShuffle(birds.map((b) => b.slug), rng).slice(0, DUEL_Q);
  return cola.map((slug) => {
    const opts = [slug].concat(duelDistractors(slug, rng).map((x) => x.slug));
    return { slug, opciones: seededShuffle(opts, rng) };
  });
}

function startDuelRound(roundNum) {
  if (!DUEL) return;
  DUEL.localRound = roundNum;
  DUEL.enResumen = false;
  DUEL.round = {
    idx: 0,
    preguntas: buildDuelQuestions(DUEL.code, roundNum),
    respondida: null,
    aciertos: 0,
    puntos: 0,
    escuchas: 0,
    hint: false,
    ultimosPuntos: 0,
    resultados: [],
  };
  if (DUEL.playersRef) {
    DUEL.playersRef.set((prev) => Object.assign({}, prev || {}, { score: 0, correct: 0, qIndex: 0, done: false })).catch(() => {});
  }
  stopAudio();
  render(true);
}

function duelAnswer(slug) {
  if (!DUEL || !DUEL.round) return;
  const r = DUEL.round;
  if (r.respondida !== null) return;
  const q = r.preguntas[r.idx];
  const ok = slug === q.slug;
  r.respondida = slug;
  r.resultados.push(ok);
  if (ok) {
    const pts = r.escuchas <= 1 && !r.hint ? 12 : 10;
    r.ultimosPuntos = pts;
    r.puntos += pts;
    r.aciertos += 1;
    mastery.oido[q.slug] = (mastery.oido[q.slug] || 0) + 1;
    saveMastery();
  } else {
    r.ultimosPuntos = 0;
  }
  const last = r.idx >= r.preguntas.length - 1;
  if (DUEL.playersRef) {
    DUEL.playersRef.set((prev) => Object.assign({}, prev || {}, {
      score: (Number(prev && prev.score) || 0) + r.ultimosPuntos,
      correct: (Number(prev && prev.correct) || 0) + (ok ? 1 : 0),
      qIndex: r.idx + 1,
      done: last,
    })).catch(() => {});
  }
  stopAudio();
  render(false);
}

function duelNext() {
  if (!DUEL || !DUEL.round || DUEL.round.respondida === null) return;
  const r = DUEL.round;
  if (r.idx >= r.preguntas.length - 1) {
    DUEL.enResumen = true;
    render(true);
    return;
  }
  r.idx += 1;
  r.respondida = null;
  r.escuchas = 0;
  r.hint = false;
  render(true);
}

function duelHint() {
  if (!DUEL || !DUEL.round || DUEL.round.respondida !== null || DUEL.round.hint) return;
  DUEL.round.hint = true;
  render(false);
}

function duelOptionsHTML(b, answered) {
  const r = DUEL.round;
  const q = r.preguntas[r.idx];
  const letters = ['A', 'B', 'C', 'D'];
  return (
    '<div class="options" role="group" aria-label="Alternativas">' +
    q.opciones.map((slug, i) => {
      const o = bySlug[slug];
      let cls = 'opt';
      if (answered) {
        if (slug === q.slug) cls += ' is-correct';
        else if (slug === r.respondida) cls += ' is-wrong';
        else cls += ' is-dim';
      }
      const left = '<img class="opt-thumb" src="' + o.image.url + '" alt="">';
      const mark = answered
        ? '<span class="opt-mark">' + (slug === q.slug ? ICON.check : slug === r.respondida ? ICON.x : '') + '</span>'
        : '';
      return (
        '<button class="' + cls + '" data-action="answer-duel" data-slug="' + slug + '"' +
        (slug === q.slug ? ' data-correct="1"' : '') +
        (answered ? ' disabled' : '') + '>' +
        left + '<span class="opt-name">' + esc(o.common_name) + '</span>' + mark +
        '</button>'
      );
    }).join('') +
    '</div>'
  );
}

function duelSheetHTML(b, ok) {
  const r = DUEL.round;
  let sub = '';
  let meta = '';
  if (ok) {
    sub = esc(b.common_name);
    const why = r.escuchas <= 1 && !r.hint ? 'a la primera escucha' : r.hint ? 'con pista' : 'con el canto repetido';
    meta = '+' + r.ultimosPuntos + ' puntos · ' + why;
  } else {
    sub = 'Era ' + esc(b.common_name);
  }
  const rawFact = b.sound_description || b.description || b.habitat || '';
  let fact = firstSentence(rawFact);
  if (!fact) fact = 'Familia ' + familyOf(b) + '.';
  const last = r.idx >= r.preguntas.length - 1;
  return (
    '<section class="sheet' + (ok ? '' : ' is-fail') + '" role="status" aria-live="polite">' +
    '<div class="sheet-head">' +
    '<span class="sheet-mark">' + (ok ? ICON.check : ICON.x) + '</span>' +
    '<div><h2>' + (ok ? '¡Bien!' : 'Casi.') + '</h2><p class="sub">' + sub + '</p>' +
    (meta ? '<p class="sheet-meta">' + meta + '</p>' : '') +
    '</div>' +
    '</div>' +
    '<p class="sheet-fact">' + rich(fact) + '</p>' +
    '<div class="sheet-actions">' +
    '<button class="btn btn-primary" data-action="duel-next">' + (last ? 'Ver resultado' : 'Siguiente') + '</button>' +
    '</div>' +
    '</section>'
  );
}

function viewDuelo() {
  const r = DUEL.round;
  const q = r.preguntas[r.idx];
  const b = bySlug[q.slug];
  const answered = r.respondida !== null;
  const total = r.preguntas.length;
  const num = r.idx + 1;

  let hintArea =
    '<p class="hintline">Puedes repetirlo las veces que quieras. <strong>La primera escucha vale más puntos.</strong></p>';
  if (r.hint) {
    hintArea += '<p class="hintline"><strong>Pista:</strong> ' + rich(b.habitat || 'Sin pista disponible.') + '</p>';
  } else if (!answered) {
    hintArea += '<button class="clue-btn" data-action="duel-hint">' + ICON.plus + ' Pedir pista: dónde vive <small>−2 pts</small></button>';
  }

  return (
    '<div class="view-game view-duel" data-game="duelo">' +
    '<header class="topbar game-top">' +
    '<button class="icon-btn" data-action="leave-room" aria-label="Salir de la sala">' + ICON.arrowLeft + '</button>' +
    '<div class="game-top-title">Duelo a oído</div>' +
    '<span class="round-count" aria-label="Pregunta ' + num + ' de ' + total + '">' + num + '/' + total + '</span>' +
    '</header>' +
    '<div class="rail" aria-hidden="true"><i style="width:' + (num / total) * 100 + '%"></i></div>' +
    duelScoresHTML() +
    '<h1 class="prompt">¿Quién canta?</h1>' +
    listenerHTML(b, 'duelo', 'Canto') +
    (answered ? '' : hintArea) +
    (answered ? duelSheetHTML(b, r.respondida === q.slug) : duelOptionsHTML(b, answered)) +
    '</div>'
  );
}

function onlineEntryView() {
  const alias = savedAlias();
  return (
    '<div class="view-game view-duel">' +
    topbarGame('Duelo a oído', '<span></span>') +
    '<p class="eyebrow">En línea</p>' +
    '<h1 class="prompt">Duelo a oído</h1>' +
    '<p class="prose">Una ronda de 5 cantos para todas las personas. Cada una escucha y responde en su teléfono; el marcador se mueve en vivo.</p>' +
    '<ul class="duel-bullets">' +
    '<li>Hasta 4 personas por sala.</li>' +
    '<li>Misma secuencia de aves para todas.</li>' +
    '<li>Sin cuentas ni servidor propio: conexión directa entre teléfonos.</li>' +
    '</ul>' +
    '<div class="duel-form">' +
    '<label class="field-label" for="duel-alias">Tu nombre</label>' +
    '<input id="duel-alias" class="field" maxlength="14" placeholder="Ej: Martín" value="' + esc(alias) + '" autocomplete="nickname" autocapitalize="words">' +
    '<button class="btn btn-primary" data-action="create-room">Crear sala</button>' +
    '<p class="duel-or" aria-hidden="true">o entra con un código</p>' +
    '<div class="duel-join-row">' +
    '<label class="sr-only" for="duel-code">Código de sala</label>' +
    '<input id="duel-code" class="field field-code" maxlength="6" placeholder="CÓDIGO" autocapitalize="characters" autocomplete="off" spellcheck="false">' +
    '<button class="btn btn-ghost" data-action="join-room">Entrar</button>' +
    '</div>' +
    '<p class="form-error" id="duel-form-error" role="alert" hidden></p>' +
    '</div>' +
    '<p class="credit">Para entrar hace falta internet. El juego individual funciona sin conexión.</p>' +
    '</div>'
  );
}

function joinConfirmView(code) {
  const alias = savedAlias();
  return (
    '<div class="view-game view-duel">' +
    '<header class="topbar game-top">' +
    '<a class="icon-btn" href="#/en-linea" aria-label="Volver">' + ICON.arrowLeft + '</a>' +
    '<div class="game-top-title">Entrar a la sala</div><span></span>' +
    '</header>' +
    '<p class="eyebrow">Te invitaron</p>' +
    '<h1 class="prompt">Sala <span class="room-inline">' + esc(code) + '</span></h1>' +
    '<p class="prose">Elige un nombre para entrar. Hasta 4 personas por sala.</p>' +
    '<div class="duel-form">' +
    '<label class="field-label" for="duel-alias">Tu nombre</label>' +
    '<input id="duel-alias" class="field" maxlength="14" placeholder="Ej: Martín" value="' + esc(alias) + '" autocomplete="nickname" autocapitalize="words">' +
    '<button class="btn btn-primary" data-action="join-confirm">Entrar a la sala</button>' +
    '<p class="form-error" id="duel-form-error" role="alert" hidden></p>' +
    '</div>' +
    '<p class="credit">Si te pasaron un enlace, ya estás en el lugar correcto.</p>' +
    '</div>'
  );
}

function duelHeader(title, right, leave) {
  return (
    '<header class="topbar game-top">' +
    '<button class="icon-btn" data-action="' + (leave ? 'leave-room' : 'back') + '" aria-label="' + (leave ? 'Salir de la sala' : 'Volver') + '">' + ICON.arrowLeft + '</button>' +
    '<div class="game-top-title">' + title + '</div>' +
    (right || '<span></span>') +
    '</header>'
  );
}

function duelConnectingView() {
  return (
    '<div class="view-game view-duel">' +
    duelHeader('Duelo a oído', '<span></span>', true) +
    '<div class="duel-wait-box">' +
    '<p class="eyebrow">Sala ' + esc(DUEL.code) + '</p>' +
    '<p class="duel-connecting">Conectando…</p>' +
    '<p class="credit">Buscando a las otras personas en la sala.</p>' +
    '</div>' +
    '</div>'
  );
}

function duelErrorView() {
  return (
    '<div class="view-game view-duel">' +
    duelHeader('Duelo a oído', '<span></span>', true) +
    '<p class="eyebrow">Sala ' + esc(DUEL.code) + '</p>' +
    '<h1 class="prompt">No se pudo conectar</h1>' +
    '<p class="prose">' + esc(DUEL.error || 'Revisa tu conexión e inténtalo de nuevo.') + '</p>' +
    '<div class="summary-actions">' +
    '<button class="btn btn-primary" data-action="leave-room">Volver a intentar</button>' +
    '<a class="btn btn-ghost" href="#/inicio">Ir al inicio</a>' +
    '</div>' +
    '<p class="credit">El juego individual funciona sin internet.</p>' +
    '</div>'
  );
}

function duelLobbyView() {
  const players = duelSortedPlayers();
  const n = players.length;
  const list = players
    .map((p) => (
      '<li class="duel-player-row">' +
      '<span class="duel-avatar" aria-hidden="true">' + esc(initialOf(p.name)) + '</span>' +
      '<span class="duel-player-name">' + esc(p.name || 'Sin nombre') + '</span>' +
      (p.host ? '<span class="duel-badge">Anfitrión</span>' : '') +
      (p.uid === DUEL.userId ? '<span class="duel-badge duel-badge-me">Tú</span>' : '') +
      '</li>'
    ))
    .join('');

  const hostControls = DUEL.isHost
    ? '<div class="lobby-actions">' +
      '<button class="btn btn-primary" data-action="start-duel"' + (n >= 2 ? '' : ' disabled') + '>Empezar duelo</button>' +
      (n >= 2 ? '' : '<p class="credit center">Falta que entre otra persona para empezar.</p>') +
      '</div>'
    : '<p class="duel-wait">Esperando que el anfitrión inicie el duelo…</p>';

  return (
    '<div class="view-game view-duel">' +
    duelHeader('Duelo a oído', '<span></span>', true) +
    '<p class="eyebrow">Sala de espera</p>' +
    '<div class="room-code" aria-label="Código de sala ' + esc(DUEL.code) + '">' + esc(DUEL.code) + '</div>' +
    '<p class="room-hint">Comparte el código para que entren desde sus teléfonos.</p>' +
    '<button class="btn btn-ghost share-btn" data-action="share-room" data-label="Compartir enlace">' + ICON.share + ' <span>Compartir enlace</span></button>' +
    '<h2 class="sect-title duel-list-title">En la sala · ' + n + ' de ' + DUEL_MAX + '</h2>' +
    '<ul class="duel-list">' + list + '</ul>' +
    hostControls +
    '<p class="credit">Conexión directa entre teléfonos por WebRTC; sin cuentas ni servidor propio. Para entrar hace falta internet.</p>' +
    '</div>'
  );
}

function duelSummaryView() {
  const r = DUEL.round;
  const total = r.preguntas.length;
  const players = duelSortedPlayers();
  const me = (DUEL.players && DUEL.players[DUEL.userId]) || {};
  const allDone = players.length > 0 && players.every((p) => p.done);
  const dots = r.resultados.map((ok) => '<i class="' + (ok ? 'on' : 'off') + '"></i>').join('');
  const rows = players
    .map((p, i) => (
      '<li class="duel-result-row' + (p.uid === DUEL.userId ? ' is-me' : '') + '">' +
      '<span class="duel-rank">' + (i + 1) + '</span>' +
      '<span class="duel-result-name">' + esc(p.name || 'Sin nombre') + (p.uid === DUEL.userId ? ' <em>Tú</em>' : '') + '</span>' +
      '<span class="duel-result-detail">' + (p.done ? (p.correct || 0) + '/' + total : 'en curso ' + (p.qIndex || 0) + '/' + total) + '</span>' +
      '<span class="duel-result-score">' + (p.score || 0) + '</span>' +
      '</li>'
    ))
    .join('');

  const controls = DUEL.isHost
    ? '<button class="btn btn-primary" data-action="start-duel">Nueva ronda</button>'
    : '<p class="duel-wait">Esperando que el anfitrión inicie otra ronda…</p>';

  return (
    '<div class="view-game view-duel">' +
    duelHeader('Duelo a oído', '<span class="round-count">Ronda ' + (DUEL.localRound || 1) + '</span>', true) +
    '<div class="summary">' +
    '<p class="eyebrow">Ronda terminada</p>' +
    '<h1 class="summary-title">' + (me.correct || 0) + ' de ' + total + '</h1>' +
    '<p class="summary-lede">' + (me.score || 0) + ' puntos en esta ronda.' + (allDone ? ' Todos terminaron.' : ' Algunas personas siguen jugando.') + '</p>' +
    '<div class="round-dots" role="img" aria-label="' + (me.correct || 0) + ' aciertos de ' + total + '">' + dots + '</div>' +
    '<h2 class="review-title">Tabla del duelo</h2>' +
    '<ol class="duel-table">' + rows + '</ol>' +
    '<div class="summary-actions">' + controls +
    '<a class="btn btn-ghost" href="#/inicio">Salir de la sala</a></div>' +
    '</div></div>'
  );
}

function viewOnline() {
  if (route.code && DUEL && DUEL.code === route.code) {
    if (DUEL.status === 'connecting') return duelConnectingView();
    if (DUEL.status === 'error') return duelErrorView();
    if (DUEL.gameState && DUEL.gameState.phase === 'playing') {
      if (DUEL.enResumen) return duelSummaryView();
      if (DUEL.round) return viewDuelo();
      return duelConnectingView();
    }
    return duelLobbyView();
  }
  if (route.code) return joinConfirmView(route.code);
  return onlineEntryView();
}

async function shareDuelLink(btn) {
  if (!DUEL) return;
  const url = location.href.split('#')[0] + '#/en-linea/' + DUEL.code;
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Duelo a oído · Aves: a ojo y oído',
        text: 'Entra a mi sala (' + DUEL.code + ') y juguemos una ronda de cantos.',
        url,
      });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  const ok = await copyText(url);
  if (btn) {
    const prev = btn.dataset.label || 'Compartir enlace';
    btn.textContent = ok ? 'Enlace copiado' : 'No se pudo copiar';
    setTimeout(() => {
      if (btn.isConnected) btn.innerHTML = ICON.share + ' <span>' + prev + '</span>';
    }, 1800);
  }
}

/* ---------- arranque ---------- */

/*
 * Las vistas se arman como strings con datos locales de aves.json (snapshot
 * propio del Museo). Todo texto dinámico pasa por esc(); nunca se inserta
 * HTML de terceros. Los únicos HTML crudos son los SVG de ICON.
 */
async function boot() {
  let theme = 'light';
  try {
    const saved = localStorage.getItem('cac:theme');
    if (saved === 'dark' || saved === 'light') theme = saved;
  } catch (e) {
    /* nada */
  }
  setTheme(theme);
  loadMastery();

  const res = await fetch('aves.json');
  const data = await res.json();
  birds = Array.isArray(data) ? data : (data.aves || []);
  META = Array.isArray(data) ? {} : (data.meta || {});
  bySlug = {};
  for (const b of birds) bySlug[b.slug] = b;

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js?v=' + SW_VERSION).catch((err) => {
      console.warn('Service worker no registrado', err);
    });
  }

  window.addEventListener('hashchange', onRoute);
  document.addEventListener('click', onClick);
  onRoute();
}

boot().catch((err) => {
  console.error(err);
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = '<p class="prose" style="padding:32px 0">No se pudieron cargar las aves. Recarga la página.</p>';
  }
});
