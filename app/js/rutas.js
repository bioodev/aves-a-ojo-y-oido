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

