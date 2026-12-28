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

