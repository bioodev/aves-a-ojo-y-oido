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

