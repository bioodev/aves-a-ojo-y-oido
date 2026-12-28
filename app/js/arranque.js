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
