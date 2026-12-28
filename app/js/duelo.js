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
    if (!onlineMod) onlineMod = await import('../vendor/trystero.bundle.js');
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

