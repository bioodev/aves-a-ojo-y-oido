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

